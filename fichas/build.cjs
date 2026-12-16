// Después de next build. Empaquetar sólo presentación, no la API ni sus bases.
const fs = require('node:fs'), path = require('node:path'), esbuild = require('esbuild');
const root = path.resolve(__dirname,'../apps/dashboard');
const read = f => fs.readFileSync(path.join(root, f),'utf8');
const css = JSON.parse(read('.next/app-build-manifest.json')).pages['/layout']
  .filter(x=>x.endsWith('.css')).map(x=>read('.next/'+x)).join('\n')
  .replace(/\/_next\/(static\/media\/[\w.-]+\.woff2)/g, (_,file)=>'data:font/woff2;base64,'+fs.readFileSync(path.join(root,'.next',file)).toString('base64'));
const fonts = [...css.matchAll(/\.(\w+)\{--font-[^:]+:/g)].map(m=>m[1]).join(' ');
if (!fonts || css.includes('/_next/') || /<\/style/i.test(css)) throw Error('CSS no autónomo');
function readWorker(){return fs.readFileSync('worker.jsx','utf8')+(process.argv.includes('--local')?'\nexport {render};':'')}
const home = read('src/components/site/Home.tsx');
const nav = read('src/components/landing/LandingNav.tsx').replace('{open && (','{true && (').replace('id="menu-movil"','hidden id="menu-movil"');
if(!nav.includes('hidden id="menu-movil"')) throw Error('Revisar menú');
const {empresas} = JSON.parse(read('data/datos-mx/empresas/tanda1.json'));
const nombres = Object.fromEntries(Object.entries(empresas).map(([r,x])=>[r,{n:x.n,s:x.s.slice(0,1)}]));
const {listas} = JSON.parse(read('data/datos-mx/empresas/listas.json'));
const virtual = {
  'next/link':`export default 'a';`,
  'next/navigation':`export const usePathname=()=>'/datos/empresa/';`,
  '@/components/site/Home':home.slice(home.indexOf('export function Wrap'),home.indexOf('const fecha =',home.indexOf('export function Eyebrow'))),
  '@/components/landing/LandingNav':nav,
  '@/lib/datosMxTanda':`const listas=()=>${JSON.stringify(listas)}; const tanda=()=>(${JSON.stringify(nombres)}); ` + read('src/lib/datosMxTanda.ts').split('export function relacionadas').map((x,i)=>i?'export function relacionadas'+x:'').join(''),
  'estilo':`export const css=${JSON.stringify(css)},fonts=${JSON.stringify(fonts)};`,
};
// No reconstruir el índice en cada petición.
virtual['@/lib/datosMxTanda']=virtual['@/lib/datosMxTanda'].replace('const listas=()=>','const ls0=').replace('const tanda=()=>','const listas=()=>ls0,tanda=()=>t0,t0=');
fs.mkdirSync('dist/public',{recursive:true});
esbuild.build({stdin:{contents:readWorker(),loader:'jsx',resolveDir:__dirname},outfile:process.argv.includes('--local')?'dist/render.mjs':'dist/code/worker.mjs',bundle:true,minify:true,format:'esm',platform:'browser',jsx:'automatic',tsconfig:root+'/tsconfig.json',define:{'process.env.NODE_ENV':'"production"'},plugins:[{name:'sin-next',setup(b){
 b.onResolve({filter:/.*/},a=>Object.hasOwn(virtual,a.path)?{path:a.path,namespace:'vista'}:undefined);
 b.onLoad({filter:/.*/,namespace:'vista'},a=>({contents:virtual[a.path],loader:'tsx',resolveDir:root+'/src/components/landing'}));
}}]}).catch(()=>process.exitCode=1);
