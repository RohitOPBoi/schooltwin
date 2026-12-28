// A connected paper set. All measurements are illustration coordinates.
import * as T from './vendor/three.module.min.js';

const navy=0x233759, white=0xfff9df, yellow=0xffbf30, red=0xf05432, sky=0x80ccec,
  teal=0x238471, leaf=0x7fbf49, wood=0xad5837, blue=0x2863c9, gold=0xf39e36;
const cube=new T.BoxGeometry(), round=new T.SphereGeometry(1,16,12),
  tube=new T.CylinderGeometry(1,1,1,24), poly=new T.DodecahedronGeometry(),
  cone=new T.ConeGeometry(1,1,6), dot=new T.CircleGeometry(1,32);
const paint = new Map();
function group(parent,x=0,y=0,z=0){
  const g = new T.Group();
  parent.add(g); g.position.set(x,y,z); return g;
}
function mesh(parent,geo,c,x,y,z,w,h,d){
  if(!paint.has(c)) paint.set(c,new T.MeshLambertMaterial({color:c,side:T.DoubleSide}));
  const m=new T.Mesh(geo,paint.get(c));
  m.position.set(x,y,z); m.scale.set(w,h,d); parent.add(m); return m;
}
const box=(p,c,x,y,z,w,h,d)=>mesh(p,cube,c,x,y,z,w,h,d);
const oval=(p,c,x,y,z,w,h=w,d=w)=>mesh(p,round,c,x,y,z,w,h,d);
const disc=(p,c,x,y,z,r,h)=>mesh(p,tube,c,x,y,z,r,h,r);
function rod(p,c,a,b,r){
  const v=new T.Vector3(...b).sub(new T.Vector3(...a));
  const m=disc(p,c,...a,r,v.length());
  m.position.addScaledVector(v,.5);
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());
  return m;
}
const shade=new T.MeshBasicMaterial({color:0x663619,transparent:true,opacity:.16,depthWrite:false});
function shadow(p,x,z,w,d,y=.025){
  const m=new T.Mesh(dot,shade);m.position.set(x,y,z);m.rotation.x=-Math.PI/2;m.scale.set(w,d,1);p.add(m);return m;
}
function sign(p,words,x,y,z,w,h,c,font='Title'){
  const a=document.createElement('canvas');
  a.width=768; a.height=Math.ceil(768*h/w);
  const ctx=a.getContext('2d');
  ctx.font=(a.height*.93)+'px '+font+',sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillStyle=c;ctx.fillText(words,384,a.height*.54,740);
  const map=new T.CanvasTexture(a);map.colorSpace=T.SRGBColorSpace;
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
  m.position.set(x,y,z);p.add(m);
}
function clock(p,x,y,z,r){
  const g=group(p,x,y,z);g.scale.setScalar(r);
  disc(g,navy,0,0,0,1,.15).rotation.x=Math.PI/2;
  disc(g,white,0,0,.09,.89,.09).rotation.x=Math.PI/2;
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    box(g,navy,.75*Math.sin(a),.75*Math.cos(a),.145,.048,.12,.025).rotation.z=-a;
  }
  rod(g,navy,[0,0,.18],[-.44,-.11,.18],.065);
  rod(g,navy,[0,0,.19],[-.66,0,.19],.04);
  oval(g,red,0,0,.22,.085);
}
function plant(p,x,z,s=1){
  const g=group(p,x,0,z);g.scale.setScalar(s);
  shadow(g,0,0,.62,.47);
  disc(g,0xd96a40,0,.31,0,.39,.6);disc(g,gold,0,.58,0,.445,.13);
  for(let i=0;i<9;i++){
    const sprig=group(g,0,.6,0);sprig.rotation.y=i*2.4;
    sprig.rotation.z=.26+(i%3)*.39;
    mesh(sprig,poly,[teal,leaf,0x51a969][i%3],0,.56,0,.19,.78,.1);
  }
}
function tree(p,x,z,s,c){
  const g=group(p,x,0,z);g.scale.setScalar(s);
  shadow(g,.15,0,1.42,.75);
  disc(g,wood,0,1.34,0,.19,2.7);
  mesh(g,poly,c,0,3.5,0,1.53,2.36,1.44).rotation.y=x;
  mesh(g,poly,c,-.8,2.8,.47,.95,1.45,1);
  rod(g,wood,[0,1.4,.12],[-.61,2.67,1.44],.09);
}
function pupil(p,x,z,s,angle,shirt,skin,buns=false){
  const g=group(p,x,0,z);g.scale.setScalar(s);g.rotation.y=angle;
  shadow(g,0,0,.46,.27);
  const body=group(g,0,.7,0),hair=0x382537;
  mesh(body,new T.CylinderGeometry(.2,.31,.57,9),shirt,0,.33,0,1,1,1);
  oval(body,hair,0,1.01,-.07,.42,.43,.4);
  oval(body,skin,0,.94,.05,.38,.39,.39);
  oval(body,hair,-.07,1.22,.17,.39,.17,.25).rotation.z=.24;
  const joints=[];
  for(const side of [-1,1]){
    oval(body,skin,.372*side,.92,.04,.08,.09,.07);
    oval(body,navy,.15*side,.98,.411,.033,.049,.029);
    oval(body,0xf9815c,.215*side,.886,.373,.067,.028,.024);
    if(buns) oval(body,hair,side*.36,1.22,-.15,.19);
    const leg=group(body,side*.145,0,0);
    disc(leg,skin,0,-.31,0,.082,.49);
    disc(leg,navy,0,-.085,0,.134,.25);
    disc(leg,white,0,-.49,0,.09,.18);
    oval(leg,navy,0,-.59,.056,.115,.1,.18);
    const arm=group(body,side*.235,.48,0);
    arm.rotation.z=side*.52;
    disc(arm,skin,0,-.27,0,.077,.48);
    disc(arm,shirt,0,-.095,0,.113,.22);
    oval(arm,skin,0,-.5,0,.088);
    joints.push({side,leg,arm});
  }
  const smile=new T.Mesh(new T.TorusGeometry(.078,.012,5,12,Math.PI),paint.get(navy));
  smile.position.set(0,.876,.432);smile.rotation.z=Math.PI;body.add(smile);
  g.traverse(m=>m.userData.mobile=true);
  return time=>{
    const beat=Math.sin(time*5+x);
    body.position.y=.7+.085*beat*beat;
    body.rotation.z=.05*beat;
    for(const j of joints){
      j.leg.rotation.x=j.side*beat*.62;
      j.arm.rotation.x=-j.side*beat*.82-.34;
    }
  };
}
function school(p){
  const facade=group(p,0,0,0);
  for(const side of [-1,1]){
    const x=side*6.18;
    box(facade,0xffc552,x,2.85,-2.7,6.42,5.7,5.4);
    box(facade,white,x,2.97,.04,6.6,.21,.28);
    box(facade,wood,x,.27,.04,6.58,.5,.24);
    box(facade,red,x,5.96,-1.05,6.91,.32,3.35).rotation.x=.32;
    box(facade,0xcd432e,x,5.4,-.54,6.96,.26,.29);
    for(let j=-1;j<=1;j++) for(const y of [1.72,4.26]){
      const a=x+j*1.88;
      box(facade,white,a,y,.09,1.5,1.91,.17);
      box(facade,0x4589bc,a,y,.19,1.29,1.66,.08);
      box(facade,sky,a,y+.52,.24,1.26,.57,.02);
      box(facade,white,a,y,.26,.085,1.73,.07);
      box(facade,white,a,y+.17,.26,1.32,.095,.07);
      box(facade,white,a,y-.96,.22,1.65,.14,.37);
    }
    box(facade,0xffe6a6,side*2.4,2,.04,1.35,4,1.6);
    box(facade,white,side*1.78,2,.87,.2,4,.28);
    box(facade,red,side*1.67,8.12,-1.24,4.18,.31,5.1).rotation.z=-side*.53;
  }
  box(facade,0xffe6a6,0,5.58,0,6.15,3.18,1.69);
  const roof=new T.Shape();roof.moveTo(-3.12,7.1);roof.lineTo(0,9.01);roof.lineTo(3.12,7.1);
  mesh(facade,new T.ExtrudeGeometry(roof,{depth:1.3,bevelEnabled:false}),0xffe6a6,0,0,-.45,1,1,1);
  clock(facade,0,6.69,.99,1.04);
  box(facade,blue,0,4.88,1,5.01,.98,.3);
  sign(facade,'S C H O O L',0,4.89,1.16,4.43,.8,'#fffbea');
  box(facade,red,0,4.13,1.14,5.13,.22,1.3);
  disc(facade,navy,0,10,-.1,.055,2.3);
  mesh(facade,cone,red,.86,10.68,-.1,.53,1.73,.13).rotation.z=-Math.PI/2;
  for(const side of [-1,1]) plant(facade,side*2.64,1.53,.9);
}
function yard(scene,motion){
  const p=group(scene);
  // Extend the grounds past the camera so the horizon stays continuous.
  box(p,0xb4dc71,0,-.18,0,128,.34,108);
  for(let i=-9;i<=9;i++){
    const x=i*4.1;
    mesh(p,poly,i%2?0x76bd95:0x98cd81,x,-1,-18-Math.cos(i)*3,6,5+Math.sin(i),6);
    if(Math.abs(i)>2)tree(p,x,-5.7,1+.34*Math.sin(i*4),i%2?leaf:teal);
  }
  for(const x of [-22,-17,15,19]){
    tree(p,x,5.2,1.18,teal);
    tree(p,x+1.8,10,.87,leaf);
  }
  for(let i=0;i<22;i++){
    const x=(i%2?-1:1)*(6+i*.45),z=11+Math.sin(i*14)*2.6;
    mesh(p,poly,i%2?0x78b93c:0x379259,x,.2,z,1.6,.76,1.35);
  }
  disc(p,0xf4c376,0,-.05,8.1,1,.12).scale.set(10.6,.12,5.99);
  const ring=new T.RingGeometry(.978,1,80);
  for(const [w,d] of [[9.7,5.2],[3.1,2.32]]){
    mesh(p,ring,white,0,.019,8.1,w,d,1).rotation.x=-Math.PI/2;
  }
  box(p,white,0,.017,8.1,.115,.015,10.35);
  school(p);
  [[-10.6,1,1.27,leaf],[-9.9,5,.82,teal],[10.68,-.5,1.41,teal],[10.9,4,1.08,leaf],[9.3,8,.7,teal],[-8,9,.56,leaf]].forEach(t=>tree(p,...t));
  for(let i=0;i<33;i++){
    const a=i*2.399, x=12.18*Math.cos(a),z=4.2+9.9*Math.sin(a);
    if(z<1)continue;
    for(const j of [-1,1]) mesh(p,cone,0x5e9f43,x+j*.11,.16,z,.092,.42,.08).rotation.z=-j*.47;
    if(i%2) oval(p,white,x,.32,z,.115);
  }
  const slide=group(p,-6,0,6);
  slide.rotation.y=-.73;
  box(slide,gold,0,2.04,0,1.49,.16,1.5);
  for(const i of [-1,1]){
    rod(slide,blue,[i*.64,0,-1.91],[i*.64,2.73,-.35],.074);
    rod(slide,blue,[i*.64,0,.5],[i*.64,2.74,.5],.077);
    rod(slide,blue,[i*.64,2.73,-.35],[i*.64,2.74,.5],.077);
    rod(slide,red,[i*.66,2.22,.58],[i*.66,.3,3.45],.128);
  }
  for(let j=1;j<6;j++)box(slide,gold,0,.35*j,-1.91+.2*j,1.32,.11,.16);
  box(slide,0xff7840,0,1.09,2,1.38,.16,3.45).rotation.x=.583;
  box(slide,red,0,.16,3.7,1.4,.15,.75);
  const ball=group(p,0,0,10.7);
  oval(ball,white,0,0,0,.454);
  for(const [x,y,z] of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){
    mesh(ball,poly,navy,x*.371,y*.371,z*.371,.185,.185,.185);
  }
  ball.traverse(m=>m.userData.mobile=true);
  const sh=shadow(p,0,10.7,.47,.32);
  motion.push(pupil(p,-2.17,10.41,1.53,1.07,blue,0xba6c41,true),
    pupil(p,3.52,10.71,1.6,-1.07,red,0xe49557),pupil(p,5.17,6.22,1.27,-.64,white,0xb76543,true),
    t=>{ball.position.x=sh.position.x=0.65+1.78*Math.sin(t*1.85);
      ball.position.y=.485+1.22*Math.cos(t*1.85)**2;ball.rotation.z=-ball.position.x*1.4;});
  for(const [x,y,z,s] of [[-10,8,-1,1.2],[3.35,8.25,-2,.69],[-18,10,-4,1.6],[15,8,-6,1.3],[-7,11,-15,1.85]]){
    oval(p,white,x,y,z,2*s,.44*s,.58*s);
    oval(p,white,x-.3,y+.34*s,z,1.1*s,.85*s,.65*s);
  }
  const sun=group(p,5.93,9.01,-1);
  oval(sun,yellow,0,0,0,1.27,1.27,.38);
  for(let i=0;i<12;i++){
    const ray=group(sun);ray.rotation.z=i*Math.PI/6;
    box(ray,yellow,0,1.83,0,.112,.54,.112);
  }
  return p;
}


