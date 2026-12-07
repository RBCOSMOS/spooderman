
import * as T from 'three';
const scene=new T.Scene();scene.background=new T.Color(0x8799b7);scene.fog=new T.FogExp2(0x8799b7,.0015);const camera=new T.PerspectiveCamera(70,innerWidth/innerHeight,.1,1600);const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.25));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;document.body.prepend(renderer.domElement);scene.add(new T.HemisphereLight(0xb9dcff,0x44374c,2));const sun=new T.DirectionalLight(0xffbd85,3.5);sun.position.set(-80,130,40);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-100,right:100,top:100,bottom:-100,far:350});scene.add(sun,sun.target);
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);let seed=123;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;const mat=(c,e=0)=>new T.MeshStandardMaterial({color:c,emissive:e,roughness:.75});const road=mat(0x202937),side=mat(0x68788b),red=mat(0xe72c55),blue=mat(0x152c50),white=mat(0xeaffff,0x77aabb);function box(w,h,d,m,x,y,z,parent=scene){let o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}const ground75=box(1400,1,1400,road,0,-.5,0);const buildings=[],targets=[],npcs=[],cores=[];
function facade(){let c=document.createElement('canvas');c.width=512;c.height=1024;;let g=c.getContext('2d');g.scale(4,4);g.fillStyle='#283b50';g.fillRect(0,0,128,256);for(let y=0;y<256;y+=32)for(let x=0;x<128;x+=32){g.fillStyle='#152435';g.fillRect(x+3,y+4,26,24);g.fillStyle=rnd()>.4?'#'+['e9b976','80c9e2','526d93'][Math.floor(rnd()*3)]:' #26394c'.trim();g.fillRect(x+6,y+6,20,19);g.fillStyle='#304456';g.fillRect(x+15,y+6,2,19);g.fillStyle='#ffffff22';g.beginPath();g.moveTo(x+6,y+6);g.lineTo(x+24,y+6);g.lineTo(x+6,y+23);g.fill();g.fillStyle='#8195a5';g.fillRect(x,y+29,32,1)}let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}const tex=facade();for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++){let x=i*48+24,z=j*48+24,w=23+rnd()*10,d=23+rnd()*10,h=25+rnd()*95;box(37,.35,37,side,x,.175,z);let t=tex.clone();t.repeat.set(w/12,h/20);t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;let m=new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0x71849b,emissiveIntensity:.23,metalness:.55,roughness:.28});let b=box(w,h,d,m,x,h/2,z);buildings.push({x,z,w,d,h,b});targets.push(b);targets.push(box(w+.7,.6,d+.7,side,x,h,z));targets.push(box(w*.35,2,d*.3,blue,x,h+1,z));if(rnd()>.65)targets.push(box(.15,5,.15,white,x,h+4,z))}
const stripe=mat(0xc6ad73);for(let i=-5;i<=5;i++)for(let j=-27;j<=27;j++){box(.13,.025,4,stripe,i*48,.02,j*10);box(4,.025,.13,stripe,j*10,.02,i*48)}

