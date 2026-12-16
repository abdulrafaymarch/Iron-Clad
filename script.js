/* =====================================================================
   IRON CLAD CLOTHING CO. — store logic

   HOW TO ADD OR CHANGE PHOTOS / PRODUCTS (no other file needs editing)
   ---------------------------------------------------------------------
   1. Put your photo in the  img/  folder (example: img/my-hoodie.jpg).
   2. In the PRODUCTS list below, copy one product block, then change
      id, name, price and write your photo path inside images: ["img/my-hoodie.jpg"].
      - You can list several photos: images: ["img/front.jpg","img/back.jpg","img/side.jpg"]
        (the popup shows them as Front / Back / Side).
      - sale: 0 means no discount. sale: 1800 means the customer pays 1800.
      - bg is the photo's background color (used to fill empty space). Optional.
      - cats: "new" shows it in New Arrivals, "best" shows it in Best Sellers.
   3. Save and refresh. The photo appears on the hanging rail, the shop,
      the product page, the cart and the popup automatically.
   Hero photo and logo are set in CONFIG just below.
   ===================================================================== */

const CONFIG={
 brand:"Iron Clad Clothing Co.", shortBrand:"IRON CLAD", currency:"PKR",
 whatsapp:"923019217944",              // order WhatsApp number: country code + digits only
 email:"hello@yourstore.com", phone:"+92 301 9217944", address:"Your store address, City, Pakistan",
 logo:"img/logo.png",                  // store logo (header + footer)
 heroImage:"img/hero.jpg",             // big photo on the home page
 social:[["Instagram","https://instagram.com/"],["Facebook","https://facebook.com/"],["TikTok","https://tiktok.com/"]]
};

const PRODUCTS=[
 {id:"urban-essence-set",name:"Urban Essence Hoodie, Shirt & Cargo Set",price:12500,sale:10500,images:["img/set-urban-essence.jpg"],bg:"#121213",colors:["Cream & Black"],stock:12,cats:["new","best"],fabric:"Premium fabric",fit:"Oversized",desc:"Oversized hoodie with bold artwork, matching shirt and cargo trousers. Defined by style, driven by confidence."},
 {id:"just-ride-tee",name:"Just Ride Graphic Tee",price:2400,sale:0,images:["img/tee-just-ride.jpg"],bg:"#eae8e9",colors:["Black"],stock:20,cats:["new","best"],fabric:"Premium cotton",fit:"Relaxed",desc:"Black tee with a bold ‘Just Ride’ motorcycle print on the back."},
 {id:"good-times-tee",name:"Good Times Retro Tee",price:2200,sale:0,images:["img/tee-good-times.jpg"],bg:"#d6d2c9",colors:["Cream"],stock:18,cats:["best"],fabric:"Premium cotton",fit:"Relaxed",desc:"Cream tee with a retro rainbow print. Good times, since 1975."},
 {id:"hoodie-tee-trouser-set",name:"Hoodie, Tee & Trouser Set",price:11500,sale:0,images:["img/set-hoodie-tee-trouser.jpg"],bg:"#222020",colors:["Black & Beige"],stock:10,cats:["new","best"],fabric:"Premium fabric",fit:"Oversized",desc:"Black oversized hoodie, drop-shoulder tee and wide-leg trousers. A full streetwear fit."},
 {id:"loading-personality-tee",name:"Loading Personality Tee",price:2200,sale:1900,images:["img/tee-loading-personality.jpg"],bg:"#d6d2c9",colors:["Black"],stock:16,cats:["best"],fabric:"Premium cotton",fit:"Relaxed",desc:"Black tee with a ‘Loading personality… 99%’ print."},
 {id:"take-me-home-tee",name:"Take Me Home Alien Tee",price:2200,sale:1800,images:["img/tee-take-me-home.jpg"],bg:"#d6d2c9",colors:["Black"],stock:14,cats:["new"],fabric:"Premium cotton",fit:"Relaxed",desc:"Black tee with a UFO and alien print. Nothing here."},
 {id:"oversized-tee-cargo-set",name:"Oversized Drop-Shoulder Tee & Cargo Set",price:7800,sale:0,images:["img/set-oversized-tee-cargo.jpg"],bg:"#181618",colors:["Cream & Black"],stock:12,cats:["new"],fabric:"Premium fabric",fit:"Oversized",desc:"Cream drop-shoulder tee with a DTF marble print and black cargo trousers."},
 {id:"error-404-tee",name:"Error 404 Soul Not Found Tee",price:2300,sale:0,images:["img/tee-error-404.jpg"],bg:"#d6d2c9",colors:["Black"],stock:15,cats:["best"],fabric:"Premium cotton",fit:"Relaxed",desc:"Black tee with a glitch-style ‘Error 404 — Soul not found’ print."},
 {id:"feeling-lucky-tee",name:"Feeling Lucky 777 Tee",price:2300,sale:0,images:["img/tee-feeling-lucky.jpg"],bg:"#d6d2c9",colors:["Maroon"],stock:15,cats:["best"],fabric:"Premium cotton",fit:"Relaxed",desc:"Maroon tee with a lucky 777 jackpot print."},
 {id:"polo-baggy-set",name:"Polo & Baggy Set",price:8500,sale:7200,images:["img/set-polo-baggy.jpg"],bg:"#1d1c1f",colors:["Black & Beige"],stock:10,cats:["new"],fabric:"Breathable fabric",fit:"Oversized",desc:"Premium collar polo with DTF artwork and baggy cargo trousers. Streetwear collection."},
 {id:"healing-era-tee",name:"Healing Era Tee",price:2200,sale:0,images:["img/tee-healing-era.jpg"],bg:"#d6d2c9",colors:["Pink"],stock:14,cats:[],fabric:"Premium cotton",fit:"Relaxed",desc:"Soft pink tee with a ‘Healing era — under construction’ heart print."},
 {id:"one-way-ticket-tee",name:"One Way Ticket Tee",price:2300,sale:0,images:["img/tee-one-way-ticket.jpg"],bg:"#d6d2c9",colors:["Off-White"],stock:14,cats:[],fabric:"Premium cotton",fit:"Relaxed",desc:"Off-white tee with a boarding pass print. One way ticket."},
 {id:"airplane-mode-tee",name:"Airplane Mode Tee",price:2200,sale:0,images:["img/tee-airplane-mode.jpg"],bg:"#d6d2c9",colors:["Sky Blue"],stock:14,cats:[],fabric:"Premium cotton",fit:"Relaxed",desc:"Sky blue tee with an airplane-mode switch print. Please don’t call."}
];

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s),RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>CONFIG.currency+" "+Math.round(n).toLocaleString("en-US");
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2000)}
const DB=PRODUCTS.map(p=>Object.assign({brand:"Iron Clad",sizes:["S","M","L","XL","XXL"],colors:["Black"],stock:10,cats:[],sale:0,bg:"#d6d2c9",images:[]},p));
const byId=id=>DB.find(p=>p.id===id),eff=p=>p.sale&&p.sale<p.price?p.sale:p.price,pct=p=>p.sale&&p.sale<p.price?Math.round((1-p.sale/p.price)*100):0;
const inCat=k=>k=="sale"?DB.filter(p=>pct(p)>0):DB.filter(p=>p.cats.includes(k));
const SWATCH={Black:"#15161a",Cream:"#f1e7cf","Cream & Black":"linear-gradient(135deg,#f1e7cf 50%,#15161a 50%)","Black & Beige":"linear-gradient(135deg,#15161a 50%,#e6d8b8 50%)",Maroon:"#4a0f1a",Pink:"#f6d4da","Sky Blue":"#dbe5f1","Off-White":"#ece6d6",Beige:"#e6d8b8",White:"#ffffff",Navy:"#1d2b45",Olive:"#6b6a3a",Grey:"#8a8d91"};
const swatch=c=>SWATCH[c]||"#999",LABELS=["Front","Back","Side"];

