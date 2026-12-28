// Folded paper scenery for the tour. The drawing never reads or writes player state.
const schoolPaper = (() => {
  const repeat = (count, draw) => Array.from({length:count}, (_, i) => draw(i)).join('');
  const group = (x,y,scale,body,angle=0) => '<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+scale+')">'+body+'</g>';
  const ink = '#253852', sky = '#72bae0', red = '#ed593e', blue = '#255ac2', gold = '#ffbc29', pine = '#147664';
  const path = (d,fill,cls='') => `<path class="${cls}" d="${d}" fill="${fill}"/>`;
  const line = (d,color=ink,w=3) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rect = (x,y,w,h,c,r=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const oval = (x,y,w,h,c) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`;
  const card = body => '<g class="cut">'+body+'</g>';
  const plane = path('M0 17L103 0 37 55 30 31Z','#659ce9')+path('M30 31L103 0 40 38 37 55Z','#173984')+path('M40 38L103 0 67 64Z','#275cc9');
  const logo = `<svg viewBox="-3 -3 112 74" width="45" aria-hidden="true">${plane}</svg>`;
  function tree(x,y,s,leaf='#69ac51',fold='#38915c'){
    return group(x,y,s,card(path('M0 -212L53 -137 68 -66 30 -28 -24 -32 -60 -63 -46 -139Z',leaf)+path('M0 -212L53 -137 68 -66 30 -28 1 -34Z',fold)+path('M-60 -63L0 -119 1 -34 -24 -32Z','#24483e26')+path('M-5 0L0 -152 7 0Z','#77513a')+line('M1 -64L-24 -96M2 -92L25 -119','#77513a',4)));
  }
  const sun = group(663,109,1,repeat(14,i=>group(0,0,1,line('M0 -56l-2 -16','#ffb21a',5),i*360/14))+card(oval(0,0,46,46,'#ffca32')+path('M-34 31L30 -35Q67 4 25 40Q-6 55 -34 31','#ffb61c')),-8);
  const cloud = card(path('M0 36Q-3 11 27 16Q48 -21 76 11Q105 3 112 27L128 34 122 40 7 42Z','#fff')+path('M7 42L72 31 128 34 122 40Z','#bee0ef'));
  function child(x,y,s,shirt,skin,hair,flip=false,skirt=false){
    const limb = (d,c,w)=>line(d,c,w);
    return group(x,y,s,`<g transform="scale(${flip?-1:1} 1)">`+
      oval(0,2,54,6,'#59391926')+'<g class="runner">'+
      limb('M-7 -54L-21 -24 -48 -32M3 -52L26 -36 39 -8',skin,12)+
      limb('M-42 -30L-49 -32M35 -17L39 -8','#fff8e8',13)+
      path('M-48 -39L-54 -40 -59 -18Q-49 -17 -45 -31ZM31 -5L33 1 61 -3Q57 -12 44 -10Z',ink)+
      limb('M-13 -95L-37 -72 -53 -83M13 -92L33 -80 48 -102',skin,11)+
      oval(48,-104,7,8,skin)+oval(-54,-85,7,8,skin)+
      path(skirt?'M-17 -70L-36 -38 21 -40 16 -65Z':'M-18 -70L-28 -44 -8 -37 1 -48 17 -39 27 -56 13 -69Z',ink)+
      path('M-10 -109L-34 -89 -22 -75 -15 -81 -25 -60 18 -57 15 -86 25 -81 33 -98 12 -108Z',shirt)+
      path('M-15 -81L14 -60 -25 -60Z','#0002')+
      path('M-10 -109L3 -94 14 -109','#fff7dc')+
      (skirt?oval(-34,-138,18,17,hair)+path('M-25 -146L-48 -157 -43 -133Z',red):'')+
      oval(1,-134,28,29,hair)+oval(8,-128,24,24,skin)+
      path('M-19 -133Q-14 -168 24 -153L36 -158Q34 -140 13 -141L7 -137 9 -145 -7 -131 -9 -121Z',hair)+
      oval(-12,-126,6,6,skin)+oval(17,-130,2.4,3.1,ink)+oval(10,-121,5,3,'#ed7449')+line('M21 -118q4 1 6 -3',ink,1.8)+
      '</g></g>');
  }
  const clock = card(oval(0,0,30,30,ink)+oval(0,0,26,26,'#fff8e0')+repeat(12,i=>group(0,0,1,line('M0 -21v2',ink,2),30*i))+line('M-12 -7L0 0 6 -15'));
  const windows = repeat(5,i=>group(i*37,0,1,rect(0,0,24,44,'#fffcdd')+rect(3,4,18,36,'#4083ac')+path('M3 4L21 4 3 32Z','#83c9dc')+line('M12 4V40M3 18H21','#fff9dc',2)+rect(-2,43,28,4,'#d48648')));
  const wing = card(rect(0,0,219,150,'#ffcf69')+rect(0,0,219,17,'#ee9b4d')+path('M-15 4L9 -40H217L234 5Z',red)+path('M9 -40H217L215 -32H5Z','#ff8560')+group(16,26,1,windows)+group(16,93,1,windows)+rect(-4,77,227,7,'#fff1c4')+rect(-5,146,228,9,'#ba5941'));
  const school = group(183,392,1,group(0,-154,1,wing,-2)+group(282,-158,1,wing,1)+
    card(line('M246 -255V-330',ink,4)+path('M247 -330L308 -315 247 -298Z',red)+path('M247 -330L269 -309 247 -298Z','#bc3937')+
    path('M165 0V-191L247 -262 329 -191V0Z','#fff2c9')+path('M165 -191L247 -262 329 -191V-170L247 -232 165 -170Z','#eac999')+
    path('M140 -184L246 -279 353 -189 340 -175 246 -251 154 -170Z',red)+path('M246 -279L353 -189 340 -175 246 -251Z','#c64132')+
    group(247,-192,.91,clock)+rect(169,-150,156,30,blue)+
    '<text x="247" y="-129" text-anchor="middle" fill="white" font-family="Notebook" font-size="15" letter-spacing="3">SCHOOL</text>'+
    path('M201 -5V-58A46 46 0 0 1 293 -58V-5Z','#244365')+
    rect(208,-61,78,59,'#4189ad')+line('M247 -61V-5M201 -62H293','#fff7df',4)+
    repeat(3,i=>rect(186-i*9,-14+i*8,122+i*18,9,['#ed9862','#fff1cc','#c26e53'][i]))));
  const ball=oval(0,0,27,27,'#fffdf0')+path('M-12 -6L1 -14 12 -5 8 8 -7 9ZM-24 11L-13 14 -10 25 -19 20ZM17 -20L25 -10 26 1 17 -4ZM11 17L24 11 18 20 8 26ZM-24 -11L-16 -21 -6 -26 -8 -17Z',ink);
  const field=path('M-23 410Q367 335 873 389L855 549Q485 641 57 550Z','#aacc65')+
    path('M10 465Q417 365 848 453L834 546Q530 653 73 556Z','#f7cc82')+
    path('M56 460Q270 421 527 441L147 499Z','#ffdf9f')+
    line('M80 531Q420 596 805 505M462 429L491 557M451 466C274 477 303 536 483 521S641 450 451 466','#fff5cf',5);
  const slide=group(87,452,1,card(line('M0 0L42 -111H94L127 0M17 -40H65M27 -70H69',blue,7)+path('M49 -104H99Q133 -21 180 -20L178 -5Q125 -1 93 -86H45Z',red)+line('M46 -108V-126Q47 -144 63 -142H80Q96 -142 96 -110',gold,7)));
  const playground = group(115,116,1.02,cloud)+group(498,139,.64,cloud)+sun+
    tree(110,404,.75)+tree(681,395,1.13)+school+tree(236,423,.78,'#a0c954','#62a84f')+tree(747,430,.92,'#69b977','#278669')+field+slide+
    child(295,520,.93,blue,'#b76a43','#302436',false,true)+child(604,505,.76,'#fffaf0','#d2885b','#302435',true)+child(517,574,1.03,red,'#e6975c','#31263a',true)+
    '<g class="bounce">'+group(396,521,.95,ball)+'</g>';

  const book = (c,w=133)=>rect(0,0,w,27,c,4)+rect(9,5,w-9,16,'#fff8dd',3)+line('M21 14h83','#dac69a',1.5);
  const pencil = c=>card(rect(0,0,127,21,c,2)+rect(0,0,13,21,'#fa9b8e')+rect(13,0,12,21,'#bbc8c6')+path('M127 0L151 11 127 21Z','#ffd297')+path('M142 7L151 11 142 15Z',ink)+rect(25,0,102,6,'#ffffff52'));
  const plant=group(0,0,1,card(repeat(5,i=>group(0,-44,1,path('M0 0Q-43 -54 0 -106Q48 -44 0 0',[pine,'#5fab56'][i%2])+path('M0 0L0 -106Q48 -44 0 0','#fff2'),i*32-64))+path('M-45 -57H45L34 0H-32Z','#de6644')+rect(-50,-67,100,18,'#ff945b')));
  const desk=card(path('M135 390L681 371 817 545 72 569Z','#eb9953')+path('M72 569L817 545 807 573 77 600Z','#a65632')+path('M135 390L681 371 720 422 110 467Z','#ffb967'));
  const notebook=group(302,419,1,card(path('M0 0H302L335 126 10 130Z',blue)+path('M-8 -12Q105 -22 156 0Q198 -19 305 -13L331 115Q232 108 169 128Q111 111 5 119Z','#fffef2')+
     repeat(6,i=>group(0,13+i*17,1,line('M12 0L134 3M181 3L295 0','#aacbd8',1.6)))+line('M156 0L169 128','#c2bbab',2)),-6);
  const board=card(rect(139,97,524,270,'#b7613c',6)+rect(151,109,500,246,'#246356')+rect(149,349,518,12,'#f6b55f')+
     rect(447,340,46,9,'white',3)+line('M202 289L204 162 371 289ZM204 267H226V287M266 210L338 262','#eff3c4',4)+
     '<text x="410" y="232" fill="#fff9d8" font-family="Scrawl" font-size="56">a² + b²</text>'+line('M394 252Q490 237 578 250','#ffe37c',4));
  const classroom=group(15,-13,1,board,-2)+group(625,123,1.45,clock)+group(703,425,1.4,plant)+desk+notebook+
     group(120,444,1.2,book(blue))+group(125,414,1.17,book(red),-3)+group(133,378,1,book(gold,155),2)+group(505,502,1.2,pencil(gold),-37);
  const corridor=card(path('M77 81H748L794 529 81 565Z','#ffdfa0')+path('M77 81H748L505 251H320Z','#fbf0c7')+
    path('M80 565L320 362H505L794 529Z','#d0714a')+rect(320,249,185,116,'#77c8de')+
    group(353,366,.48,tree(0,0,1))+rect(320,345,186,22,'#9abb63')+
    repeat(4,i=>group(413,0,1,path('M-28 '+(119+i*35)+'h56l-9 10h-38Z','white')))+
    repeat(6,i=>line('M'+(320+i*37)+' 365L'+(87+i*137)+' 539','#ffb978',2))+
    repeat(4,i=>group(0,364+Math.pow(i+1,2)*10,1,line('M'+(322-i*i*24)+' 0h'+(187+i*i*51),'#ffbc81',3)))+
    repeat(3,i=>group(110+82*i,531-59*i,1-i*.235,path('M0 0V-384L77 -334V-52Z',blue)+path('M12 -10V-361L61 -327V-47Z','#4b91d2')+oval(45,-156,5,6,gold)))+
    repeat(3,i=>group(551+i*72,311+i*5,.54+i*.23,path('M0 0V-134L77 -191V12Z',blue)+path('M9 -7V-128L68 -172V1Z','#aee8ef')+line('M8 -54L68 -75M40 -149V-3','white',5)))+
    group(220,195,1.2,clock))+child(388,454,.83,'#fff9ef','#ac6240','#38273a',true)+child(522,503,1.04,gold,'#d68653','#322433',false,true)+group(716,528,1.3,plant);
  const office=card(rect(133,88,304,263,'#6aa4d2')+rect(145,100,280,238,'#b1e5f4')+group(159,130,.8,cloud)+group(216,321,.57,school)+line('M283 99V343M142 212H426','#fffaf2',10)+
    rect(112,342,363,16,'#93503a')+group(614,148,1.75,clock)+rect(366,207,228,246,ink,57)+rect(381,223,198,192,'#36526f',40))+
    desk+group(203,415,1.22,plant)+group(295,403,1,card(rect(0,0,211,148,blue,5)+rect(8,-8,195,143,'#fff9e9')+repeat(4,i=>rect(35+i*38,100-[34,62,43,84][i],23,[34,62,43,84][i],[red,gold,blue,pine][i]))+line('M26 102H184','#566b81')),-9)+
    group(569,454,1.2,book(pine))+group(566,422,1.2,book(gold))+group(526,402,1.2,book(red,153),-5)+group(530,508,.94,pencil(blue),-8);
  const trail='<path d="M-68 136C64 118 65 7 122 43S54 138 80 62Q93 15 186 24" fill="none" stroke="#426392" stroke-width="3" stroke-dasharray="7 11" stroke-linecap="round"/>';
  const grass = repeat(15,i=>group(49+i*52,560+Math.sin(i*4)*26,.55+i%3*.18,line('M-8 -9L0 0 5 -16M3 0L13 -8','#519852',4),i*13%40-20));
  return { logo, draw(i) {
    return `<svg viewBox="0 0 830 635" aria-hidden="true" class="paper-scene">
      <g class="scenery">${[playground+grass,classroom,corridor,office][i]}</g>
      <g class="flight">${trail}${group(176,-6,1.08,'<g class="glide">'+card(plane)+'</g>',-8)}</g>
      </svg>`;
  }};
})();
