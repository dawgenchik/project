import svgLoader from "vite-svg-loader";
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  css: ["@/styles/styles.less"],
  devtools: { enabled: true },
  modules: ["@pinia/nuxt"],
  
    nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        "/events",
        "/events/nirvana",
        "/events/stuff",
        "/events/sade",
        "/events/malevich",
        "/events/tatler",
        "/events/hatters",
      ],
    },
  },

  vite: {
    plugins: [svgLoader()],
    css: {
      preprocessorOptions: {
        less: {
          additionalData: `
            @import "@/styles/variables.less";
            @import "@/styles/mixins.less";
          `,
        },
      },
    },
  },
});
