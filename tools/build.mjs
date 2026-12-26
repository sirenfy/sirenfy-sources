import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';
import assert from 'node:assert/strict';
const [repo,sha,out,previous] = process.argv.slice(2);
assert.match(repo,/^[\w.-]+\/[\w.-]+$/);
assert.match(sha,/^[a-f0-9]{40}$/);
const read = path => JSON.parse(readFileSync(path,'utf8'));
const dir='assets/sources/';
const catalog=read(dir+'index.json');
assert.equal(catalog.apiVersion,2);
assert(catalog.sources.length>0);
const old=previous?read(previous).sources:[];
const keys=new Set();
const version=/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
catalog.sources=catalog.sources.map(({file,...entry})=>{
  const {key}=entry;
  assert.match(key,/^[\w-]{1,100}$/);
  assert(key!=='_app' && !keys.has(key),key);
  keys.add(key);
  assert.equal(file,key+'.js');
  for(const field of ['name','type','category','description']) assert.equal(typeof entry[field],'string');
  assert.match(entry.version,version);
  assert.match(entry.minAppVersion,version);
  const code=readFileSync(dir+file);
  assert(code.length>0 && code.length<=4194304);
  new Script(code.toString('utf8'),{filename:file});
  const sha256=createHash('sha256').update(code).digest('hex');
  const last=old.find(s=>s.key===key);
  if(last){
    const parts=last.version.split('.');
    const delta=entry.version.split('.').map((v,i)=>Number(v)-Number(parts[i])).find(n=>n!==0)??0;
    assert(delta>0 || (delta===0 && last.sha256===sha256),key+' — увеличьте версию плагина');
  }
  return {...entry,apiVersion:2,url:'https://raw.githubusercontent.com/'+repo+'/'+sha+'/'+dir+file,sha256};
});
writeFileSync(out,JSON.stringify(catalog,null,2)+'\n');
console.log(catalog.name,catalog.sources.map(x=>x.key+' '+x.version));
