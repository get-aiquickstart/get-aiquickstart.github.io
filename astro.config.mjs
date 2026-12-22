// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

// https://astro.build/config
export default defineConfig({
  site: "https://aiquickst.art",
  integrations: [
    starlight({
      title: "AI QuickStart",
      head: [
        {
          tag: 'script',
          attrs: {
            async: true,
            src: 'https://www.googletagmanager.com/gtag/js?id=G-3GTSPZR1PG',
          },
        },
        {
          tag: 'script',
          content: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-3GTSPZR1PG');
          `,
        },
      ],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/withastro/starlight",
        },
      ],
      sidebar: [
        // {
        //   label: "Overview",
        //   slug: "workshop/module01",
        // },
        {
          label: "Current Version",
          items: [
            {
              label: "Onboarding",
              slug: "groq_curriculum/onboarding",
            },
            {
              label: "Python Development",
              slug: "groq_curriculum/python_development",
            },
            {
              label: "Groq",
              slug: "groq_curriculum/groq",
            },
            {
              label: "Using SDKs",
              slug: "groq_curriculum/using_sdks",
            },
            // {
            //   label: "Chat History",
            //   slug: "curriculum/chat_history",
            // },
            // {
            //   label: "LangChain (in progress)",
            //   slug: "curriculum/langchain",
            // }
          ]
        }
      ],
    }),
  ],
});