/* ---------- click sounds ---------- */
let AC,snd=true;
const tone=(f,d,v,ty,t0,f2)=>{if(!snd||!AC)return;const t=AC.currentTime+(t0||0),o=AC.createOscillator(),g=AC.createGain();o.type=ty||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.03)};
const Snd={init(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}if(AC&&AC.state==="suspended")AC.resume()},tick:()=>tone(2200,.025,.03,"triangle"),click:()=>tone(1000,.045,.06,"square",0,500),open:()=>{tone(520,.09,.06,"triangle");tone(780,.12,.06,"triangle",.07)},close:()=>tone(620,.12,.05,"triangle",0,330),add:()=>{tone(660,.12,.07);tone(990,.2,.07,"sine",.09)}};
addEventListener("pointerdown",Snd.init);addEventListener("keydown",Snd.init);

/* ---------- cart (saved in the browser, survives refresh) ---------- */
let CART=LS.get("ic_cart",[]).filter(c=>byId(c.id));
const cartSave=()=>{LS.set("ic_cart",CART);updBadge()};
function updBadge(){const n=CART.reduce((a,c)=>a+c.qty,0),b=$("#cc");b.textContent=n;b.hidden=!n}
function addCart(id,size,color,qty){const p=byId(id);if(!p||p.stock<1)return toast("Sorry, this item is out of stock");
 const k=CART.find(x=>x.id==id&&x.size==size&&x.color==color);if(k)k.qty=Math.min(p.stock,k.qty+qty);else CART.push({id,size,color,qty:Math.min(p.stock,qty)});
 cartSave();const cb=$("#cb");cb.classList.remove("bump");void cb.offsetWidth;cb.classList.add("bump");Snd.add();toast("Added to cart")}
const lines=()=>CART.map(c=>{const p=byId(c.id);return p&&Object.assign({p},c)}).filter(Boolean);
const total=()=>lines().reduce((a,l)=>a+eff(l.p)*l.qty,0);
const waNum=()=>String(CONFIG.whatsapp||"").replace(/\D/g,"");

