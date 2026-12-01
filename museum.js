"use strict";
const paths = {
  search:'<circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 5 5"/>',
  museum:'<path d="m3 9 9-6 9 6H3Zm1 11h16M6 11v6m4-6v6m4-6v6m4-6v6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  expand:'<path d="M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  home:'<path d="M2 13c2-4 6-7 10-9 4 2 8 5 10 9M4 12v7h16v-7M3 13h18m-11 6v-5h4v5M10 4h4"/>',
  dress:'<path d="m5 19 7-16 7 16M4 19q8 4 16 0M8 13q4 2 8 0m-5-5 2 1"/>',
  jewelry:'<path d="m12 2 3 4-3 4-3-4zM12 10v3m0 0-4 5 4 4 4-4-4-5ZM8 10l-3 5 2 3m9-8 3 5-2 3"/>',
  music:'<path d="m11 13 7-10 2 1-7 11c1 3-1 6-4 6-4 0-5-3-4-5s3-4 6-3Z"/><path d="m8 18 3-4m5-8 4 2"/>',
  custom:'<path d="m12 3 9 9-9 9-9-9z"/><path d="m12 8 4 4-4 4-4-4z"/>',
  link:'<path d="M14 4h6v6m0-6-9 9m0-7H5v14h14v-6"/>'
};
const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=icon(el.dataset.icon));
const profile="https://www.instagram.com/da1a.murasy/";
const halls = [
  {
    "id": "home",
    "name": "Тұрмыс және тұрғын үй мәдениеті",
    "topics": [
      {
        "name": "Киіз үй",
        "text": "Көш кезінде отбасы баспанасын өзімен бірге алып жүрген. Киіз үйдің жиналмалы ағаш қаңқасын киізбен жауып, тоқылған баулармен бекіткен. Оны құрастыруға ағаш шеберінің де, киіз басып, бау тоқыған шеберлердің де еңбегі қажет.",
        "look": "Сыртқы көріністен киіз жабындардың жігін табыңыз. Үйдің үстінен асыра тартылған баулар киізді қалай ұстап тұрғанын байқаңыз.",
        "source": "ЮНЕСКО · Киіз үй жасау дәстүрі",
        "url": "https://ich.unesco.org/en/RL/02284",
        "post": "DgXvugxCJXJ",
        "image": "ig-yurt",
        "alt": "Киіз үйдің алдында отырған адамдар"
      }
    ]
  },
  {
    "id": "dress",
    "name": "Ұлттық киім мәдениеті",
    "topics": [
      {
        "name": "Сәукеле",
        "text": "Парақшамыздағы портреттен қалыңдықтың биік бас киімін көруге болады. Салыстыруға келетін тағы бір үлгі бар. Ілияс Жансүгіров атындағы тарихи-өлкетану музейінде 1970–1980 жылдарға жататын сәукеле сақталған. Шебер қызыл барқыттың бетіне түрлі түсті моншақ тігіп, төменгі жиегін түлкі терісімен көмкерген.",
        "look": "Музейдің түпнұсқа жазбасынан шекеліктің қай жерге бекітілгенін қараңыз. Оның орналасуы бас киімді киген кездегі әшекейдің қалай көрінетінін аңғартады.",
        "source": "І. Жансүгіров атындағы тарихи-өлкетану музейі · Сәукеле",
        "url": "https://e-museum.kz/exhibit/68db5afd6408a6fe1-kk/",
        "post": "DgX0LQmIfgf",
        "image": "ig-dress",
        "alt": "Сәукеле киген әйелдің қара-ақ портреті"
      }
    ]
  },
  {
    "id": "jewelry",
    "name": "Зергерлік өнер",
    "topics": [
      {
        "name": "Шолпы",
        "text": "Шолпы — бұрымға тағылатын әшекей. «Атамұра» музейіндегі үлгіде шынжырлар жапырақ пішінді пластиналарды жалғайды. Оларға бекітілген дөңгелек бөлшектер шаш қозғалғанда бірге тербеледі.",
        "look": "Шолпыны жоғарыдан төмен қарай шолып шығыңыз. Қай тұсы бұрымға бекітіледі, қай бөлшектері еркін қозғала алады?",
        "source": "«Атамұра» музейі · Шолпы",
        "url": "https://e-museum.kz/ru/exhibit/68db58cc1ae14ff57-ru/",
        "image": "jewelry",
        "alt": "Бұрымға тағылатын салпыншақты шолпының көркем бейнесі"
      },
      {
        "name": "Білезік",
        "text": "Фотодағы білезіктің бетінде қызыл түсті қондырмалар бар. Салыстыру үшін «Отырар» музей-қорығындағы басқа үлгіні қарастырайық. ХХ ғасырдың бұл күміс білезігін зергер металл тілімін соғып, иіп жасаған. Екі ұшы түйіспейді. Шебер бетіне бедерлі өрнек түсіріп, кей бөлігін көк эмальмен әрлеген.",
        "look": "Түпнұсқа жазбадағы өлшемге назар аударыңыз. Ені небәрі 0,8 сантиметр білезікке шебер бедерді де, түсті де сыйғызған.",
        "source": "«Отырар» мемлекеттік археологиялық музей-қорығы · Білезік",
        "url": "https://e-museum.kz/exhibit/68da7d4a5c808e53b-kk/",
        "post": "DgX0v9HINjQ",
        "image": "ig-bracelet",
        "alt": "Қызыл түсті қондырмалармен сәнделген білезік"
      }
    ]
  },
  {
    "id": "music",
    "name": "Музыка және өнер",
    "topics": [
      {
        "name": "Домбыра күйі",
        "text": "Домбыраның қос ішегімен күйші оқиғаны, көңіл күйді, табиғат көрінісін жеткізеді. Күйді тыңдағанда қағыстың қалай құбылатынын байқауға болады. Қазақтың дәстүрлі домбыра күйі 2014 жылы ЮНЕСКО тізіміне енді.",
        "look": "ЮНЕСКО парағындағы бейнежазбадан күйшінің екі қолын бақылаңыз. Бірі ішектерді қағып, екіншісі пернелерді басқанда әуен қалай өзгереді?",
        "source": "ЮНЕСКО · Қазақтың дәстүрлі домбыра күйі",
        "url": "https://ich.unesco.org/en/RL/kazakh-traditional-art-of-dombra-kuy-00996",
        "image": "music",
        "alt": "Ұзын мойынды екі ішекті домбыраның көркем бейнесі"
      },
      {
        "name": "Ортеке",
        "image": "orteke",
        "alt": "Буындары қозғалатын ағаш теке қуыршағы",
        "photo": true,
        "text": "Ортекені орындағанда домбырашының саусағына қуыршақтың жібі байланады. Музыкант ішекті қаққан сайын ағаш теке қозғалып, тұяғымен ырғақ соғады. Осылайша бір орындаушы күйші мен қуыршақ жүргізушінің міндетін қатар атқарады.",
        "look": "ЮНЕСКО бейнежазбасынан қуыршақтың секірген сәтін бақылаңыз. Тұяқтың соққысы күйдің ырғағына қалай қосылады?",
        "source": "ЮНЕСКО · Ортеке өнері",
        "url": "https://ich.unesco.org/en/RL/orteke-traditional-performing-art-in-kazakhstan-dance-puppet-and-music-01878"
      }
    ]
  },
  {
    "id": "craft",
    "name": "Қолөнер және ою-өрнек",
    "topics": [
      {
        "name": "Сырмақ",
        "image": "felt",
        "alt": "Қызыл және ақ түсті киіз өрнегінің көркем бейнесі",
        "text": "Сырмақ — киізден тігілетін өрнекті төсеніш. Шебер әр түсті киізден пішіндер ойып, бірінің ойығына екіншісін қиюластырады. Ою бөліктерін жапсырып тігу тәсілі де кездеседі.",
        "look": "Ашық түсті оюдың шетін көзбен бойлап өтіңіз. Қасындағы қызыл кеңістік те өз алдына өрнек болып көрінеді.",
        "source": "Қазақстанның электрондық музейі · Сырмақ",
        "url": "https://e-museum.kz/exhibit/68db5956af51f83a5-kk/"
      },
      {
        "name": "Текемет",
        "image": "ig-felt",
        "post": "DgX1tOao9R3",
        "alt": "Жайып көрсетілген оюлы текемет",
        "text": "Парақшамыздағы фотосуреттің астына «Текемет» деп жазылған. Киіз төсенішті тігінен жайып көрсеткендіктен, оның ортасындағы өрнек пен шетін қоршаған жолақ анық көрінеді.",
        "look": "Ортадағы ою қайталанғанда тұтас өрнек қалай құралады? Оны сырмақтың өрнегімен салыстырып көріңіз."
      }
    ]
  },
  {
    "id": "custom",
    "name": "Салт-дәстүр және әдет-ғұрып",
    "topics": [
      {
        "name": "Беташар",
        "text": "Беташарда ақын жыр арқылы келінді күйеуінің туыстарымен таныстырады. Аты аталған адамға келін иіліп сәлем салады. Соңында келіннің бетін ашып, оны әулеттің жаңа мүшесі ретінде қарсы алады.",
        "look": "Ақынның сөзі мен келіннің қимылы қалай байланысатынын байқаңыз. Әр сәлем арқылы жиналған жұрт келінмен жеке танысады.",
        "source": "ЮНЕСКО · Беташар ғұрпы",
        "url": "https://ich.unesco.org/en/RL/betashar-traditional-wedding-ritual-01746",
        "image": "custom",
        "alt": "Беташар кезіндегі ақ желекті келіннің көркем бейнесі"
      },
      {
        "name": "Бесік",
        "image": "ig-cradle",
        "post": "DgX26UDIJTd",
        "alt": "Бесік жанындағы әйелдер бейнеленген сурет",
        "text": "Бұл көріністе бесік отбасы тіршілігінің ортасында тұр. Бір әйел қолын бесікке созған, жанындағы әйел соған қарап отыр. Дәстүрлі тұрмыстың бір сәтін тұрмыстық бұйым арқылы да оқуға болады.",
        "look": "Суретшінің бесікті қай жерге орналастырғанына қараңыз. Кейіпкерлердің қол қимылы назарыңызды қалай бағыттайды?"
      }
    ]
  },
  {
    "id": "livelihood",
    "name": "Дәстүрлі шаруашылық және кәсіп",
    "topics": [
      {
        "name": "Құсбегілік",
        "image": "ig-eagle",
        "post": "DgX2RS-I-34",
        "alt": "Қолына қыран қондырған құсбегі",
        "text": "Құсбегілік — қыран құсты баптап, онымен аңға шығу дәстүрі. Парақшамыздағы қара-ақ суретте құсбегі қолына ірі қыран қондырып тұр.",
        "look": "Құстың дене тұрқына және адамның қолын қалай ұстағанына қараңыз. Суреттің осы екі бөлшегі қыранмен жұмыс істеу туралы не аңғартады?"
      }
    ]
  },
  {
    "id": "games",
    "name": "Ұлттық ойындар және рухани мұра",
    "topics": [
      {
        "name": "Асық ойыны",
        "image": "ig-assyk",
        "post": "DgX2ctBIqPt",
        "alt": "Далада асық ойнап отырған балалар",
        "text": "Асық ойынында ойыншы сақамен нысанадағы асықты көздейді. Ойын дәлдікті, көз мөлшерін және қолдың ептілігін қажет етеді. Парақшамыздағы ескі фотосуретте балалардың жерге еңкейіп, ойынға ден қойған сәті сақталған.",
        "look": "Ойыншылардың дене қалпынан олардың назары қай жаққа бағытталғанын байқаңыз.",
        "source": "ЮНЕСКО · Қазақтың асық ойындары",
        "url": "https://ich.unesco.org/en/decisions/12.COM/11.B.18"
      }
    ]
  }
];
const $ = selector=>document.querySelector(selector);
const exhibit=$("#exhibit"), search=$("#search");
const objects=halls.flatMap((h,hi)=>h.topics.map((t,ti)=>({h,t,hi,ti})));
const leadObjects=["Киіз үй","Ортеке","Сәукеле","Білезік"];
function rank(entry){const n=leadObjects.indexOf(entry.t.name);return n<0?leadObjects.length:n}
const ordered=objects.slice().sort((a,b)=>rank(a)-rank(b));
const filters=$(".hall-filters");
filters.innerHTML=[{id:"all",name:"Барлығы"},...halls].map(h=>'<button type="button" data-filter="'+h.id+'" aria-pressed="false">'+h.name+'</button>').join("");
function showHall(id){
  const entries=id==="all"?ordered:objects.filter(e=>e.h.id===id);
  filters.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===id)));
  $(".catalog-count").textContent=entries.length+" тақырып";
  $("#hall-grid").innerHTML=entries.map(({h,t,hi,ti})=>{
    const src=t.image||h.id;
    return '<button class="hall-card" data-room="'+hi+'" data-item="'+ti+'"><div class="hall-art"><img loading="lazy" src="assets/'+src+'.webp" alt="'+(t.alt||h.alt)+'"></div><div class="hall-copy"><small>'+h.name+'</small><h3>'+t.name+'</h3></div></button>';
  }).join("");
}
filters.addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(b)showHall(b.dataset.filter)});
showHall("all");
let currentHall=0,currentTopic=0;
function openTopic(hallIndex,topicIndex=0){
  currentHall=hallIndex;currentTopic=topicIndex;
  const viewer=$("#kiiz-ui");
  const showYurt=hallIndex===0&&topicIndex===0;
  exhibit.append(viewer);
  viewer.hidden=!showYurt;
  exhibit.classList.toggle("with-yurt",showYurt);
  const hall=halls[hallIndex],topic=hall.topics[topicIndex];
  const tabs=hall.topics.map((t,i)=>'<button data-topic="'+i+'" aria-pressed="'+(i===topicIndex)+'">'+t.name+'</button>').join("");
  const caption=topic.image?topic.alt:hall.alt;
  $("#exhibit-content").innerHTML='<div class="dialog-top"><span>'+hall.name+'</span><button class="close" data-close aria-label="Залды жабу">'+icon("close")+'</button></div><div class="detail-layout"><figure class="detail-cover"><img src="assets/'+(topic.image||hall.id)+'.webp" alt="'+caption+'"><figcaption>'+caption+' · ЖИ иллюстрациясы</figcaption></figure><article class="detail-copy"><div class="eyebrow"><span class="short-rule"></span>Экспозиция</div><h2 id="exhibit-title" tabindex="-1">'+topic.name+'</h2><p>'+topic.text+'</p><h3>Назар аударыңыз</h3><p>'+topic.look+'</p><a class="source" target="_blank" rel="noopener noreferrer" href="'+topic.url+'">'+topic.source+icon("link")+'</a></article></div><div class="detail-controls"><div class="topic-tabs" role="group" aria-label="Зал тақырыптары">'+(hall.topics.length>1?tabs:"")+'</div><button class="next" data-next>'+(hallIndex===halls.length-1?"Залдарға оралу":"Келесі зал")+'</button></div>';
  if(topic.photo)exhibit.querySelector("figcaption").textContent=caption+" · Музей жобасына ұсынылған фото";
  if(topic.post){
    const postURL=profile+"p/"+topic.post+"/";
    const credit=document.createElement("a");credit.href=postURL;credit.target="_blank";credit.rel="noopener noreferrer";credit.textContent="@da1a.murasy";
    const figcaption=exhibit.querySelector("figcaption");figcaption.textContent=caption+" · ";figcaption.append(credit);
    const source=exhibit.querySelector(".source");
    if(!topic.source){source.href=postURL;source.innerHTML="DALA MURASY · Жарияланымды ашу"+icon("link")}
  }
  if(showYurt)exhibit.querySelector(".detail-layout").before(viewer);
  else clearYurtLink();
  if(search.open)search.close();
  if(!exhibit.open)exhibit.showModal();
  exhibit.scrollTop=0;
  (showYurt?$("#yurt-title"):$("#exhibit-title")).focus({preventScroll:true});
}
function clearYurtLink(){
  if(location.hash==="#kiiz-ui")history.replaceState(null,"",location.pathname+location.search+"#halls");
}
function openLinkedExhibit(){if(location.hash==="#kiiz-ui")openTopic(0,0)}
window.addEventListener("hashchange",openLinkedExhibit);
exhibit.addEventListener("close",clearYurtLink);
openLinkedExhibit();
$("#hall-grid").addEventListener("click",e=>{const b=e.target.closest("[data-room]");if(b)openTopic(Number(b.dataset.room),Number(b.dataset.item))});
$(".album-grid").addEventListener("click",event=>{
  const b=event.target.closest("[data-album]");if(!b)return;
  const hi=halls.findIndex(h=>h.topics.some(t=>t.name===b.dataset.album));
  openTopic(hi,halls[hi].topics.findIndex(t=>t.name===b.dataset.album));
});
exhibit.addEventListener("click",event=>{
  const tab=event.target.closest("[data-topic]");
  if(tab)openTopic(currentHall,Number(tab.dataset.topic));
  if(event.target.closest("[data-next]")){
    if(currentHall<halls.length-1)openTopic(currentHall+1);
    else{exhibit.close();$("#halls").scrollIntoView();$(".hall-card").focus({preventScroll:true})}
  }
});
for(const dialog of [search,exhibit])dialog.addEventListener("click",e=>{
  if(e.target.closest("[data-close]"))dialog.close();
  if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
});
const slides=[
  {image:"ig-yurt",hi:0,ti:0,description:"Шаңырақтан ошаққа дейін. Үйдің ішін аралап, әр бұйымның орнын үш өлшемді үлгіден көріңіз.",button:"Киіз үйді аралау",credit:"Фото · @da1a.murasy"},
  {image:"orteke",hi:3,ti:1,description:"Домбырашы ішекті қаққанда ағаш теке қалай билейді? Қуыршақтың аяқтарына назар аударыңыз.",button:"Ортекені көру",credit:"Музей жобасына ұсынылған фото"},
  {image:"ig-eagle",hi:6,ti:0,description:"Құсбегінің қолына қонған қыран. Қазақтың аңшылық дәстүрін музей альбомындағы фотосуреттен таныңыз.",button:"Фотосуретті көру",credit:"Фото · @da1a.murasy"}
];
let activeSlide=0;
$(".hero-pages").innerHTML=slides.map((s,i)=>'<button type="button" data-slide="'+i+'" aria-pressed="'+(i===0)+'">'+halls[s.hi].topics[s.ti].name+'</button>').join("");
$(".hero-pages").addEventListener("click",event=>{
  const b=event.target.closest("[data-slide]");if(!b)return;
  activeSlide=Number(b.dataset.slide);
  const s=slides[activeSlide], hall=halls[s.hi];
  $(".hero-picture").style.backgroundImage='url("assets/'+s.image+'.webp")';
  $("#feature-hall").textContent=hall.name;$("#hero-title").textContent=hall.topics[s.ti].name;
  $(".hero-description").textContent=s.description;$("#feature-open").textContent=s.button;$("#feature-credit").textContent=s.credit;
  $(".hero-pages").querySelectorAll("button").forEach((btn,i)=>btn.setAttribute("aria-pressed",String(i===activeSlide)));
});
$("#feature-open").addEventListener("click",()=>{const s=slides[activeSlide];openTopic(s.hi,s.ti)});
const query=$("#query");
function renderSearch(){
  const term=query.value.trim().toLocaleLowerCase("kk");
  const matches=halls.flatMap((h,hi)=>h.topics.map((t,ti)=>({h,t,hi,ti}))).filter(({h,t})=>(h.name+" "+t.name+" "+t.text).toLocaleLowerCase("kk").includes(term));
  $(".result-count").textContent=matches.length?(term?"Табылған тақырып саны — "+matches.length:"Барлық тақырыптар"):"Ештеңе табылмады. Басқа сөзді қолданып көріңіз.";
  $("#results").innerHTML=matches.map(({h,t,hi,ti})=>'<button class="result" data-room="'+hi+'" data-item="'+ti+'"><span>'+t.name+'</span><small>'+h.name+'</small></button>').join("");
}
$("#open-search").addEventListener("click",()=>{query.value="";renderSearch();search.showModal();query.focus()});
query.addEventListener("input",renderSearch);
$("#results").addEventListener("click",e=>{const b=e.target.closest(".result");if(b)openTopic(Number(b.dataset.room),Number(b.dataset.item))});
const navLinks=[...document.querySelectorAll(".bar nav a")];
function highlightNav(){const id=$("#about").getBoundingClientRect().top<innerHeight*.55?"#about":$("#halls").getBoundingClientRect().top<innerHeight*.55?"#halls":"#top";for(const a of navLinks){if(a.hash===id)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")}}
window.addEventListener("scroll",highlightNav,{passive:true});highlightNav();
