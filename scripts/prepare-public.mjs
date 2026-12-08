import {cp,mkdir,rm,readdir} from 'node:fs/promises';
await rm('.site-public',{recursive:true,force:true});await mkdir('.site-public');
for(const entry of await readdir('.',{withFileTypes:true})){if(entry.name==='assets'||entry.isFile()&&/\.(css|js|png|svg|ico|webp|txt|xml)$/.test(entry.name))await cp(entry.name,'.site-public/'+entry.name,{recursive:true});}
