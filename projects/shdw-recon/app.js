/* SHDW Recon - original browser map. Positions sourced from lastasylum.gg/en/map/cities. */
"use strict";
const DATA = [
"Old Oak|1|39|935|Timber Output +5%",
"Gravel Slope|1|135|941|Grain Output +5%",
"Windmill Town|1|265|947|Timber Output +5%",
"Plaster Wall|1|501|946|Grain Output +5%",
"Raven's Roost|1|655|938|Grain Output +5%",
"Bluestone Slope|1|752|964|Timber Output +5%",
"Wheatsheaf|1|896|962|Grain Output +5%",
"Stonebrook Town|1|955|919|Timber Output +5%",
"Stag Path|1|948|783|Grain Output +5%",
"Broken Bridgehead|1|304|833|Timber Output +5%",
"Opal Mine|1|65|820|Grain Output +5%",
"Redsoil Wastes|1|115|745|Grain Output +5%",
"Fisher's Bay|1|256|738|Timber Output +5%",
"Birchwood Grove|1|851|718|Timber Output +5%",
"Pinewood Grove|1|963|657|Grain Output +5%",
"Millstone Creek|1|35|643|Timber Output +5%",
"Crow's Beak|1|104|576|Grain Output +5%",
"Springhead|1|951|528|Timber Output +5%",
"Mossy Crag|1|944|399|Timber Output +5%",
"Fox Den|1|41|485|Grain Output +5%",
"Maple Town|1|33|369|Timber Output +5%",
"Graywolf Vale|1|120|370|Grain Output +5%",
"Mistveil Village|1|845|208|Grain Output +5%",
"Redbrick House|1|955|271|Grain Output +5%",
"Pinecone Market|1|931|166|Grain Output +5%",
"Scavenger|1|599|109|Grain Output +5%",
"Dripping Cavern|1|477|136|Timber Output +5%",
"Old Mill|1|132|202|Timber Output +5%",
"Eagles' Peak|1|39|192|Timber Output +5%",
"Dry Well|1|247|88|Grain Output +5%",
"Haystack|1|67|39|Grain Output +5%",
"Frostleaf Market|1|212|25|Timber Output +5%",
"Coal Pit|1|345|40|Grain Output +5%",
"Narroway|1|458|36|Timber Output +5%",
"Snail Shell|1|583|39|Grain Output +5%",
"Wildberry Thicket|1|714|34|Timber Output +5%",
"Lamp Pavilion|1|849|31|Grain Output +5%",
"Howling Vale|1|954|64|Timber Output +5%",
"Copper Street|2|388|928|Grain Gathering Speed +5%",
"Anvil Town|2|863|844|Herb Output +5%",
"Sailport|2|777|887|Herb Output +5%",
"Stonechant Market|2|598|877|Grain Gathering Speed +5%",
"Violet|2|498|817|Herb Output +5%",
"Whitestone Town|2|196|838|Grain Gathering Speed +5%",
"Amber Road|2|409|780|Herb Output +5%",
"Twinspire Town|2|731|777|Grain Gathering Speed +5%",
"Windwhisper Market|2|871|635|Grain Gathering Speed +5%",
"Goldgrain Town|2|154|659|Herb Output +5%",
"Nymph Falls|2|829|382|Grain Gathering Speed +5%",
"Lark Lane|2|140|479|Herb Output +5%",
"Blackwater Ferry|2|639|221|Grain Gathering Speed +5%",
"Rose Garden|2|745|221|Herb Output +5%",
"Greatwood Town|2|855|296|Herb Output +5%",
"Stagcall Vale|2|831|102|Grain Gathering Speed +5%",
"Beacon Point|2|728|134|Grain Gathering Speed +5%",
"Irongate Town|2|370|129|Herb Output +5%",
"Rose Court|2|239|306|Herb Output +5%",
"Stardust Road|2|238|190|Herb Output +5%",
"Sailshadow Harbor|2|109|297|Grain Gathering Speed +5%",
"Echo Town|2|128|106|Herb Output +5%",
"Drywell Tower|3|602|756|Herb Output +10%",
"Ironwall City|3|758|663|Grain Output +10%",
"Falcon's Keep|3|391|691|Timber Output +10%",
"Deepmere Town|3|295|658|Herb Output +10%",
"Gale Heights|3|219|583|Timber Output +10%",
"Holyspring City|3|833|549|Grain Output +10%",
"Silverleaf Grove|3|846|468|Herb Output +10%",
"Stormgate|3|206|411|Timber Output +10%",
"Frostwolf Camp|3|731|302|Grain Output +10%",
"Stillwater River|3|523|204|Grain Output +10%",
"Cliffside Citadel|3|402|235|Herb Output +10%",
"Cloudtop Highlands|3|311|244|Timber Output +10%",
"Dawnhold|4|503|682|Grain Gathering Speed +15%",
"Everpeak|4|716|566|Grain Gathering Speed +15%",
"Mithril Hall|4|704|370|Timber Output +15%",
"Phantom City|4|293|503|Herb Output +15%",
"Sandwind Keep|4|306|415|Grain Gathering Speed +15%",
"Emerald City|4|487|296|Grain Gathering Speed +15%",
"Sunspire City|4|580|290|Grain Output +15%",
"Temple of Nature|5|653|670|Grain Gathering Speed +20%",
"Temple of Order|5|381|603|Herb Output +20%",
"Temple of War|5|687|453|Grain Output +20%",
"Temple of Chaos|5|383|343|Timber Output +20%",
"Lionheart Fortress|6|578|570|Training Speed +5%",
"Nightfall Fortress|6|559|404|Research Speed +20%",
"Sky Fortress|6|421|485|Building Construction Speed +20%",
"Royal City|7|500|500|Overall March Speed +10%",
"East Turret|7|509|491|No separate bonus",
"West Turret|7|491|509|No separate bonus",
"South Turret|7|491|491|No separate bonus",
"North Turret|7|509|509|No separate bonus"
];
const colors={1:"#638568",2:"#e0c56f",3:"#cc8540",4:"#97449f",5:"#3a77d1",6:"#ee7540",7:"#e9cf9b"};
const cities=DATA.map((v,i)=>{const [name,level,x,y,bonus]=v.split("|");return {id:"c"+i,type:"city",name,level:+level,x:+x,y:+y,bonus};});
const players=[];let selection=null,listing="city",rect={x:0,y:0,w:1100,h:1100},drag=null;
const $=id=>document.getElementById(id);
const NS="http://www.w3.org/2000/svg";
function el(tag,attrs={},parent){const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(parent)parent.appendChild(n);return n;}
function txt(s){return String(s??"");}function safe(s){return txt(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function mapPoint(o){return {x:50+o.x,y:50+o.y};}
function allowed(o){let q=$("worldSearch").value.trim().toLowerCase(),type=$("filterType").value,level=+$("levelFilter").value;
return (type==="all"||o.type===type)&&(!level||o.level===level)&&(!q||[o.name,o.uid,o.x+":"+o.y,o.bonus,o.alliance].some(t=>txt(t).toLowerCase().includes(q)));}
function paint(){
const g=$("viewport");g.replaceChildren();
el("rect",{x:50,y:50,width:1000,height:1000,fill:"#102734",stroke:"#4e8d8f","stroke-width":3},g);
for(let i=0;i<=1000;i+=100){const p=i+50;el("line",{x1:p,y1:50,x2:p,y2:1050,class:"gridline"},g);el("line",{x1:50,y1:p,x2:1050,y2:p,class:"gridline"},g);
const a=el("text",{x:p,y:42,fill:"#83a3b0","font-size":"14","text-anchor":"middle"},g);a.textContent=i;
const b=el("text",{x:38,y:p+4,fill:"#83a3b0","font-size":"14","text-anchor":"end"},g);b.textContent=i;}
el("circle",{cx:550,cy:550,r:190,stroke:"#2b6474",fill:"#124354","fill-opacity":".22","stroke-opacity":".6","stroke-dasharray":"10,12"},g);
for(const o of [...cities,...players].filter(allowed)){const p=mapPoint(o);const node=el("g",{class:o.type+(selection?.id===o.id?" selected":""),tabindex:"0",role:"button","aria-label":o.name+" at "+o.x+":"+o.y},g);
if(o.type==="city"){el("circle",{cx:p.x,cy:p.y,r:o.level>=5?9:6,fill:colors[o.level]},node);}
else{el("circle",{cx:p.x,cy:p.y,r:12,fill:o.uid==="407942758776"?"#f27168":"#53d9d4"},node);el("circle",{cx:p.x,cy:p.y,r:4,fill:"#0b2731",stroke:"none"},node);}
if(o.type==="player"||o.level>=5){const label=el("text",{x:p.x+13,y:p.y-12,fill:"#d7eff3","font-size":"16","font-weight":"650"},node);label.textContent=o.name;}
node.addEventListener("click",e=>{e.stopPropagation();select(o,true);});node.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();select(o,true);}});}
$("resultCount").textContent=[...players,...cities].filter(allowed).length+" results";
}
function setView(){rect.w=Math.min(1100,Math.max(35,rect.w));rect.h=rect.w;rect.x=Math.min(1100-rect.w,Math.max(0,rect.x));rect.y=Math.min(1100-rect.h,Math.max(0,rect.y));$("mapSvg").setAttribute("viewBox",[rect.x,rect.y,rect.w,rect.h].join(" "));}
function fit(){rect={x:0,y:0,w:1100,h:1100};setView();}
function zoom(f,x=rect.x+rect.w/2,y=rect.y+rect.h/2){const old=rect.w;let w=Math.min(1100,Math.max(35,old*f));rect.x=x-(x-rect.x)*w/old;rect.y=y-(y-rect.y)*w/old;rect.w=w;rect.h=w;setView();}
function center(o){const p=mapPoint(o),w=Math.min(rect.w,240);rect={x:p.x-w/2,y:p.y-w/2,w,h:w};setView();}
function select(o,locate){selection=o;paint();drawList();drawDetail();if(locate)center(o);}
function drawList(){let a=(listing==="player"?players:cities).filter(allowed);$("itemList").innerHTML=a.length?"":"<p style='padding:12px'>No matches. Import a roster to add players.</p>";for(const o of a){const b=document.createElement("button");b.className="rowitem "+(o.type==="player"?"playerrow ":"")+(selection?.id===o.id?"active":"");
b.innerHTML='<span class="dot" style="'+(o.type==="city"?"background:"+colors[o.level]:"")+'"></span><span class="itemname"><strong>'+safe(o.name)+'</strong><small>'+safe(o.type==="city"?"Level "+o.level:o.alliance||"Player")+'</small></span><span class="coords">'+o.x+":"+o.y+"</span>";b.addEventListener("click",()=>select(o,true));$("itemList").appendChild(b);}}
function drawDetail(){if(!selection)return;const o=selection;
let desc=o.type==="city"?"Fixed city position from community directory":"Locally imported player snapshot; verify observation time";
let link=o.type==="player"?"https://www.lastasylumtracker.com/map?kid=376&x="+o.x+"&y="+o.y+"&uid="+encodeURIComponent(o.uid):"https://lastasylum.gg/en/map/cities";
$("detail").innerHTML='<span class="tag">'+(o.type==="city"?"CITY · LEVEL "+o.level:"TRACKED PLAYER")+'</span><h3>'+safe(o.name)+'</h3><p>'+desc+'</p><div class="facts"><div><small>X coordinate</small><b>'+o.x+'</b></div><div><small>Y coordinate</small><b>'+o.y+'</b></div><div><small>'+(o.type==="city"?"Occupation bonus":"Sanctuary")+'</small><b>'+safe(o.type==="city"?o.bonus:o.level??"Unknown")+'</b></div><div><small>'+(o.type==="city"?"Source":"Might")+'</small><b>'+safe(o.type==="city"?"Community directory":o.power??"Unknown")+'</b></div></div><a target="_blank" rel="noopener noreferrer" href="'+link+'">Open external source ↗</a>';}
function refresh(){paint();drawList();drawDetail();}
$("worldSearch").addEventListener("input",refresh);$("filterType").addEventListener("change",refresh);$("levelFilter").addEventListener("change",refresh);
$("findBtn").addEventListener("click",()=>{const hit=[...players,...cities].find(allowed);if(hit){listing=hit.type;tabs();select(hit,true);}});
function tabs(){$("playerTab").classList.toggle("active",listing==="player");$("cityTab").classList.toggle("active",listing==="city");drawList();}
$("playerTab").addEventListener("click",()=>{listing="player";tabs();});$("cityTab").addEventListener("click",()=>{listing="city";tabs();});
$("fitBtn").onclick=$("zoomFit").onclick=fit;$("zoomIn").onclick=()=>zoom(.72);$("zoomOut").onclick=()=>zoom(1.4);
const svg=$("mapSvg");svg.addEventListener("wheel",e=>{e.preventDefault();const r=svg.getBoundingClientRect(),x=rect.x+(e.clientX-r.left)/r.width*rect.w,y=rect.y+(e.clientY-r.top)/r.height*rect.h;zoom(e.deltaY>0?1.18:.84,x,y);},{passive:false});
svg.addEventListener("pointerdown",e=>{if(e.target.closest(".city,.player"))return;drag={x:e.clientX,y:e.clientY,ox:rect.x,oy:rect.y};svg.setPointerCapture(e.pointerId);$("mapbox").classList.add("dragging");});
svg.addEventListener("pointermove",e=>{if(!drag)return;const r=svg.getBoundingClientRect();rect.x=drag.ox-(e.clientX-drag.x)/r.width*rect.w;rect.y=drag.oy-(e.clientY-drag.y)/r.height*rect.h;setView();});
function stop(){drag=null;$("mapbox").classList.remove("dragging");}svg.addEventListener("pointerup",stop);svg.addEventListener("pointercancel",stop);
function importPlayers(data){const root=data.data||data;const a=Array.isArray(root)?root:root.alliance_members||root.members||root.Players||root.players||(root.alliance&&root.alliance.members)||[root];let count=0;
for(const v of a){const uid=txt(v.uid||v.PlayerId||v.player_id||"").trim(),x=Number(v.x??v.X),y=Number(v.y??v.Y);if(!uid||!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>999||y<0||y>999)continue;
const o={id:"p"+uid,type:"player",uid,name:txt(v.nick_name||v.nick||v.Name||v.name||uid),level:v.lv??v.level??v.SanctuaryLevel,power:v.power??v.Might,alliance:v.alliance_abbr||v.union_abbr||root.alliance_abbr||root.alliance_name||"Imported",x,y};
const k=players.findIndex(p=>p.uid===uid);if(k>=0)players[k]=o;else players.push(o);count++;}
listing="player";$("filterType").value="all";$("levelFilter").value="0";$("worldSearch").value="";tabs();refresh();alert("Imported "+count+" player records. Invalid or missing coordinates are skipped.");}
$("importFile").addEventListener("change",async e=>{const f=e.target.files?.[0];if(!f)return;try{importPlayers(JSON.parse(await f.text()));}catch(err){alert("Import failed: "+err.message);}e.target.value="";});
$("exportBtn").addEventListener("click",()=>{const blob=new Blob([JSON.stringify({server:376,exported_at:new Date().toISOString(),players},null,2)],{type:"application/json"});const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download="SHDWReconWatchlist.json";a.click();setTimeout(()=>URL.revokeObjectURL(u),5000);});
function page(p){for(const k of ["home","server","map"]){$(k+"Page").classList.toggle("hidden",k!==p);$(k+"Nav").classList.toggle("active",k===p);} $("pageTitle").textContent=p==="map"?"Server 376 — world map":p==="home"?"Kingdom intelligence":"Servers";}
$("homeNav").onclick=()=>page("home");$("serverNav").onclick=()=>page("server");$("mapNav").onclick=$("goMap").onclick=$("go376").onclick=()=>page("map");
fit();refresh();if(cities.length!==91)console.error("Expected 91 fixed locations, got",cities.length);
