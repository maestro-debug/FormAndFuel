// Samples the existing movement-lab drawings (workouts.js) so pages reuse them exactly.
const fs=require('fs'),path=require('path'),site=path.join(__dirname,'..','site');
const src=fs.readFileSync(path.join(site,'workouts.js'),'utf8');
const code=src.slice(src.indexOf('const p=(x,y)'),src.indexOf('function stop()'));
const keys=Object.keys(new Function(fs.readFileSync(path.join(site,'moves.js'),'utf8')+';return MOVES')());
const out={};
for(const key of keys){out[key]=[];for(let i=0;i<13;i++){
 const els={},$=id=>els[id]||(els[id]={a:{},setAttribute(k,v){this.a[k]=v},toggleAttribute(k,v){this.a[k]=v}});
 new Function('$','key','pos',code+';draw();')($,key,i/12*50);
 const pts=id=>(($(id).a.d||'').match(/M[^M]+/g)||[]).map(s=>(s.match(/-?\d+(\.\d+)?/g)||[]).map(Number)).map(n=>{const r=[];for(let j=0;j<n.length;j+=2)r.push([+n[j].toFixed(1),+n[j+1].toFixed(1)]);return r;});
 const l=[['floor',[[35,219],[325,219]]]];
 // prop uses H and V commands, so keep its path text
 for(const [id,c] of [['far','far'],['leg','limb'],['body','limb'],['arm','limb'],['focus','spot']])for(const s of pts(id))l.push([c,s]);
 out[key].push({l,d:$('prop').a.d||'',h:[+(+$('head').a.cx).toFixed(1),+(+$('head').a.cy).toFixed(1)],
  w:$('weight').a.hidden?[]:[[+$('weight').a.x+8,+$('weight').a.y+4,8]]});
}}
process.stdout.write(JSON.stringify(out));
