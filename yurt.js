/* Interactive orthographic model. World coordinates are in illustrative units. */
(() => {
  "use strict";
  const section = document.getElementById("kiiz-ui");
  if (!section) return;
  const view = section.querySelector(".yurt-scene");
  const surface = view.querySelector(".yurt-geometry");
  const marker = view.querySelector(".yurt-marker");
  const picker = section.querySelector("select");
  const parts = {
    wall:["Туырлық","Керегенің сыртын айналдыра жабатын киіз. Белдеу баулар туырлықты үйдің айналасына қысып ұстайды.",[2.62,1,.95]],
    roof:["Үзік","Уықтардың үстін жабатын киіз. Үзіктің төменгі шеті туырлықпен қабаттасып, үйдің қабырғасы мен төбесі түйіскен жерді жабады.",[1.77,2.31,.73]],
    flap:["Түндік","Шаңырақтың үстін жабатын төртбұрышты киіз. Оны бауынан тартып ашқанда үйге жарық түсіп, түтін сыртқа шығады.",[0,3.13,0]],
    lattice:["Кереге","Бір-біріне айқастыра бекітілген ағаштар жазылғанда торлы қабырғаға айналады. Көшкенде әр қанаты жиылып, тасуға ыңғайланады.",[-2.59,1.05,-1.15]],
    poles:["Уық","Уықтың иілген төменгі ұшын кереге басына байлайды, жіңішке жоғарғы ұшын шаңырақтың көзіне кіргізеді. Осылайша үйдің күмбезі құралады.",[-1.62,2.55,-.72]],
    crown:["Шаңырақ","Уықтардың ұштарын біріктіретін дөңгелек ағаш шеңбер. Оның ортасындағы иілген ағаштар күлдіреуіш деп аталады.",[0,3.03,0]],
    door:["Сықырлауық","Киіз үйдің ағаш есігі. Екі жағындағы кереге есік жақтауына бекітіледі. Ашық есік ойығы үйдің ішкі кеңістігін бағдарлауға көмектеседі.",[-.64,1.23,2.72]],
    hearth:["Ошақ пен қазан","Ошақ үйдің ортасына жақын орналасады. Ошаққа қойылған қазанда ас пісірген. Жоғарыға қарасаңыз, ошақ пен шаңырақтың байланысын байқайсыз.",[0,.5,.17]],
    tor:["Төр","Есіктен кіргенде тура қарсы алдыңыздағы орын. Құрметті қонаққа төрден орын ұсынған. Үлгіде төр өрнекті төсенішпен белгіленген.",[0,.07,-1.46]],
    chest:["Сандық","Киім-кешек пен бағалы бұйымдарды сақтайтын қақпақты ағаш жиһаз. Осы үлгіде сандық төр жақтағы қабырғаға жақын қойылған.",[-.25,.51,-2.18]],
    bedding:["Көрпе-жастық","Төсек жабдығын күндіз жинап қоятын. Төр жақта жиналып тұрған көрпелер шағын кеңістікті демалуға да, қонақ күтуге де пайдалануға мүмкіндік береді.",[1.42,.73,-1.23]],
    rug:["Сырмақ","Киізден тігілген өрнекті төсеніш. Жүннің табиғи қалыңдығы жердің салқынын бәсеңдетеді. Үлгіде сырмақ есіктен ошаққа дейінгі тұста жатыр.",[.13,.06,1.35]],
    cradle:["Бесік","Нәрестені бөлеуге арналған ағаш төсек. Үстіңгі көлденең ағашы екі басын жалғайды, доға тәрізді табандары ақырын тербетуге мүмкіндік береді.",[-1.8,.63,-.24]]
  };
  const interior = ["hearth","tor","chest","bedding","rug","cradle"];
  const frame = ["lattice","poles","crown","door"];
  const skin = ["wall","roof","flap"];
  const modes = {
    inside:{name:"Ішкі көрініс",ids:[...interior,"lattice","door"],hint:"Үйдің алдыңғы қабырғасы мен төбесі ашылған. Заттың үстін басып, оның қызметін оқыңыз."},
    frame:{name:"Ағаш қаңқа",ids:frame,hint:"Керегеден уықтың иініне, одан шаңыраққа дейінгі байланысты бақылаңыз."},
    outside:{name:"Сыртқы жабын",ids:[...skin,"door"],hint:"Үзік пен туырлықтың түйісетін жерін тауып, түндіктің орнын қараңыз."},
    split:{name:"Қабатталған көрініс",ids:[...skin,...frame,...interior],hint:"Жабындар қаңқадан жоғары көтерілген. Ашық қимадан жабдықтарды да көруге болады."}
  };
  let mode="inside", selected="hearth", yaw=-.38, pitch=.55, zoom=1;
  let faces=[], rendered=[], pending=0;
  const TAU=2*Math.PI;
  const point=(r,a,y)=>[r*Math.sin(a),y,r*Math.cos(a)];
  function face(id,points,color,edge="",width=0){faces.push({id,points,color,edge,width})}
  function band(id,r1,h1,r2,h2,color,n=72,accept=()=>true){
    for(let i=0;i<n;i++){
      const a=TAU*i/n,b=TAU*(i+1)/n;
      if(accept((a+b)/2))face(id,[point(r1,a,h1),point(r1,b,h1),point(r2,b,h2),point(r2,a,h2)],typeof color==="function"?color((a+b)/2,i):color);
    }
  }
  function disc(id,r,h,color,n=60){
    for(let i=0;i<n;i++)face(id,[[0,h,0],point(r,i*TAU/n,h),point(r,(i+1)*TAU/n,h)],color);
  }
  function rod(id,a,b,color,width){face(id,[a,b],"none",color,width)}
  function box(id,x,y,z,w,h,d,top,front,side){
    const X=x+w/2,L=x-w/2,F=z+d/2,B=z-d/2,H=y+h;
    face(id,[[L,H,B],[X,H,B],[X,H,F],[L,H,F]],top);
    for(const [a,b,col] of [[[L,B],[X,B],front],[[X,B],[X,F],side],[[X,F],[L,F],front],[[L,F],[L,B],side]]){
      face(id,[[a[0],y,a[1]],[b[0],y,b[1]],[b[0],H,b[1]],[a[0],H,a[1]]],col);
    }
  }
  function rug(id,x,z,w,d,base,trim){
    const y=.036;
    function rect(cx,cz,ww,dd,col,dy){
      face(id,[[cx-ww/2,y+dy,cz-dd/2],[cx+ww/2,y+dy,cz-dd/2],[cx+ww/2,y+dy,cz+dd/2],[cx-ww/2,y+dy,cz+dd/2]],col);
    }
    rect(x,z,w,d,base,0);
    for(const sign of [-1,1]){
      rect(x,z+sign*(d/2-.10),w-.13,.035,trim,.009);
      rect(x+sign*(w/2-.10),z,.035,d-.13,trim,.009);
    }
    for(let i=-1;i<=1;i++){
      const cx=x+i*w*.258;
      face(id,[[cx,y+.018,z-d*.27],[cx+w*.1,y+.018,z],[cx,y+.018,z+d*.27],[cx-w*.1,y+.018,z]],trim);
      face(id,[[cx,y+.022,z-d*.13],[cx+w*.046,y+.022,z],[cx,y+.022,z+d*.13],[cx-w*.046,y+.022,z]],base);
    }
  }
  function furnishings(){
    rug("rug",0,1.43,2.84,1.12,"#97452f","#f0c68b");
    rug("tor",0,-1.45,2.46,1.12,"#35685e","#edc590");
    box("chest",-.25,.04,-2.2,1.52,.49,.59,"#b77b41","#92512c","#693a24");
    box("chest",-.25,.53,-2.2,1.59,.075,.63,"#ca9459","#a16a39","#905430");
    for(const x of [-.78,.27])box("chest",x,.05,-1.895,.065,.45,.025,"#e7bf76","#d3a456","#926c3b");
    box("chest",-.25,.30,-1.875,.13,.12,.025,"#ecd39e","#cea35e","#ac8045");
    for(let i=0;i<4;i++){
      const c=["#a4543c","#38655c","#bd904f","#843f36"][i];
      box("bedding",1.42,.055+i*.145,-1.23,1.05-i*.027,.139,.66,c,c,"#694d3e");
      box("bedding",1.42,.10+i*.145,-.893,.91-i*.035,.025,.012,"#e8c693","#dfc097","#a7835f");
    }
    box("bedding",1.42,.64,-1.23,.6,.13,.45,"#e2c58d","#bc9a67","#9b7953");
    // A rounded cauldron over the centre hearth.
    for(const [r,y,R,Y,c] of [[.49,.02,.52,.12,"#786753"],[.52,.12,.44,.19,"#a59176"],[.29,.16,.45,.35,"#433f37"],[.45,.35,.46,.47,"#504b42"],[.46,.47,.42,.49,"#887a65"]])band("hearth",r,y,R,Y,c,36);
    disc("hearth",.42,.477,"#352e26",36);
    for(const x of [-.48,.48])rod("hearth",[x*.82,.42,0],[x*1.15,.45,0],"#4d483f",3);
    const cx=-1.8,cz=-.25;
    box("cradle",cx,.24,cz,.71,.18,1.01,"#d09a63","#a26839","#855330");
    box("cradle",cx,.42,cz,.53,.09,.78,"#cdbb8e","#b8a579","#9b8867");
    for(const z of [cz-.46,cz+.46]){
      for(const sign of [-1,1]){
        rod("cradle",[cx+sign*.32,.26,z],[cx+sign*.22,.64,z],"#985b30",4);
        rod("cradle",[cx+sign*.22,.64,z],[cx,.83,z],"#ac6d3a",4);
        rod("cradle",[cx,.055,z],[cx+sign*.46,.16,z],"#92532b",5);
      }
    }
    rod("cradle",[cx,.83,cz-.49],[cx,.83,cz+.49],"#bd8250",5);
  }
  function heightOffset(id){return mode==="split"?({wall:.74,roof:1.24,flap:1.91}[id]||0):0}
  function build(){
    faces=[];
    band("",2.96,-.17,2.96,-.02,"#806b50");disc("",2.92,-.016,"#c5a57c");
    // Divide the floor into small tiles so foreground furniture occludes it correctly.
    for(let i=0;i<6;i++)band("",i*.475,.001,(i+1)*.475,.001,i%2?"#be9a70":"#c39f77");
    const rear=a=>Math.cos(a)<.23;
    const noDoor=a=>Math.cos(a)<.974;
    const cut=mode==="inside"||mode==="split";
    const wallVisible=a=>noDoor(a)&&(!cut||rear(a));
    if(mode!=="outside"){
      const count=54;
      for(let i=0;i<count;i++)for(const dir of [-1,1]){
        for(let j=0;j<6;j++){
          const a=TAU*(i+dir*j/3)/count,b=TAU*(i+dir*(j+1)/3)/count;
          if(wallVisible((a+b)/2))rod("lattice",point(2.83,a,.055+j*.26),point(2.83,b,.055+(j+1)*.26),dir>0?"#9f5c36":"#b77b4a",1.7);
        }
      }
      band("lattice",2.85,1.55,2.85,1.65,"#824c2d",72,wallVisible);
      if(mode!=="inside"){
        for(let i=0;i<54;i++){
          const a=TAU*i/54;if(mode==="split"&&!rear(a))continue;
          const points=[[2.82,1.60],[2.70,1.96],[2.42,2.23],[1.72,2.60],[.68,2.97]];
          for(let k=1;k<points.length;k++)rod("poles",point(points[k-1][0],a,points[k-1][1]),point(points[k][0],a,points[k][1]),"#a86335",2.5);
        }
        band("crown",.73,2.91,.73,3.034,"#814322",48);
        band("crown",.73,3.034,.61,3.034,"#c1854b",48);
        for(const n of [-.25,0,.25])for(const swap of [false,true]){
          const length=Math.sqrt(.63*.63-n*n);
          for(let k=0;k<10;k++){
            const p=t=>{const u=length*(t*2-1),h=3+.16*(1-u*u/.42);return swap?[n,h,u]:[u,h,n]};
            rod("crown",p(k/10),p((k+1)/10),"#a26a3a",2.2);
          }
        }
      }
    }
    if(mode==="inside"||mode==="split")furnishings();
    for(const x of [-.64,.64])box("door",x,0,2.70,.105,1.67,.145,"#d8a76c","#ae7042","#7a4a2a");
    box("door",0,1.61,2.7,1.4,.15,.16,"#d5a16d","#ac6c3d","#805033");
    if(mode==="outside"||mode==="split"){
      const expose=a=>mode==="outside"||rear(a);
      const shade=(a,base)=>{const light=.89+.09*Math.cos(a+.65);return "rgb("+base.map(k=>Math.round(k*light)).join(",")+")"};
      band("wall",2.88,.02,2.88,1.65,a=>shade(a,[228,213,179]),80,a=>expose(a)&&noDoor(a));
      for(const ht of [.24,1.28,1.54])band("wall",2.89,ht,2.89,ht+.055,"#935d3d",80,a=>expose(a)&&noDoor(a));
      for(const [r,h,R,H] of [[2.92,1.63,2.77,1.99],[2.77,1.99,2.45,2.28],[2.45,2.28,.72,3.02]]){
        band("roof",r,h,R,H,a=>shade(a,[237,222,189]),80,expose);
        for(let i=0;i<12;i++){const a=i*TAU/12;if(expose(a))rod("roof",point(r+.007,a,h+.005),point(R+.007,a,H+.005),"#b6a17d",1.3)}
      }
      const s=.70;
      for(const [a,b] of [[[-s,-s],[s,-s]],[[s,-s],[s,s]],[[s,s],[-s,s]],[[-s,s],[-s,-s]]]){
        face("flap",[[a[0],3.025,a[1]],[b[0],3.025,b[1]],[0,3.19,0]],"#d3bc96","#a49172",.8);
      }
    }
    for(const f of faces)f.shift=heightOffset(f.id);
  }
  function project([x,y,z],lift=0){
    const horizontal=x*Math.cos(yaw)-z*Math.sin(yaw), depth=x*Math.sin(yaw)+z*Math.cos(yaw);
    const height=y+lift-(mode==="split"?2.12:1.13);
    const scale=mode==="split"?42:49;
    return [horizontal*scale,(depth*Math.sin(pitch)-height*Math.cos(pitch))*scale,depth*Math.cos(pitch)+height*Math.sin(pitch)];
  }
  function draw(){
    pending=0;
    const anchor=project(parts[selected][2],heightOffset(selected));
    function camera(p,lift){
      const [x,y,depth]=project(p,lift);
      return [anchor[0]+(x-anchor[0])*zoom,anchor[1]+(y-anchor[1])*zoom,depth];
    }
    rendered=faces.map(f=>{
      const v=f.points.map(p=>camera(p,f.shift));
      let depth=v.reduce((sum,p)=>sum+p[2],0)/v.length;
      // The floor and its textiles are below all furniture.
      if(!f.id)depth-=20;
      if(f.id==="rug"||f.id==="tor")depth-=10;
      return {f,v,depth};
    }).sort((a,b)=>a.depth-b.depth);
    surface.innerHTML=rendered.map(({f,v})=>{
      const path="M"+v.map(p=>p[0].toFixed(2)+","+p[1].toFixed(2)).join("L")+(v.length>2?"Z":"");
      return '<path data-part="'+f.id+'" d="'+path+'" fill="'+f.color+'" stroke="'+(f.edge||f.color)+'" stroke-width="'+(f.width||.48)+'" stroke-linejoin="round" stroke-linecap="round"/>';
    }).join("");
    const [mx,my]=anchor;
    marker.setAttribute("transform","translate("+mx+" "+my+")");
  }
  function queue(){if(!pending)pending=requestAnimationFrame(draw)}
  function select(id){
    selected=id;picker.value=id;section.querySelector(".yurt-name").textContent=parts[id][0];
    section.querySelector(".yurt-description").textContent=parts[id][1];queue();
  }
  function changeMode(id){
    mode=id;zoom=1;
    for(const b of section.querySelectorAll("[data-mode]"))b.setAttribute("aria-pressed",String(b.dataset.mode===mode));
    picker.innerHTML=modes[mode].ids.map(k=>'<option value="'+k+'">'+parts[k][0]+'</option>').join("");
    section.querySelector(".yurt-hint").textContent=modes[mode].hint;
    build();select(modes[mode].ids[0]);
  }
  function action(key){
    if(key==="left")yaw-=.28;
    if(key==="right")yaw+=.28;
    if(key==="plus")zoom=Math.min(3,zoom*1.25);
    if(key==="minus")zoom=Math.max(.7,zoom/1.25);
    if(key==="reset"){yaw=-.38;pitch=.55;zoom=1}
    queue();
  }
  section.addEventListener("click",e=>{
    const b=e.target.closest("button");if(!b)return;
    if(b.dataset.mode)changeMode(b.dataset.mode);
    if(b.dataset.camera)action(b.dataset.camera);
  });
  picker.addEventListener("change",()=>select(picker.value));
  let drag=null;
  view.addEventListener("pointerdown",e=>{
    if(!e.isPrimary||e.button!==0)return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,moved:false,part:e.target.dataset.part};
    view.setPointerCapture(e.pointerId);
  });
  view.addEventListener("pointermove",e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.abs(dx)+Math.abs(dy)>5)drag.moved=true;
    if(drag.moved){yaw=drag.yaw-dx*.009;pitch=Math.max(.16,Math.min(1.32,drag.pitch+dy*.006));queue()}
  });
  view.addEventListener("pointerup",e=>{
    if(!drag||drag.id!==e.pointerId)return;
    if(!drag.moved&&modes[mode].ids.includes(drag.part))select(drag.part);
    drag=null;
  });
  view.addEventListener("lostpointercapture",()=>{drag=null});
  view.addEventListener("keydown",e=>{
    const cmd={ArrowLeft:"left",ArrowRight:"right","+":"plus","=":"plus","-":"minus",Home:"reset"}[e.key];
    if(cmd){e.preventDefault();action(cmd)}
    if(["ArrowUp","ArrowDown"].includes(e.key)){e.preventDefault();pitch=Math.max(.16,Math.min(1.32,pitch+(e.key==="ArrowUp"?.1:-.1)));queue()}
  });
  changeMode("inside");
})();
