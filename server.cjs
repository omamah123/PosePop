const http=require('node:http'),fs=require('node:fs')
http.createServer((req,res)=>{
if(req.url!=='/'){res.writeHead(404);return res.end()}
res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'})
res.end(fs.readFileSync(__dirname+'/index.html'))
}).listen(4178,'127.0.0.1',()=>console.log("Open http://127.0.0.1:4178/"))
