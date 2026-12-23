const fs = require('node:fs');
const { join, dirname, resolve } = require('node:path');
const root = resolve(__dirname,'..');
const at = p => resolve(root,p);
const readFileSync=(p,...args)=>fs.readFileSync(at(p),...args);
const writeFileSync=(p,...args)=>fs.writeFileSync(at(p),...args);
const mkdirSync=(p,...args)=>fs.mkdirSync(at(p),...args);
const readdirSync=(p,...args)=>fs.readdirSync(at(p),...args);
const rmSync=(p,...args)=>fs.rmSync(at(p),...args);
const existsSync=p=>fs.existsSync(at(p));
const { createHash } = require('node:crypto');
const yaml = require('js-yaml');
const { Resvg } = require('@resvg/resvg-js');
const assert = require('node:assert/strict');
const origin = 'https://docs.airframes.io';
const output = 'static/discovery-og';
const manifestFile = 'src/discovery/generated.json';
const stampFile = 'src/discovery/generated.sha256';
const esc = text => String(text).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function walk(dir, regex) {return readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?walk(join(dir,d.name),regex):regex.test(d.name)?[join(dir,d.name)]:[]);}
function wrap(value, max) {
  const lines=[];
  for (const word of value.split(/\s+/)) {
    if (lines.length && (lines.at(-1)+' '+word).length<=max) lines[lines.length-1]+=' '+word;
    else lines.push(word);
  }
  return lines;
}
function card(title, label, section) {
  const lines=wrap(title,30).slice(0,4);
  if (wrap(title,30).length>4) lines[3]=lines[3].slice(0,27)+'…';
  const logo=readFileSync('static/img/logo.svg').toString('base64');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630">
    <defs><pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0V42" fill="none" stroke="#224d64" opacity=".55"/></pattern></defs>
    <rect width="1200" height="630" fill="#071424"/><rect width="1200" height="630" fill="url(#grid)"/>
    <rect x="840" y="48" width="306" height="534" rx="25" fill="#102b40"/><g fill="none" stroke="#4fe3c2" opacity=".65" stroke-width="5"><rect x="907" y="172" width="172" height="274" rx="10"/><path d="M936 224h114m-114 44h114m-114 44h114m-114 44h70"/><path d="M872 202h30m-30 50h30m-30 50h30m-30 50h30"/></g>
    <image x="58" y="50" width="65" height="65" xlink:href="data:image/svg+xml;base64,${logo}"/><text x="145" y="96" fill="#e9f5ff" font-size="38" font-weight="bold">Airframes Docs</text>
    <text x="58" y="186" fill="#4fe3c2" font-size="23" font-weight="bold">${esc(label.toUpperCase())}</text>
    ${lines.map((line,i)=>`<text x="58" y="${245+i*62}" fill="#e9f5ff" font-size="49" font-weight="bold">${esc(line)}</text>`).join('')}
    <text x="59" y="542" fill="#bdcedb" font-size="25">${esc(section)}</text>
    <text x="59" y="584" fill="#9cbbce" font-size="22">docs.airframes.io</text></svg>`;
  const png=new Resvg(svg,{font:{defaultFontFamily:process.platform==='darwin'?'Arial':'DejaVu Sans',loadSystemFonts:true}}).render().asPng();
  const id=createHash('sha256').update(png).digest('hex').slice(0,16);
  const path=`discovery-og/${id}.png`;writeFileSync('static/'+path,png);return '/'+path;
}
function generate() {
  const files=[...walk('docs',/\.mdx?$/),...walk('api',/\.mdx?$/)]
    .filter(file=>!file.replaceAll('\\','/').split('/').some(part=>part.startsWith('_'))).sort();
  const hash=createHash('sha256');
  for(const file of ['scripts/discovery.cjs','static/img/logo.svg',...files]){
    hash.update(file.replaceAll('\\','/'));hash.update(readFileSync(file));
  }
  const stamp=hash.digest('hex');
  if(existsSync(stampFile)&&existsSync(manifestFile)&&readFileSync(stampFile,'utf8')===stamp&&existsSync('static/robots.txt')&&existsSync('static/llms.txt')){
    try {
      const old=JSON.parse(readFileSync(manifestFile,'utf8'));
      if(old && typeof old==='object' && !Array.isArray(old) && old.home && old.reference &&
        Object.values(old).every(path=>typeof path==='string' && /^\/discovery-og\/[a-f0-9]{16}\.png$/.test(path) && existsSync('static'+path))){
        console.log('Documentation discovery assets are up to date');return;
      }
    } catch { /* Recover from incomplete generated assets. */ }
  }
  rmSync(output,{recursive:true,force:true});mkdirSync(output,{recursive:true});mkdirSync(dirname(manifestFile),{recursive:true});
  const images={home:card('Airframes documentation','Documentation','Explore the platform and start feeding'),reference:card('Airframes API Reference','API reference','REST API · operations and examples')};
  for(const sourcePath of files) {
    const file=sourcePath.replaceAll('\\','/');
    const source=readFileSync(file,'utf8');
    const fm=source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    const data=fm?yaml.load(fm[1])||{}:{};
    if(data.draft||data.unlisted) continue;
    const title=String(data.title||source.match(/^#\s+(.+)$/m)?.[1]||file.split('/').at(-1).replace(/\.mdx?$/,'').replace(/[-_]/g,' '));
    const parts=file.split('/');
    const section=parts[0]==='api'?'REST API':parts.length>2?parts[1].replace(/[-_]/g,' '):'Airframes platform';
    // Keep duplicate titles distinct through the source path, without inventing claims.
    images['@site/'+file]=card(title,parts[0]==='api'?'API documentation':'Documentation',section+' · '+parts.at(-1).replace(/\.mdx?$/,'').replace(/[-_]/g,' '));
  }
  assert.ok(new Set(Object.values(images)).size===Object.keys(images).length,'Duplicate social cards');
  writeFileSync(manifestFile,JSON.stringify(images,null,2)+'\n');
  writeFileSync('static/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  writeFileSync('static/llms.txt',`# Airframes documentation\n\n> Official guidance for the Airframes platform, radio feeders, software and API.\n\n- [Getting started](${origin}/docs/getting_started)\n- [Feeding the network](${origin}/docs/feeding/how)\n- [xng](${origin}/docs/xng)\n- [Airwaves OS](${origin}/docs/aros/introduction)\n- [Platform products](${origin}/docs/platform)\n- [API documentation](${origin}/api)\n- [API reference](${origin}/api-reference)\n- [Sitemap](${origin}/sitemap.xml)\n`);
  writeFileSync(stampFile,stamp);
  console.log('Generated '+Object.keys(images).length+' docs social cards');
}
function verify() {
  const images=JSON.parse(readFileSync(manifestFile,'utf8'));
  const used=new Set();
  function check(permalink,path) {
    const file='build'+(permalink.endsWith('.html')?permalink:permalink.replace(/\/$/,'')+'/index.html');
    const html=readFileSync(file,'utf8');
    const match=html.match(/<meta[^>]*property=(?:"og:image"|og:image)[^>]*content=(?:"([^"]+)"|([^\s>]+))[^>]*>/);
    assert.equal(match?.[1]||match?.[2],origin+path,'Incorrect social card for '+permalink);
    const png=readFileSync('build'+path);
    assert.equal(png.readUInt32BE(16),1200);assert.equal(png.readUInt32BE(20),630);
    assert.match(html,/<link[^>]*rel=(?:"canonical"|canonical)/);
    used.add(path);
  }
  check('/',images.home);
  check('/api-reference',images.reference);
  const builtSources=new Set();
  for(const file of walk('.docusaurus/docusaurus-plugin-content-docs',/\.json$/)) {
    const doc=JSON.parse(readFileSync(file,'utf8'));
    if(!doc.source || !doc.permalink || doc.draft || doc.unlisted)continue;
    assert.ok(images[doc.source],'Missing generated image for '+doc.source);
    builtSources.add(doc.source);
    // Docusaurus parses YAML and resolves explicit image assets before applying our fallback.
    if(!doc.frontMatter?.image)check(doc.permalink,images[doc.source]);
  }
  for(const source of Object.keys(images)) {
    if(source.startsWith('@site/'))assert.ok(builtSources.has(source),'Missing built doc for '+source);
  }
  console.log('Verified '+used.size+' page-specific documentation social cards');
}
module.exports = {generate,verify};
if (require.main === module) process.argv.includes('--verify')?verify():generate();