const sky=new T.Mesh(new T.SphereGeometry(900,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{night:{value:0}},vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float night;varying vec3 v;void main(){vec3 d=normalize(v);float h=max(0.,d.y);vec3 c=mix(vec3(.95,.52,.35),vec3(.10,.24,.49),pow(h,.45));float sun=pow(max(0.,dot(d,normalize(vec3(-.8,.17,.4)))),180.);float star=step(.998,fract(sin(dot(floor(d*650.),vec3(12.9898,78.233,37.719)))*43758.5453))*step(.05,d.y);gl_FragColor=vec4(mix(c+sun*vec3(1.,.8,.4),vec3(.015,.025,.085)+star*.8,night),1.);}` }));scene.add(sky);
const pole=mat(0x354453),leaf=mat(0x416c52),bark=mat(0x5c453b),lamp=mat(0xffe2a0,0xffb34d),trim=mat(0x9daebb);lamp.emissiveIntensity=2;
for(let b of buildings){for(let k of [-1,1]){box(.22,b.h,.22,trim,b.x+k*b.w/2,b.h/2,b.z-b.d/2);box(.22,b.h,.22,trim,b.x+k*b.w/2,b.h/2,b.z+b.d/2);}let x=b.x-17,z=b.z-17;box(.18,5,.18,pole,x,2.5,z);box(1.4,.15,.35,lamp,x+.5,5,z);box(.35,2.8,.35,bark,b.x+16,1.4,z);let tree=new T.Mesh(new T.IcosahedronGeometry(1.8,1),leaf);tree.position.set(b.x+16,3.5,z);tree.castShadow=true;scene.add(tree);}
for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++)for(let k=-3;k<=3;k++){box(.55,.035,3,trim,i*48+k*1.1,.025,j*48+6);box(3,.035,.55,trim,i*48+6,.025,j*48+k*1.1);}

function limb(parent,color,r=.12){let o=new T.Mesh(new T.CapsuleGeometry(r,1,4,8),color);parent.add(o);o.castShadow=true;return o}function segment(o,a,b){o.position.copy(a).add(b).multiplyScalar(.5);let d=b.clone().sub(a);o.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());o.scale.y=d.length()/1.24}function person(hero){let g=new T.Group();scene.add(g);let m=hero?red:mat(new T.Color().setHSL(rnd(),.55,.55));let head=new T.Mesh(new T.SphereGeometry(.31,20,14),hero?m:mat(0xc99575));head.position.y=1.72;g.add(head);let torso=limb(g,m,.22);segment(torso,V(0,.7,0),V(0,1.43,0));let limbs=Array.from({length:8},(_,i)=>limb(g,i<4?m:blue,.105));if(hero){for(let s of [-1,1]){let eye=new T.Mesh(new T.SphereGeometry(.11,12,8),white);eye.scale.set(.75,1,.4);eye.position.set(s*.12,1.76,-.27);g.add(eye)}}return {g,limbs,head}}function pose(p,t,amount,swing){let k=Math.sin(t*10)*amount;for(let s of [-1,1]){let i=s===-1?0:1;let armSwing= p===hero ? !!(webs[i].anchor||webs[i].tow||webs[i].surface853||webs[i].vehicle853||webs[i].shotTime<.23) : swing;let a=V(s*.23,1.4,0),b=V(s*.37,armSwing?1.65:1.03,armSwing?-.28:k*s*.3),c=V(s*.4,armSwing?2: .72,armSwing?-.5:k*s*.55);segment(p.limbs[i*2],a,b);segment(p.limbs[i*2+1],b,c);a=V(s*.14,.75,0);b=V(s*.17,.38,k*s*.36);c=V(s*.2,.08,k*s*.65);segment(p.limbs[4+i*2],a,b);segment(p.limbs[5+i*2],b,c);if(p===hero&&(gliding||time<dashUntil)){let dash=time<dashUntil;let shoulder=V(s*.23,1.4,0),elbow=V(s*(dash?.3:.75),1.4,dash?.3:0),wrist=V(s*(dash?.25:1.18),1.35,dash?.65:.08);segment(p.limbs[i*2],shoulder,elbow);segment(p.limbs[i*2+1],elbow,wrist);segment(p.limbs[4+i*2],V(s*.14,.75,0),V(s*.18,.45,.35));segment(p.limbs[5+i*2],V(s*.18,.45,.35),V(s*.2,.25,.7));}}}const hero=person(true);let pos=V(0,0,0),vel=V(),yaw=0,pitch=.12,score=0,ground=false;for(let i=0;i<100;i++){let n=person(false);n.g.position.set((Math.floor(rnd()*10)-5)*48+3,0,(rnd()-.5)*480);if(i<12)n.g.position.set(i%2?4:-4,0,-8-Math.floor(i/2)*5);n.home=n.g.position.clone();n.phase=rnd()*6;n.v=V();n.trapUntil=0;const net=new T.Group();for(let j=0;j<7;j++){let ring=new T.Mesh(new T.TorusGeometry(.48,.025,5,20),new T.MeshBasicMaterial({color:0xe6faff}));ring.rotation.x=Math.PI/2;ring.position.y=.35+j*.23;net.add(ring);}for(let j=0;j<6;j++){let a=j*Math.PI/3;let pts=[V(Math.cos(a)*.48,.3,Math.sin(a)*.48),V(Math.cos(a+.7)*.48,1.8,Math.sin(a+.7)*.48)];net.add(new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0xffffff})));}net.visible=false;n.g.add(net);n.net=net;npcs.push(n);let hitbox=new T.Mesh(new T.CapsuleGeometry(.65,1.1,4,8),new T.MeshBasicMaterial({visible:false}));hitbox.position.y=1;n.g.add(hitbox);hitbox.userData.npc=n;targets.push(hitbox);let marker=new T.Mesh(new T.TorusGeometry(.19,.035,6,16),mat(0x8affdc,0x35bb88));marker.position.y=2.35;n.g.add(marker)}for(let i=0;i<60;i++){let b=buildings[Math.floor(rnd()*buildings.length)];let o=new T.Mesh(new T.TorusGeometry(.65,.15,8,20),mat(0x61faff,0x27cddd));o.position.set(b.x,b.h+2,b.z);scene.add(o);cores.push(o)}const rope=new T.Line(new T.BufferGeometry().setFromPoints([V(),V()]),new T.LineBasicMaterial({color:0xe6ffff}));rope.frustumCulled=false;scene.add(rope);rope.visible=false;const rope2=rope.clone();rope2.geometry=rope.geometry.clone();rope2.material=rope.material.clone();rope2.material.color.setHex(0xbdeaff);scene.add(rope2);const webs=[rope,rope2].map(rope=>{const strands=[];for(let j=0;j<3;j++){const line=new T.Line(new T.BufferGeometry().setFromPoints(Array.from({length:65},()=>V())),new T.LineBasicMaterial({color:j===0?0xffffff:0xafdce9,transparent:true,opacity:.85}));line.frustumCulled=false;line.visible=false;scene.add(line);strands.push(line);}return {strands,rope,anchor:null,tow:null,length:0,shotTime:99,shotEnd:null,shotOrigin:null}});const attached=()=>webs.some(w=>w.anchor);const tethered=n=>webs.some(w=>w.tow===n);function release(i){let w=webs[i];w.anchor=w.tow=w.shotEnd=w.shotOrigin=null;w.original7=null;w.corner7=null;if(w.cornerLine7)w.cornerLine7.visible=false;w.shotTime=99;w.rope.visible=false;for(const l of w.strands)l.visible=false}function releaseAll(){release(0);release(1)}const ray=new T.Raycaster(undefined,undefined,0,Infinity);let night=false,dashReady=0,gliding=false,dashUntil=0;const map=document.createElement("canvas");map.width=200;map.height=200;map.style.cssText="position:absolute;right:20px;top:20px;width:170px;height:170px;border:1px solid #6ce5f8;border-radius:14px;background:#081425cc;pointer-events:none";document.body.append(map);const mg=map.getContext("2d");const speedFX=document.createElement("div");speedFX.style.cssText="position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 100px 18px #65cfff66;opacity:0";document.body.append(speedFX);const keys={};let active=false, first=false; const hands=new T.Group(); camera.add(hands); scene.add(camera); const sleeve=mat(0xc51c46); const glove=mat(0xe83258); for(const side of [-1,1]){const arm=new T.Group(); arm.position.set(side*.42,-.48,-.65); arm.rotation.x=-.65; hands.add(arm); box(.19,.52,.21,sleeve,0,-.12,0,arm); box(.21,.23,.22,glove,0,.23,0,arm); for(let i=0;i<4;i++)box(.043,.13,.05,glove,-.075+i*.05,.36,0,arm);} hands.visible=false;const menu=document.querySelector('#menu'),status=document.querySelector('#status');document.querySelector('#start').onclick=()=>renderer.domElement.requestPointerLock();document.addEventListener('pointerlockchange',()=>{active=document.pointerLockElement===renderer.domElement;menu.style.display=active?'none':'grid';if(!active){releaseAll();charge=0;for(let k in keys)keys[k]=false}});document.addEventListener('mousemove',e=>{if(active){yaw+=e.movementX*.0020;pitch=T.MathUtils.clamp(pitch-e.movementY*.0020,-Math.PI/2,Math.PI/2)}});function forward(){return V(Math.sin(yaw),0,-Math.cos(yaw))}function attach(i=0,auto=false){release(i);const w=webs[i];if(auto){let f=forward(),best=Infinity;for(let b of buildings){let a=V(b.x,b.h,b.z),d=a.clone().sub(pos);let cost=d.length();if(d.y>3&&d.dot(f)>0&&cost<best){best=cost;w.anchor=a}}}else{scene.updateMatrixWorld(true);ray.setFromCamera(new T.Vector2(0,0),camera);let hit=ray.intersectObjects([...targets,ground75],false)[0];if(hit){if(hit.object.userData.npc)w.tow=hit.object.userData.npc;else w.anchor=hit.point.clone()}}if(w.anchor){w.length=Math.max(3,pos.clone().add(V(0,1.4,0)).distanceTo(w.anchor));w.original7=w.anchor.clone()} w.shotTime=0; w.shotEnd=w.anchor?w.anchor.clone():w.tow?w.tow.g.position.clone().add(V(0,1.4,0)):camera.position.clone().addScaledVector(camera.getWorldDirection(V()),65); w.shotOrigin=null;if(!w.anchor&&!w.tow)status.textContent='No surface in that direction'}document.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('mousedown',e=>{if(active&&(e.button===0||e.button===2)){e.preventDefault();attach(e.button===0?0:1)}});document.addEventListener('mouseup',e=>{if(e.button===0||e.button===2)release(e.button===0?0:1)});document.addEventListener('keydown',e=>{keys[e.code]=true;if(!active||e.repeat)return;if(e.code==='KeyV'){first=!first;hero.g.visible=!first;hands.visible=first;}if(e.code==='KeyE')attach(0,true);if(e.code==='KeyC'){scene.updateMatrixWorld(true);ray.setFromCamera(new T.Vector2(),camera);let hit=ray.intersectObjects(targets,false)[0];if(hit?.object.userData.npc){let n=hit.object.userData.npc;n.trapUntil=time+5;for(let i=0;i<2;i++)if(webs[i].tow===n)release(i);n.v.set(0,0,0);}}if(e.code==='KeyX'&&time>=dashReady){vel.addScaledVector(V(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)),24);dashReady=time+1.5;dashUntil=time+.42;}if(e.code==='KeyN'){night=!night;sky.material.uniforms.night.value=+night;sun.intensity=night?.35:3.5;scene.fog.color.setHex(night?0x10182e:0x8799b7);for(const b of buildings)b.b.material.emissiveIntensity=night?.85:.23;}if(e.code==='KeyQ')blast832();if(e.code==='KeyT')releaseAll();if(e.code==='KeyR'){pos.set(0,0,0);vel.set(0,0,0);releaseAll()}if(e.code==='Space'&&ground){vel.y=12;ground=false}});document.addEventListener('keyup',e=>keys[e.code]=false);window.addEventListener('blur',()=>{for(let k in keys)keys[k]=false;releaseAll();});window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
let last=performance.now(),time=0,acc=0;const step=1/120;function frame(now){requestAnimationFrame(frame);updateCity75();acc=Math.min(.1,acc+Math.max(0,(now-last)/1000*(slow5?.35:1)));last=now;if(!active)acc=0;while(active&&acc>=step){acc-=step;let dt=step;time+=dt;move861();for(const w of webs)if(w.transit861&&w.anchor){w.anchor.copy(w.transit861.m.g.localToWorld(w.transit861.p.clone()));w.shotEnd.copy(w.anchor);}let f=forward(),r=V(Math.cos(yaw),0,Math.sin(yaw)),move=V();if(keys.KeyW)move.add(f);if(keys.KeyS)move.sub(f);if(keys.KeyD)move.add(r);if(keys.KeyA)move.sub(r);if(move.lengthSq())move.normalize();let old=pos.clone();let wasGround=ground;traverse80(dt,move,f);pos.addScaledVector(vel,dt);for(const w of webs)if(w.anchor)constraint80(w,dt);ground=false;if(pos.y<=0){if(vel.y<-14&&!ground)impact7=Math.max(impact7,Math.min(1,-vel.y/45));pos.y=0;vel.y=Math.max(0,vel.y);ground=true;}for(let b of buildings){if(inside===b)continue;const r=.32, top=b.h+.3;const dx=pos.x-b.x,dz=pos.z-b.z;const px=b.w/2+r-Math.abs(dx),pz=b.d/2+r-Math.abs(dz);if(px<=0||pz<=0)continue;if(old.y>=top-.10&&pos.y<=top&&vel.y<=0){if(vel.y<-14)impact7=Math.max(impact7,Math.min(1,-vel.y/45));pos.y=top;vel.y=0;ground=true;continue;}if(pos.y>=top||pos.y+1.85<=0)continue;const ox=old.x-b.x,oz=old.z-b.z;const fromX=Math.abs(ox)>=b.w/2+r-.001,fromZ=Math.abs(oz)>=b.d/2+r-.001;const useX=fromX!==fromZ?fromX:px<pz;const n=useX?V(Math.sign((fromX?ox:dx)||1),0,0):V(0,0,Math.sign((fromZ?oz:dz)||1));if(useX)pos.x=b.x+n.x*(b.w/2+r);else pos.z=b.z+n.z*(b.d/2+r);const inward=vel.dot(n);if(inward<0)vel.addScaledVector(n,-inward);wallContact7(b,n,move,dt); }extraPhysics(dt,wasGround,move);hero.g.position.copy(pos);hero.g.rotation.y=-yaw;pose(hero,time,Math.min(1,vel.length()/8),attached());for(let n of npcs){if(n.g.position.distanceToSquared(pos)>220*220&&!tethered(n)&&current6?.npc!==n)continue;if(n.trapUntil>time){n.v.set(0,0,0);}else if(tethered(n)){let goal=pos.clone().addScaledVector(f,-3);goal.y=Math.max(0,pos.y-3);n.v.addScaledVector(goal.sub(n.g.position),dt*18);n.v.multiplyScalar(Math.exp(-dt*3));n.v.clampLength(0,65);n.g.position.addScaledVector(n.v,dt)}else{n.v.multiplyScalar(Math.exp(-dt*5));n.g.position.addScaledVector(n.v,dt);n.g.position.z+=Math.cos(n.phase)*dt*1.5;n.g.position.x+=Math.sin(n.phase)*dt*.6;if(n.g.position.distanceTo(n.home)>22)n.phase+=Math.PI}if(!tethered(n)){n.g.position.y=Math.max(0,n.g.position.y-8*dt);}n.net.visible=n.trapUntil>time;for(let b of buildings){if(Math.abs(n.g.position.x-b.x)>22||Math.abs(n.g.position.z-b.z)>22)continue;if(n.g.position.y<b.h&&Math.abs(n.g.position.x-b.x)<b.w/2+.4&&Math.abs(n.g.position.z-b.z)<b.d/2+.4){let dx=b.w/2+.4-Math.abs(n.g.position.x-b.x),dz=b.d/2+.4-Math.abs(n.g.position.z-b.z);if(dx<dz){n.g.position.x=b.x+Math.sign(n.g.position.x-b.x||1)*(b.w/2+.4);n.v.x=0}else{n.g.position.z=b.z+Math.sign(n.g.position.z-b.z||1)*(b.d/2+.4);n.v.z=0}}}pose(n,time+n.phase,tethered(n)?.8:.25,false)}for(let o of cores){o.rotation.y+=dt*2;if(o.visible&&o.position.distanceTo(pos)<3){o.visible=false;score++}}for(const [i,w] of webs.entries()){const {anchor,tow,rope}=w;const side=i===0?-1:1;w.shotTime+=dt;rope.visible=!!(anchor||tow||w.surface853||w.vehicle853)||(w.shotEnd!==null&&w.shotTime<.23);if(!rope.visible)for(const l of w.strands)l.visible=false;if(rope.visible){hero.g.updateMatrixWorld(true);let a=binds6[i].b.localToWorld(binds6[i].C.clone().sub(binds6[i].B));// Both camera modes use the animated wrist as the web origin.
let b=anchor|| (tow?tow.g.position.clone().add(V(0,1.4,0)):w.shotEnd);if(b){if(!w.shotOrigin)w.shotOrigin=a.clone();let progress=Math.min(1,w.shotTime*9);b=w.shotOrigin.clone().lerp(b,progress);rope.geometry.attributes.position.setXYZ(0,a.x,a.y,a.z);rope.geometry.attributes.position.setXYZ(1,b.x,b.y,b.z);rope.geometry.attributes.position.needsUpdate=true;const axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(0,1,0));if(u.lengthSq()<.001)u.set(1,0,0);u.normalize();const v=axis.clone().cross(u);for(let j=0;j<3;j++){let line=w.strands[j];line.visible=true;let attr=line.geometry.attributes.position;for(let k=0;k<=64;k++){let t=k/64,angle=t*Math.min(120,a.distanceTo(b)*2)+j*2.094,rad=.055*Math.sin(Math.PI*t);let p=a.clone().lerp(b,t).addScaledVector(u,Math.cos(angle)*rad).addScaledVector(v,Math.sin(angle)*rad);attr.setXYZ(k,p.x,p.y,p.z);}attr.needsUpdate=true;}}}}document.querySelector('#stats').textContent=`CORES ${score}/60  •  ${Math.round(vel.length()*3.6)} km/h`;status.textContent=webs.map((w,i)=>(i===0?'LEFT':'RIGHT')+': '+(w.tow?'NPC':w.anchor?'CONNECTED':'READY')).join('  •  ')+' · '+npcs.filter(n=>n.g.position.distanceTo(pos)<35).length+' NPCs nearby';}let f=forward(),look=V(f.x*Math.cos(pitch),Math.sin(pitch),f.z*Math.cos(pitch));let focus=pos.clone().add(V(0,1.6,0));let desired=focus.clone().addScaledVector(look,-7).add(V(0,1.1,0));desired.y=Math.max(.4,desired.y);let cr=new T.Raycaster(focus,desired.clone().sub(focus).normalize(),0,desired.distanceTo(focus));let hit=cr.intersectObjects(buildings.filter(b=>b!==inside).map(b=>b.b))[0];if(hit)desired=focus.clone().addScaledVector(cr.ray.direction,Math.max(.4,hit.distance-.3));if(first)desired=pos.clone().add(V(0,1.76,0));camera80(desired,look,focus);for(const [i,w] of webs.entries()){hands.children[i].rotation.x=-.65-Math.max(0,1-w.shotTime*4)*.9-((w.anchor||w.tow)?.25:0);hands.children[i].position.z=-.65-Math.max(0,1-w.shotTime*4)*.25;}for(let i=0;i<2;i++){let arm=hands.children[i];arm.position.x=(i?1:-1)*(gliding?.75:.42);arm.rotation.z=gliding?(i?-.9:.9):0;if(time<dashUntil){arm.rotation.x=-1.8;arm.position.z=-1.1;}}hero.g.rotation.x=time<dashUntil?-1.05:gliding?-.65:0;camera.rotation.set(pitch,-yaw,first?0:state80.bank,"YXZ");camera.fov=T.MathUtils.lerp(camera.fov,70+Math.min(16,vel.length()*.22),1-Math.exp(-state80.renderDt*5));camera.updateProjectionMatrix();speedFX.style.opacity=String(Math.max(0,Math.min(.7,(vel.length()-25)/55)));mg.clearRect(0,0,200,200);mg.fillStyle="#101c30";mg.fillRect(0,0,200,200);mg.save();mg.translate(100,100);mg.scale(.65,.65);mg.translate(-pos.x,-pos.z);mg.fillStyle="#405a70";for(const b of buildings)mg.fillRect(b.x-b.w/2,b.z-b.d/2,b.w,b.d);mg.fillStyle="#69ffb4";for(const n of npcs){mg.fillRect(n.g.position.x-1,n.g.position.z-1,2,2);}mg.fillStyle="#6ce5ff";for(const o of cores)if(o.visible)mg.fillRect(o.position.x-2,o.position.z-2,4,4);for(const {anchor} of webs)if(anchor){mg.strokeStyle="#fff";mg.beginPath();mg.moveTo(pos.x,pos.z);mg.lineTo(anchor.x,anchor.z);mg.stroke();}mg.restore();mg.save();mg.translate(100,100);mg.rotate(yaw);mg.fillStyle="#ff4167";mg.beginPath();mg.moveTo(0,-8);mg.lineTo(5,6);mg.lineTo(-5,6);mg.closePath();mg.fill();mg.restore();camera.updateMatrixWorld(true);sun.position.copy(pos).add(V(-80,130,40));sun.target.position.copy(pos);extraRender();renderer.render(scene,camera)}
let inside=null,wallUntil=0,weather=0,points=0,mission=0,checkpoint=0,deadline=0,photo=false,charge=0,flip=0,landing=0,buildStart=null,zip=null;
const panel=document.createElement('div');panel.style.cssText='position:absolute;left:24px;top:145px;padding:14px;background:#071524bb;border:1px solid #75b4c766;border-radius:10px;pointer-events:none;max-width:360px';document.body.append(panel);
const info=document.createElement('p');info.innerHTML='Core controls: H slingshot (requires attached web; hold/release) · J build bridge (two anchors) · T zip · B parachute · Ctrl dive · Z trick · I enter/exit lobby · M mission · K suit · L weather · P photo · O capture · U ceiling crawl';document.querySelector('article').insertBefore(info,document.querySelector('#start'));
document.querySelector('#hint').style.maxWidth='95%';document.querySelector('#hint').textContent='LMB/RMB webs · H slingshot · J bridge · T zip · B parachute · Ctrl dive · Z trick · I lobby · M mission · K suit · L weather · P photo · O capture';
const bridgeMat=mat(0xd6f6ff,0x456677),bridges=[];const cars=[];for(let i=0;i<32;i++){let g=new T.Group();scene.add(g);let m=mat(new T.Color().setHSL(rnd(),.7,.45));box(2.1,.65,4.2,m,0,.65,0,g);box(1.75,.65,2.1,blue,0,1.25,-.15,g);for(let a of [-1,1]){box(.5,.25,.12,white,a*.65,.7,-2.12,g);box(.5,.25,.12,red,a*.65,.7,2.12,g);for(let z of [-1.35,1.35])box(.38,.65,.7,road,a*1.03,.4,z,g)}cars.push({g,lane:(i%13-6)*48+(i%2?2.8:-2.8),offset:rnd()*650-325,dir:i%2?1:-1,horizontal:i%3===0})}
const lobby=new T.Group();scene.add(lobby);lobby.visible=false;box(12,.2,12,side,0,.1,0,lobby);box(12,.3,12,side,0,4,0,lobby);for(let a of [-1,1]){box(.2,4,12,blue,a*6,2,0,lobby);box(12,4,.2,blue,0,2,a*6,lobby)}box(4,1,1,trim,0,.6,-4,lobby);box(3,.15,1.2,lamp,0,3.7,0,lobby);
const canopy=new T.Mesh(new T.SphereGeometry(2.5,24,12,0,Math.PI*2,0,Math.PI/2),new T.MeshStandardMaterial({color:0xe8faff,wireframe:true,transparent:true,opacity:.8,side:T.DoubleSide}));scene.add(canopy);canopy.visible=false;
const rainGeo=new T.BufferGeometry(),rainArray=new Float32Array(1200*6);rainGeo.setAttribute('position',new T.BufferAttribute(rainArray,3));const rain=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0xb5d9ff,transparent:true,opacity:.45}));rain.frustumCulled=false;scene.add(rain);rain.visible=false;
const marker=new T.Mesh(new T.TorusGeometry(3,.25,10,36),mat(0x56ffbb,0x28bb88));scene.add(marker);marker.visible=false;const drone=new T.Group();scene.add(drone);box(1.4,.45,1,trim,0,0,0,drone);for(let a of [-1,1]){box(2,.1,.15,white,0,.2,a*.8,drone)}drone.visible=false;
let rescue=null;const race=buildings.filter((b,i)=>i%31===0).slice(0,7);let audio;function beep(freq=440){try{audio??=new AudioContext();audio.resume();let o=audio.createOscillator(),g=audio.createGain();o.frequency.setValueAtTime(freq,audio.currentTime);o.frequency.exponentialRampToValueAtTime(freq*.5,audio.currentTime+.12);g.gain.setValueAtTime(.045,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.16);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.17)}catch{}}
function aimPoint(){ray.setFromCamera(new T.Vector2(),camera);return ray.intersectObjects(targets.filter(o=>!o.userData.npc),false)[0]?.point.clone()}
function bridge(a,b){let d=b.clone().sub(a),len=d.length();if(len<2||len>250)return;let mesh=box(2,.18,len,bridgeMat,0,0,0);mesh.position.copy(a).lerp(b,.5);mesh.quaternion.setFromUnitVectors(V(0,0,1),d.normalize());let rails=[];bridges.push({a,b,mesh,rails});for(let k of [-1,1]){let off=V(k,0,0).applyQuaternion(mesh.quaternion);let line=new T.Line(new T.BufferGeometry().setFromPoints([a.clone().add(off),b.clone().add(off)]),new T.LineBasicMaterial({color:0xffffff}));scene.add(line);rails.push(line)}}
let suit=0;const suits=[0xe72c55,0x22bde8,0xe5bd55,0x20242e,0xa65cff];
document.addEventListener('keydown',e=>{if(!active||e.repeat)return;switch(e.code){case 'KeyJ':{let a=aimPoint();if(a){if(buildStart){bridge(buildStart,a);buildStart=null;beep(660)}else buildStart=a}break}case 'KeyT':zip=aimPoint();beep(700);break;case 'KeyZ':if(!ground&&flip<=0){flip=1;points+=100;beep(520)}break;case 'KeyK':red.color.setHex(suits[++suit%suits.length]);sleeve.color.copy(red.color);glove.color.copy(red.color);break;case 'KeyL':weather=(weather+1)%4;rain.visible=weather===1||weather===2;scene.fog.density=weather===3?.009:weather?.003:.0015;road.roughness=weather?.22:.75;break;case 'KeyI':if(inside){pos.set(inside.x-inside.w/2-2,0,inside.z);inside.b.visible=true;inside=null;lobby.visible=false}else{let b=buildings.find(b=>Math.abs(pos.x-b.x)<b.w/2+5&&Math.abs(pos.z-b.z)<b.d/2+5&&pos.y<5);if(b){inside=b;b.b.visible=false;lobby.position.set(b.x,0,b.z);lobby.visible=true;pos.set(b.x,0,b.z);vel.set(0,0,0);releaseAll()}}break;case 'KeyM':mission=mission%3+1;checkpoint=0;deadline=time+120;marker.visible=true;drone.visible=mission===3;rescue=npcs.reduce((a,b)=>a.g.position.distanceTo(pos)<b.g.position.distanceTo(pos)?a:b);break;case 'KeyP':photo=!photo;for(let id of ['hud','hint','aim'])document.getElementById(id).style.visibility=photo?'hidden':'visible';panel.style.visibility=map.style.visibility=photo?'hidden':'visible';break;case 'KeyO':renderer.render(scene,camera);let a=document.createElement('a');a.download='web-runner-photo.png';a.href=renderer.domElement.toDataURL();a.click();break;}});
document.addEventListener('keyup',e=>{if(e.code==='KeyH'&&charge>0){const n=slingAnchors856();if(!active||photo||!n){charge=0;return;}let d=camera.getWorldDirection(V());const power=n===2?1.25:1;releaseAll();vel.addScaledVector(d,(14+charge*25)*power);vel.y+= (8+charge*7)*power;charge=0;beep(190)}});document.addEventListener('mousedown',()=>{if(active)beep(900)});
function slingAnchors856(){return webs.filter(w=>w.anchor||w.tow||w.surface853||w.vehicle853).length;}
function extraPhysics(dt,wasGround,move){if(!slingAnchors856()||!active||photo){charge=0;}else if(keys.KeyH){charge=Math.min(1.6,charge+dt);vel.multiplyScalar(Math.exp(-dt*5))}if(zip){let d=zip.clone().sub(pos);if(d.length()<3)zip=null;else vel.addScaledVector(d.normalize(),dt*95)}if(keys.KeyU){for(let b of buildings){if(Math.abs(pos.x-b.x)<b.w/2+1&&Math.abs(pos.z-b.z)<b.d/2+1&&Math.abs(pos.y-b.h)<3){pos.y=b.h+0.15;vel.y=0;wallUntil=time+.1;break}}}for(let b of bridges){let d=b.b.clone().sub(b.a),t=T.MathUtils.clamp(pos.clone().sub(b.a).dot(d)/d.lengthSq(),0,1),p=b.a.clone().addScaledVector(d,t);if(Math.hypot(pos.x-p.x,pos.z-p.z)<1.1&&Math.abs(pos.y-p.y)<.7&&vel.y<=0){pos.y=p.y+.15;vel.y=0;ground=true}}if(!wasGround&&ground){landing=time+.3;beep(100)}if(flip>0)flip=Math.max(0,flip-dt*1.7);if(mission){if(mission===1){marker.position.copy(rescue.g.position).add(V(0,3,0));if(tethered(rescue)){marker.position.set(0,3,0);if(pos.distanceTo(V())<8){releaseAll();points+=500;mission=0}}}if(mission===2){let b=race[checkpoint];marker.position.set(b.x,b.h+6,b.z);if(pos.distanceTo(marker.position)<7){checkpoint++;points+=100;beep(800);if(checkpoint>=race.length)mission=0}}if(mission===3){drone.position.set(Math.sin(time*.25)*45,20+Math.sin(time)*5,Math.cos(time*.25)*45);marker.position.copy(drone.position);if(pos.distanceTo(drone.position)<5){points+=400;mission=0}}if(time>deadline)mission=0;if(!mission){marker.visible=false;drone.visible=false}}}
let renderTick=0;function extraRender(){renderTick++;canopy.visible=!!keys.KeyB&&!ground;canopy.position.copy(pos).add(V(0,3,0));if(flip>0)hero.g.rotation.x+=flip*Math.PI*2;if(landing>time)hero.g.scale.y=.8;else hero.g.scale.y=1;if(wallUntil>time&&keys.KeyU)hero.g.rotation.z=Math.PI;else hero.g.rotation.z=0;for(let c of cars){let p=((c.offset+time*12*c.dir+350)%700+700)%700-350;c.g.position.set(c.horizontal?p:c.lane,0,c.horizontal?c.lane:p);c.g.rotation.y=c.horizontal?Math.PI/2:0}if(rain.visible&&renderTick%2===0){for(let i=0;i<rainArray.length;i+=6){let x=pos.x+(rnd()-.5)*90,y=pos.y+rnd()*55,z=pos.z+(rnd()-.5)*90;rainArray.set([x,y,z,x+.12,y-(weather===2?.3:1.4),z],i)}rainGeo.attributes.position.needsUpdate=true}marker.rotation.y=time;panel.textContent=`XP ${points} | ${['CLEAR','RAIN','SNOW','FOG'][weather]} | ${mission===1?'RESCUE: carry marked volunteer to spawn':mission===2?'RACE: checkpoint '+(checkpoint+1)+'/'+race.length:mission===3?'DRONE: fly through marker':'M: start activity'} ${mission?Math.max(0,Math.ceil(deadline-time))+'s':''} ${charge?' | CHARGE '+Math.round(charge*50)+'%':''} ${buildStart?' | J: select second bridge anchor':''}`;}


// V4 expansion
const storeKey='webrunner-v4';let saved={};try{saved=JSON.parse(localStorage.getItem(storeKey)||'{}')}catch{};
points=Number(saved.points)||0;const achievements=new Set(saved.achievements||[]), pads=[],links=[],props=[],records=[];let pick=null,trial=null,ghostData=saved.ghost||[],replay=false,replayStart=0,lastRecord=0,lastSave=0,secretFound=!!saved.secret;
const controls=[['KeyW','Forward'],['KeyA','Left'],['KeyS','Back'],['KeyD','Right'],['Space','Jump'],['ShiftLeft','Boost'],['KeyE','Auto web'],['KeyQ','Web blast'],['KeyT','Release webs'],['KeyF','Fast reel'],['KeyV','Camera'],['KeyX','Dash'],['KeyG','Glide'],['KeyC','Temporary NPC net'],['KeyN','Day/night'],['KeyR','Reset'],['KeyH','Slingshot'],['KeyJ','Bridge (two points)'],['KeyT','Web zip'],['KeyB','Parachute'],['ControlLeft','Dive'],['KeyZ','Trick'],['KeyI','Lobby'],['KeyM','Mission'],['KeyK','Suit preset'],['KeyL','Weather'],['KeyP','Photo mode'],['KeyO','Screenshot'],['KeyU','Ceiling mode'],['KeyY','Tether two crates'],['F2','Build bounce pad'],['F3','Build catapult'],['F4','Time trial'],['F5','Replay'],['F6','Elevator'],['F7','Tunnel entrance'],['F1','Controls panel']];
const remap=saved.remap||{};for(const event of ['keydown','keyup'])document.addEventListener(event,e=>{if(e.__mapped||e.target.matches?.('input,select'))return;let code=Object.keys(remap).find(k=>remap[k]===e.code)||e.code;if(code.startsWith('F')||code.startsWith('KeyF')||code==='Space')e.preventDefault();if(code!==e.code){e.stopImmediatePropagation();let ev=new KeyboardEvent(event,{code,key:e.key,bubbles:true,repeat:e.repeat});Object.defineProperty(ev,'__mapped',{value:true});document.dispatchEvent(ev)}},true);
const ui=document.createElement('aside');ui.id='fieldguide';document.body.append(ui);
function drawControls(){ui.innerHTML='<header>FIELD GUIDE <b>F1 · HIDE</b></header><div class="controlgrid">'+[['Mouse','Look around'],['LMB','Left web'],['RMB','Right web'],['Esc','Pause / settings'],...controls.map(([k,v])=>[(remap[k]||k).replace('Key','').replace('Digit','').replace('Left',''),v])].map(([k,v])=>`<div class="controlitem"><b>${k}</b><span>${v}</span></div>`).join('')+'</div>';fitControls()}
function fitControls(){let n=ui.querySelectorAll('.controlitem').length;let cols=innerHeight<620?4:innerHeight<900?3:2;let rows=Math.ceil(n/cols);ui.style.setProperty('--cols',cols);ui.style.setProperty('--row',Math.min(25,Math.max(12,(innerHeight-100)/rows))+'px');ui.style.setProperty('--font',Math.min(12,Math.max(9,(innerHeight-100)/rows*.55))+'px');ui.style.width=Math.min(innerWidth-20,cols*174+18)+'px'}window.addEventListener('resize',fitControls);drawControls();
const settings=document.createElement('details');settings.innerHTML='<summary>V6 settings / key bindings</summary><p>Graphics <select id="quality"><option>Balanced</option><option>Low</option><option>Ultra</option></select> Suit <input id="suitcolor" type="color" value="#e72c55"> Accent <input id="accentcolor" type="color" value="#152c50"></p><p>Rebind <select id="action">'+controls.filter(([k])=>k!=='F1').map(([k,v])=>`<option value="${k}">${v}</option>`).join('')+'</select> <button id="bind" type="button">Set key</button></p><p id="bindmsg"></p>';document.querySelector('article').append(settings);document.querySelector('article').style.cssText+=';max-height:94vh;overflow:auto';let waiting=false;settings.querySelector('#bind').onclick=()=>{waiting=true;settings.querySelector('#bindmsg').textContent='Press a new key'};window.addEventListener('keydown',e=>{if(!waiting)return;e.preventDefault();e.stopImmediatePropagation();let k=settings.querySelector('#action').value;if(controls.some(([c])=>c!==k&&(remap[c]||c)===e.code)||e.code==='Escape'){settings.querySelector('#bindmsg').textContent='Key already reserved';return}remap[k]=e.code;waiting=false;drawControls();save4();settings.querySelector('#bindmsg').textContent='Binding saved'},true);
document.getElementById("quality").onchange=e=>{let q=e.target.value;renderer.setPixelRatio(q==='Low'?.75:q==='Ultra'?Math.min(devicePixelRatio,2):1.25);renderer.shadowMap.enabled=q!=='Low';renderer.toneMappingExposure=q==='Ultra'?1.2:1.05};settings.querySelector('#suitcolor').oninput=e=>{red.color.set(e.target.value);sleeve.color.copy(red.color);glove.color.copy(red.color);save4()};settings.querySelector('#accentcolor').oninput=e=>{blue.color.set(e.target.value);save4()};if(saved.color){red.color.setHex(saved.color);sleeve.color.copy(red.color);glove.color.copy(red.color)}if(saved.accent)blue.color.setHex(saved.accent);
function save4(){try{localStorage.setItem(storeKey,JSON.stringify({points,achievements:[...achievements],remap,color:red.color.getHex(),accent:blue.color.getHex(),bridges:bridges.map(b=>[b.a.toArray(),b.b.toArray()]),pads:pads.map(p=>[p.mesh.position.toArray(),p.cat]),ghost:ghostData,secret:secretFound,placed:props.filter(p=>p.placed7).map(p=>p.mesh.position.toArray()),links7:links.map(l=>[props.indexOf(l.a),props.indexOf(l.b),l.len]).filter(l=>l[0]>=0&&l[1]>=0)}))}catch{}}
for(const b of saved.bridges||[])bridge(V(...b[0]),V(...b[1]));
function padAt(p,cat=false){let mesh=new T.Mesh(new T.CylinderGeometry(3,3,.16,24),new T.MeshStandardMaterial({color:cat?0xffb55b:0x69e8ff,emissive:0x245a66,wireframe:true}));mesh.position.copy(p);scene.add(mesh);pads.push({mesh,cat,last:-10});}for(const p of saved.pads||[])padAt(V(...p[0]),p[1]);
for(let i=0;i<16;i++){let mesh=box(1.4,1.4,1.4,mat(0xb38b61),i%2?6:-6,.7,-5-i*3);mesh.userData.prop=true;props.push({mesh,v:V()});}
function tetherProp(){ray.setFromCamera(new T.Vector2(),camera);let hit=ray.intersectObjects(props.map(p=>p.mesh))[0];if(!hit)return;let p=props.find(p=>p.mesh===hit.object);if(!pick){pick=p;status.textContent='Select another crate';return}if(p!==pick){let line=new T.Line(new T.BufferGeometry().setFromPoints([V(),V()]),new T.LineBasicMaterial({color:0xdffaff}));line.frustumCulled=false;scene.add(line);links.push({a:pick,b:p,line,len:Math.max(2,p.mesh.position.distanceTo(pick.mesh.position)*.65)});pick=null}}
const wing=new T.Group();hero.g.add(wing);for(let side of [-1,1]){let geo=new T.BufferGeometry().setFromPoints([V(side*.2,1.4,0),V(side*1.25,1.35,.05),V(side*.15,.65,.3)]);geo.computeVertexNormals();wing.add(new T.Mesh(geo,new T.MeshStandardMaterial({color:0x38bce0,side:T.DoubleSide,transparent:true,opacity:.65})));}const emblem=new T.Mesh(new T.OctahedronGeometry(.16),white);emblem.position.set(0,1.25,-.24);hero.g.add(emblem);const fpBody=box(.42,.65,.25,blue,0,-.85,.05,camera);fpBody.visible=false;
const train=new T.Group();scene.add(train);for(let i=0;i<4;i++){box(3,3,10,trim,0,1.8,i*11,train);for(let j=-3;j<=3;j+=2)box(3.04,.9,1.4,blue,0,2.3,i*11+j,train)}box(5,.6,730,side,0,8,0);for(let z=-340;z<=340;z+=24)box(1,8,1,pole,0,4,z);const heli=new T.Group();scene.add(heli);box(3,2,5,blue,0,0,0,heli);box(.5,.5,5,trim,0,.3,4,heli);const rotor=box(10,.12,.35,trim,0,1.4,0,heli);
const water=box(55,.1,750,new T.MeshStandardMaterial({color:0x267b99,metalness:.75,roughness:.15}),400,.05,0);const boat=new T.Group();scene.add(boat);box(3,.7,7,white,0,.4,0,boat);box(2,1.2,2,blue,0,1.3,0,boat);for(let z of [-144,0,144])box(100,1,8,side,400,2,z);box(65,.15,65,leaf,-400,.1,0);for(let i=0;i<12;i++){let tree=new T.Mesh(new T.IcosahedronGeometry(3,1),leaf);tree.position.set(-425+i%4*15,4,-25+Math.floor(i/4)*20);scene.add(tree)}
const tunnel=new T.Group();scene.add(tunnel);box(8,.3,100,side,0,-20,0,tunnel);for(let x of [-4,4])box(.4,5,100,trim,x,-17.5,0,tunnel);box(8,.3,100,side,0,-15,0,tunnel);let underground=false;
const signCanvas=document.createElement('canvas');signCanvas.width=512;signCanvas.height=128;const sg=signCanvas.getContext('2d'),st=new T.CanvasTexture(signCanvas);st.colorSpace=T.SRGBColorSpace;for(let b of buildings.filter((b,i)=>i%25===0)){box(12,3,.15,new T.MeshBasicMaterial({map:st}),b.x,8,b.z-b.d/2-.15)}
const secret=new T.Mesh(new T.OctahedronGeometry(1.5),mat(0xffcf55,0xffaa22));secret.position.set(-400,2,15);scene.add(secret);secret.visible=!secretFound;
const ghost=person(false);ghost.g.visible=false;ghost.g.traverse(o=>{if(o.isMesh){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.35}});const telemetry=document.createElement('div');telemetry.style.cssText='position:absolute;left:24px;bottom:70px;background:#071524cc;padding:12px;border-radius:10px;pointer-events:none;white-space:pre-line';document.body.append(telemetry);
let fps=60,prevFrame=performance.now(),nextEvent=90,trialOrigin=V();document.addEventListener('keydown',e=>{if(e.code==='F1'){ui.hidden=!ui.hidden;return}if(!active||e.repeat)return;switch(e.code){case 'KeyY':tetherProp();break;case 'F2':case 'F3':{let p=aimPoint()||pos.clone().addScaledVector(forward(),5);padAt(p.add(V(0,.25,0)),e.code==='F3');save4();break}case 'F4':trial={start:time,frames:[],origin:pos.clone()};status.textContent='Time trial: travel 150m from start';break;case 'F5':replay=!replay;replayStart=time;break;case 'F6':if(inside){let b=inside;b.b.visible=true;inside=null;lobby.visible=false;pos.set(b.x,b.h+2,b.z);vel.set(0,0,0)}break;case 'F7':underground=!underground;pos.set(0,underground?-19.7:0,0);vel.set(0,0,0);releaseAll();break}});
const basePhysics=extraPhysics;extraPhysics=function(dt,wasGround,move){basePhysics(dt,wasGround,move);if(underground){pos.x=T.MathUtils.clamp(pos.x,-4,4);pos.z=T.MathUtils.clamp(pos.z,-310,310);pos.y=-19.7;vel.y=0;ground=true}for(let p of pads){let d=pos.clone().sub(p.mesh.position);if(Math.hypot(d.x,d.z)<3&&Math.abs(d.y)<1.2&&vel.y<=0&&time-p.last>.7){p.last=time;vel.y=p.cat?35:23;if(p.cat)vel.addScaledVector(forward(),32);achievements.add('Web engineer');beep(330)}}for(let l of links){let d=l.b.mesh.position.clone().sub(l.a.mesh.position),len=d.length();if(len>l.len){d.multiplyScalar((len-l.len)*dt*12/len);l.a.v.add(d);l.b.v.sub(d)}}for(let p of props){p.v.multiplyScalar(Math.exp(-dt*2));p.mesh.position.addScaledVector(p.v,dt)}if(!secretFound&&pos.distanceTo(secret.position)<5){secretFound=true;secret.visible=false;points+=750;achievements.add('Explorer')}if(vel.length()>45)achievements.add('Speedster');if(points>=1000)achievements.add('City hero');if(!playground8&&time>nextEvent&&!mission&&!current6){nextEvent=time+90;mission=3;deadline=time+90;marker.visible=drone.visible=true}if(time-lastRecord>.1){lastRecord=time;records.push([time,...pos.toArray()]);if(records.length>1800)records.shift();if(trial){trial.frames.push([time-trial.start,...pos.toArray()]);if(pos.distanceTo(trial.origin)>150){if(!ghostData.length||trial.frames.at(-1)[0]<ghostData.at(-1)[0])ghostData=trial.frames;points+=250;achievements.add('Time trial');trial=null;save4()}}}if(time-lastSave>10){lastSave=time;save4()}};
const baseRender=extraRender;extraRender=function(){baseRender();let now=performance.now();fps=fps*.95+Math.min(240,1000/Math.max(1,now-prevFrame))*.05;prevFrame=now;wing.visible=gliding;fpBody.visible=first;move861();boat.position.set(400,0,Math.sin(time*.06)*310);secret.rotation.y=time;for(let l of links){let a=l.line.geometry.attributes.position;a.setXYZ(0,...l.a.mesh.position.toArray());a.setXYZ(1,...l.b.mesh.position.toArray());a.needsUpdate=true}if(renderTick%30===0){sg.fillStyle='#07182e';sg.fillRect(0,0,512,128);sg.fillStyle='#64eaff';sg.font='bold 42px sans-serif';sg.fillText(['WEB//RUNNER','NEON TRANSIT','CITY HERO'][Math.floor(time/4)%3],18,75);st.needsUpdate=true}let data=replay?records:trial?ghostData:[];ghost.g.visible=data.length>0;if(data.length){let elapsed=time-(replay?replayStart:trial.start),offset=replay?data[0][0]:0;let row=data.find(r=>r[0]>=elapsed+offset)||data.at(-1);ghost.g.position.set(row[1],row[2],row[3]);if(replay&&elapsed>data.at(-1)[0]-offset)replay=false}telemetry.style.visibility=ui.style.visibility=photo?'hidden':'visible';telemetry.textContent=`${Math.round(fps)} FPS | ${pos.x>370?'RIVER':pos.x<-370?'PARK':'DOWNTOWN'}\nDash ${Math.max(0,dashReady-time).toFixed(1)}s | ${achievements.size} achievements\n${trial?'TIME TRIAL '+(time-trial.start).toFixed(1)+'s':replay?'REPLAY ACTIVE':'F4: time trial · F5: replay'}`;};
window.addEventListener('beforeunload',save4);

const suitCanvas=document.createElement('canvas');suitCanvas.width=suitCanvas.height=256;const sc=suitCanvas.getContext('2d');sc.fillStyle='#eeeeee';sc.fillRect(0,0,256,256);for(let y=0;y<256;y+=8)for(let x=0;x<256;x+=8){sc.fillStyle=(x+y)%16?'#d2d2d2':'#ffffff';sc.fillRect(x,y,4,4)}sc.strokeStyle='#777';sc.lineWidth=2;for(let i=0;i<256;i+=32){sc.beginPath();sc.moveTo(i,0);sc.lineTo(i+40,256);sc.stroke()}const fabric=new T.CanvasTexture(suitCanvas);fabric.colorSpace=T.SRGBColorSpace;red.map=fabric;blue.map=fabric;red.roughness=.48;blue.roughness=.62;red.needsUpdate=blue.needsUpdate=true;
function sculpt(rings,material,parent){const verts=[],uv=[],idx=[],N=32;for(let j=0;j<rings.length;j++){let [y,x,z,off=0]=rings[j];for(let i=0;i<=N;i++){let a=i/N*Math.PI*2;verts.push(Math.cos(a)*x,y,Math.sin(a)*z+off);uv.push(i/N,j/(rings.length-1));if(j&&i){let k=j*(N+1)+i;idx.push(k-N-2,k,k-N-1,k-N-2,k-1,k)}}}let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();let mesh=new T.Mesh(geo,material);mesh.castShadow=true;parent.add(mesh);return mesh}
function oval(parent,m,x,y,z,a,b,c){let o=new T.Mesh(new T.SphereGeometry(1,24,16),m);o.position.set(x,y,z);o.scale.set(a,b,c);o.castShadow=true;parent.add(o);return o}
const oldParts=hero.g.children.slice();for(let o of oldParts)if(o!==wing)o.visible=false;
const body5=new T.Group();hero.g.add(body5);
const dark5=new T.MeshStandardMaterial({color:0x10151d,roughness:.48});
const lens5=new T.MeshStandardMaterial({color:0xf5faff,roughness:.25,metalness:.15});
// Web pattern on the red fabric, with subtle woven texture.
sc.fillStyle='#eeeeee';sc.fillRect(0,0,256,256);sc.strokeStyle='#42454b';sc.lineWidth=2.2;
for(let x=0;x<=256;x+=32){sc.beginPath();sc.moveTo(x,0);sc.lineTo(x,256);sc.stroke()}
for(let y=0;y<256;y+=28){sc.beginPath();sc.moveTo(0,y);for(let x=0;x<256;x+=32)sc.quadraticCurveTo(x+16,y+12,x+32,y);sc.stroke()}fabric.needsUpdate=true;blue.map=null;blue.color.setHex(0x163d80);red.color.setHex(0xb91428);blue.needsUpdate=true;
sculpt([[.65,.12,.10],[.73,.19,.13],[.84,.20,.13],[.98,.16,.115],[1.12,.19,.14],[1.28,.25,.15],[1.40,.26,.13],[1.46,.15,.10],[1.51,.083,.077],[1.57,.079,.075]],red,body5);
sculpt([[1.53,.075,.075],[1.59,.10,.105],[1.65,.135,.14],[1.75,.15,.155],[1.86,.145,.14],[1.94,.10,.10],[1.98,.002,.002]],red,body5);
// Curved angular lenses, black trim and white inset.
const eye5=[];for(const side of [-1,1]){for(const [m,scale] of [[dark5,1],[lens5,.78]]){let sh=new T.Shape();sh.moveTo(0,-.043);sh.quadraticCurveTo(.065,-.055,.12,.085);sh.quadraticCurveTo(.045,.055,0,-.043);let geo=new T.ShapeGeometry(sh,24);let at=geo.attributes.position;for(let i=0;i<at.count;i++){let x=at.getX(i)*scale,y=at.getY(i)*scale;let xx=side*(.025+x);at.setXYZ(i,xx,1.755+y,-Math.sqrt(Math.max(.003,.155*.155-xx*xx))-.009-(m===lens5?.005:0));}geo.computeVertexNormals();let mesh=new T.Mesh(geo,m);mesh.material.side=T.DoubleSide;body5.add(mesh);}}
// Spider emblem on chest and back.
for(const side of [-1,1]){let z=side*.153;let e=oval(body5,dark5,0,1.26,z,.027,.065,.009);for(let i=0;i<4;i++)for(let sign of [-1,1]){let y=1.30-i*.026;let pts=[V(sign*.013,y,z),V(sign*.062,y+.045-i*.018,z),V(sign*.105,y+.015-i*.025,z*.94)];let c=new T.CatmullRomCurve3(pts);body5.add(new T.Mesh(new T.TubeGeometry(c,8,.008,5,false),dark5));}}
// Continuous articulated limb surfaces: rings follow shoulder/elbow/wrist or hip/knee/ankle.
const limbs5=[];const N5=16,R5=15;for(let l=0;l<4;l++){let geo=new T.BufferGeometry(),v=new Float32Array(R5*(N5+1)*3),uv=[],idx=[];for(let j=0;j<R5;j++)for(let i=0;i<=N5;i++){uv.push(i/N5,j/(R5-1));if(j&&i){let k=j*(N5+1)+i;idx.push(k-N5-2,k,k-N5-1,k-N5-2,k-1,k)}}geo.setAttribute('position',new T.BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);for(let j=0;j<R5-1;j++)geo.addGroup(j*N5*6,N5*6,j<7?0:1);let mesh=new T.Mesh(geo,[blue,red]);mesh.frustumCulled=false;mesh.castShadow=true;body5.add(mesh);limbs5.push(mesh);}
const oldPose5=pose;pose=function(p,t,a,b){oldPose5(p,t,a,b);if(p!==hero)return;for(let l=0;l<4;l++){let o=p.limbs[l*2],q=p.limbs[l*2+1];let d=V(0,1,0).applyQuaternion(o.quaternion).multiplyScalar(o.scale.y*.62),e=V(0,1,0).applyQuaternion(q.quaternion).multiplyScalar(q.scale.y*.62);let start=o.position.clone().sub(d),mid=o.position.clone().add(d),end=q.position.clone().add(e);let leg=l>=2;if(leg){start.y+=.06;end.y-=.055;}else{start.x*=.93;end.addScaledVector(e,.22);}let curve=new T.CatmullRomCurve3([start,mid,end],false,'centripetal');let mesh=limbs5[l],at=mesh.geometry.attributes.position;let radii=leg?[.10,.115,.117,.11,.10,.085,.074,.075,.086,.09,.08,.067,.06,.067,.012]:[.075,.092,.095,.09,.08,.067,.06,.061,.073,.072,.061,.047,.052,.048,.008];for(let j=0;j<R5;j++){let u=j/(R5-1),c=curve.getPoint(u),axis=curve.getTangent(u).normalize(),ref=Math.abs(axis.z)<.9?V(0,0,1):V(1,0,0),x=ref.cross(axis).normalize(),z=axis.clone().cross(x).normalize();for(let i=0;i<=N5;i++){let ang=i/N5*Math.PI*2,r=radii[j],pt=c.clone().addScaledVector(x,Math.cos(ang)*r).addScaledVector(z,Math.sin(ang)*r);at.setXYZ(j*(N5+1)+i,pt.x,pt.y,pt.z);}}at.needsUpdate=true;mesh.geometry.computeVertexNormals();}};
let flight5=false,slow5=false,debug5=false,portal5=null,zone5=null,gadget5=0;const bubbles5=[];const commands5=[['Digit1','Free flight'],['Digit2','Slow motion'],['Digit3','Place / use portal'],['Digit4','Low gravity zone'],['Digit5','Spawn physics prop'],['Digit6','Remove nearest web structure'],['Digit7','Web bubble'],['Digit8','Physics diagnostics'],['Digit9','Web gadget mode'],['Digit0','Talk to nearby NPC']];controls.push(...commands5);drawControls();for(let [k,v] of commands5){let opt=document.createElement('option');opt.value=k;opt.textContent=v;settings.querySelector('#action').append(opt)}
const portalMesh5=new T.Mesh(new T.TorusGeometry(1.6,.14,12,48),new T.MeshStandardMaterial({color:0x78dfff,emissive:0x2588ff,emissiveIntensity:3}));scene.add(portalMesh5);portalMesh5.visible=false;
const zoneMesh5=new T.Mesh(new T.SphereGeometry(14,24,16),new T.MeshBasicMaterial({color:0x55aaff,wireframe:true,transparent:true,opacity:.13}));scene.add(zoneMesh5);zoneMesh5.visible=false;
function spawn5(){let mesh=box(1.3,1.3,1.3,trim,...pos.clone().addScaledVector(forward(),4).add(V(0,1,0)).toArray());props.push({mesh,v:V(),placed7:true});}
document.addEventListener('keydown',e=>{if(!active||e.repeat)return;switch(e.code){case 'Digit1':flight5=!flight5;break;case 'Digit2':slow5=!slow5;break;case 'Digit3':if(portal5){pos.copy(portal5);vel.set(0,0,0);releaseAll();portal5=null;portalMesh5.visible=false}else{portal5=pos.clone();portalMesh5.position.copy(pos).add(V(0,1.6,0));portalMesh5.visible=true}break;case 'Digit4':zone5=pos.clone();zoneMesh5.position.copy(zone5);zoneMesh5.visible=true;break;case 'Digit5':spawn5();break;case 'Digit6':{let candidates=[...bridges.map(b=>({o:b,arr:bridges})),...pads.map(p=>({o:p,arr:pads}))];candidates.sort((a,b)=>a.o.mesh.position.distanceTo(pos)-b.o.mesh.position.distanceTo(pos));let c=candidates[0];if(c&&c.o.mesh.position.distanceTo(pos)<40){scene.remove(c.o.mesh);for(let r of c.o.rails||[])scene.remove(r);c.arr.splice(c.arr.indexOf(c.o),1);save4()}break}case 'Digit7':{let m=new T.Mesh(new T.SphereGeometry(1,24,16),new T.MeshPhysicalMaterial({color:0x9feaff,transparent:true,opacity:.35,roughness:.1,metalness:.2}));m.position.copy(pos).add(V(0,2,0));scene.add(m);bubbles5.push({m,t:time});break}case 'Digit8':debug5=!debug5;break;case 'Digit9':gadget5=(gadget5+1)%3;status.textContent=['Standard','Elastic','Lift'][gadget5];break;case 'Digit0':{let n=npcs.find(n=>n.g.position.distanceTo(pos)<8);status.textContent=n?'Volunteer: Great day to explore the rooftops!':'No volunteer nearby';break}}});
const physics5=extraPhysics;extraPhysics=function(dt,w,m){physics5(dt,w,m);if(flight5){vel.y=keys.Space?18:keys.ControlLeft?-18:0;vel.addScaledVector(m,dt*30)}if(zone5&&pos.distanceTo(zone5)<14)vel.y+=dt*17;if(gadget5===1)for(let w of webs)if(w.anchor){let d=w.anchor.clone().sub(pos);vel.addScaledVector(d.normalize(),dt*12)}if(gadget5===2&&attached())vel.y+=dt*9;for(let b of bubbles5)b.m.position.y+=dt*2;while(bubbles5.length&&time-bubbles5[0].t>12)scene.remove(bubbles5.shift().m)};
const render5=extraRender;extraRender=function(){render5();if(debug5)telemetry.textContent+='\nVelocity '+vel.toArray().map(x=>x.toFixed(1)).join(', ')+'\nPosition '+pos.toArray().map(x=>x.toFixed(1)).join(', ');telemetry.textContent+='\n'+(flight5?'FLIGHT ':'')+(slow5?'SLOW MOTION ':'')+['STANDARD','ELASTIC','LIFT'][gadget5];let gp=navigator.getGamepads?.()[0];if(active&&gp){let a=gp.axes;keys.KeyW=a[1]<-.2;keys.KeyS=a[1]>.2;keys.KeyA=a[0]<-.2;keys.KeyD=a[0]>.2;yaw+=(a[2]||0)*.035;pitch=T.MathUtils.clamp(pitch-(a[3]||0)*.035,-Math.PI/2,Math.PI/2);if(gp.buttons[0]?.pressed&&ground)vel.y=12;}};


// V7.4 rendering overhaul
const envCanvas=document.createElement('canvas');envCanvas.width=1024;envCanvas.height=512;const ec=envCanvas.getContext('2d');let eg=ec.createLinearGradient(0,0,0,512);eg.addColorStop(0,'#264e91');eg.addColorStop(.46,'#f8c6a0');eg.addColorStop(.53,'#75849a');eg.addColorStop(1,'#253449');ec.fillStyle=eg;ec.fillRect(0,0,1024,512);for(let i=0;i<70;i++){let x=i*15,h=15+(i*37%100);ec.fillStyle=['#35435b','#526478','#233248'][i%3];ec.fillRect(x,270-h,12,h+20)}const envTex=new T.CanvasTexture(envCanvas);envTex.colorSpace=T.SRGBColorSpace;envTex.mapping=T.EquirectangularReflectionMapping;const pm=new T.PMREMGenerator(renderer);scene.environment=pm.fromEquirectangular(envTex).texture;scene.environmentIntensity=.65;pm.dispose();
function surface(kind){let c=document.createElement('canvas');c.width=c.height=512;let g=c.getContext('2d');let im=g.createImageData(512,512);for(let i=0;i<im.data.length;i+=4){let n=kind==='road'?45:110;let v=n+Math.random()*30;im.data[i]=v;im.data[i+1]=v;im.data[i+2]=v+5;im.data[i+3]=255}g.putImageData(im,0,0);if(kind!=='road'){g.strokeStyle='#444b52';g.lineWidth=3;for(let i=0;i<512;i+=128){g.beginPath();g.moveTo(i,0);g.lineTo(i,512);g.moveTo(0,i);g.lineTo(512,i);g.stroke()}}let t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(kind==='road'?180:8,kind==='road'?180:8);t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;return t}road.map=surface('road');road.color.set(0xaaaaaa);road.roughness=.82;road.needsUpdate=true;side.map=surface('side');side.color.set(0xc2c7cd);side.needsUpdate=true;
const glass=new T.MeshStandardMaterial({color:0x547c9d,metalness:.85,roughness:.18,envMapIntensity:1.5});const concrete=mat(0x84909b),darkMetal=mat(0x26313c);const rooftop=mat(0x4e5861);const detailGroups=[];for(let i=0;i<buildings.length;i++){let b=buildings[i];let g=new T.Group();g.position.set(b.x,b.h,b.z);scene.add(g);detailGroups.push(g);b.b.material.envMapIntensity=1.25;b.b.material.roughness=.23;b.b.material.metalness=.68;box(b.w*.96,.16,b.d*.96,rooftop,0,.4,0,g);for(let k of [-1,1]){box(b.w,.8,.25,concrete,0,.8,k*b.d/2,g);box(.25,.8,b.d,concrete,k*b.w/2,.8,0,g)}for(let k=0;k<3;k++){let x=(k-1)*4;box(2.6,1.4,2.2,darkMetal,x,1.1,-b.d*.28,g);box(2.2,.1,1.8,glass,x,1.85,-b.d*.28,g)}if(i%3===0){box(4,3,4,concrete,b.w*.22,1.9,b.d*.2,g);box(4.4,.25,4.4,darkMetal,b.w*.22,3.5,b.d*.2,g)} }
// Instanced architectural mullions and ledges, avoiding thousands of separate draw calls.
const bars=[];for(let b of buildings){for(let y=4;y<b.h-1;y+=4){for(let z of [-1,1])bars.push([b.x,y,b.z+z*(b.d/2+.04),b.w,.11,.12]);for(let x of [-1,1])bars.push([b.x+x*(b.w/2+.04),y,b.z,.12,.11,b.d])}for(let x=-b.w/2+3;x<b.w/2;x+=3){for(let z of [-1,1])bars.push([b.x+x,b.h/2,b.z+z*(b.d/2+.06),.12,b.h,.14])}}let inst=new T.InstancedMesh(new T.BoxGeometry(1,1,1),darkMetal,bars.length),mx=new T.Matrix4();bars.forEach((a,i)=>{mx.makeScale(a[3],a[4],a[5]);mx.setPosition(a[0],a[1],a[2]);inst.setMatrixAt(i,mx)});scene.add(inst);
water.material.envMapIntensity=2;water.material.roughness=.12;water.material.metalness=.8;
const cloudC=document.createElement('canvas');cloudC.width=512;cloudC.height=256;let cg=cloudC.getContext('2d');for(let i=0;i<65;i++){let x=80+Math.random()*350,y=75+Math.random()*105,r=25+Math.random()*60;let gr=cg.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,239,222,.20)');gr.addColorStop(1,'rgba(255,255,255,0)');cg.fillStyle=gr;cg.fillRect(x-r,y-r,r*2,r*2)}let cloudTex=new T.CanvasTexture(cloudC);let clouds=[];for(let i=0;i<26;i++){let sp=new T.Sprite(new T.SpriteMaterial({map:cloudTex,transparent:true,opacity:.65,depthWrite:false}));sp.position.set((Math.random()-.5)*1400,170+Math.random()*100,(Math.random()-.5)*1400);sp.scale.set(180+Math.random()*160,70,1);scene.add(sp);clouds.push(sp)}
const billboards=[];for(let i=0;i<buildings.length;i+=13){let b=buildings[i],c=document.createElement('canvas');c.width=512;c.height=128;let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;let m=new T.MeshBasicMaterial({map:t});let o=box(12,3,.12,m,b.x,8,b.z+b.d/2+.2);billboards.push({c,t,i})}
const rt=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthBuffer:true});const postScene=new T.Scene(),postCam=new T.OrthographicCamera(-1,1,1,-1,0,1);const postMat=new T.ShaderMaterial({uniforms:{image:{value:rt.texture},pixel:{value:new T.Vector2(1,1)},strength:{value:.24}},vertexShader:'varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`uniform sampler2D image;uniform vec2 pixel;uniform float strength;varying vec2 uv0;void main(){vec3 c=texture2D(image,uv0).rgb;vec3 bloom=vec3(0.);for(int x=-3;x<=3;x++){for(int y=-3;y<=3;y++){vec3 s=texture2D(image,uv0+vec2(float(x),float(y))*pixel*3.).rgb;bloom+=max(s-vec3(.65),0.);}}c+=bloom*strength/49.;float v=1.-.22*dot(uv0-.5,uv0-.5);gl_FragColor=vec4(c*v,1.);#include <colorspace_fragment>}`.replace(';#include',';\n#include').replace('fragment>}','fragment>\n}'),depthTest:false,depthWrite:false});postScene.add(new T.Mesh(new T.PlaneGeometry(2,2),postMat));const nativeRender=renderer.render.bind(renderer);let lastBill=-1;const sz=new T.Vector2();renderer.render=function(sc,cam){if(sc!==scene)return nativeRender(sc,cam);for(let g of detailGroups)g.visible=g.position.distanceToSquared(camera.position)<190*190;for(let i=0;i<clouds.length;i++)clouds[i].position.x=Math.sin(time*.006+i*12.7)*700;if(Math.floor(time/2)!==lastBill){lastBill=Math.floor(time/2);for(let b of billboards){let g=b.c.getContext('2d');g.fillStyle='#071526';g.fillRect(0,0,512,128);g.fillStyle=['#68e9ff','#ff568c','#ffd078'][(lastBill+b.i)%3];g.font='bold 46px sans-serif';g.fillText(['NEON CITY','SKYLINE','WEB RUNNER'][(lastBill+b.i)%3],20,78);b.t.needsUpdate=true}}sun.target.position.set(pos.x,0,pos.z);sun.position.set(pos.x-80,130,pos.z+40);if(document.getElementById("quality").value==='Low')return nativeRender(sc,cam);renderer.getDrawingBufferSize(sz);if(rt.width!==sz.x||rt.height!==sz.y){rt.setSize(sz.x,sz.y);postMat.uniforms.pixel.value.set(1/sz.x,1/sz.y)}renderer.setRenderTarget(rt);nativeRender(sc,cam);renderer.setRenderTarget(null);nativeRender(postScene,postCam)};

// V6: new rig, city interiors, activity campaign and rendering improvements.
const css6=document.createElement('style');css6.textContent=`#hud{top:18px;left:18px}#hud h1{font-weight:900;font-size:22px}#stats{font-weight:700;font-variant-numeric:tabular-nums}#mission6{position:absolute;left:18px;top:150px;width:min(340px,40vw);padding:13px 15px;background:linear-gradient(120deg,#07111eef,#18283add);border:1px solid #72b4d266;border-left:3px solid #ffcb76;border-radius:8px;pointer-events:none;box-shadow:0 8px 30px #0005;z-index:2}#mission6 b{color:#ffcb76;font-size:11px;letter-spacing:2px}#mission6 h2{font-size:18px;margin:5px 0}#mission6 p{font-size:12px;margin:4px 0;line-height:1.4}#objective6{position:absolute;pointer-events:none;z-index:2;transform:translate(-50%,-50%);text-align:center;color:#fff;font:bold 12px system-ui;text-shadow:0 2px 5px #000,0 0 8px #000}#objective6 span{display:inline-block;background:#f4bf65;color:#162033;padding:5px 9px;border-radius:4px;text-shadow:none;white-space:nowrap}#guide6{position:absolute;left:18px;bottom:90px;color:#ffe1a5;background:#10202ddb;padding:8px 12px;border-radius:6px;pointer-events:none}#fieldguide{background:#081322d9}#board6{max-height:32vh;overflow:auto;display:grid;grid-template-columns:1fr 1fr;gap:6px}#board6 button{font-size:11px;text-align:left;padding:8px;background:#22394b;color:#e9f7ff;border:1px solid #42617a;border-radius:6px}#board6 button:hover{background:#38617b}#board6 button.done{border-color:#62bb9b}#menu article{max-width:760px;width:min(760px,95vw)}#menu article h1{font-size:36px}#menu article p{margin:7px 0}#menu article details{margin-top:10px}#hint{font-size:11px;padding:8px 13px;bottom:14px} `;document.head.append(css6);
// A single skinned surface with independently weighted torso, arms and legs. All legacy visible hero geometry is disabled.
body5.visible=false; const rig6=new T.Group();hero.g.add(rig6);const root6=new T.Bone();root6.name='pelvis';const bones6=[root6];const binds6=[];const P6=[],UV6=[],SI6=[],SW6=[],IX6=[],GR6=[];
const rigMats6=[red,blue,red];red.side=blue.side=T.DoubleSide;red.roughness=.57;blue.roughness=.64;red.metalness=.04;blue.metalness=.04;blue.map=fabric;blue.needsUpdate=true;
function rings6(points,radii,matId,weights,ref=V(0,0,1),res=24){let base=P6.length/3,start=IX6.length;for(let j=0;j<points.length;j++){let axis=points[Math.min(j+1,points.length-1)].clone().sub(points[Math.max(j-1,0)]).normalize();let x=ref.clone().cross(axis).normalize();if(x.lengthSq()<.01)x=V(1,0,0);let z=axis.clone().cross(x).normalize();let [rx,rz]=radii[j],w=weights(j);for(let i=0;i<=res;i++){let a=i/res*Math.PI*2,q=points[j].clone().addScaledVector(x,Math.cos(a)*rx).addScaledVector(z,Math.sin(a)*rz);P6.push(q.x,q.y,q.z);UV6.push(i/res,j/(points.length-1));SI6.push(w[0],w[1],0,0);SW6.push(1-w[2],w[2],0,0);if(j&&i){let k=base+j*(res+1)+i;IX6.push(k-res-2,k-res-1,k,k-res-2,k,k-1)}}}GR6.push([start,IX6.length-start,matId]);}
const torsoRows6=[[.79,.01,.01],[.82,.145,.102],[.90,.195,.127],[1.02,.16,.113],[1.15,.182,.127],[1.28,.232,.146],[1.39,.245,.134],[1.48,.154,.1],[1.54,.084,.077],[1.58,.074,.071]];
rings6(torsoRows6.map(r=>V(0,r[0],0)),torsoRows6.map(r=>[r[1],r[2]]),0,()=>[0,0,0]);
const skull6=[[1.54,.072,.073],[1.59,.097,.103],[1.67,.128,.125],[1.77,.138,.137],[1.87,.121,.121],[1.94,.075,.08],[1.96,.005,.005]];rings6(skull6.map(r=>V(0,r[0],0)),skull6.map(r=>[r[1],r[2]]),2,()=>[0,0,0]);
for(let l=0;l<4;l++){let s=l%2?1:-1,leg=l>=2,A=leg?V(s*.105,.91,0):V(s*.205,1.39,0),B=leg?V(s*.115,.47,.025):V(s*.31,1.08,.015),C=leg?V(s*.12,.105,0):V(s*.33,.79,0);let a=new T.Bone(),b=new T.Bone();a.name=(leg?'thigh':'upperArm')+s;b.name=(leg?'shin':'forearm')+s;a.position.copy(A);b.position.copy(B).sub(A);root6.add(a);a.add(b);let ai=bones6.length;bones6.push(a,b);binds6.push({a,b,A,B,C,ai,leg});let radii=leg?[.102,.11,.109,.096,.078,.069,.08,.083,.067,.049,.043]:[.082,.091,.087,.074,.064,.052,.061,.065,.052,.041,.037];let pts=Array.from({length:11},(_,j)=>j<=5?A.clone().lerp(B,j/5):B.clone().lerp(C,(j-5)/5));let rr=radii.map(r=>[r,r*.88]);let begin=IX6.length;rings6(pts,rr,1,j=>[ai,ai+1,T.MathUtils.clamp((j-3.8)/2.4,0,1)]);let group=GR6.pop(),split=5*24*6;GR6.push([begin,split,1],[begin+split,group[1]-split,0]);
// Hands and boots are anchored to their lower limb bones rather than to floating joint meshes.
let end=C.clone().sub(B);let hand=new T.Group();hand.position.copy(end);b.add(hand);let palm=oval(hand,red,0,leg?-.025:-.035,leg?-.058:0,leg?.062:.047,leg?.060:.058,leg?.127:.031);const fingers=[];if(!leg){for(let k=0;k<4;k++){let f=new T.Group();f.position.set((k-1.5)*.021,-.066,-.006);hand.add(f);oval(f,red,0,-.026,0,.011,.033,.014);fingers.push(f)}oval(hand,red,-s*.043,-.024,-.005,.016,.034,.017)}binds6.at(-1).fingers=fingers;}
const geo6=new T.BufferGeometry();geo6.setAttribute('position',new T.Float32BufferAttribute(P6,3));geo6.setAttribute('uv',new T.Float32BufferAttribute(UV6,2));geo6.setAttribute('skinIndex',new T.Uint16BufferAttribute(SI6,4));geo6.setAttribute('skinWeight',new T.Float32BufferAttribute(SW6,4));geo6.setIndex(IX6);geo6.computeVertexNormals();for(let g of GR6)geo6.addGroup(...g);const skin6=new T.SkinnedMesh(geo6,rigMats6);skin6.add(root6);rig6.add(skin6);skin6.updateMatrixWorld(true);skin6.bind(new T.Skeleton(bones6));skin6.frustumCulled=false;skin6.castShadow=true;skin6.receiveShadow=true;
// Reuse angular curved lenses and emblem artwork, not the old body geometry.
const eyes6=[];for(let o of body5.children){if(o.material===lens5||o.material===dark5){let c=o.clone();root6.add(c);if(o.material===lens5)eyes6.push(c)}}
const poseLegacy6=pose;let lastPose6=-1;pose=function(p,t,a,b){if(p!==hero){if(p.poseTime6===undefined||t-p.poseTime6>=1/25){p.poseTime6=t;poseLegacy6(p,t,a,b)}return}if(t-lastPose6<1/60)return;lastPose6=t;oldPose5(p,t,a,b);for(let l=0;l<4;l++){let q=binds6[l],u=p.limbs[l*2],v=p.limbs[l*2+1],d=V(0,1,0).applyQuaternion(u.quaternion).multiplyScalar(u.scale.y*.62),e=V(0,1,0).applyQuaternion(v.quaternion).multiplyScalar(v.scale.y*.62),A=u.position.clone().sub(d),B=u.position.clone().add(d),C=v.position.clone().add(e);let direction=B.clone().sub(A).normalize(),target=C.clone().sub(B).normalize();if(!q.leg&&webs[l].anchor){let aim=webs[l].anchor.clone().sub(pos).applyAxisAngle(V(0,1,0),yaw).sub(q.A).normalize();direction.lerp(aim,.7).normalize();target.lerp(aim,.85).normalize()}q.a.quaternion.setFromUnitVectors(q.B.clone().sub(q.A).normalize(),direction);q.b.quaternion.setFromUnitVectors(q.C.clone().sub(q.B).normalize(),target.applyQuaternion(q.a.quaternion.clone().invert()));for(let [i,f] of q.fingers.entries())f.rotation.x=(!q.leg&&(webs[l].anchor||webs[l].shotTime<.25)&&i>0&&i<3)?1.25:.25;}for(let e of eyes6){e.visible=(t%5.4)>.10;}};
// First person uses the same hero body, hiding only the head by camera layers would affect shadows; keep separate close-up arms.
const entry6=[];const entryMat6=new T.MeshStandardMaterial({color:0x64cfec,emissive:0x2c91a6,emissiveIntensity:.7,metalness:.5,roughness:.28});const bronze6=mat(0xc6a070),wall6=mat(0xb0bac3),wood6=mat(0x73513c),cloth6=mat(0x344d65),tile6=mat(0x687780);const signs6=[];
function label6(text,color='#f7d49b'){let c=document.createElement('canvas');c.width=512;c.height=128;let g=c.getContext('2d');g.fillStyle='#071725';g.fillRect(0,0,512,128);g.strokeStyle=color;g.lineWidth=5;g.strokeRect(5,5,502,118);g.font='bold 43px system-ui';g.fillStyle=color;g.textAlign='center';g.fillText(text,256,79);let tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;return new T.MeshBasicMaterial({map:tx});}
for(let [i,b] of buildings.entries()){let z=b.z-b.d/2-.18;let group=new T.Group();group.position.set(b.x,0,z);scene.add(group);box(5.8,3.7,.3,darkMetal,0,1.85,0,group);for(let x of [-1,1]){box(2.45,3.1,.15,glass,x*1.3,1.65,-.19,group);box(.12,.75,.22,bronze6,x*.23,1.6,-.28,group)}box(6.4,.25,2.4,concrete,0,3.85,-.9,group);box(5,.48,.12,i%9===0?label6(['ATLAS TOWER','METRO HOTEL','NOVA OFFICES'][i%3]):entryMat6,0,3.45,-.25,group);entry6.push({b,point:V(b.x,0,z-2),group});}
// Build walkable furnished rooms at the building's actual coordinates, with floor-dependent layouts.
let floor6=0,exit6=null,interior6=new T.Group();scene.add(interior6);interior6.visible=false;lobby.clear();let insideLights6=[];
let furnitureColliders6=[];function furniture6(x,z,kind){furnitureColliders6.push({x,z,w:kind===0?3:kind===1?2.7:1.8,d:kind===0?1.15:kind===1?1.1:.75});let g=interior6;if(kind===0){box(3,.35,1.15,cloth6,x,.43,z,g);box(3,.85,.25,cloth6,x,.85,z+.48,g);for(let s of [-1,1])box(.27,.53,1.12,cloth6,x+s*1.4,.67,z,g);for(let s of [-1,1])box(.14,.26,.14,bronze6,x+s*1.2,.13,z,g);}else if(kind===1){box(2.7,.14,1.1,wood6,x,1.05,z,g);for(let s of [-1,1])for(let q of [-1,1])box(.13,1,.13,darkMetal,x+s*1.15,.5,z+q*.42,g);box(.75,.45,.08,darkMetal,x,.0+1.35,z-.2,g);box(.70,.37,.02,entryMat6,x,1.36,z-.25,g);box(.65,.1,.32,darkMetal,x,1.1,z+.2,g);}else{box(1.8,.18,.75,wood6,x,.65,z,g);for(let s of [-1,1])box(.12,.65,.12,darkMetal,x+s*.7,.32,z,g);}}
function room6(){interior6.traverse(o=>{if(o.isMesh)o.geometry.dispose()});interior6.clear();insideLights6=[];furnitureColliders6=[];let g=interior6,b=inside;if(!b){g.visible=false;return}g.visible=true;let y=floor6*4;g.position.set(b.x,y,b.z);let w=b.w-1,d=b.d-1;box(w,.16,d,tile6,0,-.08,0,g);box(w,.15,d,wall6,0,3.75,0,g);for(let s of [-1,1]){box(.23,3.7,d,wall6,s*w/2,1.85,0,g);box(w,3.7,.23,wall6,0,1.85,s*d/2,g);box(.25,.22,d,wood6,s*w/2-.01,.18,0,g);box(w,.22,.25,wood6,0,.18,s*d/2,g);}for(let x of [-w/3,0,w/3])for(let z of [-d/3,0,d/3]){box(2.7,.08,.7,lamp,x,3.6,z,g);if(x===0){let light=new T.PointLight(0xffe4b5,35,19,2);light.position.set(x,3.3,z);g.add(light);insideLights6.push(light)}}for(let s of [-1,1]){box(5.4,2.1,.05,glass,s*w*.25,2,-d/2+.16,g);box(5.8,.14,.1,bronze6,s*w*.25,.9,-d/2+.22,g);}
if(floor6%3===0){furniture6(-w*.28,2,0);furniture6(-w*.28,-1,2);furniture6(w*.27,-d*.27,1);box(5,1.12,1.4,wood6,0,.56,-d*.25,g);box(5.1,.12,1.5,concrete,0,1.17,-d*.25,g);}else if(floor6%3===1){for(let x of [-w*.28,w*.28])for(let z of [-d*.28,0,d*.28])furniture6(x,z,1);}else{furniture6(-w*.25,0,0);furniture6(-w*.25,-2.2,2);box(3,.5,2,cloth6,w*.25,.25,-d*.22,g);box(3,.12,2,white,w*.25,.56,-d*.22,g);box(1.1,.18,.7,white,w*.25,.71,-d*.30,g);}
for(let s of [-1,1]){let x=s*(w/2-1.3),z=d/2-1.4;box(.65,.7,.65,wood6,x,.35,z,g);let tree=new T.Mesh(new T.IcosahedronGeometry(.65,2),leaf);tree.position.set(x,1.35,z);g.add(tree)}box(2.5,3,.14,darkMetal,0,1.5,d/2-.19,g);box(.05,2.7,.16,bronze6,0,1.45,d/2-.27,g);box(4,.56,.13,label6(b===entry6[112]?.b?'RUNNER HQ':`FLOOR ${floor6+1}`),0,3.25,d/2-.3,g);}
function leave6(roof=false){if(!inside)return;let b=inside;b.b.visible=true;interior6.visible=false;inside=null;floor6=0;pos.copy(roof?V(b.x,b.h+1,b.z):exit6||V(b.x,0,b.z-b.d/2-2));vel.set(0,0,0);releaseAll();}
function enter6(){if(inside){leave6();return}let e=entry6.reduce((a,b)=>a.point.distanceToSquared(pos)<b.point.distanceToSquared(pos)?a:b);if(e.point.distanceTo(pos)>9){notice6('Approach a lit entrance (I).');return}inside=e.b;exit6=e.point.clone();floor6=0;inside.b.visible=false;pos.set(inside.x,0,inside.z+inside.d*.28);vel.set(0,0,0);releaseAll();room6();}
// Campaign: 30 individually located missions, each with a persistent completion record.
let career6;try{career6=JSON.parse(localStorage.getItem('webrunner-v6-career')||'{}')}catch{}career6=career6||{};let done6=new Set(career6.done||[]),missions6=[],current6=null,stage6=0,start6=0,custom6=null;const missionTypes6=[['Skyline Relay','race',650],['Lost Signal','drone',450],['Rooftop Cache','collect',300],['Courier Express','delivery',500],['Tower Survey','survey',350],['Safe Return','rescue',700],['High Altitude','altitude',400],['Air Acrobat','trick',450],['Interior Inspection','interior',350],['Velocity Run','speed',400]];
const nearby6=buildings.slice().sort((a,b)=>Math.hypot(a.x,a.z)-Math.hypot(b.x,b.z));for(let i=0;i<30;i++){let [name,type,reward]=missionTypes6[i%10],b=nearby6[(i*7+1)%nearby6.length],dest=V(b.x,b.h+2,b.z);if(type==='interior')dest=entry6.find(e=>e.b===b).point.clone();if(type==='rescue')dest=npcs[i%100].home.clone();let path=type==='race'?Array.from({length:4},(_,j)=>{let a=nearby6[(i*7+j*3+1)%nearby6.length];return V(a.x,a.h+4,a.z)}):[dest];if(type==='delivery')path.push(V(nearby6[(i*7+8)%nearby6.length].x,nearby6[(i*7+8)%nearby6.length].h+2,nearby6[(i*7+8)%nearby6.length].z));if(type==='rescue')path.push(V(0,1,0));missions6.push({id:i,name:name+' '+['I','II','III'][Math.floor(i/10)],type,reward:reward+Math.floor(i/10)*100,b,path,npc:npcs[i%100]});}
const missionUI6=document.createElement('section');missionUI6.id='mission6';document.body.append(missionUI6);const targetUI6=document.createElement('div');targetUI6.id='objective6';document.body.append(targetUI6);const guide6=document.createElement('div');guide6.id='guide6';document.body.append(guide6);let toast6='',toastUntil6=0;function notice6(s){toast6=s;toastUntil6=time+4;}
const missionRing6=new T.Group();scene.add(missionRing6);let ring6=new T.Mesh(new T.TorusGeometry(2,.10,10,48),new T.MeshBasicMaterial({color:0xffd479}));missionRing6.add(ring6);let beam6=new T.Mesh(new T.CylinderGeometry(.13,.45,18,16,1,true),new T.MeshBasicMaterial({color:0xffc56c,transparent:true,opacity:.25,depthWrite:false,side:T.DoubleSide}));beam6.position.y=9;missionRing6.add(beam6);missionRing6.visible=false;
const drone6=new T.Group();scene.add(drone6);box(1.4,.4,1,trim,0,0,0,drone6);for(let x of [-1,1])for(let z of [-1,1]){box(.2,.15,.9,metal6(),x*.6,0,z*.5,drone6);let o=new T.Mesh(new T.TorusGeometry(.4,.045,6,20),entryMat6);o.rotation.x=Math.PI/2;o.position.set(x*.7,.18,z*.7);drone6.add(o)}drone6.visible=false;function metal6(){return darkMetal}
const boardDetails6=document.createElement('details');boardDetails6.innerHTML='<summary>MISSION BOARD · 30 activities</summary><div id="board6"></div>';document.querySelector('article').insertBefore(boardDetails6,settings);function refreshBoard6(){let board=boardDetails6.querySelector('#board6');board.replaceChildren();for(let m of missions6){let b=document.createElement('button');b.className=done6.has(m.id)?'done':'';b.textContent=(done6.has(m.id)?'✓ ': '◇ ')+m.name+' · '+m.reward+' XP';b.onclick=()=>{startMission6(m);boardDetails6.open=false};board.append(b)}}
function startMission6(m){if(playground8)setPlayground8(false);current6=m;stage6=0;start6=time;mission=0;marker.visible=drone.visible=false;missionRing6.visible=true;notice6(m.name+' started');refreshBoard6();}refreshBoard6();function nextMission6(){if(playground8){notice6("Playground active — F10 to resume campaign");return;}let ix=current6?current6.id+1:0;startMission6(missions6[ix%missions6.length]);}
function objective6(){if(!current6)return null;let m=current6,p=m.path[Math.min(stage6,m.path.length-1)];if(m.type==='rescue'&&stage6===0)return m.npc.g.position.clone().add(V(0,1,0));if(m.type==='drone')return drone6.position;return p;}
function finish6(){let m=current6;if(!m)return;points+=m.reward;done6.add(m.id);achievements.add('Mission specialist');if(done6.size>=10)achievements.add('Neighborhood hero');if(missions6.slice(0,30).every(m=>done6.has(m.id)))achievements.add('City legend');try{localStorage.setItem('webrunner-v6-career',JSON.stringify({done:[...done6]}))}catch{}save4();notice6('COMPLETE · '+m.name+' · +'+m.reward+' XP');current6=null;missionRing6.visible=drone6.visible=false;refreshBoard6();beep(920);}
let tricks6=0,lastTrick6=0;function missionPhysics6(){if(!current6)return;let m=current6;if(m.type==='drone'){drone6.visible=true;let a=m.path[0];drone6.position.copy(a).add(V(Math.sin(time*.55)*12,5+Math.sin(time*.8)*3,Math.cos(time*.55)*12));}else drone6.visible=false;let p=objective6(),dist=pos.distanceTo(p);switch(m.type){case 'rescue':if(stage6===0&&tethered(m.npc)){stage6=1;return}if(stage6===1&&dist<7&&tethered(m.npc)){releaseAll();finish6()}break;case 'interior':if(inside===m.b)finish6();break;case 'altitude':if(dist<18&&pos.y>m.b.h+5)finish6();break;case 'speed':if(dist<25&&vel.length()>22)finish6();break;case 'trick':if(dist<30&&flip>0&&time-lastTrick6>1){lastTrick6=time;stage6++;if(stage6>=3)finish6()}break;case 'survey':if(dist<5&&vel.length()<5)finish6();break;default:if(dist< (m.type==='race'?9:5)){stage6++;beep(700);if(stage6>=m.path.length)finish6();}}}
const instructions6={race:'Swing through all four rooftop checkpoints.',drone:'Fly through the moving survey drone marker.',collect:'Reach the rooftop signal cache.',delivery:'Pick up the rooftop package, then reach its destination.',survey:'Land on the target roof and slow down.',rescue:'Tether the volunteer and bring them to the safe zone.',altitude:'Fly at least 5 m above the marked roof.',trick:'Perform three separate air tricks near the marker (Z).',interior:'Enter the marked building using I.',speed:'Pass the marker at over 79 km/h.'};
// Capture legacy conflicting inputs; leave remap mechanism in place by doing this at bubble on window only for non-conflicts.
const ctrl6=[['BracketLeft','Floor down'],['BracketRight','Floor up'],['Semicolon','Subway ride'],['Comma','Surf web'],['Period','Place custom race'],['F8','City prop editor'],['F9','Replay camera']];controls.push(...ctrl6);controls.find(x=>x[0]==='KeyI')[1]='Enter/exit building';controls.find(x=>x[0]==='KeyM')[1]='Next mission';drawControls();for(let [k,v] of ctrl6){let o=document.createElement('option');o.value=k;o.textContent=v;settings.querySelector('#action').append(o)}
let subway6=false,surf6=false,camReplay6=false;document.addEventListener('keydown',e=>{if(!active||e.repeat)return;if(e.code==='KeyI'){e.stopImmediatePropagation();enter6()}if(e.code==='KeyM'){e.stopImmediatePropagation();nextMission6()}if(e.code==='F6'&&inside){e.stopImmediatePropagation();leave6(true)}if(e.code==='KeyR'&&inside)leave6();},true);
window.addEventListener('keydown',e=>{if(!active||e.repeat)return;switch(e.code){case 'BracketLeft':case 'BracketRight':if(inside){floor6=T.MathUtils.clamp(floor6+(e.code==='BracketRight'?1:-1),0,Math.floor((inside.h-4)/4));pos.y=floor6*4;vel.set(0,0,0);room6();notice6('Floor '+(floor6+1));}break;case 'Semicolon':subway6=!subway6;underground=false;releaseAll();if(!subway6){pos.set(5,0,train.position.z);vel.set(0,0,0)}break;case 'Comma':surf6=!surf6;notice6(surf6?'Web surfing enabled':'Web surfing off');break;case 'Period':{let p=aimPoint();if(!p)break;if(!custom6){custom6=p;notice6('Select finish with .')}else{let m={id:missions6.length,name:'Custom race',type:'race',reward:200,path:[custom6,p],b:null};missions6.push(m);custom6=null;startMission6(m);}break}case 'F8':{let p=aimPoint();if(p){let o=box(2,2,2,wood6,p.x,p.y+1,p.z);props.push({mesh:o,v:V(),placed7:true});notice6('Placed movable city prop')}}break;case 'F9':camReplay6=!camReplay6;notice6(camReplay6?'Replay follow camera':'Normal camera');break;}});
// Restore proper floor collision after old single-room physics, disable expensive legacy pose for the hero.
const phys6=extraPhysics;extraPhysics=function(dt,was,m){let y=pos.y,vy=vel.y;phys6(dt,was,m);if(inside){let base=floor6*4;pos.x=T.MathUtils.clamp(pos.x,inside.x-inside.w/2+.7,inside.x+inside.w/2-.7);pos.z=T.MathUtils.clamp(pos.z,inside.z-inside.d/2+.7,inside.z+inside.d/2-.7);pos.y=T.MathUtils.clamp(y,base,base+1.6);if(pos.y<base+1.1){for(let c of furnitureColliders6){let dx=pos.x-inside.x-c.x,dz=pos.z-inside.z-c.z,px=c.w/2+.3-Math.abs(dx),pz=c.d/2+.3-Math.abs(dz);if(px>0&&pz>0){if(px<pz){pos.x+=Math.sign(dx||1)*px;vel.x=0}else{pos.z+=Math.sign(dz||1)*pz;vel.z=0}}}}vel.y=pos.y<=base&&vy<0?0:vy;ground=pos.y<=base+.01;}if(subway6){pos.copy(train.position).add(V(0,.6,2));vel.set(0,0,0);ground=true;}if(surf6)for(let b of bridges){let d=b.b.clone().sub(b.a),t=T.MathUtils.clamp(pos.clone().sub(b.a).dot(d)/d.lengthSq(),0,1),p=b.a.clone().addScaledVector(d,t);if(pos.distanceTo(p)<1.4){vel.addScaledVector(d.normalize(),dt*24);break}}missionPhysics6();};
// Improve facade variety, pavement contrast and lighting. Different building archetypes use generated PBR maps.
const facades6=[];for(let variant=0;variant<5;variant++){let c=document.createElement('canvas');c.width=256;c.height=512;let g=c.getContext('2d');let colors=['#6d8295','#b5a08a','#415a70','#9ca8b0','#627582'];g.fillStyle=colors[variant];g.fillRect(0,0,256,512);let columns=variant===2?3:4;let cw=256/columns;for(let row=0;row<8;row++)for(let col=0;col<columns;col++){let x=col*cw,y=row*64;g.fillStyle=variant===1?'#655a50':'#263b50';g.fillRect(x+5,y+6,cw-10,49);let gr=g.createLinearGradient(x,y,x+cw,y+64);gr.addColorStop(0,'#b7d8ed');gr.addColorStop(.33,'#547b9e');gr.addColorStop(.68,'#23384e');gr.addColorStop(1,'#64788b');g.fillStyle=gr;g.fillRect(x+8,y+9,cw-16,43);if((row*7+col*3+variant)%9===0){g.fillStyle='#e4c998';g.fillRect(x+8,y+9,cw-16,43);g.fillStyle='#98805b';g.fillRect(x+10,y+35,cw-20,12)}g.fillStyle='#d2e1eb';g.fillRect(x+8,y+9,cw-16,2);g.fillStyle='#52606c';g.fillRect(x+cw/2,y+9,2,43);g.fillStyle='#ffffff26';g.beginPath();g.moveTo(x+10,y+11);g.lineTo(x+cw-10,y+11);g.lineTo(x+10,y+38);g.fill();g.fillStyle='#172735';g.fillRect(x,y+59,cw,3);}let tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());facades6.push(tx)}
for(let [i,b] of buildings.entries()){let t=facades6[i%5].clone();t.repeat.set(Math.max(1,Math.round(b.w/12)),Math.max(1,Math.round(b.h/24)));t.needsUpdate=true;b.b.material.map=t;b.b.material.emissiveMap=t;b.b.material.metalness=i%5===1?.15:.55;b.b.material.roughness=i%5===1?.63:.29;b.b.material.needsUpdate=true;}
// Street-level details, real geometry instead of flat color changes.
const streetDetail6=new T.Group();scene.add(streetDetail6);for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++){let x=i*48,z=j*48;for(let k of [-1,1]){box(.16,3.5,.16,pole,x+k*7,1.75,z+7,streetDetail6);box(.36,.92,.34,darkMetal,x+k*7,3.15,z+7,streetDetail6);let c=mat((i+j+k)%2===0?0x41e7a0:0xee5148,(i+j+k)%2===0?0x168b51:0xbd201b);box(.21,.25,.06,c,x+k*7,3.29,z+6.8,streetDetail6)}if((i+j)%3===0){box(2.3,.14,.65,wood6,x+9,.55,z+12,streetDetail6);box(2.3,.55,.15,wood6,x+9,.78,z+12.3,streetDetail6);for(let a of [-1,1])box(.15,.55,.55,darkMetal,x+9+a*.9,.27,z+12,streetDetail6)}}
// Post processing: depth-aware near-contact shading, separated bright-pass blur and velocity-based blur.
rt.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType);postMat.uniforms.depthTex={value:rt.depthTexture};postMat.uniforms.motion={value:0};postMat.uniforms.focus={value:.985};postMat.uniforms.ao={value:.7};postMat.fragmentShader=`uniform sampler2D image;uniform sampler2D depthTex;uniform vec2 pixel;uniform float strength;uniform float motion;uniform float focus;uniform float dof7;uniform float ao;varying vec2 uv0;void main(){vec2 u=uv0;float d=texture2D(depthTex,u).r;vec3 c=texture2D(image,u).rgb;vec3 b=vec3(0.);float occ=0.;for(int i=0;i<12;i++){float a=float(i)*.523599;vec2 q=vec2(cos(a),sin(a));vec2 s=u+q*pixel*8.;vec3 light=texture2D(image,s).rgb;b+=max(light-vec3(.68),vec3(0.));float nd=texture2D(depthTex,u+q*pixel*4.).r;occ+=smoothstep(.00008,.0012,d-nd)*(1.-smoothstep(.002,.015,d-nd));}c*=1.-ao*occ/12.;c+=b*strength/12.;vec2 drift=(u-.5)*motion;vec3 blurred=vec3(0.);for(int j=0;j<5;j++)blurred+=texture2D(image,u-drift*float(j)*.25).rgb;c=mix(c,blurred/5.,min(.36,motion*5.));float linearD=.1*1600./(1600.-d*(1600.-.1));float coc=clamp(abs(linearD-focus)/max(linearD,2.)*.75,0.,1.)*dof7;vec3 defocus=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.785398;defocus+=texture2D(image,u+vec2(cos(a),sin(a))*pixel*(1.+coc*8.)).rgb;}c=mix(c,defocus/8.,coc*.65);float vignette=1.-.32*dot(u-.5,u-.5);gl_FragColor=vec4(c*vignette,1.);\n#include <colorspace_fragment>\n}`;postMat.needsUpdate=true;postMat.uniforms.strength.value=.45;
// Compact guide and independent objective projection/minimap overlay.
const renderBefore6=extraRender;extraRender=function(){renderBefore6();if(inside){lobby.visible=false;interior6.visible=true}body5.visible=false;rig6.visible=true;postMat.uniforms.motion.value=photo?0:Math.max(0,vel.length()-25)*.0017;postMat.uniforms.ao.value=document.getElementById("quality").value==='Ultra'?.8:.45;panel.style.display='none';missionUI6.style.visibility=targetUI6.style.visibility=guide6.style.visibility=photo?'hidden':'visible';for(let m of missions6){if(playground8||m===current6)continue;let p=m.path[0],x=100+(p.x-pos.x)*.65,y=100+(p.z-pos.z)*.65;if(x>4&&x<196&&y>4&&y<196){mg.strokeStyle=done6.has(m.id)?'#72ae96':'#e2bd7a';mg.strokeRect(x-2,y-2,4,4)}}let p=objective6();if(p){missionRing6.visible=true;missionRing6.position.copy(p);ring6.rotation.y=time*.6;ring6.quaternion.copy(camera.quaternion);let dist=pos.distanceTo(p),v=p.clone().add(V(0,2,0)).project(camera),behind=p.clone().sub(camera.position).dot(camera.getWorldDirection(V()))<0;if(behind){v.x=-v.x;v.y=-v.y}targetUI6.style.display='block';targetUI6.style.left=T.MathUtils.clamp((v.x+1)*innerWidth/2,55,innerWidth-80)+'px';targetUI6.style.top=T.MathUtils.clamp((1-v.y)*innerHeight/2,65,innerHeight-65)+'px';targetUI6.innerHTML='<span>◆ '+current6.name+'</span><br>'+Math.round(dist)+' m'+(behind?' · TURN':'');missionUI6.innerHTML='<b>ACTIVE MISSION · '+current6.reward+' XP</b><h2>'+current6.name+'</h2><p>'+instructions6[current6.type]+'</p><p>'+Math.round(dist)+' m · '+Math.floor(time-start6)+' s · '+(current6.type==='trick'?stage6+'/3':Math.min(stage6+1,current6.path.length)+'/'+current6.path.length)+'</p>';let mx=100+(p.x-pos.x)*.65,my=100+(p.z-pos.z)*.65;mg.fillStyle='#ffc96a';mg.beginPath();mg.arc(T.MathUtils.clamp(mx,7,193),T.MathUtils.clamp(my,7,193),4,0,Math.PI*2);mg.fill();}else{targetUI6.style.display='none';missionRing6.visible=false;missionUI6.innerHTML='<b>CAREER · '+missions6.slice(0,30).filter(m=>done6.has(m.id)).length+'/30 COMPLETE</b><h2>Explore the city</h2><p>M · Start next mission<br>Esc · Select from mission board</p>';}let nearest=entry6.some(e=>e.point.distanceToSquared(pos)<81);guide6.textContent=time<toastUntil6?toast6:inside?'I · Exit   [ / ] · Floor '+(floor6+1)+'   F6 · Rooftop elevator':nearest?'I · Enter building':subway6?'; · Exit train':'M · Mission   F1 · Controls';if(camReplay6&&replay&&ghost.g.visible){camera.position.lerp(ghost.g.position.clone().add(V(6,3,7)),.2);camera.lookAt(ghost.g.position.clone().add(V(0,1,0)));}if(inside){camera.position.x=T.MathUtils.clamp(camera.position.x,inside.x-inside.w/2+.8,inside.x+inside.w/2-.8);camera.position.z=T.MathUtils.clamp(camera.position.z,inside.z-inside.d/2+.8,inside.z+inside.d/2-.8);camera.position.y=T.MathUtils.clamp(camera.position.y,floor6*4+.3,floor6*4+3.35);camera.updateMatrixWorld(true);}};
// Keep the complete panel visible without vertical scrolling, move minimap out from underneath it.
map.style.top='auto';map.style.bottom='48px';map.style.right='18px';map.style.width='140px';map.style.height='140px';telemetry.style.bottom='48px';const fitOld6=fitControls;fitControls=function(){let n=ui.querySelectorAll('.controlitem').length,cols=innerHeight<680?4:3,rows=Math.ceil(n/cols);ui.style.setProperty('--cols',cols);ui.style.setProperty('--row',Math.max(11,Math.min(22,(innerHeight-205)/rows))+'px');ui.style.setProperty('--font',Math.max(8,Math.min(11,(innerHeight-205)/rows*.6))+'px');ui.style.width=Math.min(innerWidth-20,cols*147+18)+'px';};drawControls();window.addEventListener('resize',fitControls);
// Start the nearest introductory activity when entering; the board remains available in pause.
startMission6(missions6.find(m=>m.type==='interior'));


