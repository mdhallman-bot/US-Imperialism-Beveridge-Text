/* Classroom PDF Writer v1.1 — standalone text export, no external dependency.
   Copyright 2026. Permission granted to use, copy and adapt for educational purposes.
   Uses built-in PDF Helvetica; non-Latin glyphs are transliterated for this font. */
(function(){'use strict';
const ASCII=(s)=>String(s??'').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/…/g,'...').replace(/[^\x20-\x7e\n\r\t]/g,'?');
const esc=s=>ASCII(s).replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');
function build(doc){
 const entries=[]; let current=[], y=748; const pages=[];
 function begin(){if(current.length)pages.push(current);current=[];y=748;}
 function line(s,size=10,bold=false){if(y<62)begin();current.push(`BT /${bold?'F2':'F1'} ${size} Tf 48 ${y} Td (${esc(s)}) Tj ET`);y-=size+5;}
 function wrap(text,width){const max=Math.max(15,Math.floor(width));const rows=[];for(const paragraph of ASCII(text).replace(/\r/g,'').split('\n')){const words=paragraph.split(/\s+/).filter(Boolean);if(!words.length){rows.push('');continue;}let row='';for(let word of words){while(word.length>max){if(row){rows.push(row);row='';}rows.push(word.slice(0,max));word=word.slice(max);}if(!word)continue;if(!row)row=word;else if((row+' '+word).length<=max)row+=' '+word;else{rows.push(row);row=word;}}if(row)rows.push(row);}return rows;}
 function paragraph(t,sz=10,bold=false){for(const tline of wrap(t,sz>11?65:90))line(tline,sz,bold);y-=8;}
 paragraph(doc.title||'Student assignment',16,true);
 paragraph('Alias: '+(doc.alias||'Not set'),12,true);
 paragraph('Completion grade: '+(doc.grade||'0% (0 of 2 required responses completed)'),12,true);
 paragraph('Date: '+new Date().toLocaleDateString(),10);
 y-=10;
 for(const section of (doc.sections||[])){paragraph(section.title||'',12,true);paragraph(section.text||'(No response)',10);}
 if(current.length)pages.push(current);
 const objects=[null];const add=obj=>{objects.push(obj);return objects.length-1};
 const font=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
 const boldFont=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
 const pagesId=add(null);const ids=[];
 for(let p=0;p<pages.length;p++){const footer=`BT /F1 9 Tf 48 34 Td (Page ${p+1} of ${pages.length}) Tj ET`;const stream=pages[p].join('\n')+'\n'+footer+'\n';const streamId=add(`<< /Length ${stream.length} >>\nstream\n${stream}endstream`);ids.push(add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${font} 0 R /F2 ${boldFont} 0 R >> >> /Contents ${streamId} 0 R >>`));}
 objects[pagesId]=`<< /Type /Pages /Kids [${ids.map(v=>v+' 0 R').join(' ')}] /Count ${ids.length} >>`;
 const catalog=add(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);
 let result='%PDF-1.4\n';const positions=[0];for(let i=1;i<objects.length;i++){positions.push(result.length);result+=`${i} 0 obj\n${objects[i]}\nendobj\n`;}
 const start=result.length;result+=`xref\n0 ${objects.length}\n0000000000 65535 f \n`;
 for(let i=1;i<objects.length;i++)result+=String(positions[i]).padStart(10,'0')+' 00000 n \n';
 result+=`trailer\n<< /Size ${objects.length} /Root ${catalog} 0 R >>\nstartxref\n${start}\n%%EOF`;
 return new TextEncoder().encode(result);
}
window.BeveridgePDF={build,download(doc,file){const bytes=build(doc),url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'})),a=document.createElement('a');a.href=url;a.download=file;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},3000);}};
})();