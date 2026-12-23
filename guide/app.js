"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const gazette=window.PRODUCT_DATA;
const portraits=new Map(gazette.cards.map(x=>[x.id,x]));
const walks=[
 {key:"barber",ids:["0414","1122"],work:260,
  heading:["上一位理发师，究竟是谁？","Who cut your hair last time?"],
  copy:["围布一系，师傅就说上回剪斜了，没层次。可你上一次来的，明明就是这家店。翻到第 260 篇，看看一句埋怨，怎么牵出五张人物卡。","Before the cape is even tied, the barber is blaming your last haircut. But you came to this very shop last time. Follow work 260 from a passing remark to five illustrated cards."],
  captions:["The previous barber","The town barber"],action:["沿第 260 篇找人 ↓","Follow work 260 ↓"]},
 {key:"stall",ids:["0206","0880"],work:225,
  heading:["摆摊和开店，哪种更体面？","A street stall or a shopfront?"],
  copy:["一边是铁板上的烤冷面，一边是十一点才开门、下午四点就打烊的店。谁挣得多，谁更有面子？从第 225 篇的两张卡，读读这两笔账。","One vendor works over a sizzling griddle. A shop opens at eleven and closes at four. Follow two cards in work 225 to see why a good living and a good reputation can pull in different directions."],
  captions:["Noodle vendor","Shopkeeper"],action:["看第 225 篇的七张卡 ↓","See all seven cards ↓"]},
 {key:"names",ids:["0005","2978"],work:16,
  heading:["两个陆国富，该翻哪一页？","Two cards for Lu Guofu. Which one?"],
  copy:["一个开理发店，另一个的故事从初中毕业讲起。人名簿里，他俩的名字分毫不差。认准编号再往下读，0005 通往 31 篇作品，2978 只通往第 155 篇。","One owns a barbershop. The other’s story begins after middle school. They share the same name in the directory. Follow the numbers to keep them apart. Card 0005 leads to 31 works and 2978 to work 155 alone."],
  captions:["Lu Guofu · 31 works","Lu Guofu · 1 work"],action:["并排找出两张同名卡 ↓","Find both namesakes ↓"]}
];
const catalogTypes=[["","全部类型","All types"],["县城原型","县城原型","Archetypes"],["具名人物","具名人物","Named characters"],["亲友熟人","亲友熟人","Family and friends"]];
const cardURL=x=>"../site/character.html?card="+x.slug;
const cleanCard=s=>s.trim().normalize("NFKC").toLowerCase();
let walk=walks.find(w=>w.key===loc.searchParams.get("walk"))||walks[0];
let card=portraits.get(loc.searchParams.get("card"))||portraits.get(walk.ids[0]);
let work=Number(loc.searchParams.get("work")||walk.work);
if(!card.works.includes(work))work=card.works[0];
let listPage=0, initialCard=true;
const batch=6;
function keepCard(){
 loc.searchParams.set("walk",walk.key);
 loc.searchParams.set("card",card.id);
 loc.searchParams.set("work",work);
 sync();
}
function illustration(holder,x,caption){
 link(holder,cardURL(x),"");
 const img=add(holder,"img","");
 img.alt=x.name+t("原画"," · original portrait");img.width=864;img.height=1152;img.src="../"+x.image;
 const note=add(holder,"span","","print-note");
 add(note,"b",x.id);add(note,"span",caption);
}
function showWalk(){
 const title=$("walk-title");title.replaceChildren();
 if(en)title.textContent=walk.heading[1];
 else{
   const parts=walk.heading[0].split("，");
   add(title,"span",parts[0]+"，");add(title,"span",parts[1]);
 }
 msg("walk-copy",pair(walk.copy));msg("follow",pair(walk.action));
 $("twins").replaceChildren();
 walk.ids.forEach((id,i)=>{
   const x=portraits.get(id);
   illustration(add($("twins"),"a","","print"),x,t(x.name,walk.captions[i]));
 });
 for(const b of document.querySelectorAll("[data-walk]")){
  toggle(b,b.dataset.walk===walk.key);
  b.onclick=()=>{
    walk=walks.find(w=>w.key===b.dataset.walk);
    openWalk();showWalk();
  };
 }
 $("follow").href=walk.key==="names"?"#people":"#trail";
 $("follow").onclick=()=>openWalk();
}
function openWalk(){
 $("query").value=walk.key==="names"?"县城陆国富":"";
 $("whole").checked=walk.key==="names";
 $("category").value="";
 selectPortrait(portraits.get(walk.ids[0]),walk.work);
}
function listPeople(pin=false){
 const q=cleanCard($("query").value),type=$("category").value;
 const list=gazette.cards.filter(x=>{
  if(type&&x.type!==type)return false;
  if(!q)return true;
  if($("whole").checked)return cleanCard(x.name)===q;
  if(/^[0-9]{1,4}$/.test(q))return +x.id===+q;
  if(/^[0-9]{4}-/.test(q))return x.slug===q;
  return [x.name,x.slug,...x.aliases,...x.tags].some(value=>cleanCard(value).includes(q));
 });
 const pos=list.indexOf(card);
 if(pin&&pos>=0)listPage=Math.floor(pos/batch);
 const pages=Math.ceil(list.length/batch);
 listPage=Math.max(0,Math.min(pages-1,listPage));
 msg("matches",list.length+" / "+gazette.cards.length);
 msg("range",pages?listPage+1+" / "+pages:"—");
 $("prev").disabled=listPage===0;$("next").disabled=listPage+1>=pages;
 $("names").replaceChildren();
 if(list.length&&pos===-1){
   const info=add($("names"),"p",t("已选 "+card.id+" 不在当前结果中。请选择下方人物。","The selected card "+card.id+" is outside these results. Choose a name below."));
   info.className="outside";
 }
 if(!list.length)add($("names"),"p",t("没有符合条件的人物。试试清除筛选或使用完整编号。","No matches. Clear the filters or try a full ID."));
 for(const x of list.slice(listPage*batch,listPage*batch+batch)){
   const b=add($("names"),"button","");
   b.dataset.card=x.id;
   add(b,"b",x.id);add(b,"span",x.name);add(b,"span",x.works.length+t(" 篇",x.works.length===1?" work":" works"));
   toggle(b,x===card);
   b.onclick=()=>{selectPortrait(x);readHere()};
 }
}
function readHere(){
 $("trail").focus({preventScroll:true});
 $("trail").scrollIntoView({block:"start"});
}
function selectPortrait(x,from=x.works[0]){
 card=x;work=x.works.includes(from)?from:x.works[0];showCard();listPeople(true);keepCard();
}
function showCard(){
 const kind=catalogTypes.find(x=>x[0]===card.type);
 msg("card-type",card.id+"　/　"+kind[en?2:1]);
 msg("card-name",card.name);msg("labels",card.tags.join(" · ")||card.slug);
 msg("counts",t(card.works.length+" 篇作品　"+card.notes+" 条资料说明",card.works.length+" indexed · "+card.notes+(card.notes===1?" note":" notes")));
 illustration($("portrait"),card,t("完整造像","Original art"));
 link($("original"),cardURL(card),t("打开人物故事 ↗","Read in Chinese ↗"));
 link($("read-text"),"../gallery/characters/"+card.slug+"/dossier.md",t("档案原文","Dossier"));
 $("work-id").replaceChildren();
 for(const number of card.works){
   const option=add($("work-id"),"option",t("第 "+number+" 篇","Work "+number));option.value=number;
 }
 $("work-id").value=String(work);
 $("external").href=gazette.works[String(work)];
 const group=gazette.cards.filter(x=>x.works.includes(work)&&x!==card);
 msg("related",t("第 "+work+" 篇还收录了 "+group.length+" 张卡","Other cards for work "+work+" ("+group.length+")"));
 $("nearby").replaceChildren();
 for(const x of group){
  const b=add($("nearby"),"button",x.id+"　"+x.name);
  b.dataset.related=x.id;
  b.onclick=()=>{resetPicker();selectPortrait(x,work);readHere()};
 }
 const credit=[gazette.credit+"｜"+card.id+" "+card.name,gazette.pages+"site/character.html?card="+card.slug,gazette.repository,"CC BY-NC-ND 4.0 · "+gazette.license,gazette.repository+"/blob/main/ASSET-LICENSE.md"].join("\n");
 msg("credit",credit);$("copy-credit").onclick=()=>take(credit);
 $("commands").replaceChildren();
 for(const [what,params] of [[t("人物与原图路径","Card and image files"),"show "+card.id],[t("列出同篇人物","List cards for this work"),"work "+work],[t("对照两份出处","Compare the two lists"),"sources "+card.id],[t("输出原卡署名","Print a credit"),"cite "+card.id]]){
  const line=add($("commands"),"div","","line");
  add(line,"strong",what);
  const command="python tools/characters.py "+params;
  const b=add(line,"button",t("复制","Copy"),"textlink");b.onclick=()=>take(command);
  b.setAttribute("aria-label",b.textContent+" "+what);
  add(line,"code",command);
 }
}
function resetPicker(){
 $("query").value="";$("category").value="";$("whole").checked=false;listPage=0;
}
function product(){
 const type=$("category").value;
 $("category").replaceChildren();
 for(const x of catalogTypes)add($("category"),"option",x[en?2:1]).value=x[0];
 $("category").value=type;
 $("query").placeholder=t("编号、别名、标签或代号","ID, name, tag or slug");
 if(initialCard&&walk.key==="names"&&walk.ids.includes(card.id)){
  $("query").value=card.name;$("whole").checked=true;
 }
 for(const id of ["query","whole","category"])$(id).oninput=()=>{listPage=0;listPeople()};
 for(const b of document.querySelectorAll("[data-type]"))b.onclick=()=>{
  resetPicker();$("category").value=b.dataset.type;listPeople();
  $("people").scrollIntoView();$("query").focus({preventScroll:true});
 };
 $("reset-list").onclick=()=>{resetPicker();listPeople();$("query").focus()};
 $("prev").onclick=()=>{listPage--;listPeople()};$("next").onclick=()=>{listPage++;listPeople()};
 $("work-id").onchange=()=>{work=+$("work-id").value;showCard();keepCard()};
 $("share").onclick=()=>{
  const url=new URL("guide/",gazette.pages);
  for(const [k,v] of Object.entries({lang:en?"en":"zh",walk:walk.key,card:card.id,work}))url.searchParams.set(k,v);
  url.hash="trail";take(url.href);
 };
 $("look-barber").onclick=()=>{resetPicker();selectPortrait(portraits.get("1122"),260)};
 showWalk();listPeople(initialCard);showCard();initialCard=false;
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