// Batch static scenery by material and city block; dynamic targets remain separate.
function batchStatic6(parent,filter){const groups=new Map();for(let o of [...parent.children]){if(!o.isMesh||o.geometry.type!=='BoxGeometry'||!filter(o))continue;let cell=Math.floor(o.position.x/96)+':'+Math.floor(o.position.z/96),k=o.material.uuid+':'+cell;let a=groups.get(k)||[];a.push(o);groups.set(k,a);}for(let a of groups.values()){if(a.length<5)continue;let im=new T.InstancedMesh(new T.BoxGeometry(1,1,1),a[0].material,a.length),mx=new T.Matrix4(),scale=new T.Vector3();im.castShadow=false;im.receiveShadow=true;for(let [i,o] of a.entries()){let p=o.geometry.parameters;scale.set(p.width,p.height,p.depth).multiply(o.scale);mx.compose(o.position,o.quaternion,scale);im.setMatrixAt(i,mx);parent.remove(o);o.geometry.dispose();}im.computeBoundingSphere();parent.add(im);}}
const protected6=new Set([...targets,...cores,...props.map(p=>p.mesh),...pads.map(p=>p.mesh),...bridges.map(b=>b.mesh),water,secret]);batchStatic6(scene,o=>!protected6.has(o)&&[side,stripe,trim,pole,bark,road,lamp,leaf].includes(o.material)&&o.geometry.parameters.width<1000&&o.geometry.parameters.depth<1000);batchStatic6(streetDetail6,o=>true);
const renderQuality6=renderer.render;renderer.render=function(sc,cam){if(sc===scene){for(let e of entry6)e.group.visible=e.point.distanceToSquared(pos)<130*130;streetDetail6.visible=!inside; // don't waste draws on street details inside closed rooms
}return renderQuality6(sc,cam)};

