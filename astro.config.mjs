import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://lucap28.github.io',
  base: '/studium-generale-website',
  integrations: [
    starlight({
      title: 'Geisternetze & Meeresplastik',
      defaultLocale: 'de',
      tableOfContents: false, 
	  customCss: ['./src/styles/custom.css'],
      sidebar: [
        { label: '1. Ursachen & Ausmaß', link: '/ta1/' },
        { label: '2. Folgen & Entstehung', link: '/ta2/' },
        { label: '3. Bergung & Wiederverwertung', link: '/ta3/' },
		{ label: '4. Healthy Seas & Bracenet', link: '/ta4/' },
		{ label: '5. Wirtschaftliche Analyse', link: '/ta5/' },
		{ label: '6. Bewertung der ökologische Wirksamkeit & Nachhaltigkeit', link: '/ta6/' },
      ],
    }),
  ],
});