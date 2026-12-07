import importlib.util, pathlib, unittest, tempfile, json
from unittest.mock import patch
spec=importlib.util.spec_from_file_location('macro',pathlib.Path(__file__).parents[1]/'scripts/update-macro-history.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
def table(unit='Index 2015=100',freq='Monthly',sid='TEST',missing=None):
    fields={'Series ID':sid,'Frequency':freq,'Units':unit,'Seasonal Adjustment':'Not Seasonally Adjusted'}
    rows=list(fields.items())
    for year in (2023,2024):
        for month in range(1,13):
            date=f'{year}-{month:02d}-01'
            rows.append((date,'.' if date==missing else str(100 if year==2023 else 110)))
    return ''.join(f'<tr><th>{k}</th><td>{v}</td></tr>' for k,v in rows)
class ParseTest(unittest.TestCase):
    def test_yoy_and_missing_periods(self):
        _,points=m.parse_table(table(missing='2023-03-01'),'TEST','Monthly','inflation','yoy')
        self.assertEqual(len(points),11)
        self.assertTrue(all(p['value']==10 for p in points))
        self.assertNotIn('2024-03-01',[p['date'] for p in points])
    def test_wrong_series_and_unit_rejected(self):
        for body in (table(sid='OTHER'),table(unit='Dollars')):
            with self.assertRaises(ValueError):m.parse_table(body,'TEST','Monthly','inflation','yoy')
    def test_extra_rows_are_read_without_executing_scripts(self):
        body=table()+ '<div id="extra-rows">#2025-01-01|121.0</div>'
        _,points=m.parse_table(body,'TEST','Monthly','inflation','yoy')
        self.assertEqual(points[-1],{'date':'2025-01-01','value':10.0})
    def test_html_challenge_rejected(self):
        with self.assertRaises(ValueError):m.parse_table('<html>Sign in</html>','TEST','Monthly','inflation','yoy')
class RefreshFailureTest(unittest.TestCase):
    def test_cached_data_does_not_mask_fetch_failure(self):
        with tempfile.TemporaryDirectory() as folder:
            out=pathlib.Path(folder)/'history.json'
            points=[{'date':'2026-07-01','value':4.1}]
            out.write_text(json.dumps({'countries':{'USD':{'name':'United States','series':{'unemployment':{'points':points}}}}}))
            one=[('USD','unemployment','United States','UNRATE','Monthly',None)]
            with patch.object(m,'direct_series',return_value={}), patch.object(m,'OUT',out), patch.object(m,'specs',return_value=one), patch.object(m,'retrieve',side_effect=TimeoutError('timeout')):
                with self.assertRaises(SystemExit): m.main()
            saved=json.loads(out.read_text())['countries']['USD']['series']['unemployment']
            self.assertEqual(saved['points'],points)
            self.assertEqual(saved['status'],'refresh_failed')
            self.assertEqual(saved['lastError'],'timeout')
class DirectProviderTest(unittest.TestCase):
    def test_oecd_dimensions_and_quarter_dates(self):
        header='DATAFLOW,REF_AREA,FREQ,METHODOLOGY,MEASURE,UNIT_MEASURE,EXPENDITURE,ADJUSTMENT,TRANSFORMATION,TIME_PERIOD,OBS_VALUE,OBS_STATUS\n'
        body=header+''.join(f'FLOW,AUS,Q,N,CPI,PA,_T,N,GY,{y}-Q{q},2.5,A\n' for y in (2024,2025) for q in range(1,5))
        p=m.parse_oecd(body,'AUS','Q','FLOW')
        self.assertEqual(p[-1],{'date':'2025-10-01','value':2.5})
        with self.assertRaises(ValueError):m.parse_oecd(body.replace(',PA,',',IX,'),'AUS','Q','FLOW')
    def test_eurostat_rejects_unfiltered_geography(self):
        raw={'source':'ESTAT','id':['geo','freq','time'],'dimension':{'geo':{'category':{'index':{'EA21':0,'EA20':1}}},'freq':{'category':{'index':{'M':0}}},'time':{'category':{'index':{}}}}}
        with self.assertRaises(ValueError):m.parse_eurostat(raw,{'geo':'EA21','freq':'M'})
    @staticmethod
    def ons(months=30,cdid='MGSX',latest=None):
        import datetime as dt
        today=dt.date.today();end=latest or (today.year*12+today.month-1-2)
        names=list(m.ONS_MONTHS)
        rows=[{'date':f'{(end-i)//12} {names[(end-i)%12]}','value':'4.8','sourceDataset':'LMS'} for i in range(months-1,-1,-1)]
        return {'description':{'cdid':cdid,'title':'Unemployment rate (aged 16 and over, seasonally adjusted): %','releaseDate':'2026-11-10T07:00:00.000Z'},'months':rows,'years':[{'date':'2025','value':'4.6'}]}
    def test_ons_middle_month_period_end(self):
        import datetime as dt
        raw=self.ons(latest=2026*12+7);raw['months'][-1]['value']='5.0'  # label 2026 AUG = Jul-Sep
        _,points=m.parse_ons_unemployment(raw)
        self.assertEqual(points[-1],{'date':'2026-08-01','value':5.0,'periodEnd':'2026-09-30'})
        self.assertEqual(points[-2]['periodEnd'],'2026-08-31')
    def test_ons_rejects_wrong_series_gaps_and_bad_values(self):
        with self.assertRaises(ValueError):m.parse_ons_unemployment(self.ons(cdid='MGSC'))
        with self.assertRaises(ValueError):m.parse_ons_unemployment(self.ons(months=10))
        gap=self.ons();del gap['months'][-3]
        with self.assertRaises(ValueError):m.parse_ons_unemployment(gap)
        bad=self.ons();bad['months'][-1]['value']='48'
        with self.assertRaises(ValueError):m.parse_ons_unemployment(bad)
        label=self.ons();label['months'][-1]['date']='2026 Q3'
        with self.assertRaises(ValueError):m.parse_ons_unemployment(label)
        import datetime as dt
        today=dt.date.today()
        with self.assertRaises(ValueError):m.parse_ons_unemployment(self.ons(latest=today.year*12+today.month-1))
    def test_ons_failure_falls_back_to_fred(self):
        def fail(url,accept='text/csv'): raise ValueError('blocked')
        with patch.object(m,'download',side_effect=fail):
            self.assertEqual(m.ons_direct(),{})
    def test_ons_success_and_second_url(self):
        calls=[]
        def fake(url,accept='text/csv'):
            calls.append(url)
            if 'api.beta.ons.gov.uk' in url: raise ValueError('beta down')
            if 'ons.gov.uk' in url: return json.dumps(self.ons())
            raise ValueError('other provider not under test')
        with patch.object(m,'download',side_effect=fake):
            series=m.ons_direct()[('GBP','unemployment')]
        self.assertEqual(series['seriesId'],'MGSX');self.assertEqual(series['status'],'ok')
        self.assertEqual(series['source'],'Office for National Statistics')
        self.assertTrue(series['retrievalUrl'].startswith('https://www.ons.gov.uk/'))
        self.assertIn('periodEnd',series['points'][-1])
    def test_freshness_uses_completed_observation_period(self):
        from datetime import date
        q2 = [{'date':'2026-04-01','value':1.0}]
        self.assertEqual(m.freshness(q2,'Quarterly',date(2026,12,7)),'ok')
        self.assertEqual(m.freshness(q2,'Quarterly',date(2027,2,1)),'stale')
        self.assertEqual(m.freshness(q2,'Quarterly',date(2026,6,1)),'stale')
        self.assertEqual(m.freshness([{'date':'2026-08-01','value':5.0,'periodEnd':'2026-09-30'}],'Monthly',date(2026,12,7)),'ok')

    def test_stale_source_not_success(self):
        self.assertEqual(m.freshness([{'date':'2021-01-01','value':2}],'Monthly'),'stale')
if __name__=='__main__':unittest.main()