// V7.4: City Legends. Existing controls and campaign retained.
const clamp7=T.MathUtils.clamp;
const extraCommands7=[['Delete','Clear all placed objects'],['KeyHome','Visit headquarters'],['KeyEnd','Focus / depth of field'],['KeyPageUp','HQ customize']].map(([k,v])=>[k.replace(/^Key(?=Home|End|PageUp)/,''),v]);
controls.push(...extraCommands7);for(let [k,v] of extraCommands7){let o=document.createElement('option');o.value=k;o.textContent=v;settings.querySelector('#action').append(o)}
const options7=document.createElement('details');options7.innerHTML=`<summary>V7 WORLD & CHARACTER</summary><p><button id="clear7" type="button">Clear all placed objects</button> <button id="hq7" type="button">Visit HQ</button></p><p>Hero model (.glb or self-contained .gltf): <input id="model7" type="file" accept=".glb,.gltf"><br><small>Optional external rigged model. Built-in hero remains available.</small></p><p><button id="default7" type="button">Restore built-in hero</button> <button id="rotate7" type="button">Rotate model 180°</button> <span id="modelstatus7">Built-in hero active</span></p><p><label>Volume <input id="vol7" type="range" min="0" max="100" value="35"></label> <label><input id="dof7" type="checkbox" checked> Depth of field</label> <label><input id="reflect7" type="checkbox" checked> Live water reflections (Ultra)</label></p><p><a style="color:#8ceaff" href="https://sketchfab.com/3d-models/rigged-spider-man-3d-model-free-download-a84d93e9a85d4a09ac4794532c84286c" target="_blank" rel="noopener">Optional fan-made rigged Spider-Man model (Arjun P Krishna; CC BY listing)</a>. Download a compatible GLB separately if available.</p>`;
document.querySelector('article').append(options7);
const el7=id=>document.getElementById(id);
let clearArmed7=0;
function discard7(o){if(!o)return;o.removeFromParent();o.traverse(x=>{if(x.geometry)x.geometry.dispose()})}
function clearPlaced7(force=false){if(!force&&performance.now()>clearArmed7){clearArmed7=performance.now()+4000;notice6('Press Delete again to clear ALL constructions and spawned props');return}clearArmed7=0;releaseAll();for(let b of bridges){discard7(b.mesh);for(let r of b.rails||[])discard7(r)}for(let p of pads)discard7(p.mesh);for(let l of links)discard7(l.line);for(let p of props.filter(p=>p.placed7))discard7(p.mesh);for(let b of bubbles5)discard7(b.m);bridges.length=pads.length=links.length=bubbles5.length=0;for(let i=props.length-1;i>=0;i--)if(props[i].placed7)props.splice(i,1);pick=buildStart=custom6=portal5=zone5=zip=null;portalMesh5.visible=zoneMesh5.visible=false;charge=0;surf6=false;save4();notice6('All player placements cleared · progress kept');}
el7('clear7').onclick=()=>{if(confirm('Remove all player-built bridges, pads, tethers, props, bubbles and portals? Missions and XP will be kept.'))clearPlaced7(true)};
// Restore user-created props and elastic links. Starter crates are kept separately.
for(let a of saved.placed||[]){if(Array.isArray(a)&&a.length===3&&a.every(Number.isFinite)){let mesh=box(1.3,1.3,1.3,trim,...a);props.push({mesh,v:V(),placed7:true})}}
for(let a of saved.links7||[]){let [i,j,len]=a;if(props[i]&&props[j]&&i!==j&&Number.isFinite(len)){let line=new T.Line(new T.BufferGeometry().setFromPoints([V(),V()]),new T.LineBasicMaterial({color:0xeafaff}));line.frustumCulled=false;scene.add(line);links.push({a:props[i],b:props[j],line,len:Math.max(1,len)})}}
// Hero visual refinement: custom PBR fabric, anatomically continuous weighted sleeves and legs, fitted lenses.
const weave7=document.createElement('canvas');weave7.width=weave7.height=512;const wc7=weave7.getContext('2d');wc7.fillStyle='#d8d8d8';wc7.fillRect(0,0,512,512);for(let y=0;y<512;y+=4)for(let x=0;x<512;x+=4){wc7.fillStyle=(x+y)%8?'#c1c1c1':'#f0f0f0';wc7.fillRect(x,y,2,2)}const bump7=new T.CanvasTexture(weave7);bump7.wrapS=bump7.wrapT=T.RepeatWrapping;bump7.repeat.set(3,3);red.bumpMap=blue.bumpMap=bump7;red.bumpScale=.008;blue.bumpScale=.006;red.roughness=.43;blue.roughness=.55;red.envMapIntensity=blue.envMapIntensity=.75;red.needsUpdate=blue.needsUpdate=true;
const headMat7=red.clone();skin6.material=[red,blue,headMat7];headMat7.side=T.DoubleSide;
// Remove duplicate old eyes and emblem; attach fitted web-pattern mask lenses to the actual skull.
for(let e of [...root6.children])if(e.isMesh&&(e.material===lens5||e.material===dark5))e.removeFromParent();emblem.visible=false;
const maskEyes7=[];for(let sign of [-1,1]){for(let [m,scale] of [[dark5,1],[lens5,.79]]){let sh=new T.Shape();sh.moveTo(0,-.025);sh.quadraticCurveTo(.045,-.060,.092,.005);sh.quadraticCurveTo(.108,.035,.115,.070);sh.quadraticCurveTo(.038,.056,0,-.025);let geo=new T.ShapeGeometry(sh,16),a=geo.attributes.position;for(let i=0;i<a.count;i++){let x=sign*(.014+a.getX(i)*scale),y=1.76+a.getY(i)*scale,z=-Math.sqrt(Math.max(.002,.139**2-x*x))-.004-(m===lens5?.004:0);a.setXYZ(i,x,y,z)}geo.computeVertexNormals();let o=new T.Mesh(geo,m);root6.add(o);maskEyes7.push(o)}}
for(let sign of [-1,1]){let z=sign*.148;let o=oval(root6,dark5,0,1.27,z,.020,.045,.006);for(let k=0;k<4;k++)for(let side of [-1,1]){let y=1.30-k*.022;let curve=new T.CatmullRomCurve3([V(side*.01,y,z),V(side*.051,y+.035-k*.015,z),V(side*.088,y+.01-k*.02,z*.94)]);root6.add(new T.Mesh(new T.TubeGeometry(curve,7,.0045,4,false),dark5))}}
// A full two-bone IK solution for hands; elbow pole selects a natural bend plane.
function solveIK7(a,target,l1,l2,pole){let delta=target.clone().sub(a),d=clamp7(delta.length(),Math.abs(l1-l2)+.001,l1+l2-.001),dir=delta.normalize();if(dir.lengthSq()<.1)dir.set(0,1,0);let perpendicular=pole.clone().addScaledVector(dir,-pole.dot(dir)).normalize();if(perpendicular.lengthSq()<.1)perpendicular=(Math.abs(dir.y)<.9?V(0,1,0):V(1,0,0)).cross(dir).normalize();let x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x));let mid=a.clone().addScaledVector(dir,x).addScaledVector(perpendicular,h);return [mid,a.clone().addScaledVector(dir,d)]}
function aimBone7(q,mid,end){let dir=mid.clone().sub(q.A).normalize(),d2=end.clone().sub(mid).normalize();q.a.quaternion.setFromUnitVectors(q.B.clone().sub(q.A).normalize(),dir);q.b.quaternion.setFromUnitVectors(q.C.clone().sub(q.B).normalize(),d2.applyQuaternion(q.a.quaternion.clone().invert()));}
let impact7=0,wall7=null,wallTime7=-1,ceiling7=false,wallBlend7=0;
function wallContact7(b,n,move,dt){if(!keys.Space||!move.lengthSq()||inside)return;wall7={b,n};wallTime7=time;let into=-move.dot(n),tangent=move.clone().addScaledVector(n,-move.dot(n));if(into>.25){vel.y=T.MathUtils.lerp(vel.y,13,dt*17);if(pos.y>b.h-.8){pos.y=b.h+.05;vel.y=4;vel.addScaledVector(n,-5);ground=true}}else{vel.y=T.MathUtils.lerp(vel.y,1.2,dt*14);vel.addScaledVector(tangent,dt*48)}}
// Wrapped web segments: ray-test obstructions and route through an exterior corner instead of tunnelling through walls.
for(let w of webs){w.cornerLine7=new T.Line(new T.BufferGeometry().setFromPoints([V(),V()]),new T.LineBasicMaterial({color:0xe9ffff}));w.cornerLine7.frustumCulled=false;w.cornerLine7.visible=false;scene.add(w.cornerLine7)}
let wrapTick7=-1;
function updateCorners7(){
 if(time-wrapTick7<.035)return;wrapTick7=time;
 for(let i=0;i<webs.length;i++){
  const w=webs[i];if(!w.anchor||!w.original7)continue;
  const start=pos.clone().add(V(0,1.4,0)),delta=w.anchor.clone().sub(start),len=delta.length();
  if(len<1.5)continue;
  const hit=new T.Raycaster(start,delta.normalize(),.35,len-.65).intersectObjects(buildings.filter(b=>b!==inside).map(b=>b.b),false)[0];
  if(hit)release(i); // Never redirect a taut rope around a building.
 }
}
// NPCs share a low-overhead skinned geometry with varied faces, clothing, hair, shoes and accessories.
const npcGeo7=geo6.clone();npcGeo7.clearGroups();for(let [i,g] of GR6.entries()){let m=i===1?2:i===0?0:i<4?0:i<6?0:1;npcGeo7.addGroup(g[0],g[1],m)}
// Explicit arm/leg group materials: torso shirt, head skin, arms shirt/skin, legs pants/shoes.
npcGeo7.clearGroups();for(let [i,g] of GR6.entries()){let m=i===0?0:i===1?2:i<6?(i%2===0?0:2):i%2===0?1:1;npcGeo7.addGroup(g[0],g[1],m)}
const eyeMat7=new T.MeshStandardMaterial({color:0x23262c,roughness:.5});const hairColors7=[0x32251e,0x17191e,0x6d492d,0x9e7953,0x513026],shirtColors7=[0x345b7a,0x9e4b4f,0x617767,0xb98b59,0x646e90,0xd0c8bd,0x303a48,0x845f91],skinColors7=[0xc98a65,0x986044,0xe0b18a,0x6d422e,0xf0c5a2];
const npcMaterial7=new Map();function cachedMat7(color){if(!npcMaterial7.has(color))npcMaterial7.set(color,new T.MeshStandardMaterial({color,roughness:.75}));return npcMaterial7.get(color)}
const npcDetail7=[];for(let [i,n] of npcs.entries()){let group=new T.Group();n.g.add(group);group.visible=false;let old=n.g.children.filter(o=>o!==group&&o!==n.net&&!o.userData.npc&&o.geometry?.type!=='TorusGeometry');let root=new T.Bone();let bones=[root],limbs=[];for(let q of binds6){let a=new T.Bone(),b=new T.Bone();a.position.copy(q.A);b.position.copy(q.B).sub(q.A);root.add(a);a.add(b);bones.push(a,b);limbs.push({a,b,A:q.A.clone(),B:q.B.clone(),C:q.C.clone(),leg:q.leg});let foot=new T.Group();foot.position.copy(q.C).sub(q.B);b.add(foot);oval(foot,cachedMat7(q.leg?0x262b32:skinColors7[i%5]),0,-.035,q.leg?-.055:0,q.leg?.061:.043,q.leg?.05:.064,q.leg?.117:.035)}let skin=cachedMat7(skinColors7[i%5]),shirt=cachedMat7(shirtColors7[i%8]),pants=cachedMat7([0x334452,0x232c39,0x716451,0x4d586c][i%4]);let mesh=new T.SkinnedMesh(npcGeo7,[shirt,pants,skin]);mesh.add(root);group.add(mesh);mesh.updateMatrixWorld(true);mesh.bind(new T.Skeleton(bones));mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=true;let hair=cachedMat7(hairColors7[i%5]);oval(root,hair,0,1.887,.018,.129,.073,.124);oval(root,hair,0,1.814,.075,.122,.09,.07);for(let side of [-1,1]){oval(root,skin,side*.132,1.74,0,.025,.042,.023);oval(root,eyeMat7,side*.045,1.775,-.132,.014,.009,.006);oval(root,hair,side*.045,1.794,-.13,.024,.005,.007)}oval(root,skin,0,1.744,-.132,.020,.026,.022);oval(root,cachedMat7(0x884c45),0,1.703,-.124,.024,.006,.007);if(i%4===0){box(.19,.36,.11,cachedMat7(0x27354a),0,1.19,.168,root);for(let x of [-.09,.09])box(.025,.31,.025,cachedMat7(0x27354a),x,1.25,-.13,root)}if(i%5===0){for(let x of [-.05,.05]){let fr=new T.Mesh(new T.TorusGeometry(.033,.006,5,12),eyeMat7);fr.position.set(x,1.775,-.143);root.add(fr)}}group.scale.setScalar(.9+(i%7)*.025);npcDetail7.push({n,group,old,limbs});}
function poseNPC7(d){let {n,limbs}=d;for(let i=0;i<4;i++){let q=limbs[i],u=n.limbs[i*2],v=n.limbs[i*2+1],dir=V(0,1,0).applyQuaternion(u.quaternion),low=V(0,1,0).applyQuaternion(v.quaternion);let mid=q.A.clone().addScaledVector(dir,q.A.distanceTo(q.B)),end=mid.clone().addScaledVector(low,q.B.distanceTo(q.C));aimBone7(q,mid,end)}}
// Model importer: GLB or self-contained glTF; normalized height, optional humanoid bone retargeting.
let imported7=null,importMixer7=null,importBones7=[],importActions7={},importClip7=null;
function resetModel7(){if(imported7)imported7.removeFromParent();imported7=null;importMixer7=null;importBones7=[];importActions7={};importClip7=null;el7('modelstatus7').textContent='Built-in hero active';}
el7('default7').onclick=resetModel7;el7('rotate7').onclick=()=>{if(imported7)imported7.rotation.y+=Math.PI};
el7('model7').onchange=async e=>{let file=e.target.files[0];if(!file)return;el7('modelstatus7').textContent='Loading model…';let url=URL.createObjectURL(file);try{let {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');let gltf=await new GLTFLoader().loadAsync(url),g=gltf.scene;let bounds=new T.Box3().setFromObject(g),size=bounds.getSize(V());if(!Number.isFinite(size.y)||size.y<.001)throw Error('Empty model');resetModel7();let wrap=new T.Group();wrap.add(g);g.position.sub(bounds.getCenter(V()));g.position.y+=size.y/2;wrap.scale.setScalar((pending76==='venom'?2.35:1.96)/size.y);wrap.rotation.y=Math.PI;hero.g.add(wrap);imported7=wrap;g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}if(o.isBone){let name=o.name.toLowerCase().replace(/[^a-z]/g,'');importBones7.push({o,name,base:o.quaternion.clone()})}});importMixer7=new T.AnimationMixer(g);for(let clip of gltf.animations){importActions7[clip.name.toLowerCase()]=importMixer7.clipAction(clip)}el7('modelstatus7').textContent='Imported '+file.name+' · '+importBones7.length+' bones · '+gltf.animations.length+' clips';notice6('Custom hero loaded');}catch(err){el7('modelstatus7').textContent='Could not load model: '+err.message;}finally{URL.revokeObjectURL(url)}};
function animateImport7(dt){if(!imported7)return;let mode=ground?(vel.length()>2?'run':'idle'):attached()?'swing':gliding?'glide':'jump';let key=Object.keys(importActions7).find(k=>k.includes(mode));if(!key&&ground&&mode==='run')key=Object.keys(importActions7).find(k=>k.includes('walk'));if(key!==importClip7){if(importClip7)importActions7[importClip7]?.fadeOut(.15);if(key)importActions7[key].reset().fadeIn(.15).play();importClip7=key}if(key){importMixer7.update(dt);return}for(let b of importBones7){let n=b.name,left=n.includes('left')||n.endsWith('l'),right=n.includes('right')||n.endsWith('r');if(!left&&!right)continue;let side=left?-1:1,k=left?0:1,swing=webs[k].anchor||webs[k].tow;let angle=0;if(n.includes('upperarm')||n.includes('shoulder'))angle=swing?-1.8:gliding?side*.5:Math.sin(time*9)*Math.min(1,vel.length()/8)*.5*side;else if(n.includes('forearm')||n.includes('lowerarm'))angle=swing?-.6:-.2;else if(n.includes('thigh')||n.includes('upleg'))angle=Math.sin(time*9)*Math.min(1,vel.length()/8)*.65*side;else if(n.includes('calf')||n.includes('lowerleg')||n.endsWith('leg'))angle=.2;else continue;b.o.quaternion.copy(b.base).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),angle));}}
// Full first-person body: show skinned torso/legs with head material hidden only in first-person.
const firstInvisible7=new T.MeshBasicMaterial({visible:false});
// HQ is a distinct safe interior with training, suit display and mission terminal.
let hq7=nearby6[0],hqTheme7=0;try{hqTheme7=Number(localStorage.getItem('webrunner-hq7'))||0}catch{}const hqThemes7=[0x3b85b0,0x8d4cc0,0x41aa80,0xe4aa52];
const prevRoom7=room6;room6=function(){prevRoom7();if(inside!==hq7)return;let g=interior6,w=hq7.w-1,d=hq7.d-1;let accent=new T.MeshStandardMaterial({color:hqThemes7[hqTheme7%4],emissive:hqThemes7[hqTheme7%4],emissiveIntensity:.65});box(w*.62,.13,4,accent,0,.01,0,g);box(5,2.6,.12,darkMetal,0,1.7,-d/2+.4,g);box(4.7,2.15,.14,label6('HQ / MISSION CONTROL'),0,1.8,-d/2+.5,g);for(let x of [-w*.32,w*.32]){box(3,.85,1.4,wood6,x,.43,d*.24,g);box(2.7,1.4,.16,glass,x,1.6,d*.26,g);box(2.5,.1,.18,accent,x,2.38,d*.26,g)}box(3,.24,3,darkMetal,0,.12,-d*.28,g);box(2.8,.08,2.8,accent,0,.28,-d*.28,g);};
function visitHQ7(){if(inside)leave6();subway6=false;underground=false;inside=hq7;exit6=entry6.find(e=>e.b===hq7).point.clone();floor6=0;hq7.b.visible=false;pos.set(hq7.x,0,hq7.z+3);vel.set(0,0,0);releaseAll();room6();notice6('HQ · Page Up changes lighting · M opens next mission')}
el7('hq7').onclick=visitHQ7;
// Environmental audio synthesized locally: wind, web tension, footsteps, city hum, landing.
let audio7=null,wind7,hum7,noise7,windGain7,humGain7,master7,footTime7=0;
function initAudio7(){if(audio7){audio7.resume();return}try{audio7=new AudioContext();master7=audio7.createGain();master7.gain.value=.35;master7.connect(audio7.destination);let len=audio7.sampleRate*2,buf=audio7.createBuffer(1,len,audio7.sampleRate),a=buf.getChannelData(0);let prev=0;for(let i=0;i<len;i++){prev=(prev+Math.random()*.12-.06)*.97;a[i]=prev*3}wind7=audio7.createBufferSource();wind7.buffer=buf;wind7.loop=true;let filter=audio7.createBiquadFilter();filter.type='lowpass';filter.frequency.value=800;windGain7=audio7.createGain();windGain7.gain.value=0;wind7.connect(filter).connect(windGain7).connect(master7);wind7.start();hum7=audio7.createOscillator();hum7.type='triangle';hum7.frequency.value=52;humGain7=audio7.createGain();humGain7.gain.value=.04;hum7.connect(humGain7).connect(master7);hum7.start();}catch{audio7=null}}
function sound7(freq,span=.14,volume=.1,type='triangle'){if(!audio7)return;let o=audio7.createOscillator(),g=audio7.createGain(),t=audio7.currentTime;o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,freq*.38),t+span);g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.0001,t+span);o.connect(g).connect(master7);o.start();o.stop(t+span)}
document.querySelector('#start').addEventListener('click',initAudio7);document.addEventListener('mousedown',()=>{if(active)sound7(650,.23,.12,'triangle')});document.addEventListener('pointerlockchange',()=>{if(audio7&&!active){windGain7.gain.value=0;humGain7.gain.value=0}});el7('vol7').oninput=e=>{if(master7)master7.gain.value=Number(e.target.value)/100};
// Render a real local cubemap of nearby city for reflective water, only on Ultra and at a throttled interval.
const reflectionTarget7=new T.WebGLCubeRenderTarget(128,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});const reflectionCamera7=new T.CubeCamera(.5,550,reflectionTarget7);scene.add(reflectionCamera7);let lastReflect7=-99;const baseWaterEnv7=water.material.envMap;
function reflectCity7(){if(document.getElementById("quality").value!=='Ultra'||!el7('reflect7').checked){if(water.material.envMap!==baseWaterEnv7){water.material.envMap=baseWaterEnv7;water.material.needsUpdate=true}return}if(time-lastReflect7<3||inside)return;lastReflect7=time;let old=renderer.render,visible=water.visible;try{water.visible=false;reflectionCamera7.position.set(400,4,clamp7(pos.z,-330,330));renderer.render=nativeRender;reflectionCamera7.update(renderer,scene);if(water.material.envMap!==reflectionTarget7.texture){water.material.envMap=reflectionTarget7.texture;water.material.needsUpdate=true;}}catch(err){el7('reflect7').checked=false;console.warn('Reflection fallback',err)}finally{renderer.render=old;water.visible=visible;}}
postMat.uniforms.dof7={value:.55};let focus7=18;el7('dof7').onchange=()=>{};
// Clear commands and HQ shortcuts; all appear in the responsive guide.
document.addEventListener('keydown',e=>{if(!active||e.repeat)return;switch(e.code){case 'Delete':e.preventDefault();clearPlaced7();break;case 'Home':e.preventDefault();visitHQ7();break;case 'End':e.preventDefault();el7('dof7').checked=!el7('dof7').checked;notice6('Depth of field '+(el7('dof7').checked?'on':'off'));break;case 'PageUp':e.preventDefault();if(inside===hq7){hqTheme7=(hqTheme7+1)%4;try{localStorage.setItem('webrunner-hq7',String(hqTheme7))}catch{}room6();notice6('HQ lighting changed')}else notice6('Home · Visit HQ first');break;}});
// Physical props fall, settle and retain momentum. Ceiling crawling uses actual interior ceiling.
const priorPhysics7=extraPhysics;extraPhysics=function(dt,w,m){priorPhysics7(dt,w,m);if(inside&&keys.KeyU&&pos.y>floor6*4+.85){ceiling7=true;pos.y=floor6*4+1.69;vel.y=0;ground=false;vel.addScaledVector(m,dt*25)}else if(!keys.KeyU||!inside)ceiling7=false;for(let p of props){p.v.y-=dt*9.8;let y=p.mesh.geometry.parameters.height/2||.65;if(p.mesh.position.y<y){p.mesh.position.y=y;p.v.y=Math.max(0,p.v.y)*.3}p.v.clampLength(0,28)}if(!w&&ground&&impact7>.25){sound7(85,.24,.24,'sine');if(vel.length()>18)vel.multiplyScalar(.85)}impact7=Math.max(0,impact7-dt*2.1);if(audio7&&ground&&vel.length()>2&&time>footTime7){footTime7=time+.3;sound7(110+Math.random()*30,.075,.065,'triangle')}};
// Natural wrist aim and foot placement with analytic IK. NPC models only use high-detail mesh near player.
const priorPose7=pose;pose=function(p,t,a,b){priorPose7(p,t,a,b);if(p!==hero)return;for(let i=0;i<4;i++){let q=binds6[i],target;if(i<2){let w=webs[i];if(w.anchor||w.tow||w.surface853||w.vehicle853){let world=w.anchor||w.tow?.g.position.clone().add(V(0,1.4,0))||w.shotEnd;target=world.clone().sub(pos).applyAxisAngle(V(0,1,0),yaw);target=q.A.clone().addScaledVector(target.sub(q.A).normalize(),q.A.distanceTo(q.B)+q.B.distanceTo(q.C)-.025)}}else if(ground&&vel.length()<1.5){target=V(q.C.x,.11,q.C.z-.015)}if(target){let [mid,end]=solveIK7(q.A,target,q.A.distanceTo(q.B),q.B.distanceTo(q.C),i<2?V(i===0?-.65:.65,0,.6):V(0,0,-1));aimBone7(q,mid,end)}}for(let o of maskEyes7)o.scale.y=1;for(let i=1;i<maskEyes7.length;i+=2)maskEyes7[i].visible=(time%5.4)>.08;};
const priorRender7=extraRender;let lastRender7=performance.now();extraRender=function(){priorRender7();let now=performance.now(),dt=clamp7((now-lastRender7)/1000,0,.05);lastRender7=now;hero.g.visible=true;rig6.visible=!imported7||first;skin6.material[2]=first?firstInvisible7:headMat7;headMat7.color.copy(red.color);headMat7.map=red.map;for(let o of maskEyes7)o.visible=!first&&(o.material!==lens5||time%5.4>.08);for(let o of root6.children)if(o.isMesh&&!maskEyes7.includes(o))o.visible=!first;fpBody.visible=false;hands.visible=false;wing.visible=gliding&&!first;hero.g.scale.y=1;wallBlend7=T.MathUtils.lerp(wallBlend7,time-wallTime7<.15?1:0,.12);if(ceiling7)hero.g.rotation.z=Math.PI;else hero.g.rotation.z=wallBlend7*.12;hero.g.rotation.x+=impact7*.16;rig6.position.y=ceiling7?1.85:0;if(imported7){imported7.visible=!first;animateImport7(dt)}for(let d of npcDetail7){let dist=d.n.g.position.distanceToSquared(pos),near=dist<65*65;d.n.g.visible=dist<200*200||tethered(d.n)||current6?.npc===d.n;d.group.visible=near;for(let o of d.old)o.visible=!near;if(near)poseNPC7(d);let traveling=d.n.g.position.clone().sub(d.n.home);if(!tethered(d.n)&&d.n.trapUntil<time)d.n.g.rotation.y=Math.atan2(Math.sin(d.n.phase),-Math.cos(d.n.phase));}if(audio7){let speed=vel.length();master7.gain.value=Number(el7('vol7').value)/100;windGain7.gain.setTargetAtTime(active?Math.min(.32,speed*.005):0,audio7.currentTime,.15);humGain7.gain.setTargetAtTime(active?(inside?.009:.045):0,audio7.currentTime,.2)}let ray7=new T.Raycaster();ray7.setFromCamera(new T.Vector2(),camera);if(renderTick%20===0){let hit=ray7.intersectObjects(buildings.map(b=>b.b),false)[0];focus7=hit?clamp7(hit.distance,3,180):40}postMat.uniforms.focus.value=T.MathUtils.lerp(postMat.uniforms.focus.value,focus7,.06);postMat.uniforms.dof7.value=el7('dof7').checked&&!first?(photo?1:.38):0;reflectCity7();if(inside===hq7&&time>toastUntil6)guide6.textContent='HQ · I exit · [ / ] floor · Page Up theme · M mission';if(clearArmed7>performance.now())guide6.textContent='DELETE AGAIN · Clear all placements';};
// Keep the entire field guide on screen, including new commands.
fitControls=function(){let n=ui.querySelectorAll('.controlitem').length,cols=innerHeight<740?4:3,rows=Math.ceil(n/cols),height=Math.max(150,innerHeight-185);ui.style.setProperty('--cols',cols);ui.style.setProperty('--row',Math.max(9,Math.min(19,height/rows))+'px');ui.style.setProperty('--font',Math.max(8,Math.min(11,height/rows*.64))+'px');ui.style.width=Math.min(innerWidth-24,cols*153+18)+'px';};drawControls();window.addEventListener('resize',fitControls);

// V7.4: single first-person body and a separate optional free-roam mode.
// Keep the two legacy arm transforms alive for the old frame loop, but remove their visible geometry.
for(const group of hands.children)for(const child of [...group.children]){child.removeFromParent();child.geometry?.dispose();}
hands.visible=false;fpBody.visible=false;
var playground8=false, suspended8=null;
const mode8=document.createElement('div');mode8.style.cssText='margin:12px 0;display:grid;grid-template-columns:1fr 1fr;gap:8px';
mode8.innerHTML='<button type="button" id="campaign8">Campaign</button><button type="button" id="play8">Playground</button><p id="modeinfo8" style="grid-column:1/-1;margin:0;color:#9ccee0;font-size:12px"></p>';
document.querySelector('article').insertBefore(mode8,document.querySelector('#start'));
function updateMode8(){document.getElementById('modeinfo8').textContent=playground8?'PLAYGROUND · No missions or markers. All traversal and sandbox tools remain available.':'CAMPAIGN · 30 marked missions, with saved progress.';for(const [id,on] of [['campaign8',!playground8],['play8',playground8]]){let b=document.getElementById(id);b.style.border=on?'2px solid #79e7ff':'1px solid #48647a';b.setAttribute('aria-pressed',String(on));}}
function setPlayground8(on){if(on===playground8)return;if(on){suspended8=current6?{m:current6,stage:stage6,elapsed:time-start6}:null;current6=null;mission=0;trial=null;marker.visible=drone.visible=missionRing6.visible=drone6.visible=false;targetUI6.style.display='none';}else{if(suspended8){current6=suspended8.m;stage6=suspended8.stage;start6=time-suspended8.elapsed;suspended8=null;}nextEvent=time+90;}playground8=on;boardDetails6.style.display=on?'none':'';try{localStorage.setItem('webrunner-mode8',on?'playground':'campaign')}catch{}updateMode8();notice6(on?'Playground · free roam':'Campaign resumed');}
document.getElementById('campaign8').onclick=()=>setPlayground8(false);document.getElementById('play8').onclick=()=>setPlayground8(true);
controls.push(['F10','Campaign / Playground']);let modeOpt8=document.createElement('option');modeOpt8.value='F10';modeOpt8.textContent='Campaign / Playground';settings.querySelector('#action').append(modeOpt8);drawControls();
window.addEventListener('keydown',e=>{if(!active||e.repeat)return;if(e.code==='F10'){e.preventDefault();setPlayground8(!playground8)}});
const prior8=extraRender;extraRender=function(){prior8();hands.visible=false;fpBody.visible=false;if(playground8){missionUI6.style.visibility='hidden';targetUI6.style.visibility='hidden';missionRing6.visible=drone6.visible=marker.visible=drone.visible=false;if(time>toastUntil6)guide6.textContent='PLAYGROUND · Free roam · F10 campaign · F1 controls';}};
try{if(localStorage.getItem('webrunner-mode8')==='playground')setPlayground8(true);}catch{}updateMode8();

