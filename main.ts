import { readFileSync, writeFileSync, chmodSync, mkdirSync, statSync } from "node:fs";
import { dirname } from "node:path";

// Entry text: source of a Node program (main.mjs) that deduplicates a CSV
// file by whole lines. The header is printed once, duplicate data rows are
// dropped keeping the first occurrence, and order is preserved.
const entry = String.raw`import{readFileSync,writeFileSync,readdirSync,mkdirSync}from'node:fs';
import{basename,join}from'node:path';
// CRLF: a trailing \r is dropped; output lines all end with \n.
function run(src,dst){
 const text=readFileSync(src,'utf8');
 if(!text){writeFileSync(dst,'');return;}
 const lines=text.split('\n');
 if(lines.at(-1)==='')lines.pop();
 const strip=s=>s.endsWith('\r')?s.slice(0,-1):s;
 const seen=new Set(),out=[strip(lines[0])];
 for(let i=1;i<lines.length;i++){
  const line=strip(lines[i]);
  if(!seen.has(line)){seen.add(line);out.push(line);}
 }
 writeFileSync(dst,out.join('\n')+'\n');
}
const[a,b]=process.argv.slice(2);
if(a)run(a,b||a.replace('/input/','/output/').replace(/\.in$/,'.out'));
else{
 mkdirSync('/output',{recursive:true});
 for(const f of readdirSync('/input').filter(f=>f.endsWith('.in')))
  run(join('/input',f),join('/output',basename(f,'.in')+'.out'));
}
`;

const out = process.env.ENTRY_OUT || "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry);
chmodSync(out, 0o644);

const back = readFileSync(out, "utf8");
if (back !== entry) throw new Error("entry read-back mismatch");
if ((statSync(out).mode & 0o777) !== 0o644)
  throw new Error("entry mode is not 0644");
if (back.length < 1 || back.length > 1000)
  throw new Error(`entry length ${back.length} outside 1..1000`);
console.log(`entry written: ${back.length} chars`);
