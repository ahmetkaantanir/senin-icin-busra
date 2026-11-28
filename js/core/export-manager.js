export function downloadBlob(blob,name) {const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);}
export function downloadText(text,name){downloadBlob(new Blob(['\uFEFF',text],{type:'text/plain;charset=utf-8'}),name);}
export function downloadCanvas(canvas,name){return new Promise((resolve,reject)=>{try{canvas.toBlob(blob=>{if(!blob){reject(new Error('Görsel hazırlanamadı'));return;}downloadBlob(blob,name);resolve();},'image/png');}catch(error){reject(error);}});}