// V7.4: embedded user-supplied Mixamo-rigged Spider-Man. Original textures retained.
const heroAsset9={name:'The Amazing Spider Man 2 Rigged Model',author:'Shitlock_Homeless',source:'https://sketchfab.com/3d-models/the-amazing-spider-man-2-rigged-model-fd9385343d14477a979d0269b3015e1e',license:'CC BY 4.0'};
let asset9=null,loading9=false;
const modelMessage9=document.createElement('p');modelMessage9.style.cssText='font-size:12px;color:#90dbff;margin:8px 0';document.querySelector('#start').before(modelMessage9);
const restore9=document.createElement('button');restore9.type='button';restore9.textContent='Load included Spider-Man';el7('default7').after(restore9);restore9.onclick=()=>loadEmbedded9();
el7('default7').textContent='Use procedural fallback';
const credit9=document.createElement('p');credit9.style.fontSize='11px';credit9.innerHTML='Included hero: <a href="'+heroAsset9.source+'" target="_blank" rel="noopener">The Amazing Spider Man 2 Rigged Model</a> by Shitlock_Homeless · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>. Scaled and animated for WEB//RUNNER.';options7.append(credit9);
const legacyReset9=resetModel7;resetModel7=function(){if(asset9){for(const m of asset9.meshes){if(m.o.geometry===m.fp)m.o.geometry=m.full;m.fp?.dispose();m.fpTraversal7611?.dispose();}asset9=null;}legacyReset9();};el7('default7').onclick=()=>{resetModel7();modelMessage9.textContent='Procedural fallback selected';};
// The original importer animated a different naming convention. Use the Mixamo rig directly.
animateImport7=function(){};
function setBoneDirection9(b,child,target){if(!b||!child)return;b.updateWorldMatrix(true,true);let from=child.getWorldPosition(V()).sub(b.getWorldPosition(V())).normalize(),to=target.clone().sub(b.getWorldPosition(V())).normalize();if(from.lengthSq()<.1||to.lengthSq()<.1)return;let delta=new T.Quaternion().setFromUnitVectors(from,to);let q=b.getWorldQuaternion(new T.Quaternion());let parentQ=b.parent.getWorldQuaternion(new T.Quaternion());b.quaternion.copy(parentQ.invert().multiply(delta.multiply(q))).normalize();b.updateWorldMatrix(true,true);}
function ikAsset9(a,b,c,target,pole){if(!a||!b||!c)return;a.updateWorldMatrix(true,true);let A=a.getWorldPosition(V()),B=b.getWorldPosition(V()),C=c.getWorldPosition(V());let l1=A.distanceTo(B),l2=B.distanceTo(C);if(l1<.001||l2<.001)return;let [mid,end]=solveIK7(A,target,l1,l2,pole);setBoneDirection9(a,b,mid);setBoneDirection9(b,c,end);}
function modelPose9(){if(!asset9)return;const a=asset9;for(const b of a.bones)b.o.quaternion.copy(b.base);hero.g.updateWorldMatrix(true,true);let speed=Math.min(1,Math.hypot(vel.x,vel.z)/8),air=!ground,fly=gliding||time<dashUntil,run=Math.sin(time*(7+speed*4));
for(let i=0;i<2;i++){let side=i===0?-1:1,chain=a.arms[i],leg=a.legs[i],w=webs[i],fired=w.anchor||w.tow||w.surface853||w.vehicle853||w.shotTime<.23;
if(chain.every(Boolean)){let shoulder=chain[0].getWorldPosition(V()),target,pole=V(side*.7,-.45,.4).transformDirection(hero.g.matrixWorld);let len=chain[0].getWorldPosition(V()).distanceTo(chain[1].getWorldPosition(V()))+chain[1].getWorldPosition(V()).distanceTo(chain[2].getWorldPosition(V()));
if(fired){let anchor=w.anchor||w.tow?.g.position.clone().add(V(0,1.4,0))||w.shotEnd;let dir=anchor?anchor.clone().sub(shoulder).normalize():camera.getWorldDirection(V());if(first){let cameraRight=V(side*.2,-.22,-.8).applyQuaternion(camera.quaternion).add(camera.position);dir=cameraRight.sub(shoulder).normalize();}target=shoulder.clone().addScaledVector(dir,len*.94);}
else if(fly)target=hero.g.localToWorld(V(side*(gliding?.72:.22),gliding?1.45:1.10,gliding?.03:.47));
else if(first){target=V(side*.31,-.48,-.48).applyQuaternion(camera.quaternion).add(camera.position);}
else if(air)target=hero.g.localToWorld(V(side*.45,1.18,-.19+side*run*.08));
else target=hero.g.localToWorld(V(side*.27,1.02,run*side*.24*speed-.07));
ikAsset9(...chain,target,pole);}
if(leg.every(Boolean)){let lift=ground?Math.max(0,run*side)*speed*.18:.12,foot=fly?V(side*.14,.43,.55):air?V(side*.16,.25+(i===0?.16:0),.32+i*.15):V(side*.14,.11+lift,-run*side*speed*.28);ikAsset9(...leg,hero.g.localToWorld(foot),V(0,.12,-1).transformDirection(hero.g.matrixWorld));}
for(let b of a.bones){if(!b.name.includes(i===0?'left':'right')||!b.name.includes('hand'))continue;let middle=b.name.includes('middle')||b.name.includes('ring');if(middle&&fired)b.o.quaternion.copy(b.base).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),i===0?.5:-.5));}}
hero.g.updateWorldMatrix(true,true);
for(const m of a.meshes){let desired=m.full;if(m.o.geometry!==desired)m.o.geometry=desired;}
rig6.visible=false;body5.visible=false;hands.visible=false;fpBody.visible=false;hero.head.visible=false;for(const o of hero.limbs)o.visible=false;emblem.visible=false;imported7.visible=true;
}
function drawImportedWebs9(){if(!asset9)return;for(let i=0;i<2;i++){let w=webs[i],hand=asset9.arms[i][2];if(!hand||!w.rope.visible)continue;let a=hand.getWorldPosition(V()),end=w.anchor||w.tow?.g.position.clone().add(V(0,1.4,0))||w.shotEnd;if(!end)continue;let progress=Math.min(1,w.shotTime*9);if(w.shotTime<.05)w.shotOrigin=a.clone();let b=(w.shotOrigin||a).clone().lerp(end,progress);let attr=w.rope.geometry.attributes.position;attr.setXYZ(0,a.x,a.y,a.z);attr.setXYZ(1,b.x,b.y,b.z);attr.needsUpdate=true;let axis=b.clone().sub(a).normalize(),u=axis.clone().cross(V(0,1,0));if(u.lengthSq()<.001)u.set(1,0,0);u.normalize();let v=axis.clone().cross(u);for(let j=0;j<w.strands.length;j++){let line=w.strands[j],attr=line.geometry.attributes.position;for(let k=0;k<attr.count;k++){let t=k/(attr.count-1),angle=t*Math.min(120,a.distanceTo(b)*2)+j*2.094,rad=.055*Math.sin(Math.PI*t),p=a.clone().lerp(b,t).addScaledVector(u,Math.cos(angle)*rad).addScaledVector(v,Math.sin(angle)*rad);attr.setXYZ(k,p.x,p.y,p.z);}attr.needsUpdate=true;}}}
async function installAsset9(gltf,label,embedded=false){let g=gltf.scene;const originalPosition763=g.position.clone();g.updateMatrixWorld(true);let bounds=new T.Box3(), vv=V();g.traverse(o=>{if(!o.isMesh)return;if(o.isSkinnedMesh)o.skeleton.update();for(let i=0;i<o.geometry.attributes.position.count;i++){o.getVertexPosition(i,vv);vv.applyMatrix4(o.matrixWorld);if(Number.isFinite(vv.x+vv.y+vv.z))bounds.expandByPoint(vv);}});let size=bounds.getSize(V());if(embedded){ // verified against the actual weighted GLB vertices, not its unskinned accessor bounds
bounds.min.set(-1.156449,-1.760386,-2.010712);bounds.max.set(1.156482,1.405300,-1.304305);size=bounds.getSize(V());}
if(!Number.isFinite(size.y)||size.y<.00001)throw Error('Model has invalid bounds');let bones=[],meshes=[];g.traverse(o=>{if(o.isBone)bones.push({o,name:o.name.toLowerCase().replace(/[^a-z]/g,''),base:o.quaternion.clone()});});let find=n=>bones.find(b=>b.name.endsWith(n))?.o;let arms=['left','right'].map(s=>[find(s+'arm'),find(s+'forearm'),find(s+'hand')]);let legs=['left','right'].map(s=>[find(s+'upleg'),find(s+'leg'),find(s+'foot')]);
if(!embedded && pending76){const mapping=map76(bones,pending76);arms=mapping.arms;legs=mapping.legs; if(pending76==='miles'){g.traverse(o=>{if(o.isMesh){o.material.vertexColors=false;o.material.color.set(0xffffff);o.material.roughness=.75;o.material.metalness=0;o.material.needsUpdate=true;}});}}
// Mask the head in first person by removing only head triangles, not the arms, torso, or legs.
let threshold=bounds.min.y+size.y*.865;g.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;o.frustumCulled=false;let full=o.geometry,fp=full.clone(),p=full.attributes.position,idx=full.index,kept=[],vertex=V(),head=new Uint8Array(p.count);for(let k=0;k<p.count;k++){o.getVertexPosition(k,vertex);vertex.applyMatrix4(o.matrixWorld);head[k]=vertex.y>threshold?1:0;}let groups=full.groups.length?full.groups:[{start:0,count:idx?idx.count:p.count,materialIndex:0}];fp.clearGroups();for(const group of groups){let start=kept.length;for(let k=group.start;k<group.start+group.count;k+=3){let x=idx?idx.getX(k):k,y=idx?idx.getX(k+1):k+1,z=idx?idx.getX(k+2):k+2;if(!head[x]&&!head[y]&&!head[z])kept.push(x,y,z);}if(kept.length>start)fp.addGroup(start,kept.length-start,group.materialIndex);}fp.setIndex(kept);meshes.push({o,full,fp});if(o.material){for(const m of Array.isArray(o.material)?o.material:[o.material]){if(m.map)m.map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());m.envMapIntensity=.65;}}});
if(!meshes.length)throw Error('No model meshes found');resetModel7();let wrap=new T.Group();wrap.add(g);g.position.sub(bounds.getCenter(V()));g.position.y+=size.y/2;wrap.scale.setScalar((pending76==='venom'?2.35:1.96)/size.y);wrap.rotation.y=Math.PI;hero.g.add(wrap);imported7=wrap;importBones7=bones;asset9={bones,meshes,arms,legs,originalPosition763};rig6.visible=false;modelMessage9.textContent=label+' loaded · '+bones.length+' bones';el7('modelstatus7').textContent=modelMessage9.textContent;notice6('Textured hero loaded');}
async function loadEmbedded9(){if(loading9)return;loading9=true;modelMessage9.textContent='Loading included Spider-Man…';let start=document.querySelector('#start');start.disabled=true;try{let {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');const modelURL=new URL('./spiderman.glb',import.meta.url);let gltf=await new GLTFLoader().loadAsync(modelURL.href);await installAsset9(gltf,'Included Spider-Man',true);}catch(e){console.error(e);modelMessage9.textContent='Model failed to load: '+e.message+' · fallback available';el7('modelstatus7').textContent=modelMessage9.textContent;}finally{loading9=false;start.disabled=false;}}
el7('model7').onchange=async e=>{let f=e.target.files[0];if(!f)return;try{let {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');let data=await f.arrayBuffer(),gltf=await new GLTFLoader().parseAsync(data,'');await installAsset9(gltf,f.name);}catch(err){el7('modelstatus7').textContent='Import failed: '+err.message;}};
const priorRender9=extraRender;extraRender=function(){priorRender9();if(asset9){modelPose9();drawImportedWebs9();}};
// V7.4 — animation director and rig-attached traversal effects.
// Physics position and velocity remain authoritative. Only the visible rig is posed.
const anim73={asset:null,prev:new Map(),root:new T.Quaternion(),last:performance.now(),gait:0,open:0,spread:0,lastMode:'idle',offset:V(),landAt:-100,grounded:true,walkPhase:0,walkBlend:0,walkRun:0,walkHeading:0};
const smooth73=(rate,dt)=>1-Math.exp(-rate*dt);
const eq73=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'YXZ'));
const fx73=new T.Group();scene.add(fx73);
const fabric73=new T.MeshPhysicalMaterial({color:0xd8f4ff,roughness:.48,metalness:.05,side:T.DoubleSide,transparent:true,opacity:.70,depthWrite:false,clearcoat:.2});
const thread73=new T.LineBasicMaterial({color:0xe2f9ff,transparent:true,opacity:.85,depthWrite:false});
function dynamic73(count,index,material){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(count*3),3).setUsage(T.DynamicDrawUsage));if(index)g.setIndex(index);const o=index?new T.Mesh(g,material):new T.LineSegments(g,material);o.frustumCulled=false;fx73.add(o);return o;}
function updatePoints73(o,points){const a=o.geometry.attributes.position;for(let i=0;i<points.length;i++)a.setXYZ(i,points[i].x,points[i].y,points[i].z);a.needsUpdate=true;if(o.isMesh)o.geometry.computeVertexNormals();}
// A flexible membrane between the arm and torso, not a static triangle attached to the root.
const wingFX73=[0,1].map(()=>{const N=14,indices=[];for(let j=0;j<N;j++)indices.push(0,j+1,j+2);return {mem:dynamic73(N+2,indices,fabric73),threads:dynamic73((N+1)*4,null,thread73),N};});
// Scalloped parachute with translucent fabric panels and a visible radial web pattern.
const chute73=new T.Group();fx73.add(chute73);
const spokes73=48,rings73=8,canPts73=[],canIdx73=[],canLines73=[];
function canopyPoint73(r,a){const scallop=1-.065*Math.cos(a*12);return V(2.55*r*Math.cos(a)*scallop,1.00*Math.sqrt(Math.max(0,1-r*r))+.10*Math.cos(a*12)*r*r,2.55*r*Math.sin(a)*scallop);}
for(let j=0;j<=rings73;j++)for(let k=0;k<=spokes73;k++)canPts73.push(canopyPoint73(j/rings73,k/spokes73*Math.PI*2));
for(let j=0;j<rings73;j++)for(let k=0;k<spokes73;k++){const a=j*(spokes73+1)+k,b=a+spokes73+1;canIdx73.push(a,b,a+1,b,b+1,a+1);}
const cg73=new T.BufferGeometry().setFromPoints(canPts73);cg73.setIndex(canIdx73);cg73.computeVertexNormals();const cloth73=new T.Mesh(cg73,new T.MeshPhysicalMaterial({color:0xe4f4ff,roughness:.56,side:T.DoubleSide,transparent:true,opacity:.74,depthWrite:false,clearcoat:.18}));chute73.add(cloth73);
for(let j=1;j<=rings73;j++){for(let k=0;k<spokes73;k++)canLines73.push(canopyPoint73(j/rings73,k/spokes73*Math.PI*2).add(V(0,.012,0)),canopyPoint73(j/rings73,(k+1)/spokes73*Math.PI*2).add(V(0,.012,0)));}
for(let k=0;k<spokes73;k+=4)for(let j=0;j<rings73;j++)canLines73.push(canopyPoint73(j/rings73,k/spokes73*Math.PI*2).add(V(0,.014,0)),canopyPoint73((j+1)/rings73,k/spokes73*Math.PI*2).add(V(0,.014,0)));
chute73.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(canLines73),new T.LineBasicMaterial({color:0xf6fcff,transparent:true,opacity:.9,depthWrite:false})));
const lines73=dynamic73(24,null,new T.LineBasicMaterial({color:0xe3f7ff,transparent:true,opacity:.92,depthWrite:false}));
fx73.visible=false;
function renderFX73(mode,dt){
  const a=asset9,st=anim73;fx73.visible=!!a;if(!a)return;wing.visible=false;canopy.visible=false;
  st.spread=T.MathUtils.lerp(st.spread,mode==='glide'?1:0,smooth73(mode==='glide'?5:7,dt));
  st.open=T.MathUtils.lerp(st.open,mode==='chute'?1:0,smooth73(mode==='chute'?5:11,dt));
  for(let i=0;i<2;i++){const chain=a.arms[i],w=wingFX73[i],s=i===0?-1:1;w.mem.visible=w.threads.visible=st.spread>.025&&chain.every(Boolean);if(!w.mem.visible)continue;
    const shoulder=chain[0].getWorldPosition(V()),elbow=chain[1].getWorldPosition(V()),hand=chain[2].getWorldPosition(V());
    const hip=hero.g.localToWorld(V(s*.105,.86,.035)),inner=hero.g.localToWorld(V(s*.12,1.44,.08));
    const end=inner.clone().lerp(hip,st.spread),points=[inner],edge=[],lines=[];
    for(let j=0;j<=w.N;j++){let t=j/w.N;let p;if(t<.45)p=shoulder.clone().lerp(elbow,t/.45);else if(t<.70)p=elbow.clone().lerp(hand,(t-.45)/.25);else{let u=(t-.70)/.30;p=hand.clone().lerp(end,u);p.addScaledVector(inner.clone().sub(p),.14*Math.sin(Math.PI*u));}p.lerp(inner,1-st.spread*st.spread*(3-2*st.spread));p.addScaledVector(V(0,0,1).transformDirection(hero.g.matrixWorld),(.035+.035*Math.sin(time*13+t*9+i)*Math.min(1,vel.length()/35))*Math.sin(Math.PI*t)*st.spread);points.push(p);edge.push(p);}
    for(let j=0;j<=w.N;j++){lines.push(inner,edge[j],edge[j],edge[Math.min(w.N,j+1)]);}updatePoints73(w.mem,points);updatePoints73(w.threads,lines);
  }
  chute73.visible=lines73.visible=st.open>.025&&a.arms.every(c=>c.every(Boolean));if(!chute73.visible)return;
  let hands73=a.arms.map(c=>c[2].getWorldPosition(V()));let center=hands73[0].clone().add(hands73[1]).multiplyScalar(.5);chute73.position.copy(center).add(V(0,.40+1.65*st.open,0));chute73.rotation.set(Math.min(.14,Math.hypot(vel.x,vel.z)*.007),-yaw,.06*Math.sin(time*2.2));chute73.scale.set(Math.max(.02,st.open),Math.max(.02,st.open),Math.max(.02,st.open));chute73.updateMatrixWorld(true);
  let lines=[];for(let i=0;i<12;i++){let angle=i/12*Math.PI*2,point=chute73.localToWorld(canopyPoint73(1,angle));let hand=hands73[point.distanceToSquared(hands73[0])<point.distanceToSquared(hands73[1])?0:1];lines.push(hand,point);}updatePoints73(lines73,lines);
}
// V7.4: distance-driven ground locomotion. A stance foot travels backwards at
// ground speed while the opposite foot swings forward on a lifted arc.
function groundGait74(phase,blend,run){
 const p=((phase%1)+1)%1,stance=T.MathUtils.lerp(.64,.43,run);
 const span=T.MathUtils.lerp(.78,1.06,run)*blend;
 let travel,lift=0,ankle=0;
 if(p<stance){travel=.5-p/stance;}
 else{const u=(p-stance)/(1-stance),ease=u*u*(3-2*u);travel=-.5+ease;lift=Math.pow(Math.sin(Math.PI*u),1.5)*T.MathUtils.lerp(.105,.24,run)*blend;ankle=.28*Math.sin(2*Math.PI*u)*blend;}
 return {travel:travel*span,lift,ankle,arm:Math.cos(p*Math.PI*2)*blend,cycle:p,stance};
}
function selectPose73(){const wall=wall7&&time-wallTime7<.17&&keys.Space&&!ground;if(ceiling7)return'ceiling';if(wall)return'climb';if(ground)return(time<landing||impact7>.18||time-anim73.landAt<.28)?'land':Math.hypot(vel.x,vel.z)>1.1?'run':'idle';if(attached())return'swing';if(keys.KeyB)return'chute';if(time<dashUntil)return'dash';if(flip>0&&!first)return'trick';if(gliding)return'glide';if(keys.ControlLeft||keys.ControlRight)return'dive';return vel.y>2?'jump':'fall';}
const oldModelPose73=modelPose9;
modelPose9=function(){
 const a=asset9,st=anim73;if(!a||!a.arms.every(c=>c.every(Boolean))||!a.legs.every(c=>c.every(Boolean))){fx73.visible=false;if(a)oldModelPose73();return;}
 const now=performance.now(),dt=Math.max(.001,Math.min(.05,(now-st.last)/1000));st.last=now;
 if(st.asset!==a){st.asset=a;st.prev.clear();st.root.copy(eq73(0,-yaw,0));st.offset.set(0,0,0);st.open=st.spread=0;st.grounded=ground;st.landAt=-100;st.walkPhase=0;st.walkBlend=0;st.walkRun=0;st.walkHeading=-yaw;}
 if(!st.grounded&&ground)st.landAt=time;st.grounded=ground;
 const mode=selectPose73(),speed=Math.hypot(vel.x,vel.z),move=Math.min(1,speed/8);if(active)st.gait+=dt*(mode==='climb'?8+Math.min(8,Math.abs(vel.y)*.6):3+speed*1.05);
 const locomotion=mode==='run'||mode==='idle';
 if(locomotion){
   const moving=mode==='run';
   st.walkBlend=T.MathUtils.lerp(st.walkBlend,moving?T.MathUtils.clamp(speed/2.4,.25,1):0,smooth73(moving?12:17,dt));
   st.walkRun=T.MathUtils.lerp(st.walkRun,T.MathUtils.clamp((speed-3.0)/5.5,0,1),smooth73(7,dt));
   const span=T.MathUtils.lerp(.78,1.06,st.walkRun)*Math.max(.25,st.walkBlend),stance=T.MathUtils.lerp(.64,.43,st.walkRun);
   if(active&&moving)st.walkPhase=(st.walkPhase+Math.min(4.8,speed*stance/span)*dt)%1;
   const wanted=first?-yaw:(moving?Math.atan2(-vel.x,-vel.z):-yaw);
   if(st.lastMode!=='run'&&st.lastMode!=='idle')st.walkHeading=wanted;
   st.walkHeading+=Math.atan2(Math.sin(wanted-st.walkHeading),Math.cos(wanted-st.walkHeading))*smooth73(18,dt);
 }else st.walkBlend=0;
 const gaitBlend=st.walkBlend,runBlend=st.walkRun;
 const upright74=eq73(0,st.walkHeading,0),forward74=V(0,0,-1).applyQuaternion(upright74);
 const localMove74=speed>.1?V(vel.x/speed,0,vel.z/speed).applyQuaternion(upright74.clone().invert()):V(0,0,-1);
 const wave=Math.sin(st.gait),sway=Math.cos(st.gait),wall=mode==='climb',fly=mode==='glide'||mode==='dash'||mode==='dive',land=mode==='land';
 let pitch73=0,roll=0,heading=-yaw,offset=V(),pivot=V(0,1.05,0);
 if(locomotion){heading=st.walkHeading;const cycle=st.walkPhase*Math.PI*2;
   pitch73=(first?0:-T.MathUtils.lerp(.035,.13,runBlend))*gaitBlend;
   roll=(first?0:.018*Math.sin(cycle)*gaitBlend);
   // Keep hips low enough that both legs can reach their planted targets.
   offset.y=-gaitBlend*(T.MathUtils.lerp(.074,.145,runBlend)-.021*Math.cos(cycle*2));
   if(!first)offset.addScaledVector(V(1,0,0).applyQuaternion(upright74),.017*Math.sin(cycle)*gaitBlend);
 }
 if(mode==='swing'){if(!first){heading=speed>3?Math.atan2(-vel.x,-vel.z):-yaw;pitch73=T.MathUtils.clamp(-.25+vel.y*.013,-.72,.45);roll=webs[0].anchor&&!webs[1].anchor?-.16:webs[1].anchor&&!webs[0].anchor?.16:0;}}
 if(mode==='glide'){pitch73=-Math.PI/2+state80.glidePitch*.25;roll=first?0:state80.bank*2.5;}
 if(mode==='dash')pitch73=-Math.PI/2;
 if(mode==='dive'){pitch73=-Math.PI;roll=first?0:.12*Math.sin(time*3);}
 if(mode==='chute'){pitch73=first?0:.12;roll=first?0:.07*Math.sin(time*2);}
 if(mode==='jump'||mode==='fall')pitch73=first?0:mode==='jump'?-.20:.12;
 if(mode==='trick'){const phase=(1-flip)*Math.PI*2;pitch73=state80.trick===0?-phase:state80.trick===1?phase:0;roll=state80.trick===2?phase:state80.trick===3?-phase:.18*Math.sin(phase);}
 if(wall){heading=Math.atan2(wall7.n.x,wall7.n.z);pitch73=first?0:-.04;offset.addScaledVector(wall7.n,.055);}
 if(mode==='ceiling'){roll=Math.PI;offset.y=.85;}
 if(land){const k=Math.max(0,1-Math.max(0,time-st.landAt)/.30);pitch73=first?-.09:-.23;offset.y=-(first?.09:.23)*Math.max(k,Math.min(1,impact7));}
 // Blend the visible body around its hips, never rotate or translate the physics collider.
 if(first&&(a.character76==='venom'||a.character76==='ironspider')){pitch73=0;roll=0;heading=-yaw;}
 const rootQ=eq73(pitch73,heading,roll);st.root.slerp(rootQ,smooth73(mode==='trick'?30:12,dt));st.offset.lerp(offset,smooth73(13,dt));hero.g.quaternion.copy(st.root);hero.g.position.copy(pos).add(st.offset).add(pivot).sub(pivot.clone().applyQuaternion(st.root));hero.g.scale.set(1,1,1);
 for(const b of a.bones)b.o.quaternion.copy(b.base);hero.g.updateWorldMatrix(true,true);
 if(first) followHead7611(a);
 // Pose targets are in the anatomical frame: forward is -Z, feet at Y≈0.1.
 for(let i=0;i<2;i++){const s=i===0?-1:1,c=a.arms[i],leg=a.legs[i],w=webs[i],fired=!!(w.anchor||w.tow||w.surface853||w.vehicle853||w.shotTime<.23),stride=Math.sin(st.gait+i*Math.PI);let hand=V(s*.25,1.02,-.03),foot=V(s*.14,.11,.10),pole=V(s*.55,-.7,.38),knee=V(0,.05,-1),pointing=false;
   switch(mode){
    case'run':case'idle':{
       const gait=groundGait74(st.walkPhase+i*.5,gaitBlend,runBlend),arm=gait.arm;
       const armStride=T.MathUtils.lerp(.19,.30,runBlend);
       hand.set(s*T.MathUtils.lerp(.255,.29,gaitBlend),1.05+gaitBlend*(.055+.17*runBlend)+Math.max(0,-arm)*.075, .015+arm*armStride-.11*runBlend*gaitBlend);
       pole.set(s*.12,-.25,.95);
       const lateral=first?T.MathUtils.clamp(localMove74.x*gait.travel,-.115,.115):0;
       const longitudinal=first?-localMove74.z:1;
       foot.set(s*(.137+.022*Math.abs(localMove74.x)*gaitBlend)+lateral,.107+gait.lift,.138-gait.travel*longitudinal);
       break;}
    case'jump':hand.set(s*.36,1.33,-.25);foot.set(s*.17,.34+(i===0?.17:0),i===0?-.28:.32);break;
    case'fall':hand.set(s*.50,1.32,-.10);foot.set(s*.19,.28,.26+i*.10);break;
    case'swing':hand.set(s*.43,1.33,.03);foot.set(s*.17,i===0?.38:.23,i===0?-.25:.36);break;
    case'glide':hand.set(s*.73,1.45,-.14);pole.set(s*.6,-.28,.32);foot.set(s*.12,.08,.06);break;
    case'dash':hand.set(s*.22,1.19,.48);pole.set(s*.65,.15,.6);foot.set(s*.13,.15,.18+i*.05);break;
    case'dive':hand.set(s*.22,1.09,.23);pole.set(s*.65,-.1,.55);foot.set(s*.10,.08,.04);break;
    case'chute':hand.set(s*.33,2.03,-.09);pole.set(s*.85,-.38,.28);foot.set(s*.16,.28,.16+i*.09);break;
    case'climb':hand.set(s*.28,1.49+stride*.38,-.34);pole.set(s*.85,-.55,.15);foot.set(s*.19,.27-stride*.20,-.33);knee.set(s*.55,0,-1);break;
    case'ceiling':hand.set(s*.31,1.68+stride*.17,-.23);foot.set(s*.18,.29-stride*.14,-.25);break;
    case'trick':hand.set(s*.27,1.32,-.30);foot.set(s*.20,.53,-.26);break;
    case'land':hand.set(s*.34,.94,-.29);foot.set(s*.22,.30,-.11+(i===0?-.18:.2));break;
   }
   if(!locomotion){const p=profile85();hand.x*=p.spread;foot.x*=p.spread;foot.y+=p.tuck;hand.y+=p.tuck*.35;}
   if(a.rest763){const shoulderRest=a.rest763[i][0],hipRest=a.rest763[i+2][0];hand.x+=shoulderRest.x-s*.23;hand.y+=shoulderRest.y-1.4;hand.z+=shoulderRest.z;foot.x+=hipRest.x-s*.14;}
   let target=hero.g.localToWorld(hand);const shoulder=c[0].getWorldPosition(V());let len=shoulder.distanceTo(c[1].getWorldPosition(V()))+c[1].getWorldPosition(V()).distanceTo(c[2].getWorldPosition(V()));
   if(fired){let anchor=w.anchor||w.tow?.g.position.clone().add(V(0,1.4,0))||w.shotEnd;let d=anchor?anchor.clone().sub(shoulder).normalize():camera.getWorldDirection(V());target=shoulder.clone().addScaledVector(d,len*.83);pointing=true;}
   if(first){let fp=null;if(fired){const anchor=w.anchor||w.tow?.g.position.clone().add(V(0,1.4,0))||w.shotEnd;const dir=anchor?anchor.clone().sub(camera.position).normalize():camera.getWorldDirection(V());const local=dir.applyQuaternion(camera.quaternion.clone().invert());fp=V(s*.24,-.30,-.62).addScaledVector(local,.18);fp.x=T.MathUtils.clamp(fp.x,-.43,.43);fp.y=T.MathUtils.clamp(fp.y,-.43,.12);fp.z=Math.min(-.49,fp.z);}else if(mode==='glide')fp=V(s*.62,-.38,-.42);else if(mode==='dash'||mode==='dive')fp=V(s*.26,-.57,-.17);else if(mode==='chute')fp=V(s*.30,.14,-.25);else if(wall||mode==='ceiling')fp=V(s*.26,-.18+stride*.24,-.50);else if(locomotion&&gaitBlend>.02){const swing=groundGait74(st.walkPhase+i*.5,gaitBlend,runBlend).arm;fp=V(s*.26,-.56-swing*.055,-.27+swing*.13);}else if(mode==='jump'||mode==='fall')fp=V(s*.34,-.46,-.39);if(fp){const p=profile85();if(!fired){fp.x*=p.spread;fp.y+=p.tuck*.2;}target=fp.applyQuaternion(camera.quaternion).add(camera.position);}if(fired){const delta=target.clone().sub(shoulder);if(delta.length()>len*.84)target=shoulder.clone().addScaledVector(delta.normalize(),len*.84);pole=V(s*.65,-1,.15).applyQuaternion(camera.quaternion).transformDirection(hero.g.matrixWorld.clone().invert());}}
   ikAsset9(...c,target,pole.transformDirection(hero.g.matrixWorld));
    // Ground foot positions use an upright frame, not the tilted visual torso.
    // The old IK inherited torso pitch and made the feet rock through the floor.
    if(locomotion){
      const targetFoot=foot.clone().applyQuaternion(upright74).add(pos);
      ikAsset9(...leg,targetFoot,forward74.clone().add(V(0,.045,0)));
      const toe=leg[2].children.find(o=>o.isBone&&/toebase/i.test(o.name));
      if(toe){const gait=groundGait74(st.walkPhase+i*.5,gaitBlend,runBlend),anklePos=leg[2].getWorldPosition(V());
        const toeDir=V(s*.025,-.099+gait.ankle*.12,-.15).applyQuaternion(upright74);
        setBoneDirection9(leg[2],toe,anklePos.add(toeDir));}
    }else ikAsset9(...leg,hero.g.localToWorld(foot),knee.transformDirection(hero.g.matrixWorld));
   // Aim the hand along the shot, and use natural relaxed/gripping finger curls.
   if(pointing) orientWebHand7612(c,i,w);

 }
 for(let i=0;i<2;i++){const w=webs[i];fingers7610(a,i,!!(w.anchor||w.tow||w.surface853||w.vehicle853||w.shotTime<.23));}
 // Smooth all joints across ability transitions, including after releasing the web.
 for(const b of a.bones){let q=st.prev.get(b.o);if(!q){q=b.o.quaternion.clone();st.prev.set(b.o,q);}else q.slerp(b.o.quaternion,smooth73(locomotion?32:mode==='climb'?21:17,dt));b.o.quaternion.copy(q);}
 hero.g.updateWorldMatrix(true,true);
 for(const m of a.meshes){let desired=m.full;if(m.o.geometry!==desired)m.o.geometry=desired;}
 rig6.visible=body5.visible=hands.visible=fpBody.visible=hero.head.visible=emblem.visible=false;for(const o of hero.limbs)o.visible=false;imported7.visible=true;
 renderFX73(mode,dt);st.lastMode=mode;
};
// When reverting to a procedural model, remove custom effects rather than leaving old geometry behind.
const reset73=resetModel7;resetModel7=function(){fx73.visible=false;stale73();reset73();};function stale73(){anim73.asset=null;anim73.prev.clear();anim73.open=anim73.spread=0;}el7('default7').onclick=()=>{resetModel7();modelMessage9.textContent='Procedural fallback selected';};
// Explicitly avoid adding the previous model's old flip rotation or wings to the imported model.
const render73=extraRender;extraRender=function(){render73();if(!asset9)fx73.visible=false;};


