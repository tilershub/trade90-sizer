import { defineConfig } from "astro/config";
import svelte from "@astrojs/svelte";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import robotsTxt from "astro-robots-txt";
import { lessons } from "./src/data/v2-lessons.js";
const editorialDates=new Map(lessons.filter(l=>/^\d{4}-\d{2}-\d{2}$/.test(l.updated)).map(l=>["/learn/"+l.slug+"/",l.updated]));

export default defineConfig({
  site: "https://tradeninety.com",
  integrations: [
    tailwind(),
    svelte(),
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        // Keep error/retired routes out of the sitemap even if generated.
        return !/^\/(?:404\/?|sign-in\/?)$/.test(path) &&
          !/^\/(?:calculator|research)\//.test(path);
      },
      serialize(item) {
        const p = new URL(item.url).pathname;
        if (p === "/") return {...item,priority:1.0,changefreq:"weekly"};
        if (p === "/methodology/" || p === "/learn/") return {...item,priority:0.8,changefreq:"monthly"};
        if (p.startsWith("/learn/")) return {...item,priority:0.7,changefreq:"monthly",...(editorialDates.has(p)?{lastmod:editorialDates.get(p)}:{})};
        if (p === "/weekly/" || p === "/next-fed-meeting/") return {...item,priority:0.9,changefreq:"daily"};
        if (p.startsWith("/markets/")) return {...item,priority:0.8,changefreq:"weekly"};
        if (p.startsWith("/weekly/") || /^\/decisions\/[a-z]+-\d{4}-\d{2}-\d{2}\/$/.test(p)) return {...item,priority:0.6,changefreq:"yearly"};
        return {...item,priority:0.4,changefreq:"monthly"};
      }
    }),
    robotsTxt({
      policy: [
        {userAgent:"*",allow:"/"},
        // AI answer engines are welcome to read and cite the research pages.
        ...["GPTBot","OAI-SearchBot","ChatGPT-User","ClaudeBot","Claude-SearchBot","Claude-User","PerplexityBot","Perplexity-User","Google-Extended","Applebot-Extended","CCBot","bingbot"].map(userAgent=>({userAgent,allow:"/"}))
      ],
      sitemap:"https://tradeninety.com/sitemap.xml"
    })
  ]
});