// Back wall with a real opening into the next space.
function room(p,w,len,h,door,trim){
  const wall=0xffe3ae;
  box(p,0xeeb570,0,-.08,-len/2,w,.16,len);
  box(p,white,0,h+.07,-len/2,w,.14,len);
  for(let z=-1;z>-len;z--) box(p,0xdb995a,0,.003,z,w,.005,.021);
  for(const s of [-1,1]){
    box(p,wall,s*w/2,h/2,-len/2,.18,h,len);
    box(p,trim,s*(w/2-.09),.62,-len/2,.1,1.24,len);
    box(p,white,s*(w/2-.13),1.27,-len/2,.1,.1,len);
    if(door!=null){
      const half=(w/2-s*door-1.29)/2;
      box(p,wall,s*(w/2-half),1.93,-len,half*2,3.86,.16);
      box(p,trim,door+s*1.31,1.94,-len+.11,.18,3.88,.28);
    }
  }
  if(door!=null){
    box(p,wall,0,(h+3.86)/2,-len,w,h-3.86,.16);
    box(p,trim,door,3.88,-len+.11,2.8,.19,.28);
  }else box(p,wall,0,h/2,-len,w,h,.19);
  for(let z=-2;z>-len;z-=4){
    box(p,0xbd9160,0,h-.1,z,2.56,.15,.79);
    box(p,0xfffdf3,0,h-.2,z,2.42,.11,.66);
  }
}
function windowPane(p,x,y,z,s){
  const g=group(p,x,y,z);g.rotation.y=x>0?-Math.PI/2:Math.PI/2;
  g.scale.setScalar(s);
  box(g,white,0,0,0,2.75,2.64,.2);
  box(g,sky,0,0,.108,2.5,2.4,.04);
  oval(g,0xfff6dc,.42,.46,.14,.58,.15,.02);
  oval(g,0xfff6dc,.27,.58,.14,.26,.17,.02);
  for(let i=0;i<5;i++) oval(g,i%2?leaf:teal,i*.43-.88,-.94,.15,.36,.3+.15*Math.sin(i),.02);
  box(g,white,0,0,.18,.09,2.5,.09);
  box(g,white,0,.19,.18,2.55,.09,.09);
  box(g,wood,0,-1.3,0,2.9,.16,.69);
}
function books(g,x,y,z,s=1){
  const pile=group(g,x,y,z);pile.scale.setScalar(s);
  [blue,red,yellow].forEach((c,i)=>{
    const b=group(pile,0,.088+i*.18,0);b.rotation.y=i*.17;
    box(b,c,0,0,0,1.24,.18,.85);
    box(b,white,.04,0,.025,1.18,.116,.83);
  });
}
function notebook(p,x,y,z,s){
  const g=group(p,x,y,z);g.scale.setScalar(s);g.rotation.y=.1;
  box(g,blue,0,0,0,1.69,.05,1.12);
  for(const side of [-1,1]){
    box(g,white,.4*side,.041,0,.78,.06,1.05);
    for(let j=0;j<7;j++) box(g,sky,.4*side,.074,-.31+.103*j,.66,.005,.012);
  }
  rod(g,yellow,[.81,.109,.4],[1.18,.109,-.44],.057);
  rod(g,red,[1.18,.109,-.44],[1.22,.109,-.53],.057);
}
function desk(p,x,z){
  const g=group(p,x,0,z);
  shadow(g,0,0,1.41,.85);
  box(g,wood,0,1.08,0,2.35,.15,1.22);
  box(g,0xffc26a,0,1.16,0,2.36,.065,1.24);
  for(const a of [-1,1])for(const b of [-1,1])box(g,navy,a,.54,b*.46,.082,1.08,.082);
  box(g,blue,0,.62,.84,1,.13,.88);
  box(g,blue,0,1.12,1.2,1,.49,.12);
  for(const a of [-1,1])box(g,navy,a*.41,.55,1.18,.084,1.1,.084);
  notebook(g,-.2,1.215,0,.73);
}
function interiors(scene,motion){
  const c=group(scene);
  room(c,12,12,5.65,3.64,0x408a87);
  for(const x of [-3.42,0,3.42])for(const z of [-6,-9])desk(c,x,z);
  books(c,-2.8,1.2,-5.8,.63);
  for(const z of [-3.1,-6.4,-9.7]) windowPane(c,-5.86,2.96,z,1.09);
  box(c,wood,-1.27,2.96,-11.77,6.7,3.19,.16);
  box(c,0x185d51,-1.27,2.96,-11.66,6.47,2.93,.11);
  sign(c,'a² + b² = c²',-.36,3.11,-11.58,3.63,1.03,'#fffcd2','Scrawl');
  const tri=[[-4,2.21,-11.57],[-4,3.63,-11.57],[-2.37,2.21,-11.57]];
  tri.forEach((a,i)=>rod(c,white,a,tri[(i+1)%3],.023));
  box(c,wood,-1.27,1.37,-11.61,6.83,.14,.51);
  box(c,white,.26,1.49,-11.49,.34,.08,.08);
  clock(c,3.62,4.79,-11.81,.61);
  plant(c,-5.12,-10.62,1.3);
  const hall=group(scene,3.64,0,-12);
  room(hall,6.5,16,4.85,0,blue);
  for(let j=0;j<4;j++){
    const z=-2.2-3.67*j;
    windowPane(hall,3.1,2.69,z,1.06);
    for(let k=0;k<3;k++){
      const locker=group(hall,-2.72,0,z+k*.96-.96);
      locker.rotation.y=Math.PI/2;
      box(locker,navy,0,1.53,0,.97,3.06,.83);
      box(locker,[blue,0x4489bf,teal][j%3],0,1.56,.43,.918,2.94,.08);
      for(let l=0;l<3;l++)box(locker,navy,0,2.43+.114*l,.5,.46,.046,.046);
      box(locker,white,.29,1.42,.51,.1,.32,.09);
      box(locker,yellow,0,2.09,.5,.32,.14,.018);
    }
    box(hall,0xffda8f,0,.012,z,3.56,.01,1.78);
  }
  for(const x of [-1.45,1.45])box(hall,red,x,.025,-8,.057,.01,15.95);
  motion.push(pupil(hall,1.99,-8.3,1.1,-.81,red,0xcd7645,true),pupil(hall,-1.51,-11,1.08,.43,white,0xb96741));
  plant(hall,2.34,-14.74,1.24);
  sign(hall,'Principal',0,4.39,-15.88,2.74,.72,'#203352');
  const office=group(scene,3.64,0,-28);
  room(office,10,10,5.3,null,teal);
  for(const z of [-3,-6,-8.6])windowPane(office,-4.84,2.77,z,.87);
  box(office,wood,0,.78,-6.41,4.86,1.56,1.91);
  box(office,0xffbf6b,0,1.62,-6.41,5.26,.2,2.28);
  box(office,0xc27947,0,.84,-5.42,4.31,1.14,.085);
  box(office,navy,0,.94,-5.34,2.81,.63,.1);
  sign(office,'Principal',0,.945,-5.274,2.27,.49,'#ffe495');
  notebook(office,0,1.76,-6.24,1.36);
  books(office,-1.75,1.72,-6.5,.94);
  disc(office,0x203659,1.91,2,-6.62,.25,.52);
  for(let i=0;i<4;i++)rod(office,[red,leaf,yellow,blue][i],[1.91,2.12,-6.61],[1.62+i*.19,2.69+i%2*.14,-6.61],.044);
  box(office,navy,0,2.01,-8.03,1.92,2.24,.39);
  box(office,0x3b6287,0,2.11,-7.84,1.61,1.84,.24);
  plant(office,-3.73,-7.3,1.84);
  clock(office,-2.74,3.75,-9.77,.76);
  box(office,wood,2.96,2.13,-9.18,3.06,4.26,1.12);
  for(let j=0;j<4;j++) {
    box(office,0x783f31,2.96,.61+j,-8.6,2.79,.9,.06);
    for(let k=0;k<10;k++){
      const h=.44+.38*Math.abs(Math.sin(k*4+j));
      box(office,[gold,teal,red,blue,white][(k+j*2)%5],1.79+.26*k,.17+j+h/2,-8.45,.21,h,.35);
    }
  }
  return {c,hall,office};
}
function origami(scene){
  const g=group(scene);
  const nose=[0,0,-1.45], keel=[0,-.41,.81];
  function face(c,a,b,d){
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...d],3));
    geo.computeVertexNormals();
    const m=new T.Mesh(geo,new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));g.add(m);
  }
  for(const side of [-1,1]){
    const root=[side*.13,.04,.79],tip=[side*1.18,.21,1.02],crease=[side*.75,.15,.94];
    face(side>0?0x3875ea:0x6aa9ff,nose,root,crease);
    face(side>0?0x2049c0:0x396ee5,nose,crease,tip);
    face(0x173682,nose,root,keel);
    face(0x265dbd,root,keel,[0,-.06,.44]);
  }
  return g;
}

