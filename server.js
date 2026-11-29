const http = require("http");
const fs = require("fs");
const path = require("path");
const { WebSocketServer } = require("ws");
const ROOT = path.join(__dirname, "public");
const records = [];
const mime = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8"};
const server = http.createServer((req,res)=>{
  const pathname=decodeURIComponent((req.url||"/").split("?")[0]);
  const file=path.join(ROOT,pathname==="/"?"index.html":pathname);
  if(!file.startsWith(ROOT)){res.writeHead(403);return res.end("Forbidden");}
  fs.readFile(file,(err,data)=>{if(err){res.writeHead(404);return res.end("Not found");}res.writeHead(200,{"Content-Type":mime[path.extname(file)]||"application/octet-stream"});res.end(data);});
});
const wss=new WebSocketServer({server});
function send(ws,obj){if(ws.readyState===1)ws.send(JSON.stringify(obj));}
function leaderboard(){return [...records].sort((a,b)=>b.days-a.days||b.age-a.age).slice(0,20);}
function broadcast(obj){for(const ws of wss.clients)send(ws,obj);}
wss.on("connection",ws=>{
  send(ws,{type:"leaderboard",records:leaderboard()});
  ws.on("message",raw=>{
    let m;try{m=JSON.parse(raw)}catch{return}
    if(m.type==="saveRecord"){
      const name=String(m.name||"익명").trim().slice(0,16)||"익명";
      const record={name,days:Math.max(0,Math.min(99999,Number(m.days)||0)),age:Math.max(0,Math.min(120,Number(m.age)||0)),ending:String(m.ending||"기록").slice(0,24),createdAt:Date.now()};
      records.push(record);
      records.sort((a,b)=>b.days-a.days||b.age-a.age);
      if(records.length>100)records.length=100;
      broadcast({type:"leaderboard",records:leaderboard()});
    }
  });
});
server.listen(process.env.PORT||3000,()=>console.log("소윤이 키우기: http://localhost:"+(process.env.PORT||3000)));