/* ---------- quick-look popup ---------- */
const modal=$("#modal");let MP=null,MSZ="M";
const setTab=k=>{document.querySelectorAll("#views .vw").forEach((w,j)=>w.classList.toggle("on",j==k));document.querySelectorAll("#mtabs button").forEach((b,j)=>b.classList.toggle("on",j==k))};
function mszR(){$("#msz").innerHTML=MP.sizes.map(s=>`<button data-a="msize" data-s="${s}" class="${s==MSZ?"on":""}">${s}</button>`).join("")}
function openM(p){MP=p;hov=-1;hideTip();Snd.open();MSZ=p.sizes.includes("M")?"M":p.sizes[0];
 const im=p.images,n=im.length;const v=$("#views");v.style.setProperty("--n",Math.min(Math.max(n,1),3));v.style.background=p.bg;
 v.innerHTML=im.map((s,i)=>`<figure class="vw${i?"":" on"}"><img src="${esc(s)}" alt="${esc(p.name)}${n>1?" — "+(LABELS[i]||"view "+(i+1)):""}"><figcaption>${n>1?(LABELS[i]||"View "+(i+1)):""}</figcaption></figure>`).join("");
 $("#mtabs").innerHTML=n>1?im.map((s,i)=>`<button data-a="mtab" data-i="${i}" class="${i?"":"on"}">${LABELS[i]||"View "+(i+1)}</button>`).join(""):"";
 $("#mb").textContent=p.brand;$("#mn").textContent=p.name;$("#mp").innerHTML=priceH(p)+(pct(p)?`<em>${pct(p)}% off</em>`:"");$("#md").textContent=p.desc;
 $("#ml").innerHTML=[["Color",p.colors.join(", ")],["Fabric",p.fabric||"Premium fabric"],["Fit",p.fit||"Regular"],["Stock",p.stock>0?p.stock+" available":"Sold out"]].map(([a,b])=>`<li><span>${a}</span><b style="font-weight:600">${esc(b)}</b></li>`).join("");
 $("#mfull").href="#/p/"+p.id;mszR();modal.hidden=false}
function closeM(){modal.hidden=true;Snd.close()}

/* ---------- cards & pages ---------- */
const priceH=p=>`<span class="np">${money(eff(p))}</span>`+(pct(p)?` <s>${money(p.price)}</s>`:"");
const cardH=p=>`<a class="pc rv" href="#/p/${p.id}"><div class="im" style="background:${p.bg}"><img src="${esc(p.images[0])}" alt="${esc(p.name)}" loading="lazy" width="400" height="432">${pct(p)?`<span class="bd">-${pct(p)}%</span>`:""}${p.stock<1?`<span class="bd so">Sold out</span>`:""}</div><div class="pi"><small>${esc(p.brand)}</small><b>${esc(p.name)}</b><span>${priceH(p)}</span></div></a>`;
const grid=l=>l.length?`<div class="g">${l.map(cardH).join("")}</div>`:`<p class="mu">Nothing here yet.</p>`;
const skel=n=>`<div class="g">${"<div class=sk></div>".repeat(n)}</div>`;
const REV=[["Ayesha R.","The oversized fit is unreal. Heavy fabric, perfect drop shoulder, and it kept its shape after many washes.",5],["Hamza M.","Ordered on WhatsApp, super easy. The set fits exactly like the size guide said.",5],["Sara K.","Soft, structured and the print looks sharp. I get compliments every time I wear it.",5],["Bilal A.","Great quality for the price, and the stitching looks premium.",4],["Hira S.","Colors look just like the photos. The tee is my new favorite.",5],["Usman T.","Quality is easily on par with international brands I have bought before.",5]];
const AVC=["#5b6140","#4a3a2c","#1c1b19","#7a6a52","#8a4b2a","#3d5a80"];
const revH=l=>`<div class="rg">${l.map(([n,t,s],i)=>`<div class="rc rv"><div class="rw"><div class="av" style="background:${AVC[i%6]}">${n[0]}</div><div><b>${n}</b><div class="sr">${"★".repeat(s)}${"☆".repeat(5-s)}</div></div></div><p>${t}</p><span class="dm">Demo review</span></div>`).join("")}</div>`;

