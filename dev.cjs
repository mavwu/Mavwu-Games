'use strict';
// Local static preview; optional same-origin proxy to the independently running game.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),{parseArgs}=require('node:util');
const {values:args}=parseArgs({options:{port:{type:'string'},host:{type:'string'},strictPort:{type:'boolean'}}});
const assets={'/':'index.html','/index.html':'index.html','/style.css':'style.css','/art.js':'art.js','/logo.svg':'logo.svg','/decompress-cover.jpg':'decompress-cover.jpg','/fonts/host.woff2':'fonts/host.woff2','/fonts/bricolage.woff2':'fonts/bricolage.woff2','/fonts/host-OFL.txt':'fonts/host-OFL.txt','/fonts/bricolage-OFL.txt':'fonts/bricolage-OFL.txt'},mimes={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};
const upstream=process.env.GAME_UPSTREAM?new URL(process.env.GAME_UPSTREAM):null;
let gameChild=null;
if(process.env.GAME_ENTRY){
  if(!upstream||upstream.hostname!=='127.0.0.1'||!upstream.port)throw Error('GAME_ENTRY requires a loopback GAME_UPSTREAM and port');
  const entry=path.resolve(process.env.GAME_ENTRY);
  gameChild=require('node:child_process').spawn(process.execPath,[entry],{cwd:path.dirname(entry),env:{...process.env,HOST:'127.0.0.1',PORT:upstream.port,GAME_BASE_PATH:'/decompress',COOKIE_SECURE:'0',PUBLIC_ORIGIN:'',DATA_DIR:process.env.GAME_DATA_DIR||path.join(path.dirname(entry),'data')},stdio:'inherit'});
  gameChild.once('exit',code=>{if(code)console.error('Game preview exited with code '+code)});
  process.on('exit',()=>gameChild.kill());
  process.on('SIGTERM',()=>{gameChild.kill();process.exit(0)});
  process.on('SIGINT',()=>{gameChild.kill();process.exit(0)});
}
if(upstream&&upstream.protocol!=='http:')throw Error('Local GAME_UPSTREAM must use http://');
const server=http.createServer((req,res)=>{
  const p=new URL(req.url,'http://localhost').pathname;
  if(p==='/decompress'||p.startsWith('/decompress/')){
    if(!upstream){res.writeHead(503,{'Content-Type':'text/plain'});return res.end('Start Decompress with GAME_BASE_PATH=/decompress and set GAME_UPSTREAM to its local origin.')}
    const remote=http.request(upstream.origin+req.url,{method:req.method,headers:{...req.headers,host:req.headers.host||upstream.host}},r=>{res.writeHead(r.statusCode,r.headers);r.pipe(res)});remote.on('error',()=>{if(!res.headersSent)res.writeHead(502);res.end('Game preview unavailable')});req.pipe(remote);return
  }
  if(p==='/health'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('ok')}
  if((req.method!=='GET'&&req.method!=='HEAD')||!Object.hasOwn(assets,p)){res.writeHead(404);return res.end('Not found')}
  const file=assets[p],data=fs.readFileSync(path.join(__dirname,'public',file));res.writeHead(200,{'Content-Type':mimes[path.extname(file)],'Content-Length':data.length,'Cache-Control':'no-cache'});res.end(req.method==='HEAD'?undefined:data)
});
server.listen(Number(args.port||process.env.PORT||8087),args.host||process.env.HOST||'127.0.0.1',()=>console.log('Mavwu Games listening on http://'+(args.host||process.env.HOST||'127.0.0.1')+':'+server.address().port));
