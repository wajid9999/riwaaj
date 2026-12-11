(function(){
 try{
  var m=location.hash.match(/(?:^|&)data=([^&]+)/);
  if(!m)return;
  var encoded=decodeURIComponent(m[1]).replace(/-/g,'+').replace(/_/g,'/');
  var binary=atob(encoded);var bytes=Uint8Array.from(binary,function(c){return c.charCodeAt(0)});
  var data=JSON.parse(new TextDecoder().decode(bytes));
  if(window.INV&&window.INV.CFG&&data&&typeof data==='object'&&!Array.isArray(data)){
   var cfg=window.INV.CFG;Object.keys(cfg).forEach(function(k){delete cfg[k]});Object.assign(cfg,data);
  }
 }catch(e){console.warn('Invitation link data could not be read',e)}
})();