import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const outputDirectory = resolve('dist');
const templatePath = resolve(outputDirectory, 'index.html');
const serverEntry = resolve(outputDirectory, 'server', 'entry-server.js');
const template = await readFile(templatePath, 'utf8');
const { render } = await import(pathToFileURL(serverEntry).href);
const renderPage = (source, pathname) => source.replace('<div id="root"></div>', () => '<div id="root">' + render(pathname) + '</div>');

await writeFile(templatePath, renderPage(template, '/'), 'utf8');

const founderDirectory = resolve(outputDirectory, 'founder');
const founderTitle = 'Dr. Germien Amer | Founder of Influencers Planet';
const founderDescription = 'Meet Dr. Germien Amer, founder of Influencers Planet, author and researcher in digital media and influence communication.';
const founderTemplate = template
  .replace(/<title>[^<]*<\/title>/, '<title>' + founderTitle + '</title>')
  .replace(/(property="og:title" content=")[^"]*/, '$1' + founderTitle)
  .replace(/((?:name="description"|property="og:description") content=")[^"]*/g, '$1' + founderDescription);

await mkdir(founderDirectory, { recursive: true });
await writeFile(resolve(founderDirectory, 'index.html'), renderPage(founderTemplate, '/founder/'), 'utf8');