// Camera position, downward tilt, yaw, lens, then the glider's screen offset,
// depth, heading and bank. Matching the openings keeps both paths reversible.
const keys=[
 [0,  4,5.8,24.6, .09,.157,43,  -.30,.56,6.6, 1.02,-.34],
 [.16, 2.25,4.7,20,.15,.124,46, -.28,.24,5.2, .66,.2],
 [.32, -.8,2.83,15,.079,-.03,52, .1,.04,4.7, -.21,.37],
 [.49, -.38,2.22,8.6,.002,-.055,55, .07,.06,4.4, .08,-.18],
 [.66, 0,2.44,3,.01,0,57, 0,.02,3.67, .02,0],
 [.81, 0,2.54,.04,.04,.006,59, -.12,.02,3.47, -.27,.28],
 [1, -.54,2.64,-2.16,.083,-.069,57, -.1,-.35,3.53, .65,-.17],
 [1.28,.82,2.65,-4.7,.04,-.35,58, .12,.04,3.8, .36,-.34],
 [1.53,3.08,2.51,-8.25,.06,-.19,57, -.03,.01,3.69, -.21,.34],
 [1.76,3.7,2.23,-11.4,.01,0,61, -.16,.05,3.46, -.11,.19],
 [2,3.68,2.19,-14.33,.025,0,60, -.02,-.18,3.61, .52,-.24],
 [2.3,3.16,1.94,-18.2,-.025,-.1,56, .09,.02,3.65, .17,-.35],
 [2.56,3.94,2.42,-22.7,.028,.051,58, .03,-.04,3.71, -.19,.29],
 [2.78,3.64,2.4,-27,.016,0,62, 0,.19,3.63, .16,-.22],
 [3,3.64,2.97,-29.68,.14,0,54, 0,-.16,4.52, .57,0]
];
function track(t){
  let i=0;
  while(i<keys.length-2 && t>keys[i+1][0])i++;
  const a=keys[Math.max(0,i-1)],b=keys[i],c=keys[i+1],d=keys[Math.min(keys.length-1,i+2)];
  const u=(t-b[0])/(c[0]-b[0]),v=1-u;
  return b.map((n,k)=>n+u*u*(3-2*u)*(c[k]-n)+.5*u*v*(v*(c[k]-a[k])-u*(d[k]-b[k])));
}
// Batch rigid parts of a room by geometry, leaving moving limbs independent.
function batch(g){
  g.updateWorldMatrix(true,true);
  const local=g.matrixWorld.clone().invert(),batches=new Map();
  g.traverse(m=>{
    if(!m.isMesh || m.material.transparent || m.userData.mobile) return;
    if(!batches.has(m.geometry)) batches.set(m.geometry,[]);
    batches.get(m.geometry).push(m);
  });
  for(const [shape,parts] of batches){
    if(parts.length<4)continue;
    const pack=new T.InstancedMesh(shape,new T.MeshLambertMaterial({side:T.DoubleSide}),parts.length);
    parts.forEach((m,i)=>{
      pack.setMatrixAt(i,new T.Matrix4().multiplyMatrices(local,m.matrixWorld));
      pack.setColorAt(i,m.material.color);m.removeFromParent();
    });
    if(g.name==='garden'){
      pack.castShadow=shape!==tube;
      pack.receiveShadow=shape===tube;
    }
    g.add(pack);
  }
}

