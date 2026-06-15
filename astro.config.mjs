// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
  site: 'https://novi-sad-handbook.netlify.app',
  integrations: [
    starlight({
      title: "Novi Sad Citizen's Handbook",
      description:
        'A free, practical guide to civic life in Novi Sad: how the city is governed, how to take part, and how to organize your neighborhood.',
      editLink: {
        baseUrl: 'https://github.com/NSRelaTech/handbook/edit/main/',
      },
      lastUpdated: true,
      pagefind: true,
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        sr: { label: 'Srpski', lang: 'sr' },
        ru: { label: 'Русский', lang: 'ru' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/NSRelaTech/handbook' },
      ],
      sidebar: [
        { label: 'Start here', items: [{ slug: 'start/about' }] },
        { label: 'How Novi Sad is governed', items: [{ slug: 'government/overview' }] },
        { label: 'Get involved', items: [{ slug: 'get-involved/overview' }] },
        { label: 'Organize your neighborhood', items: [{ slug: 'organize/overview' }] },
        { label: 'Resources', items: [{ slug: 'resources/overview' }] },
      ],
    }),
  ],
});