function home(){const mx=Math.max(0,...DB.map(pct)),ab=byId("hoodie-tee-trouser-set")||DB[0];
 return`<section class="hero"><div class="blob" style="width:420px;height:420px;background:#e6dccb;top:-80px;right:-60px"></div><div class="blob" style="width:300px;height:300px;background:#e8d6a8;bottom:-100px;left:10%;animation-delay:-5s"></div>
 <div class="w"><div class="hi"><small class="mu" style="letter-spacing:.2em">NEW SEASON · STREETWEAR</small><h1>WEAR YOUR IDENTITY.</h1><p>Premium streetwear cut for comfort, built to last and designed to be noticed. Wear your confidence. Own your identity.</p><div class="hb2"><a class="btn" href="#/shop">Shop Now</a><a class="btn o" href="#/shop/new">Explore Collection</a></div></div>
 <div class="hx"><div class="hf"><img src="${esc(CONFIG.heroImage)}" alt="${CONFIG.brand} collection" width="1080" height="1200"></div></div></div></section>
 <section class="rs" id="rs"><h2 class="rt">Noua colecție</h2><div id="pole"></div><div id="rail"></div><p class="rh">Drag the rail · click a piece for a quick look</p></section>
 <section class="sec"><div class="w"><h2 class="t rv">New Arrivals</h2><p class="mu rv">Fresh drops, just landed.</p>${grid(inCat("new").slice(0,8))}<p style="margin-top:26px"><a class="btn o" href="#/shop/new">View all new arrivals</a></p></div></section>
 <section class="sec" style="padding-top:0"><div class="w"><h2 class="t rv">Best Selling</h2><p class="mu rv">The pieces our customers keep coming back for.</p>${grid(inCat("best").slice(0,8))}</div></section>
 <section class="w"><div class="bn rv"><div><small style="letter-spacing:.2em;opacity:.7">LIMITED OFFER</small><h2>${mx?`Up to ${mx}% off`:"Seasonal sale"}</h2><p style="opacity:.75;margin:10px 0 0">Selected pieces at special prices while stock lasts.</p></div><a class="btn" href="#/shop/sale">Shop the sale</a></div></section>
 <section class="sec"><div class="w"><h2 class="t rv">WHAT OUR CUSTOMERS SAY</h2><p class="mu sm rv">Demo reviews — replace them with genuine customer feedback.</p>${revH(REV.slice(0,3))}<p style="margin-top:22px"><a class="btn o" href="#/reviews">All reviews</a></p></div></section>
 <section class="sec" style="padding-top:0"><div class="w ai"><img class="rv" src="${esc(ab.images[0])}" alt="" loading="lazy"><div class="rv" style="align-self:center"><h2 class="t">About our brand</h2><p class="mu">We started with one idea: clothing that feels as good as it looks. Premium fabric, oversized drop-shoulder fits and prints that last wash after wash.</p><a class="btn o" href="#/about">Our story</a></div></div></section>
 <section class="sec" style="padding-top:0"><div class="w"><div class="bn rv" style="background:var(--be);color:var(--ch)"><div><h2>Join the list</h2><p class="mu" style="margin:8px 0 0">New drops and offers, straight to your inbox.</p></div><form class="nl" data-f="news"><input class="in" name="em" type="email" required placeholder="Your email"><button class="btn">Subscribe</button></form></div></div></section>`}
let SORT="def";const SHOPT={new:"New Arrivals",best:"Best Sellers",sale:"Sale / Discount"};
function shop(cat){const T=RT;let l=cat?inCat(cat):DB.slice();if(SORT=="lo")l.sort((a,b)=>eff(a)-eff(b));if(SORT=="hi")l.sort((a,b)=>eff(b)-eff(a));
 setTimeout(()=>{if(T===RT){const g=$("#gr");if(g){g.innerHTML=grid(l);observe()}}},RM?0:380);
 return`<div class="w sec"><h1 class="t">${SHOPT[cat]||"All Products"}</h1><div class="srt"><span class="mu">${l.length} items</span><select data-c="sort"><option value="def">Featured</option><option value="lo"${SORT=="lo"?" selected":""}>Price: low to high</option><option value="hi"${SORT=="hi"?" selected":""}>Price: high to low</option></select></div><div id="gr">${skel(8)}</div></div>`}
let PS={},CUR=null;
function pdH(p){const g=p.images;return`<div class="gal"><div class="zm im" style="background:${p.bg}" onmousemove="zm(event,this)"><img src="${esc(g[PS.gi]||g[0])}" alt="${esc(p.name)}" width="600" height="650"></div>${g.length>1?`<div class="th">${g.map((s,i)=>`<button data-a="thumb" data-i="${i}" class="${i==PS.gi?"on":""}" style="background:${p.bg}" aria-label="Image ${i+1}"><img src="${esc(s)}" alt="" loading="lazy" width="72" height="78"></button>`).join("")}</div>`:""}</div>
 <div class="inf"><small class="mu">${esc(p.brand)}</small><h1>${esc(p.name)}</h1><div class="pr">${priceH(p)}${pct(p)?`<em>${pct(p)}% off</em>`:""}</div><p class="st">${p.stock>0?"In stock — "+p.stock+" left":"Out of stock"}</p><p class="mu" style="margin:0">${esc(p.desc)}</p>
 <b>Color: ${esc(p.colors[PS.ci])}</b><div class="sw">${p.colors.map((c,i)=>`<button data-a="color" data-i="${i}" title="${esc(c)}" aria-label="${esc(c)}" class="${i==PS.ci?"on":""}" style="background:${swatch(c)}"></button>`).join("")}</div>
 <b>Size</b><div class="sz">${p.sizes.map(s=>`<button data-a="size" data-s="${s}" class="${s==PS.size?"on":""}">${s}</button>`).join("")}</div>
 <div class="qr"><div class="qt"><button data-a="qty" data-d="-1" aria-label="Less">−</button><span>${PS.qty}</span><button data-a="qty" data-d="1" aria-label="More">+</button></div><button class="btn" data-a="add" ${p.stock<1?"disabled":""}>Add to Cart</button><button class="btn ol" data-a="buy" ${p.stock<1?"disabled":""}>Buy Now</button></div>
 <ul class="ml"><li><span>Fabric</span>${esc(p.fabric||"Premium fabric")}</li><li><span>Fit</span>${esc(p.fit||"Regular")}</li></ul></div>`}
