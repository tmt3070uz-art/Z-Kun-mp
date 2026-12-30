// hamma xarita va rejimlar uchun tezlashtirish
(()=>{
// harakatsiz jismlarni birlashtirish: yuklangach 2 s kuzatib, faqat qimirlamaganlari olinadi
const snap=o=>{o.updateMatrixWorld();return o.matrixWorld.elements.join()+o.visible};
const lm=loadMap;loadMap=function(i){if(mapLoaded)return;const before=new Set(S.children);lm(i);
 let tries=0;const run=()=>{
  const L=S.children.filter(o=>!before.has(o)&&walls.includes(o)&&o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.visible&&!o.children.length&&!o.renderOrder&&o.frustumCulled&&o.material&&!o.material.transparent&&o.material.visible&&!o.material.isShaderMaterial&&o.onBeforeRender===T.Object3D.prototype.onBeforeRender);
  const was=L.map(snap);
  setTimeout(()=>{const still=L.filter((o,k)=>{if(o.parent!==S||snap(o)!==was[k])return false;const g=o.geometry;g.boundingSphere||g.computeBoundingSphere();return g.boundingSphere.radius<60});
   if(still.length>40){const root=new T.Group();for(const o of still)root.add(o);root.updateMatrixWorld(true);mergeStatic(root);
    for(const o of[...root.children]){S.add(o);o.matrixAutoUpdate=false;o.updateMatrix()}}},2000)};
 setTimeout(run,1500)};
})();