export function createFlight(host){
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(45,1,.06,95);
  const sun=new T.DirectionalLight(0xffefd7,2.12);
  sun.position.set(-6,11,8);
  scene.add(new T.HemisphereLight(0xfff8f1,0xffdec4,1.95),sun);
  const moving=[];
  const garden=yard(scene,moving),{c,hall,office}=interiors(scene,moving);
  // The landscape is stationary, so a single depth pass gives us paper shadows.
  garden.name='garden';
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.needsUpdate=true;
  sun.position.set(-14,25,14);
  sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:.5,far:63});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias=.045;
  for(const space of [garden,c,hall,office])batch(space);
  const plane=origami(scene);
  const touchdown=shadow(office,0,-6.28,.61,.45,1.87);
  const slipstream=group(plane);
  for(const side of [-1,1])for(let i=0;i<4;i++){
    const streak=box(slipstream,0xe0f3ff,side*(1.07+i*.04),.18,1.26+i*.31,.026,.026,.18);
    streak.rotation.y=side*.115;
  }
  const canvas=renderer.domElement;
  canvas.setAttribute('aria-hidden','true');
  host.appendChild(canvas);
  let portrait=false;
  function resize(){
    const w=host.clientWidth,h=host.clientHeight;
    if(!w||!h)return;
    camera.aspect=w/h;portrait=w<=800 || w/h<.8;
    renderer.setSize(w,h,false);
  }
  resize();
  return {resize,draw(t,seconds,steer,framing,lookX,lookY){
    const [,x,y,z,tilt,yaw,fov,u,v,depth,heading,roll]=track(t);
    const indoor=T.MathUtils.smoothstep(t,.12,.57);
    const idle=1-T.MathUtils.smoothstep(t,2.84,3);
    garden.visible=z>-1; c.visible=z>-12.4;hall.visible=z>-28.2;office.visible=z<-5;
    camera.position.set(x+lookX*.24,y+lookY*.11,z);
    camera.rotation.set(-tilt-lookY*.026,yaw+lookX*.04,0,'YXZ');
    const aspect=camera.aspect;
    const wide=T.MathUtils.clamp((aspect-1.35)/.65,0,1);
    camera.fov=fov+ (portrait ? Math.min(47,26/aspect)*(1-indoor)+indoor*18 : -wide*3*(1-indoor));
    camera.updateProjectionMatrix();
    // Shift the optical centre for the printed copy. Keep the doors centred
    // while flying, without rotating the camera away from the flight path.
    camera.projectionMatrix.elements[8]=portrait?0:-.34*framing;
    camera.projectionMatrix.elements[9]=portrait?.37*framing:0;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    // Keep the glider at the same world height above the desks on narrower screens.
    const h=depth*Math.tan(T.MathUtils.lerp(camera.fov,fov,indoor)*Math.PI/360);
    const sway=idle*Math.sin(seconds*2.3);
    const aim=steer*idle;
    plane.position.set(u*h*Math.min(1.47,aspect)+aim*.46,v*h+.061*sway,-depth).applyQuaternion(camera.quaternion).add(camera.position);
    const launch=1-T.MathUtils.smoothstep(t,0,.27);
    const pitch=.31*launch-.31*(1-launch)*idle+.048*sway;
    plane.rotation.set(pitch,yaw-heading,roll-.18*launch+.04*sway-aim*.35,'YXZ');
    slipstream.visible=Math.abs(t-Math.round(t))>.065;
    touchdown.visible=t>2.95;
    plane.scale.setScalar(.455+.088*(1-indoor));
    for(const animate of moving) animate(seconds);
    renderer.render(scene,camera);
    return indoor;
  }};
}