function zm(e,el){const r=el.getBoundingClientRect();el.firstElementChild.style.transformOrigin=((e.clientX-r.left)/r.width*100)+"% "+((e.clientY-r.top)/r.height*100)+"%"}
function prod(id){const p=byId(id);if(!p)return nf();CUR=p;PS={size:p.sizes.includes("M")?"M":p.sizes[0],ci:0,qty:1,gi:0};document.title=p.name+" — "+CONFIG.shortBrand;
 const rel=DB.filter(x=>x.id!==p.id).slice(0,4);
 return`<div class="w"><div class="pd" id="pd">${pdH(p)}</div></div><section class="sec" style="padding-top:0"><div class="w"><h2 class="t">You may also like</h2>${grid(rel)}</div></section>`}
const nf=()=>`<div class="w sec"><h1 class="t">Page not found</h1><a class="btn" href="#/">Back home</a></div>`;
function cartP(){const L=lines();if(!L.length)return`<div class="w sec"><h1 class="t">Your cart</h1><p class="mu">Your cart is empty.</p><a class="btn" href="#/shop">Start shopping</a></div>`;
 return`<div class="w sec"><h1 class="t">Your cart</h1><div class="cr2"><div>${L.map((l,i)=>`<div class="ci"><img src="${esc(l.p.images[0])}" alt="" style="background:${l.p.bg}"><div><b>${esc(l.p.name)}</b><div class="mu sm">Size ${l.size} · ${esc(l.color)}</div><div>${money(eff(l.p))}</div><div class="qt" style="margin-top:8px"><button data-a="cq" data-i="${i}" data-d="-1">−</button><span>${l.qty}</span><button data-a="cq" data-i="${i}" data-d="1">+</button></div></div><div style="text-align:right"><b>${money(eff(l.p)*l.qty)}</b><br><button class="mu sm" style="background:none;border:0;text-decoration:underline" data-a="crm" data-i="${i}">Remove</button></div></div>`).join("")}</div>
 <aside class="sum"><h3 style="margin:0">Summary</h3><div><span>Subtotal</span><b>${money(total())}</b></div><p class="mu sm" style="margin:0">Delivery is confirmed with you on WhatsApp.</p><a class="btn" href="#/checkout">Checkout</a></aside></div></div>`}
function checkout(){const L=lines();if(!L.length)return cartP();const ok=!!waNum();
 return`<div class="w sec"><h1 class="t">Checkout</h1><div class="cr2"><form class="fm" data-f="order"><p class="mu" style="margin:0">Fill in your details, then send your order to us on WhatsApp.</p>${ok?"":`<div class="warn">The store’s WhatsApp number is not set yet. Set <b>CONFIG.whatsapp</b> at the top of script.js.</div>`}
 <label>Full name<input class="in" name="cn" required autocomplete="name"></label><label>Phone number<input class="in" name="cp" required type="tel" autocomplete="tel"></label><label>Delivery address<textarea class="in" name="ca" rows="3" required autocomplete="street-address"></textarea></label>
 <button class="btn ol" ${ok?"":"disabled"}>Order on WhatsApp</button><p class="mu sm" style="margin:0">This opens WhatsApp with your order filled in. Your order is only sent when you press Send there.</p></form>
 <aside class="sum"><h3 style="margin:0">Order summary</h3>${L.map(l=>`<div><span>${esc(l.p.name)} · ${l.size} · ${esc(l.color)} × ${l.qty}</span><b>${money(eff(l.p)*l.qty)}</b></div>`).join("")}<div style="border-top:1px solid var(--ln);padding-top:12px"><b>Total</b><b>${money(total())}</b></div></aside></div></div>`}
