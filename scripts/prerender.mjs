import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const outputDirectory = resolve('dist');
const templatePath = resolve(outputDirectory, 'index.html');
const serverEntry = resolve(outputDirectory, 'server', 'entry-server.js');
const template = await readFile(templatePath, 'utf8');
const { render } = await import(pathToFileURL(serverEntry).href);

const renderPage = (source, pathname) =>
  source.replace('<div id="root"></div>', () => '<div id="root">' + render(pathname) + '</div>');

const applySeo = (source, title, description) =>
  source
    .replace(/<title>[^<]*<\/title>/, '<title>' + title + '</title>')
    .replace(/(property="og:title" content=")[^"]*/, '$1' + title)
    .replace(/(name="twitter:title" content=")[^"]*/, '$1' + title)
    .replace(/((?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g, '$1' + description);

await writeFile(templatePath, renderPage(template, '/'), 'utf8');

const subRoutes = [
  {
    dir: 'about',
    pathname: '/about/',
    title: 'About Us | Influencer Planet — Overview, Objectives, Vision & Mission',
    description:
      'Discover Influencer Planet: a specialized media communication and knowledge platform for the digital influence industry, its strategic objectives, vision, and mission.',
  },
  {
    dir: 'founder',
    pathname: '/founder/',
    title: 'Dr. Germien Amer | Founder of Influencers Planet',
    description:
      'Meet Dr. Germien Amer, founder of Influencers Planet, Head of Corporate & Internal Communications at The United Bank, author of 8 books, and researcher in digital media.',
  },
  {
    dir: 'articles',
    pathname: '/articles/',
    title: 'Articles & Insights | Influencers Planet — Dr. Germien Amer',
    description:
      'Read Dr. Germien Amer’s specialized columns and articles on digital influence, AI literacy, corporate communication, and media ethics.',
  },
  {
    dir: 'news',
    pathname: '/news/',
    title: 'News & Dispatches | Influencers Planet — Dr. Germien Amer',
    description:
      'Latest press releases, book announcements, Cairo International Book Fair updates, and media dispatches from Influencers Planet.',
  },
  {
    dir: 'podcasts',
    pathname: '/podcasts/',
    title: '#Influencers_Planet Podcast | Cairo Business Radio — Dr. Germien Amer',
    description:
      'Explore all episodes of the #Influencers_Planet podcast hosted by Dr. Germien Amer on Cairo Business Radio covering digital trust and the creator economy.',
  },
  {
    dir: 'events',
    pathname: '/events/',
    title: 'Events, Book Fairs & Speaking | Influencers Planet — Dr. Germien Amer',
    description:
      'Keynote appearances, Cairo International Book Fair signings, media ethics forums, and leadership panels featuring Dr. Germien Amer.',
  },
];

for (const route of subRoutes) {
  const dirPath = resolve(outputDirectory, route.dir);
  const html = applySeo(template, route.title, route.description);
  await mkdir(dirPath, { recursive: true });
  await writeFile(resolve(dirPath, 'index.html'), renderPage(html, route.pathname), 'utf8');
}
