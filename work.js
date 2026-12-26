const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const films=[
 {id:'chiangmai',name:['清邁旅行日記','Chiang Mai'],title:'Chiang Mai',time:'01:00',main:'chiangmai-cover',
 source:['泰北旅行 Vlog　 /　 洪景璿剪輯','Northern Thailand travel vlog edited by Harry Hung'],
 summary:['從早餐桌切到機車後座，跟著街景穿過市區。到了寺院，鏡頭從金塔往上看，再穿過山霧，帶出白廟的全景。','From the breakfast table to the back of a scooter, the streets of Chiang Mai roll past. A glance up at a golden stupa leads through mountain mist to a wide view of the White Temple.'],
 role:['旅行短片剪輯','Travel video editing'],
 beats:[[10,'cm10','穿過街道','On the road'],[26,'cm26','仰望金塔','Golden stupa'],[38,'cm38','白廟全景','White Temple']] },
 {id:'breaths',name:['屏息之間','Between Breaths'],title:'Between Breaths',time:'02:10',main:'z70.1',
 source:['《擬音之旅》課程素材剪輯作品','Editing study using footage from the Foley Journey course'],
 summary:['雪地裡的馬蹄切到沙丘上的車輪，兩個場景靠運動的方向和聲音接在一起。我讓沙丘上的人影多停一拍，接著用火車、爐火和火舞把節奏推快。這是我為無旁白形象片安排起伏的方式。','A horse crosses the snow. A motorcycle takes over in the dunes. I matched movement across the cut, held on the ridge, then picked up the pace with a locomotive, a furnace and a fire performer. Sound carries the story without a voice-over.'],
 role:['剪輯、聲音設計、調色、AI 輔助剪輯','Editing, sound design, colour and AI-assisted editing'],
 beats:[[18,'B21','雪地裡的動勢','Motion in snow'],[31,'c32.3','留在稜線上','Hold on the ridge'],[85,'c87','蒸汽與爐火','Steam to fire']]},
 {id:'tesla',name:['特斯拉車款比較','Tesla comparison'],title:'Tesla comparison',time:'01:34',main:'047',
 source:['影視颶風課程素材剪輯作品，非商業委託','Editing study using MediaStorm course footage. Not commissioned.'],
 summary:['車上能玩遊戲嗎？我從主持人的提問切到螢幕操作，再用快速交替的車身特寫引出兩款車。談內裝時，我把剪輯速度放慢，讓人有時間看清飾板材質和後座空間。','Can you play games in a car? I cut from the presenter to the touchscreen, then used a fast sequence of exterior details to introduce the two cars. I slowed down for the interior comparison so viewers could inspect the trim and rear seats.'],
 role:['選鏡、剪輯、動態字幕、調色、音效與配樂編排、AI 輔助剪輯','Shot selection, editing, animated captions, colour, sound effects, music editing and AI-assisted editing'],
 beats:[[30,'033','口播接示範','From host to demo'],[42,'045','車款切換','Matching the cars'],[74,'077','後座空間比較','Rear seat comparison']]}
]
const sets=[
 [['街頭黑白','Monochrome'],[35,214,39,193,84,190],['單車過街','門前的人','沿牆而坐','馬具','林蔭下','馬車過街'],['Cyclist','Doorway','Along the wall','Harness','Under the trees','Passing carriage']],
 [['街頭色彩','Street colour'],[41,213,186,38,191,17],['噴泉','電車','黃衣畫者','藍色外送袋','馬車上的乘客','白鴿'],['Fountain','Tram','Painter in yellow','Blue delivery bag','Passengers','White doves']],
 [['窗光','Window light'],[154,231,32,205,233,237],['窗前剪影','高窗下','燭光','穿過拱窗','彩窗','金色光束'],['Silhouette','Tall windows','Candlelight','Arched windows','Stained glass','Gold light']],
 [['建築內景','Interiors'],[25,200,184,153,167,178],['穹頂','中軸','天井','石雕','幾何線條','展廳'],['Dome','Central aisle','Skylight','Sculpture','Geometry','Gallery']],
 [['河岸','Riverside'],[86,135,77,93,130,146],['橋下','暮色','遛狗的人','逆光','日落','夜色倒影'],['Under the bridge','Dusk','Dog walker','Backlight','Sunset','Reflections']],
 [['車身','Automotive'],[244,252,49,248,254,250],['銅色引擎蓋','車尾','街角紅車','銀色車頭','紅色車身','展廳裡的跑車'],['Copper bonnet','Rear panel','Red car on the corner','Silver grille','Red bodywork','Showroom']]
]
const photos=sets.flatMap(([title,ids,z,e],s)=>ids.map((id,i)=>({title,id,caption:[z[i],e[i]],s,tall:[214,213,231,233,200,153,135,252,248,250].includes(id)})))
let en=new URLSearchParams(location.search).get('lang')==='en',set=-1,pos=0
const L=(z,e)=>en?e:z,word=a=>a[Number(en)]
function render(){
 document.documentElement.lang=en?'en':'zh-Hant'
 $$('[data-en]').forEach(el=>{el.dataset.zh??=el.textContent;el.textContent=en?el.dataset.en:el.dataset.zh})
 $('#language').textContent=L('EN','中文');$('#language').ariaLabel=L('English','繁體中文')
 const expanded=$$('details[open]').map(d=>d.id)
 $('#cases').innerHTML=films.map(f=>`
 <article id="${f.id}" class="film">
 <div class="bill">
 <button class="playarea poster" data-movie="${f.id}" aria-label="${L('播放','Play ')+word(f.name)}"><img loading="lazy" src="media/${f.main}.webp" alt="">
 <span class="action"><i></i>${L('播放全片','Play film')}　${f.time}</span></button>
 <div class="caption"><h2>${f.id==='tesla'?'TESLA':f.title}</h2>
 <p><strong>${L(f.name[0],f.id==='chiangmai'?'Travel vlog':f.id==='tesla'?'Product comparison':'Film edit')}</strong><span>${f.id==='chiangmai'?L('旅行短片剪輯','Editing'):f.id==='tesla'?L('剪輯、動態字幕、調色','Editing, motion type, colour'):L('剪輯、調色、聲音設計','Editing, colour, sound design')}</span></p></div>
 </div>
 <details id="${f.id}-edit" ${expanded.includes(f.id+'-edit')?'open':''}>
 <summary><span>${word(f.source)}</span><b>${L('剪輯解析與片段','Notes & scenes')}</b></summary>
 <div class="notes"><div><h3>${f.id==='chiangmai'?L('從街道到山霧','From city streets to mountain mist'):f.id==='tesla'?L('從一個問題帶出兩款車','Two cars, one question'):L('從馬蹄到車輪','From hooves to wheels')}</h3>
 <p>${word(f.summary)}</p><p class="role">${L('我負責','My role')+'　'+word(f.role)}</p></div>
 <div class="cuts">
 ${f.beats.map(([sec,img,z,e])=>`<button data-movie="${f.id}" data-time="${sec}"><img loading="lazy" src="media/${img}.webp" alt=""><span><b>${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}</b>${L(z,e)}</span></button>`).join('')}</div></div></details></article>`).join('')
 $('.filters').innerHTML=[['全部','All'],...sets.map(s=>s[0])].map((title,i)=>'<button data-set="'+(i-1)+'">'+word(title)+'</button>').join('')
 gallery()
}
function gallery(){
 $$('.filters button').forEach((el,i)=>el.setAttribute('aria-pressed',set===i-1))
 const tile=i=>{const f=photos[i];return `<button data-photo="${i}" style="--ratio:${f.tall?'0.666667':'1.5'}"><img src="media/p${f.id}.webp" loading="lazy" alt="${word(f.caption)}"></button>`}
 $('#gallery').innerHTML=sets.map(([title,ids],j)=>{
 if(set!==-1&&j!==set)return ''
 let lines=''
 for(let k=0;k<6;k+=3)lines+='<div class="row">'+[0,1,2].map(i=>tile(j*6+k+i)).join('')+'</div>'
 return `<article><h3>${word(title)} <small>${en?title[0]:title[1]}</small></h3>${lines}</article>`
 }).join('')
}
const dialog=$('#viewer'), video=$('#viewer video'), image=$('.stage img')
function openMedia(movie){
 video.hidden=!movie; image.hidden=movie;$('#controls').hidden=movie;$('#source').hidden=!movie
 if(!dialog.open){dialog.showModal();document.body.style.overflow='hidden'}
}
let player
let visitedEmbed=false
window.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement?.tagName==='IFRAME')visitedEmbed=true},100))
function play(id,seconds){
 if(visitedEmbed){const frame=$('iframe');frame.src=frame.src;visitedEmbed=false}
 const f=films.find(i=>i.id===id)
 dialog.classList.remove('vertical')
 openMedia(true)
 $('#label').textContent=f?word(f.name):'Harry Hung / Showreel 2026'
 $('#source').textContent=f?word(f.source):L('攝影／洪景璿　剪輯片段／《擬音之旅》與影視颶風課程素材','Photography by Harry Hung. Footage from the Foley Journey and MediaStorm courses.')
 video.poster='media/'+(f?f.main:'z28')+'.webp'
 const url='media/'+id+'/stream.m3u8'
 if(video.canPlayType('application/vnd.apple.mpegurl') && /Apple/.test(navigator.vendor)){
  video.src=url
  video.onloadedmetadata=()=>{if(seconds)video.currentTime=seconds}
 }else if(window.Hls&&Hls.isSupported()){
  player=new Hls({enableWorker:false,startPosition:seconds,maxBufferLength:18})
  player.on(Hls.Events.ERROR,(_,error)=>{
   if(error.fatal)$('#source').textContent=L('影片連線中斷，請關閉後重試。','Stream interrupted. Close the player and try again.')
  })
  player.attachMedia(video)
  player.loadSource(url)
 }else{
  video.src=url
  video.onloadedmetadata=()=>{if(seconds)video.currentTime=seconds}
 }
 video.play().catch(err=>{if(err.name==='NotSupportedError')$('#source').textContent=L('無法載入影片，請重新整理頁面後再試。','Video unavailable. Refresh and try again.')})
}
function show(i){
 openMedia(false)
 const n=set<0?36:6,offset=set<0?0:set*6
 pos=offset+((i-offset+n)%n)
 const f=photos[pos]
 image.src='media/'+f.id+'.webp';image.alt=word(f.caption)
 $('#label').textContent=word(f.title)+'　/　'+image.alt
 $('#controls span').textContent=(pos-offset+1)+' / '+n
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if(d.movie)play(d.movie,Number(d.time||0))
 if(d.set){set=+d.set;gallery();$('#photo').scrollIntoView()}
 if(d.photo)show(+d.photo)
})
$('#language').onclick=()=>{en=!en;const url=new URL(location.href);if(en)url.searchParams.set('lang','en');else url.searchParams.delete('lang');history.replaceState(null,'',url);render()}
function updateNav(){
 const active=['contact','about','design','photo','film'].find(id=>$('#'+id).getBoundingClientRect().top<=innerHeight*.4)||'film'
 $$('.links a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(active==='design'?'photo':active)))
 $('nav').classList.toggle('scrolled',scrollY>60)
}
addEventListener('scroll',updateNav,{passive:true})
addEventListener('resize',updateNav)
updateNav()
$('#next').onclick=()=>show(pos+1);$('#prev').onclick=()=>show(pos-1)
$('#close').onclick=()=>dialog.close()
dialog.onclose=()=>{dialog.classList.remove('vertical');video.pause();video.onloadedmetadata=null;player?.destroy();player=null;video.removeAttribute('src');video.load();document.body.style.overflow=''}
dialog.onclick=e=>{if(e.target===dialog||e.target===$('.stage')) dialog.close()}
dialog.onkeydown=e=>{if(!image.hidden&&e.key.startsWith('Arrow')){if(e.key==='ArrowRight')show(pos+1);if(e.key==='ArrowLeft')show(pos-1)}}
let start
image.ontouchstart=e=>start=e.touches[0].clientX
image.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>50)show(pos-Math.sign(dx))}
$('#copy').onclick=async function(){
 try{await navigator.clipboard.writeText($('.mail a').textContent);this.textContent=L('已複製','Copied')}
 catch{let r=document.createRange();r.selectNodeContents($('.mail a'));window.getSelection().removeAllRanges();window.getSelection().addRange(r);this.textContent=L('請複製選取的信箱','Copy selected email')}
 setTimeout(()=>this.textContent=L('複製信箱','Copy email'),2300)
}
render()

if(['#design','#benshan','#chiangmai','#breaths','#tesla','#photo','#about','#contact'].includes(location.hash)){
 const target=document.getElementById(location.hash.slice(1))
 document.fonts.ready.then(()=>target.scrollIntoView({behavior:'instant'}))
}
