import http from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'out');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};
function cacheControl(pathname){
  if(pathname.startsWith('/_next/static/')) return 'public,max-age=31536000,immutable';
  const ext=path.extname(pathname);
  if(['.png','.jpg','.jpeg','.webp','.avif','.woff2'].includes(ext)) return 'public,max-age=604800';
  if(ext==='.html' || pathname==='/') return 'public,max-age=0,must-revalidate';
  return 'public,max-age=3600';
}
http.createServer(async(req,res)=>{try{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));if(!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}const content=await readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':cacheControl(pathname)});res.end(content);}catch{res.writeHead(404);res.end('Not found');}}).listen(4174,'0.0.0.0',()=>console.log('Local: http://localhost:4174'));
