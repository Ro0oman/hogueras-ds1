// Descarga las imágenes de scripts/imagenes.json (wiki de Fextralife del DS1) y las deja optimizadas en public/img/:
//   hogueras/<id>.webp (720 px, ficha), hogueras/t/<id>.webp (176 px, miniatura), areas/<zona>.webp (arte limpio de la zona)
//   fondo.webp (escena de fondo del menú).  Necesita ffmpeg en el PATH.  Uso: node scripts/imagenes.mjs [--force]
import {readFileSync,writeFileSync,mkdirSync,existsSync,rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const FORCE=process.argv.includes('--force');
const man=JSON.parse(readFileSync('scripts/imagenes.json','utf8'));
const UA={'user-agent':'ds1bonfires fan site image sync (non-commercial)'};
const tmp='.img-tmp';mkdirSync(tmp,{recursive:true});
const get=async(url,name)=>{const f=`${tmp}/${name}`;if(existsSync(f))return f;
 const r=await fetch(url,{headers:UA});if(!r.ok)throw new Error(`${r.status} ${url}`);writeFileSync(f,Buffer.from(await r.arrayBuffer()));return f};
const webp=(src,dst,w,q)=>{if(existsSync(dst)&&!FORCE)return;mkdirSync(dst.replace(/\/[^/]+$/,''),{recursive:true});
 execFileSync('ffmpeg',['-y','-loglevel','error','-i',src,'-vf',`scale='min(${w},iw)':-2`,'-c:v','libwebp','-quality',String(q),dst])};
let n=0;
const cache={};
for(const [id,url] of Object.entries(man.hogueras)){
 const f=cache[url]??=await get(url,url.split('/').pop());
 webp(f,`public/img/hogueras/${id}.webp`,720,78);webp(f,`public/img/hogueras/t/${id}.webp`,176,72);n++;
}
for(const [id,url] of Object.entries(man.areas)){
 const f=cache[url]??=await get(url,url.split('/').pop());
 webp(f,`public/img/areas/${id}.webp`,720,78);n++;
}
if(man.fondo){const f=cache[man.fondo]??=await get(man.fondo,man.fondo.split('/').pop());webp(f,'public/img/fondo.webp',1600,80)}
rmSync(tmp,{recursive:true,force:true});
console.log(`${n} imágenes listas`);