const ABOUT=[["Our Brand Story","Iron Clad began with a simple idea: clothing that looks sharp on day one and still feels great months later. We build pieces you reach for every day."],["Our Mission","Make premium streetwear comfortable, durable and fairly priced, so everyone can wear their confidence."],["Our Vision","To become a name people trust for everyday streetwear that feels as good as it looks."],["Why Choose Us","Honest pricing, clear sizing, quick WhatsApp ordering and real people answering your questions."],["Premium Fabric Quality","Quality fabric with a clean, structured drape and a soft feel against the skin."],["Comfort & Durability","Reinforced seams and details that hold their shape, wash after wash."],["Our Streetwear Identity","Oversized drop-shoulder fits, bold prints and a black-and-gold attitude."],["Customer Satisfaction","If something is not right, talk to us. We would rather fix it than lose you."]];
const about=()=>`<div class="w sec"><div class="ai"><div style="align-self:center"><h1 class="t">About ${CONFIG.brand}</h1><p class="mu">Wear your confidence. Own your identity. Defined by style, driven by confidence.</p><a class="btn" href="#/shop">Shop the collection</a></div><img src="${esc(CONFIG.heroImage)}" alt=""></div><div class="ab">${ABOUT.map(([h,t])=>`<div class="rv"><h3>${h}</h3><p>${t}</p></div>`).join("")}</div></div>`;
const reviews=()=>`<div class="w sec"><h1 class="t">Customer Reviews</h1><p class="mu sm">Demo reviews — replace them with genuine customer feedback.</p>${revH(REV)}</div>`;
const contact=()=>`<div class="w sec"><h1 class="t">Contact us</h1><div class="cr2"><form class="fm" data-f="contact"><label>Your name<input class="in" name="n" required></label><label>Message<textarea class="in" name="m" rows="5" required></textarea></label><button class="btn ol">Send on WhatsApp</button></form><aside class="sum"><h3 style="margin:0">Get in touch</h3><p class="mu" style="margin:0">${esc(CONFIG.address)}</p><a href="tel:${esc(CONFIG.phone)}">${esc(CONFIG.phone)}</a><a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></aside></div></div>`;
const FAQ=[["How do I place an order?","Add items to your cart, go to checkout, enter your details and tap Order on WhatsApp. Your order is confirmed once you send the message and we reply."],["How do I choose my size?","Fits are marked Regular, Relaxed or Oversized on each product. Message us on WhatsApp if you want help choosing."],["How are payment and delivery arranged?","We confirm payment method, delivery time and charges with you on WhatsApp after you send your order."],["Can I exchange an item?","Yes, see our Return & Exchange policy."],["How should I wash my clothes?","Wash cold, inside out, and dry in shade to keep the fabric and print looking new."]];
const faq=()=>`<div class="w sec tx"><h1 class="t">FAQ</h1>${FAQ.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>`;
const POL={privacy:["Privacy Policy",["We collect only the details you share when ordering (name, phone number and delivery address) to process and deliver your order.","We do not sell your personal data. Details are shared only with delivery partners when needed.","Contact us any time to correct or delete your information."]],returns:["Return & Exchange Policy",["If your item arrives damaged, or the wrong size or item, contact us on WhatsApp as soon as you receive it with photos and your order details.","Items should be unworn, unwashed and in original condition to be exchanged.","Exchange and refund timelines are confirmed with you on WhatsApp."]],shipping:["Shipping Policy",["We deliver across Pakistan. Delivery time and charges are confirmed with you on WhatsApp when you place your order.","Orders are packed carefully and dispatched after confirmation."]]};
const policy=k=>`<div class="w sec tx"><h1 class="t">${POL[k][0]}</h1><div class="note">Template text — edit it to match your store’s real policies before going live.</div>${POL[k][1].map(t=>`<p>${t}</p>`).join("")}</div>`;

/* ---------- actions ---------- */
const pdr=()=>{$("#pd").innerHTML=pdH(CUR)};
const ACT={
 snd(t){Snd.init();snd=!snd;t.textContent=snd?"Sound on":"Sound off"},menu(){$("#hd").classList.toggle("open")},
 thumb(t,d){PS.gi=+d.i;pdr()},color(t,d){PS.ci=+d.i;pdr()},size(t,d){PS.size=d.s;pdr()},qty(t,d){PS.qty=Math.max(1,Math.min(CUR.stock||1,PS.qty+ +d.d));pdr()},
 add(){addCart(CUR.id,PS.size,CUR.colors[PS.ci],PS.qty)},buy(){addCart(CUR.id,PS.size,CUR.colors[PS.ci],PS.qty);location.hash="#/checkout"},
 cq(t,d){const c=CART[+d.i],p=byId(c.id);c.qty=Math.max(1,Math.min(p.stock,c.qty+ +d.d));cartSave();route(true)},crm(t,d){CART.splice(+d.i,1);cartSave();route(true)},
 mclose(){closeM()},mtab(t,d){setTab(+d.i)},msize(t,d){MSZ=d.s;mszR()},madd(t){addCart(MP.id,MSZ,MP.colors[0],1);t.textContent="Added ✓";setTimeout(()=>t.textContent="Add to cart",1500)}
};
const FORM={
 news(f){location.href="mailto:"+CONFIG.email+"?subject="+encodeURIComponent("Newsletter signup")+"&body="+encodeURIComponent("Please add me to the list: "+f.elements.em.value)},
 contact(f){const n=waNum();if(!n)return toast("WhatsApp number is not set yet");location.href="https://wa.me/"+n+"?text="+encodeURIComponent("Hello! My name is "+f.elements.n.value+".\n\n"+f.elements.m.value)},
 order(f){const L=lines(),n=waNum();if(!n||!L.length)return;const cn=f.elements.cn.value.trim(),cp=f.elements.cp.value.trim(),ca=f.elements.ca.value.trim(),tot=total();
  const msg="Hello! I want to place an order.\n\n"+L.map((l,i)=>(L.length>1?"Item "+(i+1)+"\n":"")+`Product: ${l.p.name}\nSize: ${l.size}\nColor: ${l.color}\nQuantity: ${l.qty}\nPrice: ${money(eff(l.p))} each\n`).join("\n")+`\nTotal: ${money(tot)}\n\nName: ${cn}\nPhone: ${cp}\nAddress: ${ca}\n\nPlease confirm my order.`;
  const url="https://wa.me/"+n+"?text="+encodeURIComponent(msg);CART=[];cartSave();
  if(!window.open(url,"_blank"))location.href=url;
  $("#app").innerHTML=`<div class="w sec tx"><h1 class="t">One last step</h1><p>WhatsApp should have opened with your order filled in. <b>Your order is only sent when you press Send in WhatsApp.</b></p><a class="btn ol" href="${url}" target="_blank" rel="noopener">Open WhatsApp again</a> <a class="btn o" href="#/shop">Continue shopping</a></div>`}
};
document.addEventListener("click",e=>{const t=e.target.closest("[data-a]");if(!t)return;const a=t.dataset.a;if(ACT[a]){if(a!=="snd")Snd.click();ACT[a](t,t.dataset,e)}});
document.addEventListener("submit",e=>{const f=e.target.closest("[data-f]");if(!f)return;e.preventDefault();FORM[f.dataset.f]&&FORM[f.dataset.f](f)});
document.addEventListener("change",e=>{if(e.target.dataset.c=="sort"){SORT=e.target.value;route(true)}});
addEventListener("keydown",e=>{if(e.key==="Escape"&&!modal.hidden)closeM()});
modal.addEventListener("pointerdown",e=>{if(e.target===modal)closeM()});