// V7.5: deterministic streamed outer city. The original mission district stays intact.
const outer75=new Map(), unit75=new T.BoxGeometry(1,1,1), mats75=[];
for(let i=0;i<12;i++){
 const t=tex.clone();t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2.5,2+i%6);t.needsUpdate=true;
 mats75.push(new T.MeshStandardMaterial({map:t,emissiveMap:t,emissive:0x71849b,emissiveIntensity:night?.85:.23,metalness:.45,roughness:.35,color:[0xffffff,0xc3d9ed,0xe0c9b7][i%3]}));
}
function random75(i,j){let n=Math.imul(i,374761393)^Math.imul(j,668265263);return ()=>{n=Math.imul(n^n>>>13,1274126177);return ((n^n>>>16)>>>0)/4294967296;};}
function mesh75(g,w,h,d,m,x,y,z){const o=new T.Mesh(unit75,m);o.scale.set(w,h,d);o.position.set(x,y,z);o.castShadow=h>2;o.receiveShadow=true;g.add(o);return o;}
function addBlock75(i,j){const key=i+','+j,r=random75(i,j),x=i*48+24,z=j*48+24,g=new T.Group(), hits=[];scene.add(g);
 mesh75(g,37,.35,37,side,x,.175,z);
 for(let k=-1;k<=1;k++){mesh75(g,.14,.025,4,stripe,i*48,.02,z+k*14);mesh75(g,4,.025,.14,stripe,x+k*14,.02,j*48);}
 let b=null;
 if(r()<.09){mesh75(g,32,.4,32,leaf,x,.3,z);for(let k=0;k<4;k++){let tx=x+(k%2?10:-10),tz=z+(k<2?10:-10);mesh75(g,.5,3,.5,bark,tx,1.7,tz);mesh75(g,4,4,4,leaf,tx,4,tz);}}
 else{let w=23+r()*10,d=23+r()*10,h=28+r()*115;if(r()<.14)h+=55;let m=mats75[Math.min(11,Math.floor(r()*12))];let o=mesh75(g,w,h,d,m,x,h/2,z);b={x,z,w,d,h,b:o,outer75:true};buildings.push(b);hits.push(o,mesh75(g,w+.7,.6,d+.7,side,x,h,z));}
 targets.push(...hits);outer75.set(key,{g,b,hits,i,j});g.updateMatrixWorld(true);
}
let lastCity75='';
function updateCity75(){
 if(!playground8&&!inside&&!underground){const lim=1919;pos.x=Math.max(-lim,Math.min(lim,pos.x));pos.z=Math.max(-lim,Math.min(lim,pos.z));}
 ground75.position.set(pos.x,-.5,pos.z);sky.position.copy(pos);
 const i=Math.floor(pos.x/48),j=Math.floor(pos.z/48),key=i+','+j+','+playground8;
 if(key===lastCity75)return;lastCity75=key;
 for(const [k,c] of outer75){if(c.b===inside)continue;if(Math.abs(c.i-i)>9||Math.abs(c.j-j)>9||(!playground8&&(c.i< -40||c.i>=40||c.j< -40||c.j>=40))){for(const w of webs)if(w.anchor&&Math.abs(w.anchor.x-(c.i*48+24))<24&&Math.abs(w.anchor.z-(c.j*48+24))<24)release(webs.indexOf(w));scene.remove(c.g);if(c.b){let n=buildings.indexOf(c.b);if(n>=0)buildings.splice(n,1);}for(const o of c.hits){let n=targets.indexOf(o);if(n>=0)targets.splice(n,1);}outer75.delete(k);}}
 for(let a=i-7;a<=i+7;a++)for(let b=j-7;b<=j+7;b++){if(a>=-7&&a<=7&&b>=-7&&b<=7)continue;if(!playground8&&(a< -40||a>=40||b< -40||b>=40))continue;if((a===8&&b>=-8&&b<=7)||(a===-9&&b>=-1&&b<=0))continue;if(!outer75.has(a+','+b))addBlock75(a,b);}
}
const mode75=setPlayground8;setPlayground8=function(on){if(!on&&(Math.abs(pos.x)>1919||Math.abs(pos.z)>1919)){releaseAll();pos.set(0,0,0);vel.set(0,0,0);}mode75(on);lastCity75='';updateCity75();};
const modeText75=updateMode8;updateMode8=function(){modeText75();document.getElementById('modeinfo8').textContent=playground8?'PLAYGROUND · Infinite streamed city · F10 campaign':'CAMPAIGN · 3,840 × 3,840 city · 30 missions';};updateMode8();

// Startup deferred to character manager v7.6.

requestAnimationFrame(frame);


// =================================================
// WEB//RUNNER V7.5.3
// Graphics settings and traversal camera
// =================================================

const defaults753 = {
    motion: false,
    dof: false,
    bloom: true,
    ao: true,
    speed: false,
    fov: false
};

let graphics753 = {...defaults753};

try {
    Object.assign(
        graphics753,
        JSON.parse(
            localStorage.getItem('graphics753') || '{}'
        )
    );
} catch(e) {}

const graphicsPanel753 =
    document.createElement('details');

graphicsPanel753.style.cssText =
    'margin-top:12px;padding:12px;' +
    'border:1px solid #57768b;border-radius:10px;';

graphicsPanel753.innerHTML = `
    <summary style="cursor:pointer;color:#7ee9ff">
        Graphics settings
    </summary>
    <div id="graphicsOptions753"></div>
`;

document.querySelector('article')
    .appendChild(graphicsPanel753);

const graphicsNames753 = {
    motion: 'Motion blur',
    dof: 'Depth of field',
    bloom: 'Bloom',
    ao: 'Ambient occlusion',
    speed: 'Speed effects',
    fov: 'Dynamic FOV'
};

for (const key of Object.keys(graphicsNames753)) {
    const label = document.createElement('label');

    label.style.cssText =
        'display:flex;justify-content:space-between;' +
        'align-items:center;padding:9px 0;' +
        'border-bottom:1px solid #ffffff15;';

    const name = document.createElement('span');
    name.textContent = graphicsNames753[key];

    const toggle = document.createElement('input');
    toggle.type = 'checkbox';
    toggle.checked = graphics753[key];

    toggle.onchange = () => {
        graphics753[key] = toggle.checked;

        try {
            localStorage.setItem(
                'graphics753',
                JSON.stringify(graphics753)
            );
        } catch(e) {}
    };

    label.append(name, toggle);

    graphicsPanel753
        .querySelector('#graphicsOptions753')
        .appendChild(label);
}

const renderBefore753 = extraRender;

extraRender = function() {
    renderBefore753();

    postMat.uniforms.motion.value =
        graphics753.motion
            ? Math.max(0,vel.length()-25)*.0017
            : 0;

    postMat.uniforms.dof7.value =
        graphics753.dof && !first ? .38 : 0;

    postMat.uniforms.strength.value =
        graphics753.bloom ? .45 : 0;

    postMat.uniforms.ao.value =
        graphics753.ao ? .7 : 0;

    if (!graphics753.speed) {
        speedFX.style.opacity = '0';
    }

    if (!graphics753.fov) {
        camera.fov = 70;
        camera.updateProjectionMatrix();
    }
};

console.log('WEB//RUNNER V7.5.3 loaded');


// ================================================
// V7.5.6 - Escape to resume
// ================================================

let hasEntered756 = false;
let pausedAt756 = -Infinity;

document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement === renderer.domElement) {
        hasEntered756 = true;
    } else {
        pausedAt756 = performance.now();
    }
});

document.addEventListener('keydown', e => {
    if (e.code !== 'Escape' || e.repeat) return;

    if (!hasEntered756 || active) return;

    if (performance.now() - pausedAt756 < 300) return;

    if (waiting) return;

    const start = document.getElementById('start');

    if (!start || start.disabled) return;

    e.preventDefault();

    try {
        const result = renderer.domElement.requestPointerLock();

        if (result && result.catch) {
            result.catch(console.warn);
        }
    } catch (error) {
        console.warn(error);
    }
});

console.log('WEB//RUNNER V7.5.6 loaded');



// V7.5.9: preserve authored finger poses and prevent camera/body intersections.
const renderBefore759 = extraRender;
extraRender = function(){
    renderBefore759();
    if (!asset9) return;
    // First person uses the separate camera-mounted hands, never a headless body.
    // Third person keeps the full model unless a wall forces the camera too close.
    const center = pos.clone().add(V(0,1,0));
    const tooClose = camera.position.distanceToSquared(center) < .65*.65;
    imported7.visible = first || !tooClose;
    hands.visible = false;
    for (const m of asset9.meshes) {
        const desired = first ? ((['dive','glide','dash','ceiling'].includes(anim73.lastMode) && m.fpTraversal7611) || m.fp) : m.full;
        if (m.o.geometry !== desired) m.o.geometry = desired;
    }
    camera.updateMatrixWorld(true);
};
console.log('WEB//RUNNER V7.5.9 loaded');

const roster76=[{"id": "spiderman", "name": "Classic Spider-Man", "color": 15267327, "ability": "Classic boost"}, {"id": "venom", "name": "Venom", "color": 2433845, "ability": "Power leap", "author": "herohunter pictures (https://sketchfab.com/herohunterpictures)", "license": "CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)", "source": "https://sketchfab.com/3d-models/marvels-spider-man-2-venom-rigged-1a794762e12f40c4a09ad121103b7929", "title": "Marvel's Spider-Man 2 - Venom - (Rigged)"}, {"id": "miles", "name": "Miles Morales", "color": 16764726, "ability": "Camouflage", "author": "KenzoDkohno2013 (https://sketchfab.com/KenzoDkohno2013)", "license": "CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)", "source": "https://sketchfab.com/3d-models/miles-morales-rig-rigged-bone-free-ee031644239745028ce6b19a3d9ee0f7", "title": "miles morales Rig rigged bone free"}, {"id": "spiderman2099", "name": "Spider-Man 2099", "color": 16724815, "ability": "Aerial surge", "author": "dwij8405 (https://sketchfab.com/dwij8405)", "license": "CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)", "source": "https://sketchfab.com/3d-models/miguel-ohara-spiderman-2099-rigged-textured-69f61cec7d60453e95ad2e54c5e08919", "title": "Miguel O'hara Spiderman 2099 Rigged Textured"}, {"id": "gwen", "name": "Spider-Gwen", "color": 16751835, "ability": "Acrobatic leap", "author": "GekWyd (https://sketchfab.com/deanplays)", "license": "CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)", "source": "https://sketchfab.com/3d-models/rigged-spider-gwen-e4eed2c10e7d4a3ab511b50a870f5fec", "title": "(RIGGED) Spider-Gwen"}, {"id": "symbiote", "name": "Symbiote Spider-Man", "color": 3355460, "ability": "Swing surge", "author": "CVRxEarth (https://sketchfab.com/CVRxEarth)", "license": "CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)", "source": "https://sketchfab.com/3d-models/spider-man-symbiote-spider-man-2-ps5-blend-04297927f69840aa9bded9ba39a45cea", "title": "Spider-Man Symbiote Spider-Man 2 PS5 Blend"}, {"id": "ironspider", "name": "Iron Spider", "color": 16760642, "ability": "Powered ascent", "author": "3D MODELS (https://sketchfab.com/CAPTAAINR)", "license": "CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)", "source": "https://sketchfab.com/3d-models/iron-spidermantexturedrigged-154e767fc6f64c9095a090fabf842692", "title": "Iron Spiderman(Textured)(Rigged)"}];

let pending76=null, selected76=roster76[0], busy76=false, specialUntil76=0, cooldown76=0;
function map76(bones,id){
 const norm=x=>x.toLowerCase().replace(/[^a-z]/g,'');
 const find=(name)=>bones.find(b=>b.name===norm(name))?.o;
 const pair=(side,short)=>{
 if(id==='venom')return [['Arm','ForeArm','Hand'],['UpLeg','Leg','Foot']].map(a=>a.map(n=>find('mixamorig'+side+n)));
 if(id==='miles')return [['upperarm','lowerarm','hand'],['thigh','calf','foot']].map(a=>a.map(n=>find(n+short)));
 if(id==='ironspider')return [['upperarm','forearm','hand'],['thigh','calf','foot']].map(a=>a.map(n=>find('bip'+short+n)));
 if(id==='gwen'){const suffix=short==='l'?'':'mirrored';const raw=n=>bones.find(b=>new RegExp('^bone0*'+n+'(?![0-9])','i').test(b.o.name)&&b.o.name.toLowerCase().includes('mirrored')===(short!=='l'))?.o;return [[14,15,16].map(raw),[9,10,11].map(raw)];}
 return [['armstretch','forearmstretch','hand'],['thighstretch','legstretch','foot']].map(a=>a.map(n=>find(n+short)));
 };let l=pair('left','l'),r=pair('right','r');return {arms:[l[0],r[0]],legs:[l[1],r[1]]};
}
const chooser76=document.createElement('section');chooser76.style.cssText='margin:12px 0;padding:12px;border:1px solid #45617b;border-radius:12px;background:#101d2b';
chooser76.innerHTML='<strong>SPIDER-VERSE / CHARACTER SELECT</strong><div id="roster76" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:10px 0"></div><div id="characterStatus76" aria-live="polite"></div><small>Press Z in game for character ability / aerial trick</small><details><summary>Model credits</summary><div id="credits76"></div></details>';
document.querySelector('#start').before(chooser76);
const status76=chooser76.querySelector('#characterStatus76'), buttons76=[];
for(const c of roster76){const b=document.createElement('button');b.type='button';b.textContent=c.name;b.style.cssText='font-size:12px;padding:8px;white-space:normal';b.onclick=()=>switch76(c);chooser76.querySelector('#roster76').append(b);buttons76.push(b);if(c.source){const line=document.createElement('p');const a=document.createElement('a');a.href=c.source;a.target='_blank';a.rel='noopener';a.textContent=c.name+' — '+c.author;line.append(a,document.createTextNode(' · CC BY 4.0 · scaled and animated for WEB//RUNNER'));chooser76.querySelector('#credits76').append(line);}}
function refresh76(){buttons76.forEach((b,i)=>{b.disabled=busy76;b.style.borderColor=roster76[i]===selected76?'#7ee7ff':'';});}
async function switch76(c){if(busy76)return;busy76=true;pending76=c.id;refresh76();status76.textContent='Loading '+c.name+'…';const start=document.querySelector('#start');start.disabled=true;
try{const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');const gltf=await new GLTFLoader().loadAsync(new URL('./'+c.id+'.glb',import.meta.url).href);await installAsset9(gltf,c.name,c.id==='spiderman'); asset9.character76=c.id; calibrate763(); if(c.id==='venom'||c.id==='ironspider')armMask7610(asset9); else {for(const m of asset9.meshes){m.originalFP7611=m.fp;m.fp=m.full.clone();}armMask7610(asset9);for(const m of asset9.meshes){m.fpTraversal7611=m.fp;m.fp=m.originalFP7611;delete m.originalFP7611;}} console.info("Skeletal first-person restored",c.id);selected76=c;specialUntil76=0;cooldown76=0;try{localStorage.setItem('webRunnerCharacter76',c.id)}catch{};status76.textContent=c.name+' · '+c.ability+' · '+[...asset9.arms,...asset9.legs].flat().filter(Boolean).length+'/12 mapped limb joints';for(const w of webs){for(const o of [w.rope,...w.strands])if(o.material?.color)o.material.color.setHex(c.color);}notice6(c.name+' selected');}catch(e){console.error(e);status76.textContent='Could not load '+c.name+': '+e.message;}finally{pending76=null;busy76=false;start.disabled=false;refresh76();}}
restore9.onclick=()=>switch76(roster76[0]);
const abilityHUD76=document.createElement('div');abilityHUD76.style.cssText='position:fixed;bottom:18px;right:18px;pointer-events:none;background:#101d2bcc;color:white;padding:8px 12px;border-radius:8px;font:12px system-ui;z-index:8';document.body.append(abilityHUD76);
window.addEventListener('keydown',e=>{if(e.code!=='KeyZ'||e.repeat||!active||!asset9||time<cooldown76)return;cooldown76=time+profile85().cool;const forward=camera.getWorldDirection(V());forward.y=0;forward.normalize();switch(selected76.id){case 'miles':specialUntil76=time+4;break;case 'venom':vel.y=Math.max(vel.y,19);break;case 'gwen':vel.y=Math.max(vel.y,12);vel.addScaledVector(forward,8);break;case 'ironspider':vel.y=Math.max(vel.y,15);vel.addScaledVector(forward,5);break;case 'spiderman2099':vel.addScaledVector(forward,16);vel.y=Math.max(vel.y,4);break;case 'symbiote':vel.addScaledVector(forward,19);break;default:vel.addScaledVector(forward,10);break;}notice6(selected76.ability);pulse85();});
const render76=extraRender;extraRender=function(){render76();abilityHUD76.hidden=!active;abilityHUD76.textContent=selected76.name+' · Z: '+selected76.ability+' · '+(time<cooldown76?Math.ceil(cooldown76-time)+'s':'READY');if(asset9&&selected76.id==='miles'&&time<specialUntil76&&imported7)imported7.visible=false;};
let saved76='spiderman';try{saved76=localStorage.getItem('webRunnerCharacter76')||saved76}catch{}queueMicrotask(()=>switch76(roster76.find(c=>c.id===saved76)||roster76[0]));
console.log('WEB//RUNNER v7.6 Spider-Verse');


// 7.6.3: normalize the anatomical rig, not accessory/mesh bounds.
// 7.6.10: retain live skeletal arms, mask non-arm triangles on the two clipping suits.
function armMask7610(a){
 for(const m of a.meshes){
  const g=m.full, o=m.o, si=g.attributes.skinIndex, sw=g.attributes.skinWeight;
  if(!o.isSkinnedMesh||!si||!sw){m.fp.setIndex([]);m.fp.clearGroups();continue;}
  const allowed=new Set();for(const chain of a.arms)chain[0]?.traverse(b=>{if(b.isBone)allowed.add(b);});
  const flags=o.skeleton.bones.map(b=>allowed.has(b));const keep=new Uint8Array(si.count);
  for(let i=0;i<si.count;i++){let weight=0;for(let k=0;k<4;k++){const get=['getX','getY','getZ','getW'][k];if(flags[si[get](i)])weight+=sw[get](i);}keep[i]=weight>.45;}
  const idx=g.index, out=[];m.fp.clearGroups();
  for(const group of g.groups.length?g.groups:[{start:0,count:idx?idx.count:si.count,materialIndex:0}]){const start=out.length;for(let k=group.start;k+2<group.start+group.count;k+=3){const x=idx?idx.getX(k):k,y=idx?idx.getX(k+1):k+1,z=idx?idx.getX(k+2):k+2;if(keep[x]&&keep[y]&&keep[z])out.push(x,y,z);}if(out.length>start)m.fp.addGroup(start,out.length-start,group.materialIndex);}
  m.fp.setIndex(out);
 }
}
function fingers7610(a,i,fired){
 const hand=a.arms[i][2];if(!hand)return;
 const roots=[];hand.traverse(b=>{if(!b.isBone||b===hand)return;const n=b.name.toLowerCase();if(/(?:middle|ring|index|pinky|thumb)/.test(n)||/finger[0-4]/.test(n)||/^bone0*(17|20|23|26|29)(?!\d)/.test(n))roots.push(b);});
 const kind=b=>{const n=b.name.toLowerCase();if(/middle/.test(n))return 'middle';if(/ring/.test(n))return 'ring';if(/index/.test(n))return 'index';if(/pinky/.test(n))return 'pinky';if(/thumb/.test(n))return 'thumb';const f=n.match(/finger([0-4])/);if(f)return ['thumb','index','middle','ring','pinky'][+f[1]];return '';};
 // Gwen's unnamed digits are ordered by their spatial position relative to the thumb.
 let bases=roots.filter(b=>!roots.includes(b.parent));
 if(a.character76==='gwen'&&bases.length===5){const p=hand.getWorldPosition(V());const thumb=bases.reduce((x,y)=>x.getWorldPosition(V()).distanceTo(p)<y.getWorldPosition(V()).distanceTo(p)?x:y);bases=bases.filter(b=>b!==thumb).sort((x,y)=>x.getWorldPosition(V()).distanceTo(thumb.getWorldPosition(V()))-y.getWorldPosition(V()).distanceTo(thumb.getWorldPosition(V())));bases.unshift(thumb);}
 const find=k=>bases.find(b=>kind(b)===k)||(a.character76==='gwen'?bases[['thumb','index','middle','ring','pinky'].indexOf(k)]:null);
 const index=find('index'),little=find('pinky'),middle=find('middle');if(!index||!little||!middle)return;
 const wrist=hand.getWorldPosition(V()),forward=middle.getWorldPosition(V()).sub(wrist).normalize(),across=index.getWorldPosition(V()).sub(little.getWorldPosition(V())).normalize();
 const palm=forward.clone().cross(across).normalize().multiplyScalar(i===0?1:-1);
 if(palm.lengthSq()<.5)return;
 for(const root of [middle,find('ring')]){if(!root)continue;let b=root;for(let j=0;j<4;j++){const child=b.children.find(x=>x.isBone);if(!child)break;const n=b.name.toLowerCase();if(!/base|metacarpal/.test(n)){const dir=child.getWorldPosition(V()).sub(b.getWorldPosition(V())).normalize();const axis=dir.clone().cross(palm).normalize();if(axis.lengthSq()>.5){const local=axis.applyQuaternion(b.getWorldQuaternion(new T.Quaternion()).invert());b.quaternion.multiply(new T.Quaternion().setFromAxisAngle(local,fired?(j===0?.65:.85):0));b.updateWorldMatrix(true,true);}}b=child;}}
}
function calibrate763(){
 const a=asset9;if(!a||a.character76==='spiderman')return;
 if(![...a.arms,...a.legs].every(c=>c.every(Boolean)))throw Error('Incomplete anatomical rig: '+a.character76);
 const wrap=imported7,g=wrap.children[0];
 hero.g.position.copy(pos);hero.g.quaternion.identity();hero.g.scale.setScalar(1);
 wrap.position.set(0,0,0);wrap.quaternion.identity();wrap.scale.setScalar(1);
 // Undo the previous mesh-centering offset without changing the imported root transform.
 g.position.copy(a.originalPosition763);hero.g.updateWorldMatrix(true,true);
 const local=b=>hero.g.worldToLocal(b.getWorldPosition(V()));
 const L=local(a.arms[0][0]),R=local(a.arms[1][0]);
 const lateral=R.clone().sub(L);lateral.y=0;lateral.normalize();
 const angle=Math.atan2(lateral.z,lateral.x);
 wrap.rotation.y=angle;hero.g.updateWorldMatrix(true,true);
 const hips=a.legs.map(c=>local(c[0])),ankles=a.legs.map(c=>local(c[2]));
 const legLength=a.legs.reduce((sum,c)=>sum+local(c[0]).distanceTo(local(c[1]))+local(c[1]).distanceTo(local(c[2])),0)/2;
 const targetLeg=a.character76==='venom'?1.02:.86;
 wrap.scale.setScalar(targetLeg/legLength);hero.g.updateWorldMatrix(true,true);
 const feet=local(a.legs[0][2]).add(local(a.legs[1][2])).multiplyScalar(.5);
 wrap.position.set(-feet.x,.105-feet.y,-feet.z);hero.g.updateWorldMatrix(true,true);
 a.rest763=[...a.arms,...a.legs].map(c=>c.map(b=>local(b)));
 console.info('Anatomical calibration',a.character76,wrap.scale.x,a.rest763.map(c=>c.map(p=>p.toArray())));
}
// Preserve the source root translation before any bounding-box normalization.
console.log('WEB//RUNNER 7.6.3 anatomical rig calibration');

console.info("WEB//RUNNER v7.6.5 arm orientation and framing");

console.info("WEB//RUNNER v7.6.6 screen-space viewmodel framing");

console.info("WEB//RUNNER v7.6.7 joint-oriented viewmodel");

console.info("WEB//RUNNER v7.6.9 restored skeletal first-person rendering");

// v7.6.11: eye position follows the animated anatomical head, while mouse aim stays independent.
function followHead7611(a){
 const id=a.character76||'spiderman';
 const patterns={spiderman:/^mixamorighead$/,miles:/^head$/,spiderman2099:/^headx$/,symbiote:/^headx$/,ironspider:/^biphead$/,venom:/^headneckupper$/,gwen:/^headnecklower$/};
 const bone=a.bones.find(b=>(patterns[id]||patterns.spiderman).test(b.name))?.o;
 const up=V(0,1,0).applyQuaternion(hero.g.quaternion), forward=V(0,0,-1).applyQuaternion(hero.g.quaternion);
 const eye=bone?bone.getWorldPosition(V()):hero.g.localToWorld(V(0,1.65,0));
 eye.addScaledVector(up,id==='venom'?.19:.11).addScaledVector(forward,id==='venom'?.20:.13);
 camera.position.copy(eye);camera.updateMatrixWorld(true);
}
console.info('WEB//RUNNER v7.6.11 head-follow camera');

// v7.6.12: anatomical palm frame, target-driven shoulder and elbow.
function orientWebHand7612(chain,i,w){
 const h=chain[2],id=asset9.character76;
 const digits=[];h.traverse(b=>{if(b!==h&&b.isBone&&(/index|middle|pinky|finger[01234]/i.test(b.name)||/^bone0*(17|20|23|26|29)(?![0-9])/i.test(b.name)))digits.push(b);});
 const roots=digits.filter(b=>!digits.includes(b.parent));
 const pick=(name,num)=>roots.find(b=>new RegExp(name+'|finger'+num+'(?![0-9])','i').test(b.name));
 let index=pick('index',1),middle=pick('middle',2),little=pick('pinky',4);
 if(id==='gwen'&&roots.length===5){const p=h.getWorldPosition(V());const thumb=roots.reduce((x,y)=>x.getWorldPosition(V()).distanceTo(p)<y.getWorldPosition(V()).distanceTo(p)?x:y);const sorted=roots.filter(b=>b!==thumb).sort((x,y)=>x.getWorldPosition(V()).distanceTo(thumb.getWorldPosition(V()))-y.getWorldPosition(V()).distanceTo(thumb.getWorldPosition(V())));[index,middle,,little]=sorted;}
 if(!index||!middle||!little)return;
 const wrist=h.getWorldPosition(V()),end=w.anchor||w.tow?.g.position.clone().add(V(0,1.4,0))||w.shotEnd;if(!end)return;
 const knuckle=b=>{const child=b.children.find(x=>x.isBone);return /base|metacarpal/i.test(b.name)&&child?child.getWorldPosition(V()):b.getWorldPosition(V());};
 const f=knuckle(middle).sub(wrist).normalize(),x=knuckle(index).sub(knuckle(little)).normalize();
 const n=f.clone().cross(x).normalize().multiplyScalar(i===0?1:-1);if(n.lengthSq()<.5)return;
 const aim=end.clone().sub(wrist).normalize();if(aim.lengthSq()<.5)return;
 const up=V(0,1,0).applyQuaternion(camera.quaternion);let finger=up.addScaledVector(aim,-up.dot(aim));if(finger.lengthSq()<.01)finger=V(1,0,0).applyQuaternion(camera.quaternion).addScaledVector(aim,-V(1,0,0).applyQuaternion(camera.quaternion).dot(aim));finger.normalize();
 // Palm points toward the anchor; fingers tilt forward rather than sideways.
 // Align fingers primarily with the forearm, then allow a modest wrist extension.
 const fore=wrist.clone().sub(chain[1].getWorldPosition(V())).normalize();
 const desiredF=fore.clone().lerp(aim,.22).normalize();
 let desiredN=aim.clone().addScaledVector(desiredF,-aim.dot(desiredF));
 if(desiredN.lengthSq()<.04)desiredN=finger.clone().negate().addScaledVector(desiredF,finger.dot(desiredF));
 desiredN.normalize();
 const q1=new T.Quaternion().setFromUnitVectors(n,desiredN);const rotated=f.clone().applyQuaternion(q1);rotated.addScaledVector(desiredN,-rotated.dot(desiredN)).normalize();
 const angle=Math.atan2(desiredN.dot(rotated.clone().cross(desiredF)),rotated.dot(desiredF));
 const q2=new T.Quaternion().setFromAxisAngle(desiredN,angle);const world=h.getWorldQuaternion(new T.Quaternion());const correction=q2.multiply(q1).normalize(); const radians=2*Math.acos(Math.min(1,Math.abs(correction.w))); if(radians>1.05)correction.copy(new T.Quaternion().slerp(correction,1.05/radians)); h.quaternion.copy(h.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(correction.multiply(world))).normalize();h.updateWorldMatrix(true,true);
}
console.info('WEB//RUNNER v7.6.12 target-driven arm and palm alignment');

console.info("WEB//RUNNER v7.6.13 constrained wrist and reach");

// v7.6.14: reusable, braided 3D silk meshes. Physics and rig are unchanged.
function silkMesh7614(){
 const N=192,S=8,F=3, count=F*(N+1)*S;
 const g=new T.BufferGeometry(),p=new Float32Array(count*3),n=new Float32Array(count*3),ix=[];
 for(let f=0;f<F;f++)for(let j=0;j<N;j++)for(let k=0;k<S;k++){
  const a=(f*(N+1)+j)*S+k,b=(f*(N+1)+j)*S+(k+1)%S;
  ix.push(a,b,a+S,b,b+S,a+S);
 }
 g.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage));g.setAttribute('normal',new T.BufferAttribute(n,3).setUsage(T.DynamicDrawUsage));g.setIndex(ix);
 const m=new T.MeshStandardMaterial({color:0xeaf4ff,roughness:.68,metalness:.03,side:T.DoubleSide,emissive:0x242b32,emissiveIntensity:.3});
 const mesh=new T.Mesh(g,m);mesh.frustumCulled=false;mesh.visible=false;scene.add(mesh);return {mesh,N,S,F,p,n};
}
function updateSilk7614(s,line,w){
 s.mesh.visible=!!line?.visible;if(!s.mesh.visible)return;
 const attr=line.geometry.attributes.position,a=V().fromBufferAttribute(attr,0),b=V().fromBufferAttribute(attr,1),d=b.clone().sub(a),len=d.length();
 if(!Number.isFinite(len)||len<.015){s.mesh.visible=false;return;}
 const axis=d.clone().normalize(),u=axis.clone().cross(Math.abs(axis.y)>.95?V(1,0,0):V(0,1,0)).normalize(),v=axis.clone().cross(u);
 const shooting=w.shotTime<.12, sag=Math.min(shooting?.25:.08,len*(shooting?.012:.002)),cycles=Math.min(45,Math.max(1,len*1.4));
 const color=line===w.cornerLine7?w.rope.material.color:line.material.color;s.mesh.material.color.copy(color);s.mesh.material.emissive.copy(color).multiplyScalar(.12);
 const dark=asset9?.character76==='venom'||asset9?.character76==='symbiote';if(dark){s.mesh.material.color.lerp(new T.Color(0x59616c),.28);}
 let q=0;
 for(let f=0;f<s.F;f++)for(let j=0;j<=s.N;j++){
  const t=j/s.N,env=Math.sin(Math.PI*t),phase=t*cycles*Math.PI*2+f*Math.PI*2/3;
  const radius=.0016*(.92+.08*Math.sin(t*51+f));
  const braid=radius*.72*(.35+.65*env),wave=env*(shooting?.045:.008)*Math.sin(t*19-time*10);
  const x=a.x+d.x*t+u.x*(Math.cos(phase)*braid+wave)+v.x*Math.sin(phase)*braid;
  const y=a.y+d.y*t+u.y*(Math.cos(phase)*braid+wave)+v.y*Math.sin(phase)*braid-sag*env;
  const z=a.z+d.z*t+u.z*(Math.cos(phase)*braid+wave)+v.z*Math.sin(phase)*braid;
  for(let k=0;k<s.S;k++){const angle=k*2*Math.PI/s.S,co=Math.cos(angle),si=Math.sin(angle),nx=u.x*co+v.x*si,ny=u.y*co+v.y*si,nz=u.z*co+v.z*si;s.p[q]=x+nx*radius;s.n[q++]=nx;s.p[q]=y+ny*radius;s.n[q++]=ny;s.p[q]=z+nz*radius;s.n[q++]=nz;}
 }
 s.mesh.geometry.attributes.position.needsUpdate=true;s.mesh.geometry.attributes.normal.needsUpdate=true;
}
const silk7614=webs.map(w=>{for(const l of [w.rope,...w.strands,w.cornerLine7])if(l)l.material.visible=false;return [silkMesh7614(),silkMesh7614()];});
const priorSilk7614=extraRender;extraRender=function(){priorSilk7614();webs.forEach((w,i)=>{updateSilk7614(silk7614[i][0],w.rope,w);updateSilk7614(silk7614[i][1],w.cornerLine7,w);});};
console.info('WEB//RUNNER v7.6.15 thin silk rendering');

// v8.0 traversal controller. All units are world metres and seconds.
const state80={bank:0,renderDt:1/60,last:performance.now(),cam:null,first:null,trick:0,glidePitch:0};
function traverse80(dt,move,f){
 if(time<ragUntil852){gliding=false;vel.y-=15*dt;vel.x*=Math.exp(-dt*(ground?5:.3));vel.z*=Math.exp(-dt*(ground?5:.3));return;}
 const swinging=attached();gliding=!!keys.KeyG&&!ground&&!swinging;
 const boost=keys.ShiftLeft?1.35:1;
 vel.addScaledVector(move,dt*(swinging?28:ground?65:14)*boost*profile85().accel);
 if(gliding){
  // Elytra-inspired energy exchange: dives build speed, climbs spend it.
  const angle=T.MathUtils.clamp(pitch,-1.48,1.48), look=Math.cos(angle), lift=look*look;
  const horizontal=Math.hypot(vel.x,vel.z), speedScale=profile85().glide;
  state80.glidePitch=angle;
  vel.y+=(-15+11.5*lift)*dt;
  if(vel.y<0&&look>0.01){const exchange=-vel.y*.9*lift*dt;vel.y+=exchange;vel.addScaledVector(f,exchange);}
  if(angle>0&&horizontal>0.1){const climb=horizontal*Math.sin(angle)*1.35*dt;vel.y+=climb;vel.x-=vel.x/horizontal*climb;vel.z-=vel.z/horizontal*climb;}
  if(angle<0){const dive=-Math.sin(angle)*8*dt;vel.y-=dive;vel.addScaledVector(f,dive*.75);}
  const h=Math.hypot(vel.x,vel.z), steer=1-Math.exp(-dt*2.1);
  vel.x=T.MathUtils.lerp(vel.x,f.x*h,steer);vel.z=T.MathUtils.lerp(vel.z,f.z*h,steer);
  const cap=58*speedScale;if(h>cap){vel.x*=cap/h;vel.z*=cap/h;}
  vel.y*=Math.exp(-dt*.12);
 }else vel.y-=(swinging?10:15)*dt;
 if(keys.KeyB&&!ground){vel.y=Math.max(vel.y,-3);vel.addScaledVector(f,dt*4)}
 if((keys.ControlLeft||keys.ControlRight)&&!ground&&!gliding)vel.y-=35*dt;
 const damp=Math.exp(-dt*(ground&&!swinging?6:gliding?.04:.07));vel.x*=damp;vel.z*=damp;
 updateCorners7();
 for(const w of webs){if(!w.anchor)continue;const d=w.anchor.clone().sub(pos.clone().add(V(0,1.4,0))),dist=d.length();if(dist<.01)continue;
  if(!Number.isFinite(w.length)||w.length<2)w.length=Math.max(2,dist);
  if(keys.KeyF)w.length=Math.max(3,w.length-dt*12);
  // A small initial pull starts a swing; a taut rope supplies centripetal force.
  if(dist>2.5){
   d.divideScalar(dist);
   const radial=vel.dot(d), count=webs.filter(x=>x.anchor).length;
   const force=(keys.KeyF?60:34)*Math.min(1,dist/8)/Math.sqrt(count);
   if(radial<24)vel.addScaledVector(d,Math.min(dt*force,24-radial));
   // Rope length remains fixed unless the player explicitly reels in.
   if(w.anchor.y>pos.y+4&&pos.y<4&&vel.y<5)vel.y+=dt*12/count;
  }
 }
 vel.clampLength(0,72);
}
function constraint80(w,dt){
 const d=pos.clone().add(V(0,1.4,0)).sub(w.anchor),dist=d.length();if(dist<.001||dist<=w.length)return;
 d.divideScalar(dist);const excess=dist-w.length;
 // Bounded positional correction prevents explosive snapping with two anchors.
 if(excess>Math.max(3,w.length*.18)){release(webs.indexOf(w));return;}
 pos.addScaledVector(d,-Math.min(excess,dt*6));const outward=vel.dot(d);
 if(outward>0)vel.addScaledVector(d,-outward);
}
function camera80(desired,look,focus){
 const now=performance.now();state80.renderDt=T.MathUtils.clamp((now-state80.last)/1000,.001,.05);state80.last=now;
 const lateral=vel.dot(V(Math.cos(yaw),0,Math.sin(yaw)));
 state80.bank=T.MathUtils.lerp(state80.bank,ground?0:T.MathUtils.clamp(-lateral*.004,-.12,.12),1-Math.exp(-state80.renderDt*5));
 if(first||state80.first!==first||!state80.cam||state80.cam.distanceTo(desired)>18)state80.cam=desired.clone();
 else state80.cam.lerp(desired,1-Math.exp(-state80.renderDt*12));
 state80.first=first;
 if(!first){const delta=state80.cam.clone().sub(focus),length=delta.length();if(length>.01){const hit=new T.Raycaster(focus,delta.normalize(),0,length).intersectObjects(buildings.filter(b=>b!==inside).map(b=>b.b))[0];if(hit)state80.cam.copy(focus).addScaledVector(delta,Math.max(.15,hit.distance-.3));}}
 camera.position.copy(state80.cam);
}
document.addEventListener('keydown',e=>{if(!active||e.repeat||e.code!=='KeyZ'||ground)return;state80.trick=keys.KeyA?2:keys.KeyD?3:keys.KeyS?1:0;},true);
const traversalHUD80=document.createElement('div');traversalHUD80.style.cssText='position:absolute;bottom:80px;left:50%;transform:translateX(-50%);color:white;text-shadow:0 2px 5px black;pointer-events:none;font:600 13px system-ui;letter-spacing:2px';document.body.append(traversalHUD80);
const before80=extraRender;extraRender=function(){before80();traversalHUD80.hidden=!active||photo||ui.hidden;traversalHUD80.textContent=charge>0?'SLINGSHOT · '+slingAnchors856()+' WEB(S) · '+Math.round(charge/1.6*100)+'%':gliding?'WEB WINGS · '+Math.round(Math.hypot(vel.x,vel.z)*3.6)+' KM/H':flip>0&&!ground?['FRONT FLIP','BACK FLIP','LEFT ROLL','RIGHT ROLL'][state80.trick]:'';};
console.info('WEB//RUNNER v8.0.1 swing balance');

