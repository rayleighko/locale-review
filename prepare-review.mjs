/** Prepare a private, local set of JSON copies. No checkout or network fetch. */
import {execFileSync} from 'node:child_process';
import {mkdtempSync, readFileSync, realpathSync, statSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, relative, isAbsolute, sep} from 'node:path';

const [ref, source, translation, language, oldPath = source] = process.argv.slice(2);
const limit = 3000000;
function git(...args) {
  return execFileSync('git', args, {maxBuffer:limit, env:{...process.env, GIT_NO_LAZY_FETCH:'1', GIT_TERMINAL_PROMPT:'0'}});
}
function safePath(p) {
  return p && !isAbsolute(p) && !p.includes('\\') && !p.includes(':') &&
    !p.split('/').some(x=>!x || x==='.' || x==='..') && p.endsWith('.json');
}
function local(p) {
  const file=realpathSync(p);
  const rel=relative(realpathSync('.'),file);
  if(rel.startsWith('..'+sep)||isAbsolute(rel))throw Error('File is outside the repository.');
  const s=statSync(file);
  if(!s.isFile()||s.size>limit)throw Error('Expected a JSON file up to 3 MB.');
  return readFileSync(file);
}
function prepare(){
  if(!ref || ref.startsWith('-') || !safePath(source) || !safePath(translation) || !safePath(oldPath) ||
     !language || !/^[a-zA-Z0-9_-]{1,40}$/.test(language) || process.argv.length>7)
    throw Error('Usage: node prepare-review.mjs BASE path/en.json path/fr.json fr [old/path/en.json]');
  if(git('rev-parse','--show-prefix').toString().trim())throw Error('Run from the repository root.');
  if(realpathSync(source)===realpathSync(translation))throw Error('Choose separate source and translation files.');
  const sha=git('rev-parse','--verify','--end-of-options',ref+'^{commit}').toString().trim();
  const inputs=[git('cat-file','blob',sha+':'+oldPath),local(source),local(translation)];
  for (const buf of inputs){
    if(buf.length>limit)throw Error('File exceeds 3 MB.');
    const obj=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(buf));
    if(!obj||typeof obj!=='object'||Array.isArray(obj))throw Error('Expected a JSON object.');
  }
  const folder=mkdtempSync(join(tmpdir(),'locale-review-'));
  const names=['01-source-old.json','02-source-new.json',language+'.translation.json'];
  inputs.forEach((buf,i)=>writeFileSync(join(folder,names[i]),buf,{flag:'wx',mode:0o600}));
  console.log(folder);
  console.log('Base '+sha.slice(0,12)+'. Select all three files with Load Git set. Delete this local folder after review.');
}
try{prepare()}catch(e){console.error(e instanceof SyntaxError?'Invalid JSON. Check your files locally.':e.message);process.exitCode=1}
