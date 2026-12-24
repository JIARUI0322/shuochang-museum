// 双击即用版：把 MediaPipe 的 wasm/task 分片读入并合成 blob URL（绕过 file:// 的 fetch 限制）
(function(){
 var CHUNKS={wasmSimd:1,wasmNoSimd:1,task:1};
 function loadChunk(name){return new Promise(function(res,rej){var s=document.createElement('script');s.src='package/filedata/'+name;s.onload=res;s.onerror=function(){rej(new Error('chunk '+name))};document.head.appendChild(s)})}
 async function build(prefix,count,type){
  var parts=[];
  for(var i=0;i<count;i++){var name=prefix+'-p'+(i<10?'0'+i:i)+'.js';await loadChunk(name);var b64=window.__MPB64&&window.__MPB64.shift();if(!b64)throw new Error('missing '+name);var bin=atob(b64);var buf=new Uint8Array(bin.length);for(var j=0;j<bin.length;j++)buf[j]=bin.charCodeAt(j);parts.push(buf.buffer)}
  return URL.createObjectURL(new Blob(parts,{type:type}));
 }
 (async function(){try{window.MP_BLOBS={wasmSimd:await build('wasm-simd',CHUNKS.wasmSimd,'application/wasm'),wasmNoSimd:await build('wasm-nosimd',CHUNKS.wasmNoSimd,'application/wasm'),task:await build('task',CHUNKS.task,'application/octet-stream')}}catch(e){console.warn('MP_BLOBS failed',e)}})();
})();
