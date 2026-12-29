export const lessons = [
  {
    "slug": "forex-fundamental-analysis",
    "title": "Forex Fundamental Analysis: A Two-Country Checklist",
    "description": "Compare interest rates, inflation, unemployment and GDP for a currency pair. Learn how to check release dates, distinguish growth measures and avoid misleading comparisons.",
    "sections": [
      {
        "heading": "Start with both sides of the currency pair",
        "paragraphs": [
          "Forex fundamental analysis examines the economic and policy conditions behind a currency. For a pair such as AUD/CHF, analyse Australia and Switzerland together: AUD is the base currency and CHF is the quote currency. A rise in AUD/CHF means one Australian dollar buys more Swiss francs. A positive Australian release alone does not establish which currency will outperform.",
          "Use a repeatable sequence: identify each central bank’s benchmark, compare inflation trends, check labour-market conditions, then compare real economic growth. Record the observation period and publication date for every figure. Distinguish what the data shows from what you think policymakers or markets might do next."
        ]
      },
      {
        "heading": "1. Compare policy rates and their definitions",
        "paragraphs": [
          "An interest-rate differential is the selected base-currency policy rate minus the selected quote-currency policy rate. In a hypothetical example, 4.00% minus 2.50% equals 1.50 percentage points, or 150 basis points. Reversing the pair reverses the sign.",
          "The underlying benchmarks are not always identical: one bank may publish a target range while another publishes a single deposit rate or cash-rate target. Read the definition before comparing. The current differential is not your broker’s swap rate, and it does not reveal the future path of either policy rate."
        ]
      },
      {
        "heading": "2. Read inflation as a trend, with the right period",
        "paragraphs": [
          "Headline CPI measures changes in a consumer price basket. A year-on-year reading compares prices with the same period a year earlier; a month-on-month reading compares adjacent months. Do not plot those two growth measures together as though they mean the same thing. Euro-area HICP also differs in coverage from national CPI measures.",
          "For example, inflation falling from 4% to 3% means prices are rising more slowly relative to a year earlier. It does not mean the overall price level fell. A change may reflect current prices, a change in the comparison period a year earlier, or both. Keep quarterly readings quarterly and check whether a series has been discontinued or rebased."
        ]
      },
      {
        "heading": "3. Check unemployment without mixing definitions",
        "paragraphs": [
          "The unemployment rate measures unemployed people as a share of the labour force under a particular statistical definition. It is not the share of the entire population without a job. Survey coverage, age groups and seasonal adjustment can differ across economies.",
          "Compare the latest available period for each country and inspect the direction over several observations. One economy may publish monthly data while another publishes quarterly data. A falling rate can coincide with changes in labour-force participation, so it is not a complete description of labour-market strength."
        ]
      },
      {
        "heading": "4. Compare real GDP growth on the same basis",
        "paragraphs": [
          "Real GDP adjusts economic output for price changes. For a cross-country growth comparison, distinguish quarter-on-quarter growth, year-on-year growth and annualised quarterly growth. A 0.5% quarterly increase is approximately 2.02% at an annualised pace: (1.005 to the fourth power minus 1) multiplied by 100. These describe the same hypothetical quarter using different conventions.",
          "Trade90’s comparison charts label quarterly growth without annualising it. Read the source notes for revisions and changes in geographical composition. Comparing a large economy’s GDP in dollars with a small economy’s GDP in dollars answers a different question from comparing their growth rates."
        ]
      },
      {
        "heading": "5. Separate the release from the market reaction",
        "paragraphs": [
          "The observation period, release date and retrieval date answer different questions. “August CPI” describes August prices; it may be released in September and downloaded later. A fresh download timestamp does not make an old observation current.",
          "Actual-versus-consensus surprises require a separately sourced consensus estimate. Historical charts alone cannot establish whether a release beat expectations, how traders were positioned or what is priced into interest-rate markets. Do not label a currency bullish or bearish solely because one chart rose or fell."
        ]
      },
      {
        "heading": "Turn the comparison into a research note",
        "paragraphs": [
          "Write a short note with four parts: the relative economic picture, the dated evidence supporting it, the next releases that could change it, and the information you still lack. For AUD/CHF, keep both the RBA and SNB policy context visible alongside both countries’ inflation, unemployment and GDP observations.",
          "Then keep risk sizing separate from the research view. A position-size calculation needs account currency, stop distance, contract size and conversion assumptions. The calculation is only as reliable as those inputs; neither a macroeconomic view nor a stop order guarantees an execution price or a profitable outcome."
        ]
      }
    ],
    "sources": [
      {
        "name": "OECD consumer prices methodology and data",
        "url": "https://data-explorer.oecd.org/vis?df[ag]=OECD.SDD.TPS&df[id]=DSD_PRICES@DF_PRICES_ALL"
      },
      {
        "name": "OECD real gross domestic product",
        "url": "https://www.oecd.org/en/data/indicators/real-gross-domestic-product-gdp.html"
      },
      {
        "name": "OECD Employment Database",
        "url": "https://www.oecd.org/en/data/datasets/oecd-employment-database.html"
      },
      {
        "name": "Federal Reserve monetary policy",
        "url": "https://www.federalreserve.gov/monetarypolicy.htm"
      }
    ],
    "updated": "2026-11-06",
    "answer": "Forex fundamental analysis compares the economic and policy conditions on both sides of a currency pair. Begin with benchmark rates, then check dated inflation, employment and growth evidence before forming a conditional view.",
    "relatedPairs": [
      "eur-usd",
      "aud-usd"
    ],
    "related": [
      "what-is-interest-rate-divergence",
      "central-bank-policy-divergence-checklist",
      "cpi-inflation-forex",
      "nfp-nonfarm-payrolls-forex",
      "terms-of-trade-australian-dollar",
      "pmi-purchasing-managers-index-forex"
    ]
  },
  {
    "slug": "what-is-interest-rate-divergence",
    "title": "What Is Interest Rate Divergence in Forex?",
    "description": "Learn how traders compare central-bank policy rates, calculate spreads and avoid mistaking a high-rate currency for a guaranteed profitable trade.",
    "sections": [
      {
        "heading": "What does rate divergence mean?",
        "paragraphs": [
          "Interest rate divergence refers to a difference between the monetary-policy rates set by two central banks. If one central bank sets a higher policy rate than another, its currency has a higher nominal policy-rate benchmark.",
          "Central banks choose different policy benchmarks, so a simple comparison is a useful macroeconomic reference rather than an exact estimate of investable yields."
        ]
      },
      {
        "heading": "How do you calculate a rate gap?",
        "paragraphs": [
          "Subtract the quote currency's policy rate from the base currency's policy rate. Multiply the result in percentage points by 100 to express it in basis points.",
          "For example, if the base benchmark is 4.00% and the quote benchmark is 2.50%, the signed difference is +150 basis points. If the quote has the higher rate instead, the signed result is negative. Trade90 ranks pairs by the absolute size of the gap while preserving the base-minus-quote sign."
        ]
      },
      {
        "heading": "Why does the difference matter?",
        "paragraphs": [
          "Relative interest rates can affect funding costs, investor allocations and the incentives behind some currency carry strategies. Currency prices, however, respond to expectations about future policy, inflation, growth and risk appetite as well as current rates.",
          "A gap can remain unchanged for weeks between policy decisions even while the market's view of future rates changes substantially. That is why current gaps and expected gaps should be analyzed separately."
        ]
      },
      {
        "heading": "What the gap does not tell you",
        "paragraphs": [
          "It is not a broker's overnight swap rate. Funding spreads, margin, roll conventions and product terms affect realized financing charges. It also is not a forward FX quote or a probability that a currency will rise.",
          "A large positive gap may be offset by an adverse exchange-rate move. Use the rate comparison as context, not an automatic buy or sell signal."
        ]
      },
      {
        "heading": "What is a signed interest rate gap in forex?",
        "paragraphs": [
          "A signed gap preserves currency order: base policy rate minus quote policy rate. A negative EUR/USD gap means the US benchmark exceeds the euro-area benchmark; it does not by itself forecast a fall in EUR/USD.",
          "For a hypothetical change from −150 to −100 basis points, the signed spread rises by 50 basis points while the absolute gap narrows by 50. Record both the sign and the absolute magnitude when describing divergence."
        ]
      }
    ],
    "sources": [
      {
        "name": "Federal Reserve monetary policy",
        "url": "https://www.federalreserve.gov/monetarypolicy.htm"
      },
      {
        "name": "ECB key interest rates",
        "url": "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html"
      }
    ],
    "updated": "2026-11-06",
    "answer": "An interest rate differential is the base currency’s selected policy rate minus the quote currency’s rate. Divergence describes a difference or separation in policy paths; the signed spread and the absolute gap must be distinguished.",
    "relatedPairs": [
      "eur-usd",
      "aud-usd"
    ],
    "related": [
      "central-bank-policy-divergence-checklist",
      "oil-prices-canadian-dollar-usd-cad"
    ]
  },
  {
    "slug": "expected-rate-gaps",
    "title": "Policy Scenarios vs Market-Implied Interest Rate Expectations",
    "description": "Distinguish published policy rates, conditional macro scenarios and market-implied pricing. Understand what Trade90’s 90-day outlook measures.",
    "sections": [
      {
        "heading": "Current policy is not the whole story",
        "paragraphs": [
          "Today's official rate gap uses two already-announced central-bank benchmarks. The expected gap asks what those two benchmarks may be at a future horizon, based on appropriate market pricing rather than unsupported predictions.",
          "The distinction matters because exchange rates often adjust to new information about future decisions long before any central bank changes its policy rate."
        ]
      },
      {
        "heading": "Where do market expectations come from?",
        "paragraphs": [
          "Market participants trade instruments whose prices are linked to future short-term interest rates, including overnight-indexed swaps and certain short-term interest-rate futures. Those prices may be transformed into an implied forward rate path using instrument-specific conventions.",
          "That is not identical to a published central-bank forecast. A market-implied path can also contain term premiums, liquidity effects, convexity and other technical factors."
        ]
      },
      {
        "heading": "Calculating a projected divergence",
        "paragraphs": [
          "First estimate both central banks' comparable policy-rate levels for a shared horizon and observation time. Then calculate the signed base-minus-quote difference and compare it with the current signed policy-rate spread.",
          "For example, a hypothetical +150 bp gap that moves to +100 bp is narrowing by 50 bp. If a gap crosses zero, the leadership of the higher-rate currency reverses. A projected widening or narrowing is not by itself a currency price forecast.",
          "Always state whether widening refers to the absolute distance between rates or a rise in the signed base-minus-quote spread. For a negative gap, these move in opposite directions."
        ]
      },
      {
        "heading": "What does Trade90’s 90-day outlook measure?",
        "paragraphs": [
          "Trade90 uses macroeconomic observations and central-bank evidence to form conditional 90-day widening, narrowing or uncertain assessments. It does not publish a market-implied forward-rate assessment or require a licensed forward-pricing feed for this model.",
          "A macro score is neither an implied policy rate nor a probability of a rate decision. Check the evidence tier, dated inputs and counterevidence on each pair page. Missing or contradictory evidence can justify an uncertain result; it is not a reason to invent a directional forecast."
        ]
      }
    ],
    "sources": [
      {
        "name": "New York Fed reference rates",
        "url": "https://www.newyorkfed.org/markets/reference-rates"
      },
      {
        "name": "CME Group interest rates education",
        "url": "https://www.cmegroup.com/education.html"
      }
    ],
    "updated": "2026-11-06",
    "answer": "A published rate gap measures existing policy benchmarks. A macro scenario is conditional research based on economic and central-bank evidence; a market-implied rate path is a separate calculation from financial-market instruments.",
    "relatedPairs": [
      "eur-usd",
      "aud-usd"
    ],
    "related": [
      "what-is-interest-rate-divergence",
      "central-bank-policy-divergence-checklist"
    ]
  },
  {
    "slug": "high-interest-rates-currency-strength",
    "title": "Do Higher Interest Rates Mean a Stronger Currency?",
    "description": "Understand why a higher policy rate does not guarantee exchange-rate appreciation, and distinguish monetary-policy comparisons from realized carry returns.",
    "sections": [
      {
        "heading": "Higher rates are not a guaranteed buy signal",
        "paragraphs": [
          "A higher interest rate may attract capital, but the effect on currencies depends on why rates are high and how the outlook differs from market expectations. Inflation, political risks, economic activity and risk appetite all matter.",
          "If an expected rate increase is already priced, the announcement itself may not strengthen the currency. Surprises relative to expectations frequently matter more than the rate level alone."
        ]
      },
      {
        "heading": "Nominal rate spreads versus real returns",
        "paragraphs": [
          "The difference between two policy rates is only a nominal benchmark. Inflation differences influence real purchasing power, while transaction costs, derivatives pricing, rollover fees and exchange-rate moves influence an investor's actual returns.",
          "Holding a higher-yielding currency against a lower-yielding currency can lose money when the higher-yielding currency depreciates. Leveraged trades can amplify both gains and losses."
        ]
      },
      {
        "heading": "Rate convergence and rate divergence",
        "paragraphs": [
          "When a previously higher-rate central bank is expected to cut while the other is expected to hold or hike, the future gap can narrow even before the official gap changes.",
          "A trader can use that shifting outlook to structure research questions: which decisions are expected, what new data could change them, and has the exchange rate already adjusted? It still does not determine a suitable entry, stop or direction."
        ]
      },
      {
        "heading": "Use policy gaps as context",
        "paragraphs": [
          "Start with the current rates, examine expected changes from verifiable market prices, check the latest bank communications and identify relevant data releases. Then assess whether the resulting uncertainty fits your risk limits.",
          "Trade90 is intended to make those comparisons transparent. It does not certify trade profitability or provide investment advice."
        ]
      }
    ],
    "sources": [
      {
        "name": "BIS research and publications",
        "url": "https://www.bis.org/publications/research"
      },
      {
        "name": "Bank of England: interest rates",
        "url": "https://www.bankofengland.co.uk/monetary-policy/the-interest-rate-bank-rate"
      }
    ],
    "updated": "2026-11-06",
    "answer": "No. A higher policy rate does not guarantee a stronger currency or a profitable carry trade. Exchange-rate changes, expectations, inflation, risk and financing costs can outweigh the nominal rate advantage.",
    "relatedPairs": [
      "eur-usd",
      "aud-usd"
    ],
    "related": [
      "what-is-interest-rate-divergence",
      "central-bank-policy-divergence-checklist"
    ]
  },
  {
    "slug": "central-bank-policy-divergence-checklist",
    "title": "Central Bank Policy Divergence: A Research Checklist",
    "description": "A repeatable framework for comparing policy decisions, macro evidence and competing scenarios across a forex pair.",
    "sections": [
      {
        "heading": "How do you analyse central bank policy divergence?",
        "paragraphs": [
          "Compare the two banks’ current benchmarks, the dated evidence that might change each policy stance, and the next decisions that could test your view. Separate a conditional research scenario from a trade entry or a market-implied forecast.",
          "The aim is a note you can revise when evidence changes. Start with a single pair and a shared horizon, rather than selecting whichever indicator supports a preferred direction."
        ]
      },
      {
        "heading": "1. Record the starting gap",
        "paragraphs": [
          "Write down the base and quote currencies, benchmark definitions and effective dates. Calculate the signed gap and its absolute size before describing a possible widening or narrowing.",
          "Hypothetical EUR/CAD example: EUR at 3.00% and CAD at 2.50% gives +50 basis points. If EUR falls to 2.75% while CAD stays unchanged, the gap becomes +25 basis points. This is a scenario calculation, not a forecast or a statement of current rates."
        ]
      },
      {
        "heading": "2. Build two evidence columns",
        "paragraphs": [
          "For each economy, record the latest inflation, employment and growth observations alongside the central bank’s own statement. Keep release dates separate from observation periods so an old quarter is not mistaken for fresh news.",
          "Use equivalent measures where possible. If data frequency or definitions differ, state the limitation. Include a contrary observation: for example, easing inflation may support a lower-rate scenario while resilient employment argues against rapid easing."
        ]
      },
      {
        "heading": "3. Define what would change your view",
        "paragraphs": [
          "Specify the next evidence that could strengthen or invalidate the scenario. “Narrowing if base-country inflation eases and the quote bank maintains its stance” is testable; “the pair must rise” is not a policy research conclusion.",
          "A decision can leave rates unchanged but alter the stated conditions for future action. Compare the new statement with its predecessor before describing a shift. Do not turn an automated source check into a claim of expert review."
        ]
      },
      {
        "heading": "4. Keep a decision log",
        "paragraphs": [
          "Save the initial gap, supporting evidence, counterevidence, next release and revision date. After the release, record what actually changed and whether the original scenario still applies.",
          "A useful note has five fields: question; dated evidence; conditional conclusion; invalidation condition; next check. The 28-pair dashboard helps locate comparisons; the pair page provides the detail needed to write this note."
        ]
      },
      {
        "heading": "Can this become a trading strategy?",
        "paragraphs": [
          "A policy hypothesis alone is not a complete trading strategy. Entry, exit, sizing, execution costs and an independently tested risk process are separate requirements.",
          "Unexpected events and exchange-rate moves can overwhelm a rate advantage. Evaluate a strategy across different conditions before attributing any result to the policy gap alone."
        ]
      }
    ],
    "sources": [
      {
        "name": "Federal Reserve monetary policy and FOMC publications",
        "url": "https://www.federalreserve.gov/monetarypolicy.htm"
      },
      {
        "name": "ECB monetary policy strategy",
        "url": "https://www.ecb.europa.eu/mopo/strategy/html/index.en.html"
      }
    ],
    "relatedPairs": [
      "eur-cad",
      "gbp-jpy"
    ],
    "related": [
      "what-is-interest-rate-divergence",
      "forex-fundamental-analysis",
      "expected-rate-gaps"
    ],
    "updated": "2026-11-06",
    "answer": "Compare the two banks’ current benchmarks, the dated evidence that might change each policy stance, and the next decisions that could test your view. Separate a conditional research scenario from a trade entry or a market-implied forecast."
  },
  {
    "slug": "yield-curves-and-currency-trends",
    "title": "Yield Curves and Currency Trends: What to Compare",
    "description": "Learn the difference between a yield-curve slope and a cross-country yield differential, with worked examples and limits for FX research.",
    "sections": [
      {
        "heading": "Can yield curves predict currency trends?",
        "paragraphs": [
          "A yield curve summarises government bond yields across maturities. Its shape can inform research about financing conditions, but it is not a standalone currency-direction signal.",
          "For FX, distinguish a slope within one economy from a yield difference between two economies. The policy-rate gap is a third measure: it compares central-bank benchmarks rather than bond yields."
        ]
      },
      {
        "heading": "How do you calculate a curve slope?",
        "paragraphs": [
          "A 10-year minus 2-year slope subtracts the 2-year yield from the 10-year yield in the same economy. Hypothetical yields of 4.10% and 4.40% produce −0.30 percentage points, or −30 basis points.",
          "Use the same observation date and a consistent series definition. A missing maturity is unavailable, not zero. Record whether yields are fitted estimates or observations from specific bonds."
        ]
      },
      {
        "heading": "How does a cross-country differential differ?",
        "paragraphs": [
          "A cross-country differential compares matching maturities across economies. If hypothetical US and Japanese 2-year yields are 4.00% and 1.00%, the US-minus-Japan differential is +300 basis points.",
          "A USD/JPY policy gap, a 2-year yield differential and the US curve slope answer different questions. Avoid substituting one for another or combining observations from different dates without a visible qualification."
        ]
      },
      {
        "heading": "Why can the curve steepen for different reasons?",
        "paragraphs": [
          "A curve steepens when the long-minus-short spread increases. This may happen because short yields fall, long yields rise, or both change at different speeds.",
          "Hypothetical example A: the 2-year falls from 4.40% to 4.00% while the 10-year stays at 4.10%; the slope moves from −30 to +10 basis points. Example B: the 10-year rises to 4.50% while the 2-year stays at 4.40%; the slope also becomes +10. The same final slope hides different underlying moves."
        ]
      },
      {
        "heading": "How should you use the comparison?",
        "paragraphs": [
          "Check each maturity’s change, the observation date and the matching policy commentary before forming a currency hypothesis. Bond yields reflect more than an expected policy path, including compensation for holding longer maturities.",
          "Write the explanation as a hypothesis to investigate, not proof of causality. In Trade90, consult Yield Curve Intelligence for available dated curves, then return to the pair’s policy and macro evidence. Never read an unavailable series as a neutral signal."
        ]
      }
    ],
    "sources": [
      {
        "name": "RBA: Bonds and the yield curve",
        "url": "https://www.rba.gov.au/education/resources/explainers/bonds-and-the-yield-curve.html"
      }
    ],
    "relatedPairs": [
      "usd-jpy",
      "gbp-jpy"
    ],
    "related": [
      "expected-rate-gaps",
      "central-bank-policy-divergence-checklist"
    ],
    "updated": "2026-11-06",
    "answer": "A yield curve summarises government bond yields across maturities. Its shape can inform research about financing conditions, but it is not a standalone currency-direction signal."
  },
  {
    "slug": "fed-vs-ecb-policy-divergence",
    "title": "Fed vs ECB Policy Stance: How to Research EUR/USD",
    "description": "Compare Fed and ECB benchmarks, calculate the signed EUR/USD rate gap and build conditional policy scenarios without confusing them with currency forecasts.",
    "sections": [
      {
        "heading": "How do you compare the Fed and ECB?",
        "paragraphs": [
          "Compare their selected policy benchmarks and effective dates, then examine each bank’s policy statement and economic evidence. For EUR/USD, subtract the US benchmark from the euro-area benchmark because EUR is the base currency.",
          "Use the EUR/USD research page for the latest recorded rates and their sources. This guide uses hypothetical numbers so its examples are not mistaken for a current policy decision."
        ]
      },
      {
        "heading": "Which policy rates belong in the calculation?",
        "paragraphs": [
          "The Fed publishes a target range for the federal funds rate; Trade90 uses its midpoint for the comparison. The ECB publishes several key rates; the selected euro-area benchmark on Trade90 is the deposit facility rate.",
          "These are different instruments, so the result is a transparent comparison convention rather than an investable yield. A comparison should show the original range and benchmark labels as well as the calculated spread."
        ]
      },
      {
        "heading": "Worked example: EUR/USD versus USD/EUR",
        "paragraphs": [
          "With a hypothetical ECB deposit rate of 2.50% and a Fed range of 3.75%–4.00%, the Fed midpoint is 3.875%. EUR/USD’s signed gap is (2.50 − 3.875) × 100 = −137.5 basis points.",
          "Reversing currency order gives +137.5 basis points for USD/EUR. The absolute distance remains 137.5 basis points. A headline about a USD–EUR gap must identify its convention before it can be compared with an EUR/USD page."
        ]
      },
      {
        "heading": "Compare policy objectives and evidence",
        "paragraphs": [
          "The Fed’s policy framework includes employment and price stability objectives, while the ECB aims for 2% inflation over the medium term. Read each bank’s own framework rather than assuming identical responses to a single inflation number.",
          "Build a dated comparison of inflation, labour-market conditions and growth. Identify which observation is new since each bank’s last meeting and whether the bank itself changed its assessment."
        ]
      },
      {
        "heading": "What would narrowing look like?",
        "paragraphs": [
          "In the hypothetical example above, a 25-basis-point Fed cut with the ECB unchanged would move EUR/USD’s gap from −137.5 to −112.5 basis points. The signed spread rises while its absolute size narrows.",
          "An ECB cut of the same size with the Fed unchanged would instead move the gap to −162.5 basis points, widening the absolute difference. Neither calculation establishes how much of the decision was anticipated or which way EUR/USD will move."
        ]
      },
      {
        "heading": "What should your next research step be?",
        "paragraphs": [
          "Open both banks’ latest source publications and note the next scheduled decisions. Separate a confirmed rate action, a conditional macro scenario and an unknown market expectation in your notes.",
          "The EUR/USD pair page connects those observations. Use the wider 28-pair dashboard to compare alternatives, while keeping evidence quality and missing inputs visible."
        ]
      }
    ],
    "sources": [
      {
        "name": "Federal Reserve monetary policy and FOMC publications",
        "url": "https://www.federalreserve.gov/monetarypolicy.htm"
      },
      {
        "name": "ECB monetary policy strategy",
        "url": "https://www.ecb.europa.eu/mopo/strategy/html/index.en.html"
      },
      {
        "name": "ECB key interest rates",
        "url": "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html"
      }
    ],
    "relatedPairs": [
      "eur-usd"
    ],
    "related": [
      "what-is-interest-rate-divergence",
      "expected-rate-gaps",
      "forex-fundamental-analysis"
    ],
    "updated": "2026-11-06",
    "answer": "Compare their selected policy benchmarks and effective dates, then examine each bank’s policy statement and economic evidence. For EUR/USD, subtract the US benchmark from the euro-area benchmark because EUR is the base currency."
  },
  {
    "slug": "forex-carry-trade-explained",
    "title": "What Is a Carry Trade in Forex? Returns, Risks and Rate Gaps",
    "description": "A carry trade earns the interest-rate gap between two currencies but carries exchange-rate risk. Learn how carry works, what swap rates change and why carry trades unwind.",
    "answer": "A forex carry trade means holding a higher-interest-rate currency funded by a lower-interest-rate currency to earn the rate gap. The interest is small and steady; the exchange-rate risk is large and sudden, so a carry trade can lose far more from a currency move than it earns in interest.",
    "sections": [
      {
        "heading": "What is a carry trade in forex?",
        "paragraphs": [
          "A carry trade is a position that is long a currency with a higher interest rate and short a currency with a lower interest rate. The trader aims to collect the difference between the two rates for as long as the position is held. The low-rate currency is called the funding currency and the high-rate currency is called the target or investment currency.",
          "In a hypothetical example, if one currency has a policy rate of 4.00% and another has a policy rate of 0.50%, the policy-rate gap is 3.50 percentage points, or 350 basis points. That gap is the starting point for carry, not the amount a retail trader actually receives."
        ]
      },
      {
        "heading": "How the return on a carry trade is built",
        "paragraphs": [
          "The total return has two parts: the interest earned from the rate gap and the change in the exchange rate. The interest part accrues slowly, day by day. The exchange-rate part can move by more in a single session than the interest earns in several months.",
          "With leverage, both parts are multiplied. A position leveraged ten times earns ten times the interest on the trader’s own capital, but a 2% adverse currency move becomes a 20% loss on that capital. Carry is therefore a risk-taking strategy that is paid a small premium, not a low-risk income stream."
        ]
      },
      {
        "heading": "Why retail carry is smaller than the policy-rate gap",
        "paragraphs": [
          "Retail forex positions held overnight are charged or credited a swap, also called rollover. Swap rates are derived from short-term money-market rates and forward pricing, and brokers add their own markup. The credit on the long high-rate side is usually smaller than the headline policy-rate gap, and the charge on the opposite side is usually larger.",
          "It is possible for both the long and the short swap on a pair to be negative. Always read the broker’s contract specification for the current long and short swap before assuming a position earns interest. Because spot forex settles two business days after the trade, many brokers apply a triple rollover midweek to cover the weekend."
        ]
      },
      {
        "heading": "Why do carry trades unwind suddenly?",
        "paragraphs": [
          "Carry trades tend to be crowded: many participants hold the same high-rate currencies against the same funding currencies. When risk appetite falls, or when the funding-currency central bank signals higher rates, traders close positions at the same time. The high-rate currency falls and the funding currency rises, which forces further closures.",
          "The pattern is often described as gains that build gradually and losses that arrive quickly. A period of low volatility can make carry look safe until the unwind begins, which is why position size and a defined exit matter more in carry than the size of the rate gap."
        ]
      },
      {
        "heading": "Does a wider interest-rate gap make a carry trade safer?",
        "paragraphs": [
          "No. A wider gap increases the interest earned, but it does not reduce exchange-rate risk. Very high interest rates frequently exist because inflation is high or because investors demand compensation for currency or political risk. Economic theory, through uncovered interest parity, suggests that a higher-rate currency should on average depreciate by enough to offset its rate advantage. In practice that relationship is unreliable over short periods, which is why carry sometimes pays and sometimes fails badly.",
          "What matters for the future of a carry trade is how the gap is expected to change. A gap that is narrowing because the high-rate central bank is cutting, or because the funding-currency central bank is tightening, removes the reason for holding the position."
        ]
      },
      {
        "heading": "A research checklist before considering carry",
        "paragraphs": [
          "Identify the policy benchmark and its effective date for both currencies. Calculate the signed gap in basis points. Check whether each central bank’s recent guidance points towards a wider or narrower gap. Compare inflation in both economies, because a high nominal rate with higher inflation may offer no real advantage. Finally, read your broker’s actual long and short swap, your margin requirement and the pair’s recent daily range.",
          "TRADE90 publishes the policy-rate gap and a conditional 90-day policy outlook for 28 pairs. These are research inputs. They are not swap quotes, forecasts of exchange rates or recommendations to hold a position."
        ]
      }
    ],
    "sources": [
      {
        "name": "BIS research and publications",
        "url": "https://www.bis.org/publications/research"
      },
      {
        "name": "New York Fed reference rates",
        "url": "https://www.newyorkfed.org/markets/reference-rates"
      },
      {
        "name": "Federal Reserve monetary policy and FOMC publications",
        "url": "https://www.federalreserve.gov/monetarypolicy.htm"
      },
      {
        "name": "ECB key interest rates",
        "url": "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html"
      }
    ],
    "relatedPairs": [
      "aud-jpy",
      "nzd-jpy",
      "usd-jpy",
      "usd-chf"
    ],
    "related": [
      "what-is-interest-rate-divergence",
      "high-interest-rates-currency-strength",
      "forex-swap-rates-vs-central-bank-rates"
    ],
    "updated": "2026-11-13"
  },
  {
    "slug": "how-interest-rates-affect-forex",
    "title": "How Do Interest Rates Affect Forex? A Trader’s Guide",
    "description": "Interest rates move currencies mainly through expectations. Learn the mechanism, why priced-in decisions can disappoint and which rate measures forex traders compare.",
    "answer": "Interest rates affect forex because they change the return on holding a currency. Markets move mainly when the expected path of rates changes, not when an already-expected decision is announced. A rate rise that was fully anticipated can leave a currency unchanged or even weaker.",
    "sections": [
      {
        "heading": "How do interest rates affect exchange rates?",
        "paragraphs": [
          "A currency’s interest rate is the return available on short-term deposits and bonds in that currency. When a country’s rates rise relative to another’s, assets in that currency become more attractive to hold, which can increase demand for the currency. When its rates fall relative to another’s, the opposite pressure applies.",
          "The important word is relative. A forex pair always compares two economies, so a central bank raising rates does not automatically strengthen its currency if the other central bank is raising rates faster."
        ]
      },
      {
        "heading": "Expectations matter more than the decision",
        "paragraphs": [
          "Exchange rates respond to new information. Traders and investors form a view of each central bank’s future rate path well before a meeting, and that view is reflected in prices. If a central bank delivers exactly what was expected, there is little new information and the reaction is often small.",
          "The largest moves usually follow a surprise: a decision that differs from expectations, or guidance that changes how many further rises or cuts are expected. This is why a currency can fall after a rate increase when the accompanying statement suggests the increases are finished."
        ]
      },
      {
        "heading": "Policy rates, market rates and bond yields",
        "paragraphs": [
          "The policy rate is the benchmark a central bank sets or targets, such as the federal funds target range or the ECB deposit facility rate. Market rates, including overnight reference rates and interest-rate futures, show where traders expect policy to go. Government bond yields reflect expected policy over longer periods plus compensation for risk.",
          "Forex traders commonly compare two-year government yields between two economies because that maturity is sensitive to the expected policy path over the next couple of years. The current policy-rate gap describes today; yield gaps describe what the market expects."
        ]
      },
      {
        "heading": "Why inflation changes the picture",
        "paragraphs": [
          "A nominal interest rate does not show how much purchasing power a holder gains. If a currency pays 5% while its inflation runs at 6%, the real return is negative. Central banks also raise rates because inflation is high, so a high rate can be a sign of a problem as well as an attraction.",
          "Comparing rates alongside inflation, unemployment and growth gives a more complete view of whether a central bank is likely to tighten, hold or ease from here."
        ]
      },
      {
        "heading": "Why can a currency fall after a rate hike?",
        "paragraphs": [
          "There are three common reasons. First, the increase was already priced in, so traders who bought in anticipation take profit. Second, the statement or press conference signalled fewer future increases than expected, sometimes called a dovish hike. Third, the increase raised concern about economic growth or financial stability, reducing demand for the currency’s assets.",
          "The reverse also happens: a currency can rise after a cut if the central bank signals that the cut is not the start of a longer easing cycle."
        ]
      },
      {
        "heading": "Is the interest-rate differential enough to predict a currency?",
        "paragraphs": [
          "No. The differential is one input. Trade flows, government finances, political events, commodity prices and global risk appetite also move exchange rates, and they can dominate for long periods. Safe-haven currencies can strengthen during market stress even when their interest rates are low.",
          "Use the differential to frame research questions: is the gap widening or narrowing, why, and is that change already expected? TRADE90’s pair pages show the current policy-rate gap and the evidence for each central bank so the two sides can be compared on the same basis."
        ]
      }
    ],
    "sources": [
      {
        "name": "Federal Reserve monetary policy and FOMC publications",
        "url": "https://www.federalreserve.gov/monetarypolicy.htm"
      },
      {
        "name": "ECB monetary policy strategy",
        "url": "https://www.ecb.europa.eu/mopo/strategy/html/index.en.html"
      },
      {
        "name": "Bank of England: interest rates",
        "url": "https://www.bankofengland.co.uk/monetary-policy/the-interest-rate-bank-rate"
      },
      {
        "name": "RBA education explainers",
        "url": "https://www.rba.gov.au/education/resources/explainers/"
      },
      {
        "name": "BIS research and publications",
        "url": "https://www.bis.org/publications/research"
      }
    ],
    "relatedPairs": [
      "eur-usd",
      "gbp-usd",
      "usd-jpy",
      "aud-usd"
    ],
    "related": [
      "high-interest-rates-currency-strength",
      "what-is-interest-rate-divergence",
      "real-interest-rates-forex",
      "hawkish-vs-dovish-central-banks"
    ],
    "updated": "2026-11-13"
  },
  {
    "slug": "forex-swap-rates-vs-central-bank-rates",
    "title": "Forex Swap Rates vs Central Bank Rates: Why Your Rollover Differs",
    "description": "Broker swap (rollover) rates are not the central bank rate gap. Learn how swaps are calculated, why both sides can be negative and what triple-swap day means.",
    "answer": "A forex swap, or rollover, is the daily interest adjustment on a position held overnight. It is based on short-term market rates for the two currencies plus your broker’s markup, not directly on central bank policy rates. That is why your swap is usually less favourable than the policy-rate gap and can be negative in both directions.",
    "sections": [
      {
        "heading": "What is a swap rate in forex?",
        "paragraphs": [
          "When a spot forex position is held past the broker’s daily cut-off, it is rolled to the next value date. The rollover involves an interest adjustment: in principle you earn interest on the currency you are long and pay interest on the currency you are short. The net amount credited to or debited from the account is the swap.",
          "Brokers quote swaps per lot, in points or in account currency, with a separate value for long and short positions. The values change as market interest rates change and can be revised at any time."
        ]
      },
      {
        "heading": "How swap rates are derived",
        "paragraphs": [
          "Wholesale rollover pricing comes from the forward market, where the cost of moving a position by one day is expressed in forward points. Those points reflect the difference between short-term money-market rates in the two currencies, which usually sit close to, but not exactly at, the central bank policy rates.",
          "A retail broker then applies its own adjustment. The result is that the credit on the favourable side is reduced and the charge on the unfavourable side is increased. Two brokers can quote noticeably different swaps on the same pair on the same day."
        ]
      },
      {
        "heading": "Why is my swap negative on both long and short?",
        "paragraphs": [
          "When the interest-rate gap between two currencies is small, the broker’s markup can be larger than the gap itself. The favourable side then becomes a charge as well, so both long and short positions pay. This is common on pairs where the two policy rates are close together.",
          "It also happens on instruments where the broker applies a financing charge on the full position value regardless of direction. The contract specification is the only reliable place to check."
        ]
      },
      {
        "heading": "Triple-swap day and holidays",
        "paragraphs": [
          "Spot forex normally settles two business days after the trade date. A position rolled on Wednesday moves its value date from Friday to Monday, which covers three calendar days, so many brokers apply three days of swap on Wednesday. Some instruments and some brokers use a different day.",
          "Public holidays in either currency’s home market can add further days to a single rollover. A position that looks inexpensive to hold on a normal night can cost several times more around holidays."
        ]
      },
      {
        "heading": "Policy rate, market rate and swap compared",
        "paragraphs": [
          "The policy rate is set or targeted by the central bank and changes only at policy decisions. Short-term market rates are set by trading and move daily with expectations. The broker swap is a retail price built on market rates with a markup. Each step moves further from the published central bank figure.",
          "TRADE90 publishes policy-rate gaps because they are official, dated and comparable across 28 pairs. They show the direction and approximate size of the interest advantage between two currencies. They do not tell you what your broker will credit or charge."
        ]
      },
      {
        "heading": "Can I estimate my swap from the policy-rate gap?",
        "paragraphs": [
          "Only roughly. The sign of the policy-rate gap usually indicates which direction is more likely to earn a credit, and a wider gap usually means a larger credit on that side. The exact amount depends on market rates, the broker’s markup, the position size and the number of days in the rollover.",
          "Before holding a position for more than a few days, check the current long and short swap in your trading platform and multiply by the number of nights, including the triple-swap day. Islamic or swap-free accounts replace swaps with other fees, which should be compared on the same basis."
        ]
      }
    ],
    "sources": [
      {
        "name": "New York Fed reference rates",
        "url": "https://www.newyorkfed.org/markets/reference-rates"
      },
      {
        "name": "BIS research and publications",
        "url": "https://www.bis.org/publications/research"
      },
      {
        "name": "CME Group interest rates education",
        "url": "https://www.cmegroup.com/education.html"
      },
      {
        "name": "ECB key interest rates",
        "url": "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html"
      }
    ],
    "relatedPairs": [
      "eur-usd",
      "usd-jpy",
      "eur-chf",
      "aud-jpy"
    ],
    "related": [
      "forex-carry-trade-explained",
      "what-is-interest-rate-divergence",
      "basis-points-vs-pips"
    ],
    "updated": "2026-11-13"
  },
  {
    "slug": "hawkish-vs-dovish-central-banks",
    "title": "Hawkish vs Dovish: How to Read Central Bank Language",
    "description": "Hawkish means leaning towards higher rates; dovish means leaning towards lower rates. Learn to read statements, votes and projections without over-interpreting them.",
    "answer": "Hawkish means a central bank is more concerned about inflation and may favor higher interest rates or tighter policy. Dovish means it is more concerned about weak growth or employment and may favor lower rates or easier policy. Neither stance guarantees a currency move: the change relative to market expectations matters.",
    "sections": [
      {
        "heading": "What do hawkish and dovish mean?",
        "paragraphs": [
          "A hawkish stance prioritises bringing inflation down and accepts higher interest rates, or rates staying high for longer, to achieve it. A dovish stance places more weight on supporting economic activity and employment and is more willing to lower rates or delay increases.",
          "The terms describe a direction of lean, not a fixed position. The same policymaker can sound hawkish when inflation is rising and dovish when unemployment is rising. A neutral stance means the bank sees the risks as roughly balanced."
        ]
      },
      {
        "heading": "Where the tone appears",
        "paragraphs": [
          "The policy statement is the first source: compare its wording with the previous statement and note what was added, removed or changed. The press conference then shows how the head of the central bank answers questions about the next move. Minutes, published some weeks later by several banks, reveal how much disagreement there was.",
          "Some banks publish additional signals. The Federal Reserve releases policymakers’ rate projections four times a year, often called the dot plot. The Bank of England publishes how each member of its nine-person committee voted, so a 5–4 decision carries a different message from a 9–0 decision."
        ]
      },
      {
        "heading": "What is a hawkish cut or a dovish hike?",
        "paragraphs": [
          "A hawkish cut is a rate reduction accompanied by guidance that further cuts are unlikely or will be slow. A dovish hike is a rate increase accompanied by guidance that it may be the last. In both cases the guidance pulls in the opposite direction from the decision.",
          "Currencies often respond more to the guidance than to the decision, because the guidance changes the expected path of rates over the following months while the decision itself was usually anticipated."
        ]
      },
      {
        "heading": "Common phrases and what they usually signal",
        "paragraphs": [
          "Phrases such as ‘inflation remains too high’, ‘further tightening may be appropriate’ and ‘higher for longer’ lean hawkish. Phrases such as ‘risks to growth have increased’, ‘policy is restrictive’ and ‘inflation is returning to target’ lean dovish. ‘Data dependent’ and ‘meeting by meeting’ signal that the bank is avoiding a commitment.",
          "Treat these as indications, not rules. The meaning depends on what the same bank said last time. A phrase that sounded hawkish six months ago can be dovish today if it replaces stronger wording."
        ]
      },
      {
        "heading": "Mistakes to avoid when reading central banks",
        "paragraphs": [
          "Do not judge tone from a headline. Read the actual statement and compare it with the previous one. Do not treat one policymaker’s speech as the committee’s view. Do not assume that hawkish means the currency will rise; if markets expected an even more hawkish message, the currency can fall.",
          "Avoid mixing the two sides of a pair. For EUR/USD, a hawkish ECB matters only relative to the Federal Reserve’s stance at the same time."
        ]
      },
      {
        "heading": "How does TRADE90 classify central bank stance?",
        "paragraphs": [
          "TRADE90 records each bank’s latest decision and published guidance with its date and official source, then combines that with inflation, unemployment and growth evidence to describe a conditional policy direction for each currency. When the evidence is incomplete, out of date or mixed, the outlook is shown as uncertain or unavailable instead of being forced into a hawkish or dovish label.",
          "The classification is experimental research based on published information. It is not a prediction of the next decision and it is not a trading signal."
        ]
      },
      {
        "heading": "How can a dovish decision strengthen a currency?",
        "paragraphs": [
          "Suppose traders expect a hypothetical 50-basis-point rate cut, but the central bank cuts only 25 basis points and signals caution about further easing. Although the bank has lowered rates, the outcome is less dovish than expected. The currency may strengthen if investors revise their expected rate path upward relative to the other currency.",
          "This is a hypothetical example, not a forecast. Growth, risk sentiment and positioning can outweigh the policy surprise. Compare both central banks and distinguish the current policy rate from expected future rates."
        ]
      }
    ],
    "sources": [
      {
        "name": "Federal Reserve: FOMC meeting calendars and statements",
        "url": "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
      },
      {
        "name": "ECB monetary policy strategy",
        "url": "https://www.ecb.europa.eu/mopo/strategy/html/index.en.html"
      },
      {
        "name": "Bank of England: interest rates",
        "url": "https://www.bankofengland.co.uk/monetary-policy/the-interest-rate-bank-rate"
      },
      {
        "name": "Federal Reserve monetary policy and FOMC publications",
        "url": "https://www.federalreserve.gov/monetarypolicy.htm"
      }
    ],
    "relatedPairs": [
      "eur-usd",
      "gbp-usd",
      "usd-jpy"
    ],
    "related": [
      "how-to-prepare-for-central-bank-rate-decisions",
      "central-bank-policy-divergence-checklist",
      "fed-vs-ecb-policy-divergence",
      "how-interest-rates-affect-forex"
    ],
    "updated": "2026-12-27"
  },
  {
    "slug": "basis-points-vs-pips",
    "title": "Basis Points vs Pips: What Forex Traders Need to Know",
    "description": "A basis point measures interest rates (0.01 percentage point); a pip measures price (usually 0.0001). Learn the difference, with conversions and worked examples.",
    "answer": "A basis point is one hundredth of a percentage point (0.01%) and is used for interest rates and yields. A pip is the standard unit of price movement in a currency pair, 0.0001 for most pairs and 0.01 for yen pairs. Basis points describe rate gaps; pips describe exchange-rate moves.",
    "sections": [
      {
        "heading": "What is a basis point?",
        "paragraphs": [
          "A basis point, written bp or bps, equals 0.01 percentage point. One hundred basis points equal one percentage point. A central bank that moves its policy rate from 4.00% to 4.25% has raised it by 25 basis points.",
          "Basis points remove ambiguity. Saying a 4% rate rose ‘by 1%’ could mean it became 5% or 4.04%. Saying it rose by 100 basis points can only mean it became 5%."
        ]
      },
      {
        "heading": "What is a pip in forex?",
        "paragraphs": [
          "A pip is the conventional smallest whole unit of price change in a currency pair. For most pairs it is the fourth decimal place, so a move in EUR/USD from 1.1000 to 1.1001 is one pip. For pairs quoted against the Japanese yen it is the second decimal place, so a move in USD/JPY from 150.00 to 150.01 is one pip.",
          "Most platforms quote one further decimal place, called a pipette or fractional pip, which is one tenth of a pip. On a standard lot of 100,000 units, one pip is worth 10 units of the quote currency; on a mini lot of 10,000 units it is worth 1 unit."
        ]
      },
      {
        "heading": "How rate gaps are expressed in basis points",
        "paragraphs": [
          "An interest-rate differential is the base currency’s rate minus the quote currency’s rate. In a hypothetical example, a base rate of 2.50% and a quote rate of 3.75% give a gap of −1.25 percentage points, or −125 basis points. The negative sign means the quote currency has the higher rate.",
          "When a central bank publishes a target range, a single number is needed for the calculation. TRADE90 uses the midpoint of the Federal Reserve’s target range, so a range of 3.75% to 4.00% is treated as 3.875%."
        ]
      },
      {
        "heading": "Percent versus percentage points",
        "paragraphs": [
          "A change from 2% to 3% is an increase of one percentage point, or 100 basis points. It is also a 50% increase in the rate itself. Mixing these two descriptions is one of the most common errors in financial writing, and it produces very different impressions of the same change.",
          "When you read that rates ‘rose 0.5%’, check whether the writer means 50 basis points. In central bank reporting it almost always does."
        ]
      },
      {
        "heading": "Can you convert basis points into pips?",
        "paragraphs": [
          "No, not directly. Basis points measure interest rates and pips measure exchange-rate prices, so there is no fixed conversion between them. A 25 basis point rate change has moved a currency pair by more than 100 pips on some occasions and by almost nothing on others, depending on whether the change was expected.",
          "The one place the two meet is in forward and swap pricing, where an interest-rate gap over a period of time is translated into forward points, which are quoted in pips. That calculation depends on the spot rate and the number of days, so it is not a constant ratio."
        ]
      },
      {
        "heading": "How many basis points is a typical central bank move?",
        "paragraphs": [
          "Most major central banks change rates in steps of 25 basis points. Moves of 50 basis points or more are used when a bank wants to act more quickly, and some banks have used smaller steps when rates were very low. The size of a move is itself a signal: a larger-than-usual step is read as urgency.",
          "The decision calendar and central bank pages on TRADE90 list each bank’s latest decision and current benchmark so the size and date of recent changes can be checked against the official source."
        ]
      }
    ],
    "sources": [
      {
        "name": "Federal Reserve monetary policy and FOMC publications",
        "url": "https://www.federalreserve.gov/monetarypolicy.htm"
      },
      {
        "name": "ECB key interest rates",
        "url": "https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.en.html"
      },
      {
        "name": "Bank of England: interest rates",
        "url": "https://www.bankofengland.co.uk/monetary-policy/the-interest-rate-bank-rate"
      },
      {
        "name": "CME Group interest rates education",
        "url": "https://www.cmegroup.com/education.html"
      }
    ],
    "relatedPairs": [
      "eur-usd",
      "usd-jpy",
      "gbp-usd"
    ],
    "related": [
      "what-is-interest-rate-divergence",
      "forex-swap-rates-vs-central-bank-rates",
      "forex-fundamental-analysis"
    ],
    "updated": "2026-11-13"
  },
  {
    "slug": "how-to-prepare-for-central-bank-rate-decisions",
    "title": "How to Prepare for a Central Bank Rate Decision",
    "description": "A step-by-step research routine for Fed, ECB, BoE and other rate decisions: expectations, statement changes, projections, press conference and execution risk.",
    "answer": "Before a rate decision, know the exact release time, the current rate, what the market expects, and what would count as a surprise. During the release, compare the decision and statement with those expectations. Spreads widen and prices gap around the announcement, so decide in advance whether you will hold, reduce or stay out.",
    "sections": [
      {
        "heading": "Step 1: confirm the schedule from the official source",
        "paragraphs": [
          "Every major central bank publishes its meeting dates in advance. Check the date and the time in your own time zone, including daylight-saving changes. Note whether the decision comes with a press conference, new economic projections or a monetary policy report, because those meetings carry more information.",
          "Announcement times follow each bank’s routine. The Federal Reserve typically releases its statement at 2:00 pm Eastern Time with a press conference at 2:30 pm. The ECB typically announces at 14:15 Central European Time with a press conference at 14:45. The Bank of England typically announces at 12:00 noon UK time. Always confirm on the bank’s own calendar."
        ]
      },
      {
        "heading": "Step 2: establish what is expected",
        "paragraphs": [
          "Find the consensus forecast for the decision and, where available, the probability implied by interest-rate futures. If a 25 basis point cut is almost fully priced, the cut itself is not news. The question becomes what the bank says about the following meetings.",
          "Write down three scenarios before the release: more hawkish than expected, in line, and more dovish than expected. For each one, note what the decision and the key statement wording would look like. This prevents interpreting the outcome after seeing the price move."
        ]
      },
      {
        "heading": "Step 3: review the evidence the bank is watching",
        "paragraphs": [
          "Read the previous statement and identify the conditions the bank attached to its next move. Then check the data published since: inflation, unemployment, wages and growth. A bank that said it needed ‘further evidence of inflation returning to target’ will be judged against the inflation releases that followed.",
          "Do the same for the other currency in the pair. A decision moves a pair through the change in the gap between the two expected rate paths, so the other central bank’s stance is half of the analysis."
        ]
      },
      {
        "heading": "Step 4: read the release in order",
        "paragraphs": [
          "Start with the decision and the vote, if it is published. Next compare the statement with the previous one, line by line; changes in wording about inflation, growth and future policy are the signal. Then look at any projections for rates, inflation and growth. Finally, follow the press conference, where answers frequently move markets more than the statement.",
          "The first price move is not always the lasting one. Initial reactions to the headline are often reversed once the statement and the press conference are absorbed."
        ]
      },
      {
        "heading": "What happens to spreads and execution during a rate decision?",
        "paragraphs": [
          "Liquidity falls in the seconds around the announcement. Spreads widen, sometimes to many times their normal size, and prices can jump past stop-loss levels so that orders are filled at a worse price than requested. Pending orders placed close to the market can be triggered by the spread alone.",
          "These are execution risks that exist regardless of whether the directional view is right. Many traders reduce position size, widen or remove nearby orders, or wait until the press conference has finished before acting."
        ]
      },
      {
        "heading": "Should you trade the decision or wait?",
        "paragraphs": [
          "That depends on your method and risk tolerance; there is no universally correct answer. Trading the release offers the largest moves and the worst execution. Waiting gives up the first move in exchange for normal spreads and a clearer picture of the bank’s message. Holding an existing position through the release means accepting gap risk on its full size.",
          "Whatever you choose, decide before the announcement and record the reason. TRADE90’s decision calendar lists upcoming meetings for the eight major central banks with links to each official schedule, and each pair page shows the current rate gap going into the decision."
        ]
      }
    ],
    "sources": [
      {
        "name": "Federal Reserve: FOMC meeting calendars and statements",
        "url": "https://www.federalreserve.gov/monetarypolicy/fomccalendars.htm"
      },
      {
        "name": "ECB Governing Council meeting calendar",
        "url": "https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html"
      },
      {
        "name": "Bank of England: interest rates",
        "url": "https://www.bankofengland.co.uk/monetary-policy/the-interest-rate-bank-rate"
      },
      {
        "name": "CME Group interest rates education",
        "url": "https://www.cmegroup.com/education.html"
      }
    ],
    "relatedPairs": [
      "eur-usd",
      "gbp-usd",
      "usd-jpy",
      "aud-usd"
    ],
    "related": [
      "hawkish-vs-dovish-central-banks",
      "central-bank-policy-divergence-checklist",
      "how-interest-rates-affect-forex"
    ],
    "updated": "2026-11-13"
  },
  {
    "slug": "real-interest-rates-forex",
    "title": "Real Interest Rates in Forex: Why Inflation Changes the Rate Gap",
    "description": "The real interest rate is the nominal rate minus inflation. Learn how to compare real rate gaps between two currencies and the pitfalls of mixing inflation measures.",
    "answer": "A real interest rate is the nominal interest rate minus inflation. In forex, comparing real rates shows whether a currency’s interest advantage survives after inflation. A currency with a high nominal rate but higher inflation can have a lower real rate than a low-rate currency.",
    "sections": [
      {
        "heading": "What is a real interest rate?",
        "paragraphs": [
          "The nominal interest rate is the published rate, such as a central bank’s policy rate. The real interest rate adjusts it for the change in prices. As an approximation, the real rate equals the nominal rate minus the inflation rate. A policy rate of 4.00% with inflation of 3.00% gives a real rate of about 1.00%.",
          "A positive real rate means savings grow faster than prices. A negative real rate means prices are rising faster than the interest earned, so purchasing power falls even though interest is paid."
        ]
      },
      {
        "heading": "Backward-looking and forward-looking real rates",
        "paragraphs": [
          "Subtracting the latest year-on-year inflation figure gives a backward-looking, or ex post, real rate. It is easy to calculate from published data but describes the past twelve months. Subtracting expected inflation gives a forward-looking, or ex ante, real rate, which is closer to what matters for decisions but depends on which measure of expectations is used.",
          "Be clear about which one you are using. During periods when inflation is falling quickly, the backward-looking real rate understates how restrictive policy has become."
        ]
      },
      {
        "heading": "How to calculate a real rate differential for a pair",
        "paragraphs": [
          "Calculate the real rate for each currency, then subtract the quote currency’s real rate from the base currency’s. In a hypothetical example, the base currency has a policy rate of 4.00% and inflation of 3.50%, giving a real rate of 0.50%. The quote currency has a policy rate of 2.00% and inflation of 1.00%, giving a real rate of 1.00%.",
          "The nominal gap is +200 basis points in favour of the base currency, but the real gap is −50 basis points in favour of the quote currency. The nominal comparison and the real comparison point in opposite directions."
        ]
      },
      {
        "heading": "Why does the real rate matter for currencies?",
        "paragraphs": [
          "Inflation erodes the value of a currency over time. A country with persistently higher inflation tends to see its currency lose value against countries with lower inflation, which can offset or exceed its nominal interest advantage. Real rates combine both effects in one measure.",
          "Real rates also indicate how tight policy is. A central bank with a clearly positive real rate is restraining its economy and may have room to cut; one with a negative real rate while inflation is above target may need to tighten further. Both observations feed into the expected path of the nominal gap."
        ]
      },
      {
        "heading": "Pitfalls when comparing real rates",
        "paragraphs": [
          "Use the same type of inflation measure on both sides. Headline and core inflation can differ substantially, and the euro area’s HICP is constructed differently from national CPI measures. Use the same period basis: do not subtract a quarterly inflation figure from one country and a monthly figure from another without noting the difference in timing.",
          "Check the dates. A policy rate from this month combined with an inflation reading from four months ago can give a misleading real rate, particularly after a large rate change."
        ]
      },
      {
        "heading": "Is a higher real interest rate always better for a currency?",
        "paragraphs": [
          "No. A higher real rate is supportive in principle, but it can also reflect weak growth, financial stress or a central bank that is expected to cut soon. Exchange rates respond to how the real rate gap is expected to change, and to factors outside interest rates altogether.",
          "TRADE90 shows each economy’s policy benchmark alongside its inflation, unemployment and growth observations with their dates and sources, so nominal and real comparisons can be made from the same page. The figures are research inputs, not forecasts."
        ]
      }
    ],
    "sources": [
      {
        "name": "OECD consumer prices methodology and data",
        "url": "https://data-explorer.oecd.org/vis?df[ag]=OECD.SDD.TPS&df[id]=DSD_PRICES@DF_PRICES_ALL"
      },
      {
        "name": "Federal Reserve monetary policy and FOMC publications",
        "url": "https://www.federalreserve.gov/monetarypolicy.htm"
      },
      {
        "name": "ECB monetary policy strategy",
        "url": "https://www.ecb.europa.eu/mopo/strategy/html/index.en.html"
      },
      {
        "name": "RBA education explainers",
        "url": "https://www.rba.gov.au/education/resources/explainers/"
      }
    ],
    "relatedPairs": [
      "eur-usd",
      "usd-jpy",
      "gbp-usd",
      "usd-chf"
    ],
    "related": [
      "how-interest-rates-affect-forex",
      "forex-fundamental-analysis",
      "high-interest-rates-currency-strength",
      "cpi-inflation-forex"
    ],
    "updated": "2026-11-13"
  },
  {
    "slug": "major-central-banks-forex-guide",
    "title": "The 8 Major Central Banks Every Forex Trader Should Know",
    "description": "A reference guide to the Fed, ECB, BoE, BoJ, SNB, BoC, RBA and RBNZ: each bank’s currency, policy benchmark, inflation goal and meeting frequency.",
    "answer": "The eight major central banks in forex are the Federal Reserve (USD), European Central Bank (EUR), Bank of England (GBP), Bank of Japan (JPY), Swiss National Bank (CHF), Bank of Canada (CAD), Reserve Bank of Australia (AUD) and Reserve Bank of New Zealand (NZD). Their currencies form the 28 major and cross pairs.",
    "sections": [
      {
        "heading": "Which central banks matter most for forex?",
        "paragraphs": [
          "Eight central banks issue the currencies that make up the major and cross pairs most retail traders use. Each sets a policy interest rate that anchors short-term borrowing costs in its currency. Combining the eight currencies in pairs produces 28 distinct pairs, from EUR/USD to NZD/CHF.",
          "Each bank has its own benchmark, its own inflation goal and its own meeting schedule. Comparing two of them correctly starts with knowing what each one actually publishes."
        ]
      },
      {
        "heading": "Federal Reserve (USD) and European Central Bank (EUR)",
        "paragraphs": [
          "The Federal Reserve’s policy committee, the FOMC, sets a target range for the federal funds rate, published as a lower and an upper bound. It has a dual mandate of maximum employment and stable prices, with a longer-run inflation goal of 2%. The FOMC has eight scheduled meetings a year and publishes policymakers’ projections at four of them.",
          "The European Central Bank’s Governing Council sets three key rates for the euro area; the deposit facility rate is the one that steers market rates. The ECB targets inflation of 2% over the medium term and normally holds eight monetary policy meetings a year, each followed by a press conference."
        ]
      },
      {
        "heading": "Bank of England (GBP) and Bank of Japan (JPY)",
        "paragraphs": [
          "The Bank of England’s Monetary Policy Committee sets Bank Rate. Its inflation target of 2% is set by the UK government. The nine-member committee meets eight times a year and publishes how each member voted, along with minutes, at the time of the decision.",
          "The Bank of Japan’s Policy Board sets a short-term policy interest rate and has a price stability target of 2%. It holds eight monetary policy meetings a year. After a long period of very low and negative rates, changes in Bank of Japan policy receive close attention because the yen has frequently been used as a funding currency."
        ]
      },
      {
        "heading": "Swiss National Bank (CHF) and Bank of Canada (CAD)",
        "paragraphs": [
          "The Swiss National Bank sets the SNB policy rate and defines price stability as annual inflation of less than 2%. It conducts scheduled monetary policy assessments four times a year, fewer than the other major banks, which makes each one more significant. The SNB has also been willing to intervene in currency markets.",
          "The Bank of Canada sets a target for the overnight rate. Its inflation target is 2%, the midpoint of a 1% to 3% control range. It has eight fixed announcement dates a year and publishes a Monetary Policy Report with four of them."
        ]
      },
      {
        "heading": "Reserve Bank of Australia (AUD) and Reserve Bank of New Zealand (NZD)",
        "paragraphs": [
          "The Reserve Bank of Australia sets the cash rate target and aims to keep inflation between 2% and 3%. It moved to eight meetings a year in 2024, each followed by a press conference. The Australian dollar is also sensitive to commodity prices and to economic conditions in Asia.",
          "The Reserve Bank of New Zealand sets the Official Cash Rate. Its target is inflation between 1% and 3%, with a focus on the 2% midpoint. It normally makes seven scheduled decisions a year."
        ]
      },
      {
        "heading": "How should you compare two central banks?",
        "paragraphs": [
          "First compare like with like: note whether each benchmark is a single rate or a range, and record its effective date. Second, calculate the signed gap as the base currency’s rate minus the quote currency’s rate. Third, compare each bank’s position relative to its own inflation goal, because a bank with inflation above target is under different pressure from one with inflation below target. Fourth, check the meeting calendars: the bank that meets next can change the gap first.",
          "Mandates, targets and meeting schedules are reviewed from time to time, so confirm details on each bank’s own website. TRADE90’s central bank pages list the current benchmark, latest decision and next scheduled decision for all eight, each linked to the official source."
        ]
      }
    ],
    "sources": [
      {
        "name": "Federal Reserve monetary policy and FOMC publications",
        "url": "https://www.federalreserve.gov/monetarypolicy.htm"
      },
      {
        "name": "ECB monetary policy strategy",
        "url": "https://www.ecb.europa.eu/mopo/strategy/html/index.en.html"
      },
      {
        "name": "Bank of England: interest rates",
        "url": "https://www.bankofengland.co.uk/monetary-policy/the-interest-rate-bank-rate"
      },
      {
        "name": "Bank of Japan: monetary policy",
        "url": "https://www.boj.or.jp/en/mopo/index.htm"
      },
      {
        "name": "Swiss National Bank",
        "url": "https://www.snb.ch/en/"
      },
      {
        "name": "Bank of Canada: monetary policy",
        "url": "https://www.bankofcanada.ca/core-functions/monetary-policy/"
      },
      {
        "name": "Reserve Bank of Australia: monetary policy",
        "url": "https://www.rba.gov.au/monetary-policy/"
      },
      {
        "name": "Reserve Bank of New Zealand: monetary policy",
        "url": "https://www.rbnz.govt.nz/monetary-policy"
      }
    ],
    "relatedPairs": [
      "eur-usd",
      "gbp-usd",
      "usd-jpy",
      "usd-chf",
      "usd-cad",
      "aud-usd",
      "nzd-usd"
    ],
    "related": [
      "central-bank-policy-divergence-checklist",
      "fed-vs-ecb-policy-divergence",
      "how-to-prepare-for-central-bank-rate-decisions"
    ],
    "updated": "2026-11-13"
  },
  {
    "slug": "cpi-inflation-forex",
    "title": "What Is CPI in Forex? How Inflation Surprises Move Currencies",
    "description": "Learn how CPI inflation affects forex, calculate an inflation surprise, compare headline and core CPI with PCE, and research both currencies before drawing conclusions.",
    "answer": "CPI measures changes in consumer prices. In forex, an inflation release matters most when it changes expectations for the relative paths of two central banks. A higher-than-expected CPI reading can support a currency if it raises expected interest rates relative to the other currency, but the reaction is not guaranteed.",
    "updated": "2026-12-25",
    "sections": [
      {
        "heading": "What does CPI measure?",
        "paragraphs": [
          "The consumer price index (CPI) tracks the changing cost of a basket of consumer goods and services. A rise in the index means that the measured basket costs more than before. The US Bureau of Labor Statistics (BLS) publishes CPI measures for different populations and categories; other statistical agencies use their own coverage and definitions.",
          "A year-on-year inflation rate compares the index with the same month a year earlier. A month-on-month rate compares adjacent months. US monthly headline changes are commonly reported on a seasonally adjusted basis, while annual headline changes are usually unadjusted. Read the series label rather than comparing those percentages as if they were equivalent.",
          "Illustration: if an index rises from 120.0 to 123.6 over a year, the annual inflation rate is (123.6 ÷ 120.0 − 1) × 100 = 3.0%. If the rate later falls to 2.0%, prices are still higher than one year earlier; the pace of increase has slowed."
        ]
      },
      {
        "heading": "Why inflation surprises matter more than the headline number",
        "paragraphs": [
          "A release can surprise markets even when inflation is slowing. The surprise is the actual reported rate minus the pre-release consensus for the same series and period. Consensus comes from surveys or market-data providers, not the statistical agency’s historical series. Record the source and the time of the expectation before publication.",
          "Hypothetical US annual CPI: previous 3.4%, consensus 3.0%, actual 3.2%. Inflation has slowed by 0.2 percentage point from the previous reading, but it exceeded expectations by 0.2 percentage point (20 basis points). Both statements are true. Do not describe this as a 20-basis-point Fed rate hike; the policy rate is a different measure.",
          "The usual research chain is: inflation surprise → reassessment of persistence and economic conditions → possible change in expected relative policy rates → possible repricing of currencies. Each link is conditional. A Federal Reserve staff analysis of the global tightening episode examined surprise changes in interest-rate expectations and found that those shocks explained only part of exchange-rate movements."
        ]
      },
      {
        "heading": "Headline CPI, core CPI and PCE: which should you follow?",
        "paragraphs": [
          "Headline CPI includes the full measured basket. In the US, the commonly cited core CPI excludes food and energy, which can be volatile. Core inflation can help assess persistence, but households still pay food and energy bills, and excluding these categories does not automatically remove every temporary price shock.",
          "The Federal Reserve defines its longer-run 2% inflation goal using the annual change in the personal consumption expenditures (PCE) price index, not CPI. PCE has different expenditure coverage, weights and calculation methods. CPI remains useful because it offers timely evidence about consumer prices; a CPI surprise is not itself proof that the Fed’s preferred measure changed by the same amount.",
          "For the euro area, headline HICP and HICP excluding energy, food, alcohol and tobacco are commonly used. These exclusions differ from US core CPI. When comparing the two economies, record each series, period and definition instead of presenting different indices as identical."
        ]
      },
      {
        "heading": "How does CPI affect EUR/USD and GBP/USD?",
        "paragraphs": [
          "Suppose US inflation exceeds expectations and the market revises the anticipated Fed policy path upward, while the expected ECB path is unchanged. This may make dollar-denominated assets relatively more attractive and put downward pressure on EUR/USD, because the pair measures dollars per euro. It is a conditional mechanism, not a forecast.",
          "If the same US release is accompanied by a severe growth shock, or if the inflation surprise was already broadly priced in, the exchange-rate response may be weaker or reversed. If euro-area inflation also changes the anticipated ECB path, compare the magnitude and direction of both changes. GBP/USD requires the same two-sided comparison with Bank of England policy.",
          "Consider a second hypothetical example: US inflation surprises upward because of energy while underlying price measures soften and employment weakens. The policy implication is ambiguous. A central bank may treat a temporary supply shock differently from sustained demand pressure, and an oil-price shock can also affect trade balances and real household income."
        ]
      },
      {
        "heading": "A repeatable CPI release research checklist",
        "paragraphs": [
          "Before publication, write down the exact headline and core series, expected value, previous value, release date and local time, and both central banks’ latest effective policy benchmarks. Keep the observation month separate from the release date.",
          "After publication, calculate the surprise on a like-for-like basis, check the report’s major components and note any revisions or seasonal adjustments. Compare the newest evidence with the other currency’s inflation and labour-market data. If you observe a change in yields or rate expectations, record the instrument and timestamp; do not label a historical policy rate as a market-implied forecast.",
          "Trade90’s EUR/USD and GBP/USD pair pages provide dated macro evidence, selected effective policy benchmarks and available sovereign yield observations. The daily dashboard shows conditional policy research. Trade90 does not provide a verified live CPI consensus feed on these pages; obtain a separate timestamped consensus before assessing surprises. Do not substitute different reference months or a missing observation with an assumption.",
          "A research note should end with three statements: what the release actually showed, what policy interpretation is plausible, and what evidence would invalidate that interpretation. News releases can produce wider spreads, gaps and slippage; a stop order does not guarantee its execution price."
        ]
      },
      {
        "heading": "Does higher CPI always strengthen a currency?",
        "paragraphs": [
          "No. The reaction depends on what was expected, the composition and persistence of the inflation shock, how policymakers might respond, the other economy’s policy outlook and broader risk sentiment. A higher inflation rate can also erode purchasing power. A single release cannot establish a reliable exchange-rate direction."
        ]
      }
    ],
    "sources": [
      {
        "name": "US Bureau of Labor Statistics: Consumer Price Index questions and answers",
        "url": "https://www.bls.gov/cpi/questions-and-answers.htm"
      },
      {
        "name": "US Bureau of Labor Statistics: CPI seasonal adjustment",
        "url": "https://www.bls.gov/cpi/seasonal-adjustment/questions-and-answers.htm"
      },
      {
        "name": "Federal Reserve: inflation (PCE) and the longer-run goal",
        "url": "https://www.federalreserve.gov/economy-at-a-glance-inflation-pce.htm"
      },
      {
        "name": "Federal Reserve staff: Monetary Policy and Exchange Rates during the Global Tightening (May 2024)",
        "url": "https://www.federalreserve.gov/econres/notes/feds-notes/monetary-policy-and-exchange-rates-during-the-global-tightening-20240510.html"
      },
      {
        "name": "Federal Reserve: What is inflation and how is it evaluated?",
        "url": "https://www.federalreserve.gov/faqs/economy_14419.htm"
      }
    ],
    "relatedPairs": [
      "eur-usd",
      "gbp-usd"
    ],
    "related": [
      "forex-fundamental-analysis",
      "real-interest-rates-forex",
      "how-interest-rates-affect-forex",
      "expected-rate-gaps",
      "nfp-nonfarm-payrolls-forex",
      "gdp-economic-growth-forex",
      "inflation-base-effects-forex"
    ],
    "published": "2026-12-20"
  },
  {
    "slug": "nfp-nonfarm-payrolls-forex",
    "title": "What Is NFP in Forex? How Nonfarm Payrolls Affect Currency Markets",
    "description": "Learn how NFP affects forex, calculate payroll surprises and interpret unemployment, wage growth and revisions using macroeconomic evidence.",
    "answer": "Nonfarm payrolls (NFP) measure jobs on US nonfarm payrolls. Forex traders follow the monthly change because employment can affect expectations for Federal Reserve policy and relative US interest rates. Stronger-than-expected payroll growth may support the dollar if it raises expected US rates relative to other economies, but the response is not guaranteed.",
    "updated": "2026-12-21",
    "sections": [
      {
        "heading": "What does the NFP report measure?",
        "paragraphs": [
          "The US Bureau of Labor Statistics (BLS) releases the Employment Situation using two distinct surveys. The establishment survey estimates payroll jobs, hours and earnings. The household survey measures people’s employment and unemployment status and labour force participation. A person with two covered payroll jobs can be counted twice in the establishment survey, while the household survey counts an employed person once.",
          "Nonfarm payrolls generally cover wage and salary jobs in nonfarm businesses and government; they exclude farm workers, the unincorporated self-employed and certain other groups. The headline monthly payroll change is normally seasonally adjusted. It is a change in estimated jobs, not a count of new individual workers or a direct measure of vacancies.",
          "The unemployment rate measures unemployed people as a share of the labour force. Participation measures the labour force as a share of the relevant civilian noninstitutional population. Average hourly earnings describe pay per hour for covered employees, not total household income. These measures can diverge because their populations and methods differ."
        ]
      },
      {
        "heading": "How do you calculate an NFP surprise?",
        "paragraphs": [
          "Payroll surprise = reported monthly change in jobs minus the pre-release consensus for the same release. Consensus estimates come from external surveys or market-data providers; the BLS does not publish an official market consensus. Record its source and timestamp.",
          "Hypothetical example: previous monthly growth +180,000 jobs, consensus +150,000, actual +220,000. The surprise is +70,000 jobs (220,000 minus 150,000), while the increase relative to the previous reported month is +40,000 jobs. They answer different questions. All figures in this example are illustrative, not current market data.",
          "A negative headline can also be a positive surprise: an actual loss of 20,000 jobs versus an expected loss of 50,000 gives a surprise of +30,000. Employment still fell. Always separate the sign of employment growth from the sign of the surprise."
        ]
      },
      {
        "heading": "How does NFP affect EUR/USD and other forex pairs?",
        "paragraphs": [
          "The Federal Reserve pursues maximum employment and stable prices. A stronger-than-expected jobs report can change perceptions of labour-market tightness and the expected policy path. If investors reassess US rates upward while expectations elsewhere are unchanged, relative US yields may rise and the dollar may receive support. Each step is conditional, not a mechanical trading rule.",
          "EUR/USD is quoted in dollars per euro, so a stronger dollar relative to the euro implies a lower pair price, all else equal. GBP/USD has the same quote-currency convention; USD/JPY has USD as its base currency, so the direction convention is reversed. Compare both economies rather than assuming a US release determines every pair.",
          "A two-year government yield may react to policy expectations, but it also reflects risk compensation. Distinguish a dated market yield from an official policy benchmark and from the expected path of future central bank decisions."
        ]
      },
      {
        "heading": "Why can the dollar fall after a strong NFP report?",
        "paragraphs": [
          "Suppose the payroll headline exceeds expectations by 40,000 jobs, but previous months are revised down by a combined 100,000. The picture may be less robust than the headline suggests. These numbers are hypothetical. Revisions refer to earlier periods and should not simply be subtracted from the current month's surprise as if they measured the same thing.",
          "Other signals can conflict: unemployment may rise, earnings growth may disappoint, or participation may change. A strong release may have been anticipated before publication. Risk sentiment, positioning, other countries' data and changes in relative rate expectations may outweigh the headline. No single number establishes a dependable FX direction."
        ]
      },
      {
        "heading": "Why do payroll revisions matter?",
        "paragraphs": [
          "Initial payroll estimates are revised as more survey responses become available. Annual benchmarking can also alter the historical series. Record the release vintage when studying a historical market reaction; the latest revised series may contain information traders did not know at the time.",
          "The household and establishment surveys are not interchangeable. If payroll jobs increase while household employment falls, inspect survey definitions, reference periods and uncertainty before drawing conclusions. Neither estimate is a complete description of the labour market."
        ]
      },
      {
        "heading": "A repeatable NFP research checklist",
        "paragraphs": [
          "Before the release: record the expected payroll change, source and timestamp, prior estimates, the release date and both central banks' policy benchmarks. After publication: calculate the surprise, check revisions separately, review earnings, unemployment and participation, then compare the evidence with inflation and the other economy's outlook.",
          "Trade90’s EUR/USD, GBP/USD and USD/JPY research pages provide dated economic observations and policy context; its yield-curve tool lets you compare available sovereign yields. These are research tools, not a verified live payroll consensus feed. Obtain separately sourced expectations and record market observations with timestamps.",
          "End the research note with the actual reported evidence, a conditional policy interpretation, and what would invalidate it. News releases can cause volatility, wider spreads and slippage; stop orders do not guarantee execution prices. Keep risk decisions separate from macroeconomic interpretation."
        ]
      },
      {
        "heading": "Does stronger NFP always strengthen the US dollar?",
        "paragraphs": [
          "No. The response depends on the surprise relative to expectations, revisions, earnings, unemployment, inflation, the relative outlook for both central banks and market conditions. NFP is an employment indicator, not an independent trading signal."
        ]
      }
    ],
    "sources": [
      {
        "name": "US Bureau of Labor Statistics: Employment Situation technical notes",
        "url": "https://www.bls.gov/news.release/empsit.tn.htm"
      },
      {
        "name": "US Bureau of Labor Statistics: Comparing household and payroll surveys",
        "url": "https://www.bls.gov/web/empsit/ces_cps_trends.htm"
      },
      {
        "name": "Federal Reserve: Monetary policy",
        "url": "https://www.federalreserve.gov/monetarypolicy.htm"
      },
      {
        "name": "FRED: All Employees, Total Nonfarm (PAYEMS), sourced from BLS",
        "url": "https://fred.stlouisfed.org/series/PAYEMS"
      }
    ],
    "relatedPairs": [
      "eur-usd",
      "gbp-usd",
      "usd-jpy"
    ],
    "related": [
      "cpi-inflation-forex",
      "forex-fundamental-analysis",
      "how-interest-rates-affect-forex",
      "expected-rate-gaps",
      "gdp-economic-growth-forex"
    ],
    "published": "2026-12-21"
  },
  {
    "slug": "gdp-economic-growth-forex",
    "title": "What Is GDP in Forex? How Economic Growth Affects Currency Strength",
    "description": "Learn how real GDP growth affects forex, convert annualized and quarterly rates, calculate growth surprises and interpret revisions in currency research.",
    "answer": "Gross domestic product (GDP) measures economic production within a country over a period. Forex traders follow real GDP growth because unexpected changes in activity can affect central bank expectations and relative currency demand. Stronger growth may support a currency if it raises expected interest rates relative to another economy, but the reaction is conditional.",
    "published": "2026-12-22",
    "updated": "2026-12-22",
    "sections": [
      {
        "heading": "What does GDP measure?",
        "paragraphs": [
          "GDP measures the value of final goods and services produced within an economy during a period. Nominal GDP values production at current prices; real GDP adjusts for price changes so that growth better reflects changes in output. The two can diverge when inflation is high.",
          "The expenditure approach groups GDP into household consumption, investment, government consumption and investment, and exports less imports. Imports are subtracted to avoid counting foreign production already included in domestic expenditure; a fall in imports is not automatically evidence of economic strength.",
          "The headline growth rate is only a starting point. Consumption, business investment, inventory changes and net exports can tell different stories about underlying demand. Read the statistical agency's release and its contribution tables rather than treating every positive headline as equally strong."
        ]
      },
      {
        "heading": "How do quarterly, annualized and year-on-year GDP rates differ?",
        "paragraphs": [
          "Quarter-on-quarter growth compares output with the previous quarter. Year-on-year growth compares the same quarter in consecutive years. The US Bureau of Economic Analysis commonly presents quarterly real GDP growth at an annualized rate: the quarterly pace compounded over four quarters. Annualized growth is not a prediction of the next year and is not the same as year-on-year growth.",
          "Hypothetical real GDP index: previous quarter 100.0, current quarter 100.5. Quarterly growth is (100.5 ÷ 100.0 − 1) × 100 = 0.5%. Its annualized equivalent is [(1.005)^4 − 1] × 100 ≈ 2.02%. Conversely, a 2.0% annualized rate corresponds to [(1.02)^(1/4) − 1] × 100 ≈ 0.50% quarterly growth.",
          "If the index was 98.0 in the same quarter one year earlier, year-on-year growth is (100.5 ÷ 98.0 − 1) × 100 ≈ 2.55%. All three rates describe different comparison windows using hypothetical figures. Compare like-for-like conventions when using US and euro-area releases."
        ]
      },
      {
        "heading": "How do you calculate a GDP surprise?",
        "paragraphs": [
          "A GDP surprise is the reported growth rate minus the pre-release consensus for the same series, period and annualization convention. Consensus is a separately sourced expectation, not an official historical statistic. Record its source and timestamp before the release.",
          "Hypothetical US quarterly growth at an annualized rate: prior 3.0%, consensus 1.8%, actual 2.4%. Growth slowed by 0.6 percentage point relative to the prior reported pace but exceeded consensus by 0.6 percentage point. This is a positive surprise in a slowing economy. It is not a 60-basis-point policy rate change.",
          "A comparison across countries must use consistent measurement conventions. The apparent difference between a US annualized reading and a euro-area nonannualized quarterly reading can otherwise be mostly a mathematical artifact."
        ]
      },
      {
        "heading": "How does GDP affect forex?",
        "paragraphs": [
          "An upside growth surprise can lead investors to reassess the expected path of monetary policy. If stronger US demand makes future Fed easing appear less likely while the ECB outlook is unchanged, relative US yields may rise and the dollar may strengthen. EUR/USD measures dollars per euro, so that relative dollar move would imply a lower pair price, all else equal.",
          "But a strong GDP release does not necessarily generate tighter policy expectations. Stronger productivity or temporary inventory accumulation can have different inflation implications from persistent demand pressure. A foreign central bank's outlook may change simultaneously. Risk sentiment, valuation, capital flows and positioning can also overwhelm the growth signal.",
          "A higher nominal growth rate alone may reflect inflation rather than output. Compare real growth, inflation and labour-market evidence together. A strong report that was already anticipated may have little new information for exchange rates."
        ]
      },
      {
        "heading": "Why do GDP revisions matter?",
        "paragraphs": [
          "The BEA releases advance, second and third quarterly estimates as more source data become available. Annual and comprehensive updates can revise older observations too. An early estimate is not a final measurement.",
          "Suppose an initial estimate of 2.4% annualized growth is revised to 2.0%. The revision is −0.4 percentage point, not evidence that output fell by 0.4% between release dates. It describes an updated estimate for the same reference quarter. Historical FX research should preserve the release vintage actually available at the time."
        ]
      },
      {
        "heading": "A repeatable GDP research checklist",
        "paragraphs": [
          "Identify the reference quarter, release vintage, real or nominal measure, growth convention and seasonal adjustment. Record the consensus and its timestamp independently. Calculate a comparable surprise, then examine expenditure contributions and revisions.",
          "Compare inflation, employment and policy conditions for both currencies. Observe dated yield changes when available and separate the observed facts from the conditional policy interpretation. Use Trade90’s pair research pages and yield curve tool to organize evidence; they are not a verified live GDP consensus feed.",
          "End with what changed, what remains uncertain and which next release might alter the interpretation. GDP is backward-looking, subject to measurement revisions and not a standalone trading signal. Economic announcements can cause volatility, wider spreads and execution slippage."
        ]
      }
    ],
    "sources": [
      {
        "name": "US Bureau of Economic Analysis: Gross Domestic Product",
        "url": "https://www.bea.gov/data/gdp/gross-domestic-product"
      },
      {
        "name": "BEA: Why quarterly percent changes are published at annual rates",
        "url": "https://www.bea.gov/help/faq/122"
      },
      {
        "name": "BEA: GDP release additional information and revisions",
        "url": "https://www.bea.gov/news/gdp-release-additional-information"
      },
      {
        "name": "OECD: Real gross domestic product",
        "url": "https://www.oecd.org/en/data/indicators/real-gross-domestic-product-gdp.html"
      },
      {
        "name": "Federal Reserve: Monetary policy",
        "url": "https://www.federalreserve.gov/monetarypolicy.htm"
      }
    ],
    "relatedPairs": [
      "eur-usd",
      "gbp-usd",
      "usd-jpy"
    ],
    "related": [
      "cpi-inflation-forex",
      "nfp-nonfarm-payrolls-forex",
      "forex-fundamental-analysis",
      "expected-rate-gaps",
      "terms-of-trade-australian-dollar",
      "pmi-purchasing-managers-index-forex"
    ]
  },
  {
    "slug": "inflation-base-effects-forex",
    "title": "Inflation Base Effects Explained: Why Inflation Can Fall While Prices Rise",
    "description": "Understand inflation base effects, calculate annual and monthly CPI changes, and distinguish statistical comparisons from monetary policy surprises in forex.",
    "answer": "Inflation base effects occur when a change in the earlier comparison period influences the annual inflation rate. Annual inflation can fall even as prices rise this month if the price increase a year earlier was larger. Forex research should separate this arithmetic from new price pressures and changes in relative central bank expectations.",
    "published": "2026-12-25",
    "updated": "2026-12-25",
    "sections": [
      {
        "heading": "What is an inflation base effect?",
        "paragraphs": [
          "Annual inflation compares a price index with its level twelve months earlier. Each new month changes both the current observation and the comparison observation. An unusually large price increase a year ago can lower the new annual rate as that increase drops out of the twelve-month window, even when current prices continue rising.",
          "The ECB discusses base effects relative to the normal seasonal pattern of price changes in the comparison month. The simple arithmetic below illustrates the rolling comparison; it is not an official estimate of the contribution of unusual base effects relative to a seasonal benchmark. Annual inflation remains a valid measure of twelve-month price changes."
        ]
      },
      {
        "heading": "How can inflation fall while prices rise?",
        "paragraphs": [
          "Use four hypothetical observations from the same price index: previous month one year ago = 100; current month one year ago = 102; previous month this year = 105; current month this year = 105.2. These are illustrative numbers, not observed CPI data.",
          "Previous annual inflation = (105 ÷ 100 − 1) × 100 = 5.00%. Current annual inflation = (105.2 ÷ 102 − 1) × 100 = 3.14% rounded. Current monthly inflation = (105.2 ÷ 105 − 1) × 100 = 0.19% rounded. The annual rate falls by about 1.86 percentage points even though the price index rises.",
          "This is disinflation, not deflation: the annual rate of price increase slows but remains positive. A household buying the same representative basket still faces a higher index level than last month and last year. Individual household expenses can differ from the index."
        ]
      },
      {
        "heading": "How do you separate the current month from the comparison month?",
        "paragraphs": [
          "Let A be annual inflation and M monthly inflation, both expressed as decimal rates calculated from the same index. The exact identity is (1 + A today) = (1 + A previous month) × (1 + M today) ÷ (1 + M twelve months ago). In the example, the earlier monthly increase was 2%, while the current increase is about 0.19%. The annual rate therefore falls.",
          "For small rates, the change in annual inflation in percentage points is approximately the current monthly percentage change minus the monthly percentage change twelve months earlier. Use the exact identity when precision matters. Do not mix seasonally adjusted monthly rates with unadjusted annual rates in this calculation; use a consistent index series and check revisions.",
          "A low comparison base can have the opposite effect. If the current monthly change is zero and the corresponding month last year recorded a price decline, annual inflation can rise without any new monthly increase. Neither outcome alone proves that underlying inflation pressure has changed."
        ]
      },
      {
        "heading": "Why do energy prices often create base effects?",
        "paragraphs": [
          "Energy prices can change sharply over short periods. A large increase in fuel or electricity prices can lift headline inflation, then cease contributing to the annual comparison twelve months later even if the price level remains elevated. The size of the aggregate effect depends on index weights and other components.",
          "Compare headline inflation with underlying measures and recent monthly price changes. Core measures may help identify persistence but do not eliminate every temporary effect. A statistical base effect is not the same as a new supply shock, and neither is necessarily a reason for a central bank to change rates."
        ]
      },
      {
        "heading": "How should forex researchers interpret base effects?",
        "paragraphs": [
          "Suppose annual US CPI falls as expected because a prior energy increase drops out of the comparison, while recent underlying monthly inflation remains firm. That headline decline alone may provide little new information about the Fed policy outlook. If current inflation also slows more than expected, the policy interpretation could differ.",
          "For EUR/USD, compare the US CPI evidence with euro-area HICP and the expected policy paths of both the Fed and ECB. For GBP/USD, use the corresponding UK evidence. A change in relative expected rates may influence currency demand, but risk sentiment, growth and positioning can offset it. Do not infer a price direction from base effects alone.",
          "Trade90 pair pages display dated macro observations and policy benchmarks; they do not establish a live market consensus or isolate base effects automatically. Use the original statistical releases and a separately sourced timestamped consensus when evaluating surprises."
        ]
      },
      {
        "heading": "A repeatable inflation research checklist",
        "paragraphs": [
          "Record the index definition, observation month, seasonal adjustment and release vintage. Obtain the four index levels used above. Calculate both annual rates and the current and earlier monthly changes. Check component contributions and compare with normal seasonal patterns before attributing an unusual base effect.",
          "Separate what was expected from what was reported. Review underlying inflation, wages and employment where available, then compare the other economy's policy outlook and dated yields. Record uncertainty and alternative explanations. The calculation is educational, not a trading signal; economic releases can cause volatility and execution slippage."
        ]
      }
    ],
    "sources": [
      {
        "name": "ECB: Accounting for recent and prospective movements in HICP inflation — the role of base effects",
        "url": "https://www.ecb.europa.eu/pub/pdf/other/mb200812_focus06.en.pdf"
      },
      {
        "name": "US Bureau of Labor Statistics: CPI questions and answers",
        "url": "https://www.bls.gov/cpi/questions-and-answers.htm"
      },
      {
        "name": "US Bureau of Labor Statistics: CPI seasonal adjustment",
        "url": "https://www.bls.gov/cpi/seasonal-adjustment/questions-and-answers.htm"
      }
    ],
    "relatedPairs": [
      "eur-usd",
      "gbp-usd"
    ],
    "related": [
      "cpi-inflation-forex",
      "forex-fundamental-analysis",
      "real-interest-rates-forex",
      "expected-rate-gaps"
    ]
  },
  {
    "slug": "terms-of-trade-australian-dollar",
    "title": "Terms of Trade Explained: How Commodity Prices Affect the Australian Dollar",
    "description": "Learn how to calculate terms of trade, why iron ore and other export prices matter for AUD, and why AUD/USD can fall even as export prices rise.",
    "answer": "The terms of trade measures export prices relative to import prices. An improvement means exports buy more imports, which can support Australian income and demand for the Australian dollar. AUD/USD also reflects US monetary policy, global risk sentiment and expectations, so a rise in the terms of trade does not guarantee a stronger AUD.",
    "published": "2026-12-29",
    "updated": "2026-12-29",
    "sections": [
      {
        "heading": "What are the terms of trade?",
        "paragraphs": [
          "The terms of trade is a relative price measure. Divide a country's export price index by its import price index and multiply by 100. Use compatible indexes with the same reference basis and period. The result is an index, not an exchange rate, and it does not directly measure the quantity of goods exported.",
          "Australia's national accounts and balance-of-payments statistics offer broader measures of export and import prices than merchandise-only trade price indexes. Check the coverage of the series before comparing readings. A rise in export earnings could reflect higher prices, greater quantities or both, while the terms of trade concerns relative prices."
        ]
      },
      {
        "heading": "How do you calculate the terms of trade?",
        "paragraphs": [
          "Consider a hypothetical economy with both export and import price indexes initially at 100. Its terms of trade index is 100. If export prices rise to 120 and import prices rise to 110, the new index is 120 ÷ 110 × 100 = 109.09, an improvement of 9.09% from the starting level.",
          "If exports instead stay at 100 and imports fall to 90, the index rises to 111.11. An improvement can therefore result from cheaper imports rather than stronger export demand. Conversely, export prices can rise while the terms of trade deteriorates if import prices rise faster.",
          "These are illustrative calculations, not Australian economic observations. Index values are not prices in Australian dollars, and a 9.09% improvement in the index does not imply a 9.09% change in AUD/USD."
        ]
      },
      {
        "heading": "Why do commodity prices matter for AUD?",
        "paragraphs": [
          "Iron ore, coal, natural gas and agricultural products are important Australian exports. When the prices of exports rise relative to imports, exporters can earn greater income for a given volume. That may support spending, investment and demand for Australian dollars, particularly if the improvement is expected to persist.",
          "The Reserve Bank of Australia's March 2021 bulletin identifies relative interest rates and the terms of trade as important longer-run exchange-rate drivers, while changes in global risk appetite can be particularly influential over shorter periods. The RBA's educational explainer describes how commodity export prices and international capital flows can affect the currency.",
          "Commodity prices are not interchangeable. A rise in an exported commodity price and a rise in a major import price may have opposite effects on the relative price index. Also, a single iron ore quote is not the entire terms-of-trade series. Check export and import weights, contracts, and the observation dates."
        ]
      },
      {
        "heading": "Can the Australian dollar fall when commodity prices rise?",
        "paragraphs": [
          "Yes. Consider a hypothetical increase in iron ore prices caused by a supply disruption abroad. Export prices may rise, but a simultaneous deterioration in global growth expectations could reduce demand for Australian-dollar exposure. The US dollar might strengthen as investors seek liquidity, even as the Australian export price outlook improves.",
          "Another possibility is that markets expect US rates to remain higher for longer while Australian policy expectations are unchanged. The relative interest-rate outlook may then work against AUD/USD. Commodity prices, rate differentials and currency flows can deliver conflicting signals.",
          "An exchange rate already reflects expectations. Strong commodity prices that investors anticipated need not produce a further appreciation at the time of a statistical release. Treat the terms of trade as a macroeconomic input, not a stand-alone trading signal."
        ]
      },
      {
        "heading": "How is the terms of trade different from the trade balance and GDP?",
        "paragraphs": [
          "The trade balance is the value of exports minus the value of imports over a period. It depends on both prices and quantities. A better terms of trade can coexist with a deteriorating trade balance if export volumes fall or import volumes rise sufficiently.",
          "Real GDP measures production volumes after adjusting for price changes. An improvement in export prices relative to import prices may increase real purchasing power without the same percentage increase in real output. A researcher should look at output, income and trade data separately instead of treating them as equivalent."
        ]
      },
      {
        "heading": "A repeatable AUD research checklist",
        "paragraphs": [
          "First record the official terms-of-trade series, release date, reference quarter and previous observation. Check whether the movement reflects exports, imports or both. Separate a change in the price index from changes in export volumes. Compare commodity price data over consistent periods and note any revisions.",
          "Next compare Australian inflation and employment with the other economy's releases. For AUD/USD, review the RBA and Fed effective benchmarks and dated yield observations. For AUD/JPY, consider Japanese monetary policy and changes in global risk sentiment as well as Australia's export conditions. Do not compare policy benchmarks with executable broker financing costs.",
          "Finally record competing explanations for the exchange-rate move and what new evidence would challenge each one. Trade90's pair pages provide dated policy and macro comparisons; the official statistical series should be consulted separately for the terms of trade. Currency prices can move sharply and execution costs can rise. This research framework does not predict returns."
        ]
      }
    ],
    "sources": [
      {
        "name": "Reserve Bank of Australia: Drivers of the Australian Dollar Exchange Rate",
        "url": "https://www.rba.gov.au/education/resources/explainers/drivers-of-the-aud-exchange-rate.html"
      },
      {
        "name": "RBA Bulletin, March 2021: Determinants of the Australian Dollar Over Recent Years",
        "url": "https://www.rba.gov.au/publications/bulletin/2021/mar/determinants-of-the-australian-dollar-over-recent-years.html"
      },
      {
        "name": "RBA: Australia and the Global Economy – The Terms of Trade Boom",
        "url": "https://www.rba.gov.au/education/resources/explainers/australia-and-the-global-economy.html"
      },
      {
        "name": "Australian Bureau of Statistics: International Trade Price Indexes methodology, September 2026",
        "url": "https://www.abs.gov.au/methodologies/international-trade-price-indexes-australia-methodology/sep-2026"
      },
      {
        "name": "ABS: Balance of Payments and International Investment Position methodology",
        "url": "https://www.abs.gov.au/methodologies/balance-payments-and-international-investment-position-australia-methodology/sep-2022"
      }
    ],
    "relatedPairs": [
      "aud-usd",
      "aud-jpy",
      "aud-cad"
    ],
    "related": [
      "forex-fundamental-analysis",
      "gdp-economic-growth-forex",
      "what-is-interest-rate-divergence",
      "expected-rate-gaps",
      "oil-prices-canadian-dollar-usd-cad"
    ]
  },
  {
    "slug": "pmi-purchasing-managers-index-forex",
    "title": "What Is PMI in Forex? How Purchasing Managers' Index Data Affect Currencies",
    "description": "Learn what PMI readings above and below 50 mean, how to calculate a diffusion index, compare manufacturing and services, and interpret forex reactions.",
    "answer": "The Purchasing Managers' Index (PMI) is a survey-based indicator of changes in business conditions. A reading above 50 indicates an overall improvement relative to the preceding month, while below 50 indicates deterioration. For forex research, the surprise relative to expectations and its implications for relative monetary policy matter more than the headline alone.",
    "published": "2026-12-29",
    "updated": "2026-12-29",
    "sections": [
      {
        "heading": "What does a PMI reading measure?",
        "paragraphs": [
          "PMI surveys ask businesses about changes in activity and other operating conditions compared with the previous month. Unlike gross domestic product, which measures economic output across a defined accounting period, PMI provides a relatively early indication of the direction of surveyed business conditions. It is not a direct measure of output in dollars or a percentage growth rate.",
          "S&P Global and the Institute for Supply Management publish separate survey series. Differences in respondents, sectors, methodology and release schedules mean their readings need not coincide. Identify the provider and exact index before comparing data. A manufacturing headline and a services activity index do not measure identical things."
        ]
      },
      {
        "heading": "How do you calculate a diffusion index?",
        "paragraphs": [
          "A simple diffusion index assigns a full weight to positive responses and half weight to unchanged responses. In a hypothetical unweighted survey of 100 firms, 35 report rising output, 40 unchanged output and 25 falling output. The index is 35 + 0.5 × 40 = 55. A reading of 55 does not mean output increased by 5% or 55%.",
          "Now suppose 20 report rising output, 50 no change and 30 falling output. The index is 20 + 0.5 × 50 = 45. The same index can result from many different distributions of answers, and it does not tell us the magnitude of each firm's change.",
          "Published headline manufacturing indexes combine several components according to the provider's methodology. The simplified calculation above illustrates a single survey variable, not the complete manufacturing headline formula."
        ]
      },
      {
        "heading": "Can PMI fall while business activity still expands?",
        "paragraphs": [
          "Yes. A hypothetical manufacturing reading declining from 54 to 51 remains above the neutral threshold. Surveyed conditions continue improving on balance, but the signal is weaker. A move from 46 to 49 remains below 50 even though conditions are deteriorating less broadly. These distinctions matter when assessing economic momentum.",
          "Compare the headline with output, orders, employment and pricing measures where available. For example, a manufacturing headline could improve partly because delivery delays become more widespread, while output and new orders weaken. Supply disruptions can complicate interpretation of a headline that incorporates delivery times."
        ]
      },
      {
        "heading": "How do PMI surprises affect EUR/USD and GBP/USD?",
        "paragraphs": [
          "Suppose euro-area PMI was 47 last month, the hypothetical consensus is 48 and the published value is 49. The survey is still below 50, but the actual reading exceeds consensus by one index point. If other evidence is consistent with a better growth outlook, markets might revise expected ECB policy upward relative to the Fed, potentially supporting EUR/USD.",
          "Alternatively, suppose US services PMI exceeds expectations but pricing components rise sharply and output weakens. The policy implications are less clear: persistent price pressures could favor tighter policy, while weaker demand could favor easing. A stronger headline does not guarantee a stronger dollar.",
          "For GBP/USD, compare the corresponding UK and US evidence, taking account of different publication times. The currency pair quotes dollars per pound; a stronger pound relative to the dollar raises the pair, all else equal. The observed exchange-rate reaction can differ from a simplified macroeconomic explanation."
        ]
      },
      {
        "heading": "A repeatable PMI release research routine",
        "paragraphs": [
          "Before the release, record the survey provider, country, sector, reference month, previous reading, and timestamped consensus from a separate source. Distinguish early flash estimates from final readings when both are offered. After publication, calculate actual minus consensus in index points and check the underlying components.",
          "Compare the survey with official GDP, inflation and employment data, recognizing that the reference periods and coverage differ. Use Trade90's pair pages to compare current policy benchmarks and available dated yields. PMI figures and consensus should be obtained from their own verified sources; policy-rate tables alone do not establish expectations.",
          "Record an alternative explanation and the evidence that would invalidate your interpretation. Currency markets may reprice before a release, and liquidity, spreads or other news can dominate the immediate move. PMI is a research input, not a stand-alone signal or a guarantee of returns."
        ]
      }
    ],
    "sources": [
      {
        "name": "S&P Global: PMI methodology and frequently asked questions",
        "url": "https://www.spglobal.com/market-intelligence/en/solutions/products/resources/pmi-faq"
      },
      {
        "name": "S&P Global: Understanding headline PMI versus subindices",
        "url": "https://www.spglobal.com/market-intelligence/en/news-insights/research/understanding-headline-pmi-vs-subindices-how-signals-can-be-lost-by-focusing-exclusively-on-the-headline-pmi"
      },
      {
        "name": "S&P Global: Global PMI and GDP as macroeconomic indicators",
        "url": "https://www.spglobal.com/market-intelligence/en/news-insights/research/2024/11/using-the-global-pmi-instead-of-gdp-as-a-macro-indicator-for-investing-nov24"
      },
      {
        "name": "S&P Global: PMI new export orders methodology",
        "url": "https://www.spglobal.com/market-intelligence/en/news-insights/research/understanding-pmi-new-export-orders-index-tracking-worldwide-trade-flows-may22"
      }
    ],
    "relatedPairs": [
      "eur-usd",
      "gbp-usd",
      "aud-usd"
    ],
    "related": [
      "forex-fundamental-analysis",
      "gdp-economic-growth-forex",
      "cpi-inflation-forex",
      "nfp-nonfarm-payrolls-forex",
      "expected-rate-gaps"
    ]
  },
  {
    "slug": "oil-prices-canadian-dollar-usd-cad",
    "title": "How Oil Prices Affect the Canadian Dollar: A USD/CAD Research Guide",
    "description": "Understand why rising oil prices can support CAD, how USD/CAD is quoted, and how interest-rate expectations and global risk can reverse the relationship.",
    "answer": "Higher oil prices can support the Canadian dollar by increasing the value of Canada's energy exports and improving national income. When CAD strengthens relative to USD, USD/CAD falls. The relationship is conditional: the source of the oil-price shock, interest-rate expectations, and broad US dollar movements can outweigh the commodity effect.",
    "published": "2026-12-29",
    "updated": "2026-12-29",
    "sections": [
      {
        "heading": "Why is the Canadian dollar linked to oil?",
        "paragraphs": [
          "Canada is a significant energy exporter. An increase in the prices received by Canadian producers may raise export earnings, business income and investment incentives. The exchange rate can adjust as investors reassess those economic prospects and the demand for assets denominated in Canadian dollars.",
          "The Bank of Canada describes the floating exchange rate as a mechanism that helps the economy adjust to external shocks. That does not mean the central bank targets the oil price or a particular USD/CAD exchange rate. Its monetary policy decisions consider inflation and economic conditions rather than enforcing a fixed relationship between crude oil and CAD.",
          "Oil is one part of Canada's wider commodity exposure. The price actually received by an exporter can differ from an internationally quoted benchmark because of grade, transport, contracts and currency conversion. WTI and Brent are useful reference prices, but neither automatically equals the realized price of every Canadian barrel."
        ]
      },
      {
        "heading": "Does USD/CAD rise or fall when CAD strengthens?",
        "paragraphs": [
          "USD/CAD is quoted in Canadian dollars per US dollar. In a hypothetical move from 1.4000 to 1.3650, one US dollar buys fewer Canadian dollars. USD/CAD has declined by (1.3650 ÷ 1.4000 − 1) × 100 = −2.5%. Measured in US dollars per Canadian dollar, CAD has strengthened by (1.4000 ÷ 1.3650 − 1) × 100, approximately 2.56%.",
          "The returns are not identical in magnitude because they use reciprocal exchange rates. If oil rises from an illustrative USD 70 to USD 77 per barrel, its gain is 10%. That does not imply a 10% fall in USD/CAD. No fixed conversion between oil returns and currency returns is established by this example."
        ]
      },
      {
        "heading": "Why does the source of an oil-price increase matter?",
        "paragraphs": [
          "In a hypothetical global demand expansion, oil prices could rise alongside stronger growth, improved Canadian export prospects and greater appetite for risk. These conditions may reinforce one another in support of CAD.",
          "A hypothetical supply disruption can also raise oil prices, but it may increase inflation, reduce real household purchasing power and weaken global growth expectations. If investors prefer US dollar liquidity during the disruption, USD/CAD could rise despite more expensive oil. Domestic Canadian production disruptions can also reduce export volumes while global prices increase.",
          "The same observed oil-price change can therefore be associated with different exchange-rate outcomes. Identify plausible supply and demand explanations before attributing a currency move to commodities."
        ]
      },
      {
        "heading": "How do Bank of Canada and Fed rates change the picture?",
        "paragraphs": [
          "Suppose oil prices rise while the hypothetical Canadian policy benchmark remains at 3% and the US benchmark rises from 4% to 4.25%. The base-minus-quote USD/CAD policy-rate gap increases from +1 to +1.25 percentage points. This is a simple policy benchmark comparison; it is not a forecast of broker rollover or future spot returns.",
          "If market expectations for the Fed path rise relative to the Bank of Canada, the rate channel may counteract an improvement in Canadian commodity income. Conversely, changes in expected Canadian policy can reinforce the commodity channel. Compare expected paths as well as effective rates, and do not infer expectations from today's rate gap alone.",
          "Bank of Canada research has examined energy and non-energy commodity prices, rate differentials and broad dollar factors together. Its 2024 staff research also discusses time-varying systematic currency risks. A fixed oil-only explanation is therefore inadequate for a complete USD/CAD research note."
        ]
      },
      {
        "heading": "A practical oil and CAD research checklist",
        "paragraphs": [
          "Record the commodity benchmark, currency of denomination, observation timestamp and percentage change over a consistent interval. Check whether the move reflects demand, supply or a change in the benchmark spread. Compare Canadian export volumes and price measures rather than assuming higher spot prices translate immediately into export revenue.",
          "On the Trade90 USD/CAD page, compare the two policy benchmarks, release dates and available government yield observations. Read the latest central-bank statements and evaluate US as well as Canadian data. Compare the currency reaction over the same interval as oil and record other events that could explain it.",
          "A short research note should distinguish the observed price changes, the proposed economic mechanism and contrary evidence. Historical correlation is not a trading rule; correlations may vary over time, and leverage, spreads, gaps and financing costs can amplify risk. No live price or correlation is asserted in this hypothetical guide."
        ]
      }
    ],
    "sources": [
      {
        "name": "Bank of Canada: Understanding exchange rates",
        "url": "https://www.bankofcanada.ca/2020/08/understanding-exchange-rates/"
      },
      {
        "name": "Bank of Canada: Predictive Ability of Commodity Prices for the Canadian Dollar (2016)",
        "url": "https://www.bankofcanada.ca/2016/03/staff-analytical-note-2016-2/"
      },
      {
        "name": "Bank of Canada: Foreign exchange risk premiums and global currency factors (2024)",
        "url": "https://www.bankofcanada.ca/2024/07/staff-analytical-note-2024-20/"
      },
      {
        "name": "Bank of Canada: Flexible Exchange Rates, Commodity Prices and Price Stability (2019)",
        "url": "https://www.bankofcanada.ca/2019/06/flexible-exchange-rates-commodity-prices-and-price-stability/"
      }
    ],
    "relatedPairs": [
      "usd-cad",
      "aud-cad",
      "cad-jpy"
    ],
    "related": [
      "terms-of-trade-australian-dollar",
      "what-is-interest-rate-divergence",
      "how-interest-rates-affect-forex",
      "expected-rate-gaps",
      "forex-fundamental-analysis"
    ]
  }
];