/* ---------- router ---------- */
let RT=0;const app=$("#app");
const io="IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("shown");io.unobserve(x.target)}}),{threshold:.1}):null;
function observe(){app.querySelectorAll(".rv:not(.shown)").forEach(n=>io?io.observe(n):n.classList.add("shown"))}
const NAV=[["","Home"],["shop","Shop"],["about","About"],["reviews","Reviews"],["contact","Contact"]];
function route(keep){const h=(location.hash||"#/").slice(1),[,a="",b=""]=h.split("/");RT++;items=[];rs=null;hov=-1;hideTip();if(a!="p")document.title=CONFIG.brand+" — Wear Your Identity";
 const P={"":home,shop:()=>shop(b),p:()=>prod(b),cart:cartP,checkout,about,reviews,contact,faq,privacy:()=>policy("privacy"),returns:()=>policy("returns"),shipping:()=>policy("shipping")};
 app.innerHTML=(P[a]||nf)();
 if(!keep){app.classList.remove("pg");void app.offsetWidth;app.classList.add("pg");scrollTo(0,0)}
 $("#nv").querySelectorAll("a").forEach(n=>n.classList.toggle("on",n.dataset.k===a));$("#hd").classList.remove("open");observe();if(a==="")mountRail()}
addEventListener("hashchange",()=>{if(!modal.hidden)modal.hidden=true;route()});

/* ---------- the hanging rail ---------- */
let items=[],off=0,uv=0,spd=55,sw=0,hov=-1,drag=false,moved=0,lx=0,cx=-200,cy=-200,rx=-200,ry=-200,pOff=0,last=0,rvis=false,intro=-1,rs=null,poleEl,RW,RH,H,SL,TOT,POLEY;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),tip=$("#tip"),cr=$("#cr"),cd=$("#cd");
function showTip(p){tip.innerHTML=`<small>${esc(p.brand)}</small><b>${esc(p.name)}</b><div class="pr">${priceH(p)}${pct(p)?`<em>${pct(p)}% off</em>`:""}</div>`;tip.classList.add("on");cr.classList.add("hv")}
function hideTip(){tip.classList.remove("on");cr.classList.remove("hv")}
function rpos(i){let r=((i*SL-off)%TOT+TOT)%TOT;return r>TOT/2?r-TOT:r}
function layoutRail(){if(!rs)return;RW=rs.clientWidth;RH=rs.clientHeight;H=Math.max(150,Math.min(300,RH*.46,RW*.6));SL=H+40;TOT=items.length*SL;POLEY=Math.max(150,RH*.3);
 items.forEach(o=>{o.w=Math.round(H*cl(o.ratio,.7,1.15));o.el.style.width=o.w+"px";o.el.style.height=(44+H)+"px"});poleEl.style.top=POLEY+"px";rs.style.perspectiveOrigin="50% "+POLEY+"px"}
function mountRail(){rs=$("#rs");if(!rs)return;poleEl=$("#pole");intro=-1;rvis=false;const rail=$("#rail");
 items=DB.slice(0,25).map((p,i)=>{const el=document.createElement("button");el.className="it";el.setAttribute("aria-label",p.name+", "+money(eff(p)));
  el.innerHTML=`<i class="ring"></i><svg class="str" viewBox="0 0 100 36" preserveAspectRatio="none"><path d="M50 0L8 36M50 0L92 36" fill="none" stroke="#b07a22" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg><span class="cd3"><img alt="" draggable="false"></span>`;
  const im=el.querySelector("img"),o={p,el,cd:el.querySelector(".cd3"),e:RM?1:0,k:0,tx:0,ty:0,vis:false,d:0,w:200,ratio:.85};
  im.onload=()=>{o.ratio=im.naturalWidth/im.naturalHeight;layoutRail()};im.src=p.images[0];rail.appendChild(el);
  el.addEventListener("pointerenter",ev=>{if(ev.pointerType==="mouse"&&!drag){hov=i;el.style.zIndex=5;showTip(p);Snd.tick()}});
  el.addEventListener("pointerleave",()=>{if(hov===i){hov=-1;el.style.zIndex=1;hideTip()}});
  el.addEventListener("click",()=>{if(moved<6){Snd.click();openM(p)}});return o});
 rs.addEventListener("pointerdown",e=>{drag=true;moved=0;lx=e.clientX});
 rs.addEventListener("wheel",e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();uv=cl(uv+e.deltaX*.12,-45,45)}},{passive:false});
 layoutRail();items.forEach((o,i)=>o.d=Math.abs(rpos(i))/RW*1200);
 if("IntersectionObserver" in window)new IntersectionObserver(([x])=>{rvis=x.isIntersecting;if(rvis&&intro<0)intro=performance.now()},{threshold:.2}).observe(rs);else{rvis=true;intro=performance.now()}}