// v8.1: bounded local population, intersection signals and streamed street detail.
const city81={root:new T.Group(),vehicles:[],walkers:[],blocks:new Map(),last:performance.now()};scene.add(city81.root);
const asphalt81=mat(0x222832),glass81=mat(0x263e50),rubber81=mat(0x15171b),metal81=mat(0x69737e),skin81=mat(0xc48e70),green81=mat(0x47764c),concrete81=mat(0x9c9b91),red81=mat(0x992222,0xff2222),go81=mat(0x226633,0x22ff66),off81=mat(0x20252a);
const unit81=new T.BoxGeometry(1,1,1);function part81(g,w,h,d,m,x,y,z){const o=new T.Mesh(unit81,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function car81(i){const g=new T.Group();city81.root.add(g);const m=mat([0xb8bec8,0x344d72,0xa73532,0xe0aa32,0x30343b,0xe5e1d6][i%6]);const van=i%7===0,L=van?5.2:4.3;part81(g,1.85,.65,L,m,0,.65,0);part81(g,1.65,van?1.15:.65,van?3:2.15,glass81,0,van?1.5:1.25,.25);for(const s of [-1,1]){for(const z of [-1.35,1.35])part81(g,.3,.65,.68,rubber81,s*.92,.36,z);part81(g,.5,.19,.08,white,s*.58,.72,-L/2);part81(g,.45,.18,.08,red81,s*.58,.72,L/2);}return {g,axis:i%2,dir:i%4<2?1:-1,lane:0,p:0,speed:0,i};}
function walker81(i){const g=new T.Group();city81.root.add(g);const m=mat([0x49678b,0x9b6254,0x59664a,0x77737e,0xc2a87c][i%5]);part81(g,.42,.65,.25,m,0,1.15,0);const head=new T.Mesh(new T.SphereGeometry(.16,10,8),skin81);head.position.y=1.65;g.add(head);const legs=[],arms=[];for(const s of [-1,1]){let l=new T.Group();l.position.set(s*.11,.82,0);g.add(l);part81(l,.16,.7,.19,blue,0,-.35,0);legs.push(l);let a=new T.Group();a.position.set(s*.27,1.43,0);g.add(a);part81(a,.13,.55,.14,m,0,-.26,0);arms.push(a);}return {g,legs,arms,i,axis:i%2,dir:i%4<2?1:-1,p:0,lane:0};}
for(let i=0;i<48;i++)city81.vehicles.push(car81(i));for(let i=0;i<64;i++)city81.walkers.push(walker81(i));
function reset81(a,ped){const axis=a.axis,base=axis?pos.z:pos.x,along=axis?pos.x:pos.z;const k=Math.floor(base/48)+(a.i%9)-4;a.lane=k*48+(ped?(a.i%4<2?7:-7):a.dir*(axis?2.5:-2.5));a.p=along+(Math.random()-.5)*330;a.speed=0;}
for(const a of city81.vehicles)reset81(a,false);for(const a of city81.walkers)reset81(a,true);
function signal81(axis,t){const phase=((t%24)+24)%24;return axis===0?phase<10:phase>=12&&phase<22;}
function block81(i,j){const g=new T.Group();city81.root.add(g);const x=i*48,z=j*48;const lights=[];for(const axis of [0,1]){const sx=x+(axis?6:-6),sz=z+(axis?-6:6);part81(g,.16,3.5,.16,metal81,sx,1.75,sz);part81(g,.48,.95,.42,rubber81,sx,3.6,sz);lights.push([part81(g,.28,.25,.46,off81,sx,3.86,sz),part81(g,.28,.25,.46,off81,sx,3.34,sz)]);}
for(let k=-3;k<=3;k++){part81(g,.55,.025,2.4,concrete81,x+k*1.15,.04,z+6);part81(g,2.4,.025,.55,concrete81,x+6,.04,z+k*1.15);}
const r=random75(i,j);if(r()<.55){part81(g,1.6,.15,.48,metal81,x+7,.78,z+15);part81(g,1.6,.45,.12,metal81,x+7,1.05,z+15.2);for(const s of [-1,1])part81(g,.12,.55,.42,rubber81,x+7+s*.6,.5,z+15);}if(r()<.5){part81(g,.7,.7,.7,concrete81,x+7,.7,z+23);part81(g,.9,.7,.9,green81,x+7,1.3,z+23);}return {g,lights};}
function update81(){const now=performance.now(),dt=Math.min(.05,Math.max(0,(now-city81.last)/1000));city81.last=now;const enabled=!inside&&!underground;city81.root.visible=enabled;for(const c of cars)c.g.visible=false;if(!enabled)return;const cx=Math.floor(pos.x/48),cz=Math.floor(pos.z/48);for(const [k,b] of city81.blocks){const [i,j]=k.split(',').map(Number);if(Math.abs(i-cx)>3||Math.abs(j-cz)>3){b.g.removeFromParent();city81.blocks.delete(k);}}for(let i=cx-3;i<=cx+3;i++)for(let j=cz-3;j<=cz+3;j++){const k=i+','+j;if(!city81.blocks.has(k))city81.blocks.set(k,block81(i,j));const b=city81.blocks.get(k);for(let a=0;a<2;a++){const go=signal81(a,time+i*2+j*3);b.lights[a][0].material=go?off81:red81;b.lights[a][1].material=go?go81:off81;}}
for(const a of city81.vehicles){if(a.physics852)continue;const along=a.axis?pos.x:pos.z,base=a.axis?pos.z:pos.x;if(Math.abs(a.p-along)>190||Math.abs(a.lane-base)>230)reset81(a,false);const cross=a.dir>0?Math.ceil((a.p+1e-6)/48)*48:Math.floor((a.p-1e-6)/48)*48;const gap=(cross-a.p)*a.dir;const i=a.axis?Math.round(cross/48):Math.round(a.lane/48),j=a.axis?Math.round(a.lane/48):Math.round(cross/48);let target=12;if(gap>7&&gap<22&&!signal81(a.axis,time+i*2+j*3))target=Math.min(target,Math.max(0,(gap-8)*1.1));for(const b of city81.vehicles){if(b===a||b.physics852||b.axis!==a.axis||b.dir!==a.dir||Math.abs(b.lane-a.lane)>.1)continue;const d=(b.p-a.p)*a.dir;if(d>0&&d<15)target=Math.min(target,Math.max(0,(d-6)*1.2));}if(active){a.speed=T.MathUtils.lerp(a.speed,target,1-Math.exp(-dt*4));a.p+=a.speed*dt*a.dir;}a.g.position.set(a.axis?a.p:a.lane,0,a.axis?a.lane:a.p);a.g.rotation.y=a.axis?-a.dir*Math.PI/2:a.dir>0?Math.PI:0;}
for(const a of city81.walkers){const along=a.axis?pos.x:pos.z,base=a.axis?pos.z:pos.x;if(Math.abs(a.p-along)>170||Math.abs(a.lane-base)>230)reset81(a,true);const speed=1.2+(a.i%5)*.15;if(active)a.p+=dt*speed*a.dir;const phase=time*7+a.i;for(let k=0;k<2;k++){a.legs[k].rotation.x=Math.sin(phase+k*Math.PI)*.45;a.arms[k].rotation.x=-a.legs[k].rotation.x*.7;}a.g.position.set(a.axis?a.p:a.lane,.35,a.axis?a.lane:a.p);a.g.rotation.y=a.axis?-a.dir*Math.PI/2:a.dir>0?Math.PI:0;}}
const before81=extraRender;extraRender=function(){before81();update81();};console.info('WEB//RUNNER v8.1.1 stable webs');

// V8.2: visual-only atmosphere and material upgrade. Physics untouched.
const gfx82=document.createElement('div');gfx82.innerHTML='<label>Atmosphere <select id="atmos82"><option value="auto">Follow day/night</option><option value="sunset">Golden hour</option><option value="overcast">Overcast</option></select></label>';graphicsPanel753.appendChild(gfx82);
const quality82=document.getElementById("quality");
const qualityRow82=document.createElement("label");qualityRow82.style.cssText="display:flex;justify-content:space-between;align-items:center;padding:9px 0";qualityRow82.append("Graphics quality",quality82);quality82.innerHTML="<option>Low</option><option>Medium</option><option>High</option><option>Ultra</option>";graphicsPanel753.insertBefore(qualityRow82,graphicsPanel753.querySelector("#graphicsOptions753"));
try{quality82.value=localStorage.getItem("quality82")||"High";gfx82.querySelector("select").value=localStorage.getItem("atmos82")||"auto";}catch(e){}
if(!quality82.value)quality82.value="High";const oldQuality82=quality82.onchange;quality82.onchange=e=>{oldQuality82(e);if(quality82.value==="Medium")renderer.setPixelRatio(1);try{localStorage.setItem("quality82",quality82.value)}catch(e){}};quality82.onchange({target:quality82});gfx82.querySelector("select").onchange=e=>{try{localStorage.setItem("atmos82",e.target.value)}catch(err){}};graphicsPanel753.open=true;
const hemi82=scene.children.find(o=>o.isHemisphereLight);
const fog82=new T.Color(),light82=new T.Color();
const asphalt82=document.createElement('canvas');asphalt82.width=asphalt82.height=256;const ac82=asphalt82.getContext('2d');const pixels82=ac82.createImageData(256,256);let seed82=712;
for(let i=0;i<pixels82.data.length;i+=4){seed82=(Math.imul(seed82,1664525)+1013904223)>>>0;let n=105+(seed82>>>24)*.42;pixels82.data.set([n,n,n,255],i);}ac82.putImageData(pixels82,0,0);
const asphaltTex82=new T.CanvasTexture(asphalt82);asphaltTex82.wrapS=asphaltTex82.wrapT=T.RepeatWrapping;asphaltTex82.repeat.set(80,80);asphaltTex82.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());road.bumpMap=asphaltTex82;road.bumpScale=.045;road.needsUpdate=true;
const streakCount82=1100,streakData82=new Float32Array(streakCount82*6),streakState82=new Float32Array(streakCount82*3);for(let i=0;i<streakState82.length;i++)streakState82[i]=Math.random();
const streakGeo82=new T.BufferGeometry();streakGeo82.setAttribute('position',new T.BufferAttribute(streakData82,3).setUsage(T.DynamicDrawUsage));const streak82=new T.LineSegments(streakGeo82,new T.LineBasicMaterial({color:0xc5dfff,transparent:true,opacity:.42,depthWrite:false}));streak82.frustumCulled=false;scene.add(streak82);streak82.visible=false;
const seen82=new WeakSet();let lastGfx82=performance.now(),lastQuality82='',lastMaterial82=-1;
sun.shadow.bias=-.00015;sun.shadow.normalBias=.12;
const priorGfx82=extraRender;extraRender=function(){priorGfx82();const now=performance.now(),dt=Math.min(.05,Math.max(0,(now-lastGfx82)/1000));lastGfx82=now;const q=document.getElementById("quality").value,mode=gfx82.querySelector('select').value,wet=weather===1,storm=wet||weather===3||mode==='overcast',gold=mode==='sunset'&&!storm&&!night;
if(q!==lastQuality82){lastQuality82=q;const size=q==='Ultra'?4096:q==='Medium'?1024:2048;if(sun.shadow.mapSize.x!==size){if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}sun.shadow.mapSize.set(size,size);}renderer.shadowMap.enabled=q!=='Low';}
fog82.setHex(night?0x10182e:storm?0x81909e:gold?0xd7a58a:0x9eb8ce);scene.fog.color.lerp(fog82,Math.min(1,dt*3));scene.fog.density=T.MathUtils.lerp(scene.fog.density,weather===3?.006:wet?.0032:weather===2?.0028:.00115,Math.min(1,dt*3));
light82.setHex(night?0x9cbcff:storm?0xd2e2f2:gold?0xffa15d:0xffe2bc);sun.color.lerp(light82,Math.min(1,dt*3));sun.intensity=T.MathUtils.lerp(sun.intensity,night?.42:storm?1.25:gold?3.8:3.1,Math.min(1,dt*3));if(hemi82)hemi82.intensity=T.MathUtils.lerp(hemi82.intensity,night?.65:storm?1.9:1.45,Math.min(1,dt*3));
road.roughness=T.MathUtils.lerp(road.roughness,wet?.19:.83,Math.min(1,dt*3));road.metalness=wet?.27:.02;road.envMapIntensity=wet?1.35:.3;
if(renderTick-lastMaterial82>20||lastMaterial82<0){lastMaterial82=renderTick;for(const b of buildings){const m=b.b.material;if(!seen82.has(m)){seen82.add(m);if(m.map)m.map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());m.envMapIntensity=1.25;m.roughness=.25;m.metalness=.48;}m.emissiveIntensity=night?.7:.09;}}
streak82.visible=wet&&!inside; if(streak82.visible){rain.visible=false;const count=q==='Low'?350:q==='Medium'?650:streakCount82;streakGeo82.setDrawRange(0,count*2);for(let i=0;i<count;i++){let j=i*3,k=i*6;streakState82[j]=(streakState82[j]+dt*.035)%1;streakState82[j+1]=(streakState82[j+1]-dt*.65+1)%1;let x=pos.x+(streakState82[j]-.5)*100,y=pos.y+(streakState82[j+1]-.35)*65,z=pos.z+(streakState82[j+2]-.5)*100;streakData82.set([x,y,z,x+.24,y-1.65,z+.08],k);}streakGeo82.attributes.position.needsUpdate=true;}else rain.visible=weather===2;
};console.info('WEB//RUNNER v8.2.2 graphics selector fix');

// V8.3 optional arcade robot encounters; independent of traversal and graphics.
const arena83=new T.Group();scene.add(arena83);
const hud83=document.createElement('div');hud83.style.cssText='position:fixed;bottom:90px;left:50%;transform:translateX(-50%);padding:12px 20px;background:#101a2aee;border:1px solid #6ce5f8;border-radius:12px;text-align:center;pointer-events:none;z-index:4';hud83.hidden=true;document.body.append(hud83);
const info83=document.createElement('p');info83.textContent='Robot challenge: Backslash start/end (street level) · Numpad 7 pulse · 8 dodge · 9 web capture · 0 character power · Q web blast · T release webs';document.querySelector('#menu article').append(info83);
const armor83=mat(0x34465d),glow83=mat(0x65eaff,0x226688),ring83=new T.MeshBasicMaterial({color:0x67eaff,transparent:true,opacity:.65,side:T.DoubleSide});
const bots83=[];let running83=false,score83=0,combo83=0,energy83=100,last83=performance.now(),cool83=0,dodge83=0,power83=0,message83='',msgUntil83=0;
function say83(s){message83=s;msgUntil83=time+2;}
function stop83(){for(const b of bots83){arena83.remove(b.g,b.rope,b.bar832);b.rope.geometry.dispose();if(b.bar832){b.bar832.material.map.dispose();b.bar832.material.dispose();}}bots83.length=0;running83=false;hud83.hidden=true;}
const settings831=document.createElement('div');settings831.innerHTML='<p>Aerial challenge: <select id="difficulty831"><option>Easy</option><option selected>Normal</option><option>Hard</option><option>Expert</option></select> <label>Opponents <input id="count831" type="number" min="1" max="10" value="5" style="width:55px"></label></p>';info83.after(settings831);info83.textContent='Aerial robot challenge: Backslash start/end · Numpad 7 pulse · 8 dodge · 9 web capture · 0 character power · Q web blast · T release webs';
let difficulty831=1,total831=5;
const ropeMat831=new T.LineBasicMaterial({color:0xbceaff,transparent:true,opacity:.8});
function clear831(a,b){const d=b.clone().sub(a),l=d.length();return l<.1||!new T.Raycaster(a,d.normalize(),0,Math.max(0,l-1)).intersectObjects(buildings.map(x=>x.b))[0];}
function start83(){if(inside||underground){notice6('Go outside to start');return;}stop83();running83=true;score83=combo83=0;energy83=100;cool83=dodge83=power83=0;difficulty831=['Easy','Normal','Hard','Expert'].indexOf(settings831.querySelector('select').value);total831=Math.max(1,Math.min(10,Math.round(Number(settings831.querySelector('input').value)||5)));for(let i=0;i<total831;i++){const g=new T.Group();arena83.add(g);part81(g,.75,.85,.48,armor83,0,1.15,0);part81(g,.52,.38,.45,glow83,0,1.78,0);const arms=[];for(const side of [-1,1]){part81(g,.22,.65,.25,armor83,side*.23,.45,0);arms.push(part81(g,.22,.65,.25,armor83,side*.53,1.12,0));}const ring=new T.Mesh(new T.RingGeometry(.65,.78,32),ring83);ring.position.y=1;g.add(ring);const rope=new T.Line(new T.BufferGeometry().setFromPoints([V(),V()]),ropeMat831);rope.frustumCulled=false;arena83.add(rope);const angle=i*2.4;g.position.copy(pos).add(V(Math.cos(angle)*18,12+i%3*4,Math.sin(angle)*18));for(const b of buildings)if(Math.abs(g.position.x-b.x)<b.w/2+2&&Math.abs(g.position.z-b.z)<b.d/2+2)g.position.y=Math.max(g.position.y,b.h+4);bots83.push({g,ring,rope,arms,hp:3,next:time+2+i*.65,stun:0,v:V(),anchor:null,length:0,switchAt:0,i});}say83('Aerial challenge started');}
function fly831(b,dt){const p=b.g.position,goal=pos.clone().add(V(Math.cos(time*.4+b.i)*8,5+Math.sin(b.i)*3,Math.sin(time*.4+b.i)*8));const speed=18+difficulty831*5;let desired=goal.sub(p);if(desired.length()>1)desired.normalize().multiplyScalar(speed);if(time<b.stun)desired.multiplyScalar(.15);for(const x of buildings){if(Math.abs(p.x-x.x)<x.w/2+9&&Math.abs(p.z-x.z)<x.d/2+9&&p.y<x.h+5){desired.y=Math.max(desired.y, speed*.85);}}b.v.lerp(desired,1-Math.exp(-dt*2));b.v.y-=dt*8;if(p.y<5)b.v.y=Math.max(b.v.y,8);if(time>=b.switchAt||!b.anchor){b.anchor=null;b.switchAt=time+1.2+Math.random();let best=Infinity;for(const x of buildings){const a=V(x.x+Math.sign(p.x-x.x)*x.w/2,x.h+1,x.z+Math.sign(p.z-x.z)*x.d/2),d=a.distanceTo(p);if(a.y>p.y+5&&d<65&&d<best&&clear831(p,a)){best=d;b.anchor=a;}}if(b.anchor)b.length=best;}if(b.anchor){const d=p.clone().sub(b.anchor),l=d.length();if(l>b.length){d.normalize();const out=b.v.dot(d);if(out>0)b.v.addScaledVector(d,-out);p.addScaledVector(d,-Math.min(l-b.length,dt*5));}if(!clear831(p,b.anchor))b.anchor=null;}b.v.clampLength(0,speed+8);const next=p.clone().addScaledVector(b.v,dt);if(clear831(p,next.clone().addScaledVector(b.v.clone().normalize(),2)))p.copy(next);else{b.v.multiplyScalar(.2);b.v.y=8;p.y+=dt*8;b.anchor=null;}p.y=Math.max(3,p.y);b.g.rotation.y=Math.atan2(b.v.x,b.v.z);b.g.rotation.z=Math.sin(time*3+b.i)*.2;b.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(b.anchor?2.4:.6));b.rope.visible=!!b.anchor&&b.hp>0;if(b.rope.visible){const a=b.rope.geometry.attributes.position;a.setXYZ(0,p.x,p.y+1.6,p.z);a.setXYZ(1,b.anchor.x,b.anchor.y,b.anchor.z);a.needsUpdate=true;}}
function target83(range){return bots83.filter(b=>b.hp>0&&b.g.position.distanceTo(pos)<range).sort((a,b)=>a.g.position.distanceToSquared(pos)-b.g.position.distanceToSquared(pos))[0];}
function hit83(b,n){if(!b||b.hp<=0)return;b.hp=Math.max(0,b.hp-n);b.stun=time+.7;combo83++;score83+=100*combo83;if(!b.hp){b.g.visible=false;b.rope.visible=false;points+=100;}say83(b.hp?'Combo ×'+combo83:'Robot captured!');}
window.addEventListener('keydown',e=>{if(!active||e.repeat)return;if(e.code==='Backslash'){e.preventDefault();e.stopImmediatePropagation();running83?stop83():start83();return;}if(!running83)return;if(e.code==='Numpad7'&&time>=cool83){cool83=time+.35;const b=target83(15);if(b)hit83(b,1);else say83('Move closer to a robot');}if(e.code==='Numpad8'&&time>=dodge83){dodge83=time+1.1;say83('Spider-Sense dodge');}if(e.code==='Numpad9'&&time>=cool83){cool83=time+1.3;const b=target83(32);if(b){b.stun=time+3;hit83(b,1);b.stun=time+3;}else say83('No robot in web range');}if(e.code==='Numpad0'&&time>=power83){power83=time+8;const id=selected76.id;const range=id==='miles'?18:id==='venom'?10:id==='ironspider'?14:12;for(const b of bots83)if(b.g.position.distanceTo(pos)<range)hit83(b,id==='venom'?3:2);say83('Character power activated');}},true);
const prior83=extraRender;extraRender=function(){prior83();const now=performance.now(),dt=Math.min(.05,(now-last83)/1000);last83=now;hud83.hidden=!running83||!active;arena83.visible=running83&&!inside&&!underground;if(!running83||!active)return;if(inside||underground||bots83.every(b=>b.g.position.distanceTo(pos)>240)){stop83();return;}let warning=false;for(const b of bots83){if(!b.hp)continue;fly831(b,dt);const d=b.g.position.distanceTo(pos);b.ring.visible=time>=b.stun&&b.next-time<.8&&d<24&&clear831(b.g.position,pos);if(b.ring.visible)warning=true;if(time>=b.next){b.next=time+4.2-difficulty831*.55;if(time>=b.stun&&d<24&&clear831(b.g.position,pos)&&time>=dodge83){energy83=Math.max(0,energy83-(6+difficulty831*3));combo83=0;}}}const left=bots83.filter(b=>b.hp>0).length;hud83.textContent=`ROBOT CHALLENGE · Energy ${energy83}% · Combo ×${combo83} · Score ${score83} · Robots ${left}/${total831}`+(warning?' · SPIDER-SENSE! Press 8':'')+(time<msgUntil83?' · '+message83:'');if(!left||!energy83){notice6(!left?'Challenge complete! Score '+score83:'Challenge ended — try again with Backslash');stop83();}};
// v8.3.2: billboard health and fictional web projectiles.
const shots832=[];let next832=0;
const shotGeo832=new T.SphereGeometry(.15,12,8),shotMat832=new T.MeshBasicMaterial({color:0xeafaff});
function blast832(){if(time<next832||photo)return;next832=time+profile85().shot;const dir=camera.getWorldDirection(V()).normalize(),origin=pos.clone().add(V(0,1.5,0)).addScaledVector(dir,.8);shotMat832.color.setHex(selected76.color);const mesh=new T.Group();mesh.add(new T.LineSegments(blastGeo853,blastMat853));mesh.position.copy(origin);mesh.scale.set(1,1,2.8);mesh.quaternion.setFromUnitVectors(V(0,0,1),dir);scene.add(mesh);shots832.push({mesh,dir,life:1.2});}
function bar832(b){if(!b.bar832){const c=document.createElement('canvas');c.width=256;c.height=64;const tex=new T.CanvasTexture(c);const sprite=new T.Sprite(new T.SpriteMaterial({map:tex,depthTest:true,depthWrite:false,transparent:true}));sprite.scale.set(3.2,.8,1);arena83.add(sprite);b.bar832=sprite;b.canvas832=c;b.lastHp832=-1;}const sprite=b.bar832;sprite.visible=b.hp>0;sprite.position.copy(b.g.position).add(V(0,2.65,0));if(b.lastHp832!==b.hp){b.lastHp832=b.hp;const c=b.canvas832.getContext('2d');c.clearRect(0,0,256,64);c.fillStyle='#101827';c.fillRect(4,20,248,30);c.fillStyle=b.hp>1?'#48e4a2':'#ff805e';c.fillRect(8,24,240*b.hp/3,22);c.fillStyle='white';c.font='bold 20px sans-serif';c.textAlign='center';c.fillText('BOT '+(b.i+1)+'  '+b.hp+'/3',128,17);sprite.material.map.needsUpdate=true;}}
const prior832=extraRender;let last832=performance.now();extraRender=function(){prior832();const now=performance.now(),dt=Math.max(0,Math.min(.05,(now-last832)/1000));last832=now;for(const b of bots83)bar832(b);for(let i=shots832.length-1;i>=0;i--){const s=shots832[i],a=s.mesh.position.clone(),end=a.clone().addScaledVector(s.dir,dt*85);let hit=null,best=Infinity;const delta=end.clone().sub(a),len=delta.length();if(len>0&&running83){for(const b of bots83){if(!b.hp)continue;const center=b.g.position.clone().add(V(0,1.1,0));const t=T.MathUtils.clamp(center.clone().sub(a).dot(s.dir),0,len);if(a.clone().addScaledVector(s.dir,t).distanceTo(center)<1.15&&t<best){best=t;hit=b;}}}const wall=len>0?new T.Raycaster(a,s.dir,0,len).intersectObjects(buildings.map(b=>b.b))[0]:null;if(hit&&(!wall||best<wall.distance)){hit83(hit,1);bar832(hit);impact853(a.clone().addScaledVector(s.dir,best));}else if(wall)impact853(wall.point);s.life-=dt;if(hit||wall||s.life<=0||!active){s.mesh.removeFromParent();shots832.splice(i,1);}else s.mesh.position.copy(end);}};
console.info('WEB//RUNNER v8.3.2 web blast and bot health');

// v8.4: independent, optional open-world activities and persistent progression.
const world84=new T.Group();scene.add(world84);
const marker84=new T.Mesh(new T.TorusGeometry(2,.12,8,32),new T.MeshBasicMaterial({color:0x65faff}));marker84.rotation.x=-Math.PI/2;world84.add(marker84);
const beacon84=new T.Mesh(new T.OctahedronGeometry(.8),new T.MeshBasicMaterial({color:0xffd36b}));world84.add(beacon84);
const panel84=document.createElement('div');panel84.style.cssText='position:absolute;left:24px;bottom:120px;max-width:310px;padding:12px;background:#081322e8;border:1px solid #71cbe766;border-radius:10px;color:white;pointer-events:none;white-space:pre-line';document.body.append(panel84);
let progress84={xp:0,completed:0,upgrades:0};try{const p=JSON.parse(localStorage.getItem('world84'));if(p&&Number.isFinite(p.xp)&&Number.isFinite(p.completed)&&Number.isFinite(p.upgrades))progress84=p;}catch(e){}
function save84(){try{localStorage.setItem('world84',JSON.stringify(progress84));}catch(e){}}
let mission84=null,next84=0,last84=performance.now(),serial84=0, message84='';
const names84=['Rooftop cache','Rescue beacon','Vehicle pursuit','Skyline checkpoint run'];
function roof84(){const list=buildings.filter(b=>Math.hypot(b.x-pos.x,b.z-pos.z)>30&&Math.hypot(b.x-pos.x,b.z-pos.z)<170);const b=list[Math.floor(Math.random()*list.length)];return b?V(b.x,b.h+1.5,b.z):V(pos.x+25,2,pos.z);}
function start84(){if(inside||underground)return;const type=serial84++%4;mission84={type,target:roof84(),stage:0,hold:0,remaining:100};if(type===2){mission84.target.set(Math.round(pos.x/48)*48+2.5,2,Math.round(pos.z/48)*48+25);mission84.car=car81(99);mission84.car.g.removeFromParent();world84.add(mission84.car.g);}message84='';}
function finish84(ok){if(!mission84)return;if(mission84.car)mission84.car.g.removeFromParent();if(ok){progress84.xp+=[100,180,220,250][mission84.type];progress84.completed++;save84();}message84=ok?'ACTIVITY COMPLETE · XP earned':'Activity ended';mission84=null;next84=time+12;}
function update84(){const now=performance.now(),dt=Math.max(0,Math.min(.05,(now-last84)/1000));last84=now;const show=active&&!inside&&!underground&&!photo&&!ui.hidden;panel84.hidden=!show;world84.visible=show&&!!mission84;if(!show)return;if(!mission84&&time>=next84)start84();const level=1+Math.floor(progress84.xp/300);let line='LEVEL '+level+' · '+progress84.xp+' XP · '+progress84.completed+' completed\nUpgrade points: '+Math.max(0,level-1-progress84.upgrades)+' · F4 unlock tracking';if(mission84){const m=mission84;m.remaining-=dt;if(m.type===2){m.target.z+=dt*11;m.car.g.position.copy(m.target).add(V(0,-2,0));m.car.g.rotation.y=Math.PI;}marker84.position.copy(m.target);beacon84.position.copy(m.target).add(V(0,2+Math.sin(time*3)*.4,0));beacon84.rotation.y=time;const dist=pos.distanceTo(m.target);if(dist<(m.type===2?9:4+progress84.upgrades*.5)){m.hold+=dt;if(m.hold>(m.type===2?3:m.type===1?2:.15)){if(m.type===3&&m.stage<3){m.stage++;m.target=roof84();m.hold=0;}else finish84(true);}}else m.hold=0;if(mission84&&m.remaining<=0)finish84(false);line+='\n'+names84[m.type]+' · '+Math.round(dist)+' m · '+Math.ceil(Math.max(0,m.remaining))+' s\n'+(m.type===1?'Stay near the rescue beacon':m.type===2?'Stay close to the moving vehicle':m.type===3?'Checkpoint '+(m.stage+1)+'/4':'Collect the rooftop cache');const direction=m.target.clone().sub(pos);const angle=Math.atan2(-direction.x,-direction.z)-yaw;line+='\nDirection: '+['↑','↗','→','↘','↓','↙','←','↖'][((Math.round(angle/(Math.PI/4))%8)+8)%8];}else line+='\n'+message84+' · next event soon';panel84.textContent=line+'\nF3 skip / new activity';}
document.addEventListener('keydown',e=>{if(!active||e.repeat)return;if(e.code==='F3'){e.preventDefault();finish84(false);start84();}if(e.code==='F4'){e.preventDefault();if(Math.floor(progress84.xp/300)>progress84.upgrades&&progress84.upgrades<5){progress84.upgrades++;save84();}}},true);
const prior84=extraRender;extraRender=function(){prior84();update84();};

