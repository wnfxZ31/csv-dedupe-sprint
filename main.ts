import {writeFileSync} from 'fs';
const text=`import {readFileSync,readdirSync,writeFileSync} from 'fs';
// CSV dedupe: header once, exact duplicate rows dropped, first
// occurrence and original order kept. One pass, one Set lookup
// per row (size check, no separate has()), one join at the end.
const name=readdirSync('/input')[0];
const lines=readFileSync('/input/'+name,'latin1').split('\\n');
if(lines[lines.length-1]==='')lines.pop(); // single trailing empty line
const seen=new Set(),out=lines.length?[lines[0]]:[];
for(let i=1;i<lines.length;i++){
  const row=lines[i],size=seen.size;
  seen.add(row);                 // rows compared as whole lines
  if(seen.size!==size)out.push(row);
}
writeFileSync('/output/'+name.replace(/\\.in$/,'.out'),
  out.length?out.join('\\n')+'\\n':'','latin1'); // newline per line
`;
writeFileSync((process.env.MAKEFUN_OUTPUT_DIR||'/output')+'/entry.txt',text);