addEventListener("resize",layoutRail);
addEventListener("pointermove",e=>{cx=e.clientX;cy=e.clientY;if(drag){const dx=e.clientX-lx;lx=e.clientX;moved+=Math.abs(dx);off-=dx;uv=-dx}});
addEventListener("pointerup",()=>drag=false);addEventListener("pointercancel",()=>drag=false);
document.addEventListener("pointerover",e=>{cr.classList.toggle("ac",!!e.target.closest("a,button:not(.it)"))});
function railFrame(t,dt){const target=RM||drag?0:(hov>=0||!modal.hidden?8:55);spd+=(target-spd)*.06;if(!drag){off+=spd*dt+uv;uv*=.93}
 const d=off-pOff;pOff=off;sw+=(cl(-d*.02,-.28,.28)-sw)*.08;poleEl.style.backgroundPosition=(-off)+"px 0,0 0";
 const rc=hov>=0?rs.getBoundingClientRect():null;
 items.forEach((o,i)=>{const r=rpos(i),vis=Math.abs(r)<RW/2+SL;if(vis!==o.vis){o.vis=vis;o.el.style.visibility=vis?"visible":"hidden"}if(!vis)return;
  if(!RM){const q=intro<0?0:cl((t-intro-o.d)/1000,0,1);o.e=1-Math.pow(1-q,3)}
  const x=RW/2+r-o.w/2,h=hov===i;o.k+=((h?1:0)-o.k)*.12;
  const cxp=RW/2+r,cyp=POLEY+44+H/2,dx=h&&rc?cl((cx-rc.left-cxp)/(o.w/2),-1,1):0,dy=h&&rc?cl((cy-rc.top-cyp)/(H/2),-1,1):0;o.ty+=(dx*16-o.ty)*.12;o.tx+=(-dy*7-o.tx)*.12;
  o.cd.style.setProperty("--gl",o.k.toFixed(2));if(h){o.cd.style.setProperty("--mx",((dx+1)*50)+"%");o.cd.style.setProperty("--my",((dy+1)*50)+"%")}
  o.el.style.opacity=o.e;
  o.el.style.transform=`translate3d(${x}px,${POLEY-8+(1-o.e)*-140-o.k*8}px,${o.k*70}px) rotate(${RM?0:sw+Math.sin(t*.0014+i*1.7)*.014}rad) rotateY(${o.ty}deg) rotateX(${o.tx}deg) scale(${1+o.k*.05})`})}
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||.016);last=t;
 rx+=(cx-rx)*.22;ry+=(cy-ry)*.22;cr.style.transform=`translate(${rx}px,${ry}px)`;cd.style.transform=`translate(${cx}px,${cy}px)`;
 if(tip.classList.contains("on"))tip.style.transform=`translate(${Math.min(rx+30,innerWidth-tip.offsetWidth-12)}px,${Math.min(ry+30,innerHeight-tip.offsetHeight-12)}px)`;
 if(items.length&&rvis&&rs&&rs.isConnected)railFrame(t,dt)}

/* ---------- boot ---------- */
document.querySelectorAll("[data-logo]").forEach(i=>i.src=CONFIG.logo);
$("#nv").innerHTML=NAV.map(([k,v])=>`<a href="#/${k}" data-k="${k}">${v}</a>`).join("");
$("#ft").innerHTML=`<div class="w"><div class="fg"><div><a class="lg" href="#/"><img src="${esc(CONFIG.logo)}" alt="${esc(CONFIG.brand)}" width="64" height="64"><span>${CONFIG.shortBrand}</span></a><p style="max-width:300px">Premium streetwear. Wear your confidence. Own your identity.</p><div>${CONFIG.social.map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join("")}</div></div>
<div><h4>Shop</h4><a href="#/shop">All products</a><a href="#/shop/new">New arrivals</a><a href="#/shop/best">Best sellers</a><a href="#/shop/sale">Sale</a></div>
<div><h4>Help</h4><a href="#/faq">FAQ</a><a href="#/shipping">Shipping policy</a><a href="#/returns">Return &amp; exchange</a><a href="#/privacy">Privacy policy</a></div>
<div><h4>Contact</h4><a href="tel:${esc(CONFIG.phone)}">${esc(CONFIG.phone)}</a><a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a><span>${esc(CONFIG.address)}</span></div></div><div class="cp"><span>© ${new Date().getFullYear()} ${esc(CONFIG.brand)} All rights reserved.</span><span>Reviews shown are demo content.</span></div></div>`;
updBadge();route();requestAnimationFrame(frame);