// v8.4.1: screen-space mission waypoint, including off-screen navigation.
const waypoint841=document.createElement('div');
waypoint841.style.cssText='position:fixed;z-index:25;pointer-events:none;transform:translate(-50%,-50%);text-align:center;font:700 12px system-ui;color:white;text-shadow:0 1px 4px black,0 1px 8px black;display:none;white-space:nowrap';
const diamond841=document.createElement('div');diamond841.style.cssText='width:28px;height:28px;margin:0 auto 7px;border:2px solid currentColor;border-radius:6px;background:#101a2bdd;display:grid;place-items:center;font-size:18px;box-shadow:0 0 12px currentColor';
const label841=document.createElement('div');label841.style.cssText='background:#081322e8;border-radius:5px;padding:4px 8px';waypoint841.append(diamond841,label841);document.body.append(waypoint841);
const colors841=['#65eaff','#ffd36b','#ffab65','#a9ff92'];const icons841=['◇','+','▰','◎'];
function update841(){
 const m=mission84;if(!m||!active||inside||underground||photo||ui.hidden){waypoint841.style.display='none';return;}
 camera.updateMatrixWorld();const target=m.target.clone().add(V(0,m.type===2?3:4,0));const local=target.clone().applyMatrix4(camera.matrixWorldInverse);const projected=target.clone().project(camera);const w=window.innerWidth,h=window.innerHeight;const mx=Math.min(110,w*.23),my=Math.min(100,h*.23);let x=projected.x,y=-projected.y;const behind=local.z>=0;const off=behind||Math.abs(x)>1-2*mx/w||Math.abs(y)>1-2*my/h;
 if(off){if(behind){x=local.x;y=-local.y;if(Math.abs(x)+Math.abs(y)<.001)y=1;}if(!Number.isFinite(x)||!Number.isFinite(y)){x=0;y=1;}const scale=Math.max(Math.abs(x)/(1-2*mx/w),Math.abs(y)/(1-2*my/h),.0001);x/=scale;y/=scale;diamond841.textContent=['→','↘','↓','↙','←','↖','↑','↗'][((Math.round(Math.atan2(y,x)/(Math.PI/4))%8)+8)%8];}else diamond841.textContent=icons841[m.type];
 waypoint841.style.display='block';waypoint841.style.left=((x+1)*w/2)+'px';waypoint841.style.top=((y+1)*h/2)+'px';diamond841.style.color=colors841[m.type];label841.textContent=(m.type===3?'CHECKPOINT '+(m.stage+1)+'/4':names84[m.type].toUpperCase())+' · '+Math.round(pos.distanceTo(m.target))+' m';
 marker84.material.color.set(colors841[m.type]);beacon84.material.color.set(colors841[m.type]);
}
const prior841=extraRender;extraRender=function(){prior841();update841();};

// v8.5 character profiles and live model showroom.
const profiles85={
 spiderman:{accel:1,glide:1,shot:.19,spread:1,tuck:0,cool:7,desc:'Balanced traversal · rapid web blasts'},
 venom:{accel:.88,glide:.85,shot:.38,spread:1.12,tuck:.04,cool:9,desc:'Heavy movement · powerful leap'},
 miles:{accel:1.08,glide:1.04,shot:.25,spread:.94,tuck:.06,cool:8,desc:'Agile swinging · camouflage and bioelectric pulse'},
 spiderman2099:{accel:1.06,glide:1.17,shot:.28,spread:.92,tuck:-.025,cool:7,desc:'Fast gliding · aerial surge'},
 gwen:{accel:1.12,glide:1.05,shot:.24,spread:1.08,tuck:.09,cool:6,desc:'Acrobatic movement · quick leap'},
 symbiote:{accel:1.15,glide:.97,shot:.23,spread:1.04,tuck:.025,cool:8,desc:'Accelerated swinging · surge'},
 ironspider:{accel:1.02,glide:1.12,shot:.26,spread:1.03,tuck:.02,cool:8,desc:'Enhanced aerial control · powered ascent'}
};
function profile85(){return profiles85[selected76.id]||profiles85.spiderman;}
const pulseMesh85=new T.Mesh(new T.TorusGeometry(1,.035,8,48),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));pulseMesh85.rotation.x=-Math.PI/2;scene.add(pulseMesh85);pulseMesh85.visible=false;let pulseAt85=-100;
function pulse85(){pulseAt85=time;pulseMesh85.position.copy(pos).add(V(0,1,0));pulseMesh85.material.color.setHex(selected76.color);if(selected76.id==='miles'&&running83){for(const b of bots83)if(b.hp>0&&b.g.position.distanceTo(pos)<12)hit83(b,1);}}
const showroom85=document.createElement('div');showroom85.style.cssText='display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;margin:10px 0';
const preview85=document.createElement('canvas');preview85.style.cssText='width:100%;height:190px;border-radius:10px;background:#081322';const details85=document.createElement('div');details85.style.cssText='font-size:12px;line-height:1.7;align-self:center';showroom85.append(preview85,details85);chooser76.querySelector('#roster76').before(showroom85);
let previewRenderer85=null,previewScene85=null,previewCamera85=null,previewModel85=null,previewId85='',previewBusy85=false,previewFailed85=false;
async function loadPreview85(id){previewBusy85=true;try{if(!previewRenderer85){previewRenderer85=new T.WebGLRenderer({canvas:preview85,alpha:true,antialias:true});previewRenderer85.setPixelRatio(1);previewRenderer85.setSize(220,190,false);previewScene85=new T.Scene();previewCamera85=new T.PerspectiveCamera(34,220/190,.01,30);previewCamera85.position.set(0,1.05,4.4);previewCamera85.lookAt(0,1,0);previewScene85.add(new T.HemisphereLight(0xddeeff,0x445566,2.5));const l=new T.DirectionalLight(0xffffff,3);l.position.set(3,4,4);previewScene85.add(l);}const {GLTFLoader}=await import('three/addons/loaders/GLTFLoader.js');const gltf=await new GLTFLoader().loadAsync(new URL('./'+id+'.glb',import.meta.url).href);const g=gltf.scene;g.updateMatrixWorld(true);const box=new T.Box3().setFromObject(g,true);const size=box.getSize(V());if(!Number.isFinite(size.y)||size.y<.00001)throw Error('Invalid preview bounds');const wrap=new T.Group();wrap.add(g);g.position.sub(box.getCenter(V()));g.position.y+=size.y/2;wrap.scale.setScalar(1.9/size.y);if(previewModel85){previewScene85.remove(previewModel85);previewModel85.traverse(o=>{if(o.isMesh){o.geometry.dispose();for(const m of [].concat(o.material)){for(const v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose();}}});}previewModel85=wrap;previewScene85.add(wrap);previewId85=id;}catch(e){console.warn('Showroom unavailable',e);previewFailed85=true;}finally{previewBusy85=false;}}
const before85=extraRender;extraRender=function(){before85();const age=time-pulseAt85;pulseMesh85.visible=active&&age>=0&&age<.65;if(pulseMesh85.visible){pulseMesh85.scale.setScalar(1+age*12);pulseMesh85.material.opacity=1-age/.65;}if(!active){const p=profile85();details85.textContent=selected76.name+' · '+p.desc+' · Ability cooldown '+p.cool+'s';buttons76.forEach((b,i)=>{b.style.background=roster76[i]===selected76?'#6ce5f8':'#263a50';b.style.color=roster76[i]===selected76?'#102031':'#e5f4ff';});if(!previewBusy85&&!previewFailed85&&previewId85!==selected76.id)loadPreview85(selected76.id);if(previewModel85&&previewRenderer85){previewModel85.rotation.y=performance.now()*.00055;previewRenderer85.render(previewScene85,previewCamera85);}}};
console.info('WEB//RUNNER v8.5 character overhaul');

// Browser-controlled confirmation; never traps the player on the page.
window.addEventListener('beforeunload', e=>{if(active){e.preventDefault();e.returnValue='';}});
window.addEventListener('keydown',e=>{if(active&&(e.ctrlKey||e.metaKey)&&e.code==='KeyW'){e.preventDefault();}},true);

// v8.5.2: sandbox vehicle interaction and non-graphic tumble recovery.
let held852=null,ragUntil852=-1,ragStart852=-1,last852=performance.now(),ragCooldown852=-1;
const vehicleWeb852=new T.Line(new T.BufferGeometry().setFromPoints([V(),V()]),new T.LineBasicMaterial({color:0xeafaff}));vehicleWeb852.frustumCulled=false;vehicleWeb852.visible=false;scene.add(vehicleWeb852);
const hint852=document.createElement('div');hint852.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#081322dd;color:white;padding:8px 14px;border-radius:8px;pointer-events:none;z-index:20;font:13px system-ui';document.body.append(hint852);
// Vehicle bounds in model-local coordinates, including wheels and bumpers.
function bounds854(c){return new T.Box3(V(-1.1,0,-(c.i%7===0?2.68:2.23)),V(1.1,c.i%7===0?2.1:1.65,c.i%7===0?2.68:2.23));}
function distance854(c,origin){c.g.updateWorldMatrix(true,false);return bounds854(c).distanceToPoint(c.g.worldToLocal(origin.clone()));}
function rayCar854(c,r){c.g.updateWorldMatrix(true,false);const inv=c.g.matrixWorld.clone().invert(),local=r.ray.clone().applyMatrix4(inv),bounds=bounds854(c);const point=bounds.containsPoint(local.origin)?local.origin.clone():local.intersectBox(bounds,V());if(!point)return null;c.g.localToWorld(point);return {point,distance:point.distanceTo(r.ray.origin)};}
function pick852(web){const origin=pos.clone().add(V(0,.9,0));let best=null,score=Infinity;const r=new T.Raycaster();if(web)r.setFromCamera(new T.Vector2(),camera);for(const c of city81.vehicles){if(c===held852)continue;const hit=web?rayCar854(c,r):null;const len=web?(hit?.distance??Infinity):distance854(c,origin);if(len>(web?35:5))continue;if(web&&!clear831(r.ray.origin,hit.point))continue;if(len<score){best=c;score=len;}}return best;}

function release852(throwIt){if(!held852)return;const c=held852;c.physics852.mode='loose';c.physics852.age=0;c.physics852.v.copy(vel).multiplyScalar(.35);if(throwIt)c.physics852.v.addScaledVector(camera.getWorldDirection(V()),22).add(V(0,5,0));held852=null;vehicleWeb852.visible=false;}
window.addEventListener('keydown',e=>{if(!active||e.repeat||inside||underground||photo||time<ragUntil852)return;if(!['KeyC','KeyY','KeyF'].includes(e.code)||!e.altKey)return;e.preventDefault();e.stopImmediatePropagation();if(e.code==='KeyF'){if(held852)release852(true);else for(let i=0;i<2;i++)if(webs[i].vehicle853){detachCar853(i,true);release(i);break;}return;}if(held852){release852(false);return;}const web=e.code==='KeyY',c=pick852(web);if(!c){notice6(web?'Aim at a nearby car':'Move closer to a car');return;}for(let i=0;i<2;i++)if(webs[i].vehicle853===c)release(i);c.physics852={mode:web?'web':'hand',v:V(),age:0};held852=c;},true);
function update852(){const now=performance.now(),dt=Math.min(.05,Math.max(0,(now-last852)/1000));last852=now;hint852.hidden=!active||inside||underground||photo||ui.hidden;if(!active||inside||underground){release852(false);return;}const dir=camera.getWorldDirection(V());hint852.textContent=time<ragUntil852?'Recovering…':held852?'Alt+F throw · Alt+C / Alt+Y drop':(pick852(false)?'Alt+C — Lift nearby vehicle':'Aim and shoot web to tether car · Alt+C lift · Alt+F throw');vehicleWeb852.visible=false;
for(const c of city81.vehicles){const p=c.g.position,s=c.physics852;if(s){if(s.mode==='tether'){continue;}if(c===held852){const goal=pos.clone().addScaledVector(dir,s.mode==='web'?5:3).add(V(0,1.5,0));if(!clear831(pos.clone().add(V(0,1,0)),goal)){release852(false);continue;}s.v.copy(goal).sub(p).multiplyScalar(6).clampLength(0,40);p.addScaledVector(s.v,dt);p.y=Math.max(0,p.y);if(s.mode==='web'){vehicleWeb852.visible=true;const a=vehicleWeb852.geometry.attributes.position;a.setXYZ(0,pos.x,pos.y+1.3,pos.z);a.setXYZ(1,p.x,p.y+.8,p.z);a.needsUpdate=true;}}else{s.age+=dt;s.v.y-=15*dt;const next=p.clone().addScaledVector(s.v,dt);if(clear831(p.clone().add(V(0,1,0)),next.clone().add(V(0,1,0))))p.copy(next);else s.v.multiplyScalar(-.25);if(p.y<0){p.y=0;s.v.y=Math.max(0,-s.v.y*.22);s.v.x*=Math.exp(-dt*3);s.v.z*=Math.exp(-dt*3);}c.g.rotation.z=Math.sin(s.age*5)*Math.min(.5,s.v.length()*.02);if(s.age>9||p.distanceTo(pos)>230){delete c.physics852;c.g.rotation.z=0;reset81(c,false);}}continue;}
if(time>=ragCooldown852&&c.speed>4&&pos.y<1.6&&pos.y>=-.1){const local=pos.clone().sub(p).applyAxisAngle(V(0,1,0),-c.g.rotation.y);if(Math.abs(local.x)<1.15&&Math.abs(local.z)<2.7){release852(false);releaseAll();ragStart852=time;ragUntil852=time+2.2;ragCooldown852=time+2.8;vel.set(c.axis?c.dir*8:0,4,c.axis?0:c.dir*8);notice6('Recovering from vehicle collision');}}}
}

const before852=extraRender;extraRender=function(){before852();update852();};

// v8.5.6: independent per-hand vehicle and surface attachments.
const oldRelease853=release, oldAttach853=attach;
function detachCar853(i,throwIt=false){const w=webs[i],c=w.vehicle853;if(!c)return;w.vehicle853=null;if(c.physics852?.mode==='tether'){c.physics852.mode='loose';c.physics852.age=0;if(throwIt)c.physics852.v.addScaledVector(camera.getWorldDirection(V()),22).add(V(0,5,0));}}
release=function(i){detachCar853(i);webs[i].surface853=false;oldRelease853(i);};
attach=function(i=0,auto=false){if(auto){oldAttach853(i,true);return;}release(i);const w=webs[i];scene.updateMatrixWorld(true);ray.setFromCamera(new T.Vector2(),camera);const surface=ray.intersectObjects([...targets,ground75],false)[0];let best=null,dist=surface?.distance??Infinity;for(const c of city81.vehicles){if(c.physics852?.mode==='tether'||c===held852)continue;const hit=rayCar854(c,ray);if(hit&&hit.distance<dist&&hit.distance<110){best={c,hit};dist=hit.distance;}}if(best){const c=best.c;c.physics852={mode:'tether',v:V(c.axis?c.speed*c.dir:0,0,c.axis?0:c.speed*c.dir),age:0};w.vehicle853=c;w.local853=c.g.worldToLocal(best.hit.point.clone());w.shotEnd=best.hit.point.clone();w.carLength853=Math.max(3,pos.clone().add(V(0,1.4,0)).distanceTo(w.shotEnd));w.shotTime=0;return;}oldAttach853(i,false);if(w.anchor&&w.anchor.y<=pos.y+1.0){w.surface853=true;w.shotEnd=w.anchor.clone();w.anchor=null;w.original7=null;}};
const physics853=extraPhysics;extraPhysics=function(dt,...args){physics853(dt,...args);for(let i=0;i<2;i++){const w=webs[i],c=w.vehicle853;if(!c)continue;const s=c.physics852;if(!s||s.mode!=='tether'){release(i);continue;}const p=c.g.position,hand=pos.clone().add(V(0,1.4,0)),delta=hand.clone().sub(p.clone().add(V(0,.8,0))),d=delta.length();if(d>140){release(i);continue;}if(keys.KeyF)w.carLength853=Math.max(3,w.carLength853-dt*10);s.v.y-=15*dt;if(d>w.carLength853&&d>.01){delta.divideScalar(d);const pull=Math.min(26,(d-w.carLength853)*4);s.v.addScaledVector(delta,pull*dt);vel.addScaledVector(delta,-Math.min(2,pull*.06)*dt);}s.v.multiplyScalar(Math.exp(-dt*(p.y<.05?1.8:.35))).clampLength(0,32);const next=p.clone().addScaledVector(s.v,dt);if(clear831(p.clone().add(V(0,1,0)),next.clone().add(V(0,1,0))))p.copy(next);else s.v.multiplyScalar(.15);if(p.y<0){p.y=0;s.v.y=Math.max(0,s.v.y);}c.g.updateMatrixWorld(true);w.shotEnd=c.g.localToWorld(w.local853.clone());}};
// Lightweight woven projectile, no glowing sphere.
const blastMat853=new T.LineBasicMaterial({color:0xf4faff});
const blastPoints853=[];for(let j=0;j<14;j++){let prev=null;for(let k=0;k<=24;k++){const t=k/24*Math.PI*2,a=j*2.399;const p=V(.16*Math.cos(t)*Math.cos(a)-.11*Math.sin(t*2)*Math.sin(a),.16*Math.cos(t)*Math.sin(a)+.11*Math.sin(t*2)*Math.cos(a),.16*Math.sin(t)+.025*Math.sin(t*3+j));if(prev)blastPoints853.push(prev,p);prev=p;}}const blastGeo853=new T.BufferGeometry().setFromPoints(blastPoints853);
const impacts853=[];function impact853(p){const pts=[];for(let i=0;i<8;i++){const a=i*Math.PI/4,b=a+Math.PI/4;pts.push(V(),V(Math.cos(a)*.65,Math.sin(a)*.65,0));for(let r of [.22,.43,.65])pts.push(V(Math.cos(a)*r,Math.sin(a)*r,0),V(Math.cos(b)*r,Math.sin(b)*r,0));}const m=new T.LineSegments(new T.BufferGeometry().setFromPoints(pts),blastMat853);m.position.copy(p);m.quaternion.copy(camera.quaternion);scene.add(m);impacts853.push({m,end:time+.45});}
const render853=extraRender;extraRender=function(){render853();for(let i=impacts853.length-1;i>=0;i--){const x=impacts853[i];if(time>=x.end||!active){x.m.removeFromParent();x.m.geometry.dispose();impacts853.splice(i,1);}}};
console.info('WEB//RUNNER v8.5.6');

// Position-based ragdoll: independent joint particles, rigid torso and limb distance constraints.
let rag855=null;
function begin855(){
 hero.g.updateWorldMatrix(true,true);
 const chains=asset9?[...asset9.arms,...asset9.legs]:null;
 const world=p=>hero.g.localToWorld(p.clone());
 const pts=[],links=[];
 const add=(p,r=.09)=>{let i=pts.length;pts.push({p:p.clone(),old:p.clone().addScaledVector(vel,-1/120),r});return i;};
 const link=(a,b)=>links.push([a,b,pts[a].p.distanceTo(pts[b].p)]);
 const hip=add(world(V(0,.91,0)),.18),chest=add(world(V(0,1.39,0)),.20),side=add(world(V(.25,1.39,0)),.12),head=add(world(V(0,1.72,0)),.18);
 const torso=[hip,chest,side,head], limbs=[];
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)link(torso[i],torso[j]);
 for(let i=0;i<4;i++){const q=binds6[i],chain=chains?.[i];const valid=chain?.every(Boolean);const a=add(valid?chain[0].getWorldPosition(V()):world(q.A)),b=add(valid?chain[1].getWorldPosition(V()):world(q.B)),c=add(valid?chain[2].getWorldPosition(V()):world(q.C));for(const t of torso)link(t,a);link(a,b);link(b,c);limbs.push({a,b,c,chain:valid?chain:null,q});}
 pts[head].old.add(V(.015,0,.02));pts[side].old.add(V(0,.02,.015));
 const basis=()=>{const y=pts[chest].p.clone().sub(pts[hip].p).normalize(),x=pts[side].p.clone().sub(pts[chest].p);x.addScaledVector(y,-x.dot(y)).normalize();const z=x.clone().cross(y).normalize();return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));};
 return {pts,links,limbs,hip,basis,offset:basis().invert().multiply(hero.g.quaternion.clone()),last:performance.now(),acc:0};
}
function collide855(n){const p=n.p;let floor=n.r;for(const b of buildings){if(Math.abs(p.x-b.x)>b.w/2+n.r||Math.abs(p.z-b.z)>b.d/2+n.r)continue;if(n.old.y>=b.h-n.r&&p.y>=b.h-.5){floor=Math.max(floor,b.h+n.r);continue;}if(p.y>b.h+n.r)continue;const dx=b.w/2+n.r-Math.abs(p.x-b.x),dz=b.d/2+n.r-Math.abs(p.z-b.z);if(dx<dz){p.x=b.x+Math.sign(p.x-b.x||1)*(b.w/2+n.r);n.old.x=p.x;}else{p.z=b.z+Math.sign(p.z-b.z||1)*(b.d/2+n.r);n.old.z=p.z;}}if(p.y<floor){p.y=floor;n.old.y=floor;n.old.x=T.MathUtils.lerp(n.old.x,p.x,.28);n.old.z=T.MathUtils.lerp(n.old.z,p.z,.28);}}
function simulate855(r){const h=1/120;for(const n of r.pts){const d=n.p.clone().sub(n.old).multiplyScalar(.992);n.old.copy(n.p);n.p.add(d);n.p.y-=15*h*h;}for(let k=0;k<9;k++){for(const [a,b,len] of r.links){const p=r.pts[a].p,q=r.pts[b].p,d=q.clone().sub(p),l=d.length();if(l>1e-7){d.multiplyScalar((l-len)/l*.5);p.add(d);q.sub(d);}}for(const n of r.pts)collide855(n);}}
const render855=extraRender;extraRender=function(){render855();if(!active||time>=ragUntil852){if(rag855){pos.copy(rag855.pts[rag855.hip].p);pos.y=Math.max(0,pos.y-.91);vel.set(0,0,0);hero.g.rotation.set(0,-yaw,0);rag855=null;}return;}if(!rag855)rag855=begin855();const r=rag855,now=performance.now();r.acc+=Math.min(.05,(now-r.last)/1000);r.last=now;while(r.acc>=1/120){simulate855(r);r.acc-=1/120;}hero.g.quaternion.copy(r.basis().multiply(r.offset));hero.g.position.copy(r.pts[r.hip].p).sub(V(0,.91,0).applyQuaternion(hero.g.quaternion));hero.g.updateWorldMatrix(true,true);for(const l of r.limbs){const mid=r.pts[l.b].p,end=r.pts[l.c].p;if(l.chain){setBoneDirection9(l.chain[0],l.chain[1],mid);setBoneDirection9(l.chain[1],l.chain[2],end);}else{aimBone7(l.q,hero.g.worldToLocal(mid.clone()),hero.g.worldToLocal(end.clone()));}}pos.copy(r.pts[r.hip].p);pos.y=Math.max(0,pos.y-.91);};

// v8.6: fixed, repeatable courses along the street grid, clear of building footprints.
const courses86=[
 {name:'Street Sprint',height:[5,7,9,7,5,8,5],route:[[0,0],[0,-48],[0,-96],[48,-96],[96,-96],[96,-144],[96,-192]],gold:19,silver:29,bronze:45},
 {name:'Skyline Swing',height:[35,48,62,45,58,38,52,30],route:[[0,0],[0,-48],[0,-96],[48,-96],[96,-96],[96,-48],[144,-48],[192,-48]],gold:24,silver:36,bronze:55},
 {name:'Wing Descent',height:[125,112,96,82,68,52,36,20],route:[[0,0],[0,-48],[0,-96],[0,-144],[0,-192],[0,-240],[0,-288],[0,-336]],gold:18,silver:28,bronze:44}
];
let course86=0,run86=null,record86={},last86=performance.now(),result86='',resultUntil86=0;
try{record86=JSON.parse(localStorage.getItem('webrunner.trials86')||'{}')||{};}catch(e){}
const rings86=new T.Group();scene.add(rings86);rings86.visible=false;
const ringGeo86=new T.TorusGeometry(5,.20,8,48);
const ringMats86=[new T.MeshBasicMaterial({color:0x5affdc,transparent:true,opacity:.95}),new T.MeshBasicMaterial({color:0x73bfff,transparent:true,opacity:.28})];
const ringMeshes86=Array.from({length:8},()=>{const m=new T.Mesh(ringGeo86,ringMats86[1]);rings86.add(m);return m;});
const hud86=document.createElement('div');hud86.style.cssText='position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:29;pointer-events:none;background:#081322e8;border:1px solid #55e8cf;border-radius:9px;padding:9px 15px;color:#eaffff;font:600 13px system-ui;text-align:center;white-space:pre-line';document.body.append(hud86);hud86.hidden=true;
const arrow86=document.createElement('div');arrow86.style.cssText='position:fixed;z-index:28;pointer-events:none;transform:translate(-50%,-50%);color:#72ffdb;background:#081322df;border:1px solid #72ffdb;border-radius:6px;padding:5px 9px;font:700 13px system-ui;text-align:center;white-space:nowrap';document.body.append(arrow86);arrow86.hidden=true;
function points86(c){return c.route.map(([x,z],i)=>V(x,c.height[i],z));}
function stop86(){run86=null;rings86.visible=false;arrow86.hidden=true;}
function select86(){stop86();course86=(course86+1)%courses86.length;result86='';}
function start86(){if(inside||underground){notice6('Exit to the city before starting a trial');return;}const c=courses86[course86],pts=points86(c);run86={pts,index:0,elapsed:0,prev:pos.clone(),started:false};result86='';for(let i=0;i<ringMeshes86.length;i++){const m=ringMeshes86[i];m.visible=i<pts.length;if(!m.visible)continue;m.position.copy(pts[i]);const dir=pts[Math.min(i+1,pts.length-1)].clone().sub(pts[Math.max(0,i-1)]);m.quaternion.setFromUnitVectors(V(0,0,1),dir.normalize());} }
function finish86(){const c=courses86[course86],t=run86.elapsed,old=record86[c.name];const medal=t<=c.gold?'GOLD':t<=c.silver?'SILVER':t<=c.bronze?'BRONZE':'FINISHED';const pb=!Number.isFinite(old)||t<old;if(pb){record86[c.name]=t;try{localStorage.setItem('webrunner.trials86',JSON.stringify(record86));}catch(e){}}result86=medal+' · '+t.toFixed(2)+' s'+(pb?' · PERSONAL BEST':'');resultUntil86=performance.now()+10000;stop86();}
function update86(){const now=performance.now(),dt=Math.min(.1,Math.max(0,(now-last86)/1000));last86=now;const show=active&&!photo&&!ui.hidden&&!inside&&!underground;hud86.hidden=!show;arrow86.hidden=true;rings86.visible=show&&!!run86;const c=courses86[course86];if(!show){if(run86)run86.prev.copy(pos);return;}const best=record86[c.name];const base=c.name+' · PB '+(Number.isFinite(best)?best.toFixed(2)+' s':'—')+'\nGold '+c.gold+'s / Silver '+c.silver+'s / Bronze '+c.bronze+'s';if(!run86){hud86.textContent=base+'\n'+(now<resultUntil86?result86+'\n':'')+'Alt+1 select · Alt+2 start';return;}const r=run86;if(r.started)r.elapsed+=dt;let target=r.pts[r.index];const p=pos.clone().add(V(0,1,0)),d=p.clone().sub(r.prev);const u=T.MathUtils.clamp(target.clone().sub(r.prev).dot(d)/Math.max(d.lengthSq(),.00001),0,1);if(d.length()<40&&r.prev.clone().addScaledVector(d,u).distanceTo(target)<=4.8){if(!r.started){r.started=true;r.elapsed=0;}r.index++;if(r.index>=r.pts.length){finish86();return;}target=r.pts[r.index];}r.prev.copy(p);for(let i=0;i<ringMeshes86.length;i++){ringMeshes86[i].visible=i>=r.index&&i<r.pts.length;ringMeshes86[i].material=ringMats86[i===r.index?0:1];}hud86.textContent=base+'\n'+(r.started?r.elapsed.toFixed(2)+' s · Ring '+(r.index+1)+'/'+r.pts.length:'Reach START ring to begin')+'\nAlt+2 restart · Alt+3 cancel';camera.updateMatrixWorld();const local=target.clone().applyMatrix4(camera.matrixWorldInverse),projected=target.clone().project(camera);let x=projected.x,y=-projected.y;if(local.z>=0){x=local.x;y=-local.y;if(Math.abs(x)+Math.abs(y)<.001)y=1;}if(!Number.isFinite(x)||!Number.isFinite(y)){x=0;y=1;}const scale=Math.max(1,Math.abs(x)/.78,Math.abs(y)/.72);arrow86.style.left=((x/scale+1)*innerWidth/2)+'px';arrow86.style.top=((y/scale+1)*innerHeight/2)+'px';arrow86.textContent=(scale>1||local.z>=0?['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(Math.atan2(y,x)/(Math.PI/4))+8)%8]+' ':'')+(r.started?'RING '+(r.index+1):'START')+' · '+Math.round(p.distanceTo(target))+' m';arrow86.hidden=false;}
document.addEventListener('keydown',e=>{if(!active||e.repeat||!e.altKey)return;if(['Digit1','Digit2','Digit3'].includes(e.code)){e.preventDefault();e.stopImmediatePropagation();if(e.code==='Digit1')select86();if(e.code==='Digit2')start86();if(e.code==='Digit3')stop86();}},true);
const prior86=extraRender;extraRender=function(){prior86();update86();};
console.info('WEB//RUNNER v8.6');

// v8.6.1 transportation expansion. All positions use simulation time.
const transit861=new T.Group();scene.add(transit861);
const steel861=new T.MeshStandardMaterial({color:0x9caeb9,metalness:.65,roughness:.35});
const glass861=new T.MeshStandardMaterial({color:0x294e66,metalness:.35,roughness:.2});
const dark861=new T.MeshStandardMaterial({color:0x252d36});
const lamp861=new T.MeshBasicMaterial({color:0xffedb5});
const train861=new T.Group();transit861.add(train861);
for(let i=0;i<4;i++){const z=i*11;box(3.2,.35,10,steel861,0,.2,z,train861);box(3.2,.25,10,steel861,0,3.3,z,train861);for(const x of [-1.53,1.53]){box(.14,.9,10,steel861,x,.8,z,train861);box(.14,.4,10,steel861,x,2.95,z,train861);for(const j of [-4,-2,0,2,4])box(.14,1.7,.25,steel861,x,1.95,z+j,train861);for(const j of [-3,1,3])box(.12,1.1,1.55,glass861,x,2,z+j,train861);box(.48,.55,8,dark861,x*.72,.65,z,train861);}for(const j of [-4.85,4.85])box(3.1,2.8,.18,steel861,0,1.7,z+j,train861);for(const x of [-1,1])for(const j of [-3,3])box(.5,.5,1.1,dark861,x,-.15,z+j,train861);}
for(const x of [-.95,.95])box(.45,.35,.12,lamp861,x,1,-5.02,train861);
// Extended underground corridor, with two station platforms and track rails.
for(const x of [-1.1,1.1])box(.12,.13,650,steel861,x,-19.5,0,transit861);
box(10,.3,650,dark861,0,-20.05,0,transit861);
for(const x of [-5,5])box(.3,5,650,dark861,x,-17.4,0,transit861);
for(const z of [-210,210]){box(3,.45,55,steel861,3.3,-19.4,z,transit861);for(let j=-24;j<=24;j+=8)box(.3,3,.3,steel861,4.6,-17.7,z+j,transit861);}
const tail861=box(.12,2.5,.22,steel861,.35,.45,6.3,heli);box(2.8,1.1,1.5,glass861,0,.25,-2.1,heli);for(const x of [-1.3,1.3]){box(.15,.15,5,steel861,x,-1.5,0,heli);box(.15,.8,.15,steel861,x,-1.15,1,heli);}
const rotorCross861=box(.35,.12,10,trim,0,0,0,rotor); // second blade follows main rotor
const moving861=[{g:train,kind:'train',bounds:new T.Box3(V(-1.6,.2,-5),V(1.6,3.3,38))},{g:heli,kind:'heli',bounds:new T.Box3(V(-1.6,-1.5,-2.8),V(1.6,1.2,2.8))},{g:train861,kind:'subway',bounds:new T.Box3(V(-1.6,0,-5),V(1.6,3.4,38))}];
function rail861(t){const p=((t%84)+84)%84; if(p<7)return -210;if(p<42)return -210+(p-7)*12;if(p<49)return 210;return 210-(p-49)*12;}
function move861(){train.position.set(0,8.5,rail861(time));train861.position.set(0,-19.5,rail861(time));heli.position.set(Math.sin(time*.12)*150,Math.max(145,...buildings.filter(b=>Math.hypot(b.x-Math.sin(time*.12)*150,b.z-Math.cos(time*.12)*150)<30).map(b=>b.h+15)),Math.cos(time*.12)*150);heli.rotation.y=time*.12;rotor.rotation.y=time*22;tail861.rotation.x=time*30;for(const m of moving861)m.g.updateWorldMatrix(true,false);}
const release861=release;release=function(i){webs[i].transit861=null;release861(i);};
const attach861=attach;attach=function(i=0,auto=false){if(auto)return attach861(i,true);move861();ray.setFromCamera(new T.Vector2(),camera);let best=null;const surface=ray.intersectObjects([...targets,ground75],false)[0];let dist=surface?.distance??Infinity;for(const m of moving861){if(m.kind==='subway'&&!underground)continue;const local=ray.ray.clone().applyMatrix4(m.g.matrixWorld.clone().invert());const p=local.intersectBox(m.bounds,V());if(!p)continue;const world=m.g.localToWorld(p.clone()),d=world.distanceTo(ray.ray.origin);if(d<dist){dist=d;best={m,p,world};}}if(!best)return attach861(i,false);release(i);const w=webs[i];w.transit861=best;w.anchor=best.world.clone();w.shotEnd=w.anchor.clone();w.length=Math.max(3,pos.clone().add(V(0,1.4,0)).distanceTo(w.anchor));w.shotTime=0;};
let ride861=null;const transitHud861=document.createElement('div');transitHud861.style.cssText='position:fixed;left:12px;bottom:110px;z-index:20;color:#dffaff;background:#081322dd;padding:7px 10px;border-radius:6px;font:12px system-ui;pointer-events:none';document.body.append(transitHud861);
window.addEventListener('keydown',e=>{if(!active||e.repeat||!e.altKey||e.code!=='KeyJ')return;e.preventDefault();e.stopImmediatePropagation();releaseAll();if(ride861){const m=ride861;ride861=null;pos.copy(m.g.position).add(V(4,m.kind==='subway'?0:4,0));if(m.kind==='subway'){underground=false;pos.set(5,0,m.g.position.z);}vel.set(0,0,0);return;}if(inside)return;move861();let best=null,dist=12;for(const m of moving861){if(m.kind==='subway'&&!underground)continue;const d=m.bounds.distanceToPoint(m.g.worldToLocal(pos.clone()));if(d<dist){dist=d;best=m;}}if(!best){notice6('Move near a train or helicopter');return;}ride861=best;subway6=false;},true);
const phys861=extraPhysics;extraPhysics=function(dt,...args){phys861(dt,...args);if(ride861){pos.copy(ride861.g.position).add(V(0,ride861.kind==='subway'?.45:ride861.kind==='heli'?1.25:3.35,2));vel.set(0,0,0);ground=true;}};
const render861=extraRender;extraRender=function(){render861();move861();for(const w of webs){if(w.transit861&&w.anchor){w.anchor.copy(w.transit861.m.g.localToWorld(w.transit861.p.clone()));w.shotEnd.copy(w.anchor);}}transitHud861.hidden=!active||photo||ui.hidden;transitHud861.textContent=ride861?'Alt+J — Leave transport':'Alt+J — Board nearby transport · F7 underground';};
console.info('WEB//RUNNER v8.6.1 transportation');
