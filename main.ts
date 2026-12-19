import { readFileSync, writeFileSync, chmodSync, mkdirSync, statSync } from "node:fs";
import { dirname } from "node:path";

// Entry text: source of a Node program (main.mjs) that deduplicates a CSV
// file by whole lines. The header is printed once, duplicate data rows are
// dropped keeping the first occurrence, and order is preserved. The program
// reads and writes latin1 so bytes round-trip exactly, and walks the input
// with an indexOf cursor instead of splitting it into an array of lines.
const entry = String.raw`import{readFileSync,writeFileSync,readdirSync,mkdirSync}from'node:fs';
import{join}from'node:path';
// latin1 keeps bytes exact; trailing \r dropped, output \n.
function run(src,dst){
 const t=readFileSync(src,'latin1');
 if(!t){writeFileSync(dst,'');return;}
 const lim=t.endsWith('\n')?t.length-1:t.length,seen=new Set();
 const parts=[];
 for(let pos=0,q;pos<=lim;pos=q+1){
  q=t.indexOf('\n',pos);if(q<0||q>lim)q=lim;
  const line=t.slice(pos,q>pos&&t.charCodeAt(q-1)===13?q-1:q);
  if(!pos)parts.push(line); // header, never in seen
  else{const n=seen.size;seen.add(line);if(seen.size>n)parts.push(line);}
 }
 writeFileSync(dst,parts.join('\n')+'\n','latin1');
}
const[a,b]=process.argv.slice(2);
if(a)run(a,b||a.replace('/input/','/output/').replace(/\.in$/,'.out'));
else{mkdirSync('/output',{recursive:true});
 for(const f of readdirSync('/input'))if(f.endsWith('.in'))
  run(join('/input',f),join('/output',f.slice(0,-3)+'.out'));}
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
