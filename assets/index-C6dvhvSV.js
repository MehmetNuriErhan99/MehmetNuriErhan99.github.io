(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`modulepreload`,t=function(e){return`/`+e},n={},r={},i=function(e){return e.pathname.endsWith(`.css`)},a=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},o=(await function(o,s,c){let l=Promise.resolve();if(s&&s.length>0){let o,u=document.querySelector(`meta[property=csp-nonce]`),d=u?.nonce||u?.getAttribute(`nonce`);function f(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function p(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}l=f(s.map(s=>{s=t(s,c);let l=p(s),u=i(l);return a(n,l.href,()=>{if(o===void 0){o={all:new Set,styles:new Set};let e=document.getElementsByTagName(`link`);for(let t=e.length-1;t>=0;t--){let n=e[t];o.all.add(n.href),n.rel===`stylesheet`&&o.styles.add(n.href)}}let t=u?o.styles:o.all,n=u?r[l.href]:void 0;if(!n&&t.has(l.href))return;let i=document.createElement(`link`);if(i.rel=u?`stylesheet`:e,u||(i.as=`script`),i.crossOrigin=``,i.href=l.href,d&&i.setAttribute(`nonce`,d),n&&delete r[l.href],n?.isConnected?n.replaceWith(i):document.head.appendChild(i),u)return new Promise((e,t)=>{let n=a=>{i.removeEventListener(`load`,n),i.removeEventListener(`error`,n),a.type===`error`?(r[l.href]=i,t(Error(`Unable to preload CSS for ${l}`))):e(a)};i.addEventListener(`load`,n),i.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function u(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return l.then(e=>{for(let t of e||[])t.status===`rejected`&&u(t.reason);return o().catch(u)})}(async()=>{let{demoApi:e}=await import(`./demo-BvgD0vYB.js`);return{demoApi:e}},[])).demoApi,s=`dv-cart`,c=`dv-coupon`,l=new Set;function u(){try{let e=JSON.parse(localStorage.getItem(s)||`[]`);return Array.isArray(e)?e:[]}catch{return[]}}function d(e){localStorage.setItem(s,JSON.stringify(e)),l.forEach(e=>e())}var f={items:u,count:()=>u().reduce((e,t)=>e+t.qty,0),onChange:e=>l.add(e),add(e,t,n=1,r=``){let i=u(),a=(r||``).trim(),o=i.findIndex(n=>n.productId===e.id&&n.colorId===t&&(n.note||``)===a);o>=0?i[o].qty=Math.min(99,i[o].qty+n):i.push({productId:e.id,colorId:t,qty:Math.min(99,n),note:a}),d(i)},setQty(e,t){let n=u();n[e]&&(t<=0?n.splice(e,1):n[e].qty=Math.min(99,t),d(n))},remove(e){this.setQty(e,0)},clear(){d([])},coupon:()=>localStorage.getItem(c)||``,setCoupon(e){e?localStorage.setItem(c,e.trim().toUpperCase()):localStorage.removeItem(c),l.forEach(e=>e())},payload:()=>u().map(({productId:e,colorId:t,qty:n,note:r})=>({productId:e,colorId:t,qty:n,note:r}))};window.addEventListener(`storage`,e=>{(e.key===s||e.key===c)&&l.forEach(e=>e())});var p={settings:null},ee={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},m=e=>String(e??``).replace(/[&<>"']/g,e=>ee[e]),h=e=>`${Number(e).toLocaleString(`tr-TR`)} TL`;function g(e){return`https://wa.me/${p.settings?.whatsappNumber||`905000000000`}?text=${encodeURIComponent(e)}`}var _={abajur:`M16 8h16l6 18H10zM24 26v12M16 40h16`,avize:`M24 4v40M7 14l34 20M7 34l34-20`,gece:`M30 8a16 16 0 1 0 10 26A14 14 0 0 1 30 8z`,cam:`M24 4L12 22h7L10 34h28l-9-12h7zM24 34v8`,sus:`M24 4v6M24 12a14 14 0 1 0 .01 0M12 28c8 4 16 4 24 0`,sunnet:`M24 6l4 8 9 1-6 6 2 9-9-5-9 5 2-9-6-6 9-1zM12 40h24`,dugun:`M24 40S8 30 8 18a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 12-16 22-16 22z`,bebek:`M24 8a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM12 42c0-8 5-14 12-14s12 6 12 14`,tabela:`M8 14h32v20H8zM24 6v8M16 24h16`,geyik:`M16 4v8l-6-4M16 12l6 4M32 4v8l6-4M32 12l-6 4M16 18h16v10c0 6-4 10-8 10s-8-4-8-10z`,"kulaklik-askisi":`M12 30v-6a12 12 0 0 1 24 0v6M8 30h8v10H8zM32 30h8v10h-8z`,"ahtapot-anahtarlik":`M24 6a10 10 0 0 1 10 10v8H14v-8A10 10 0 0 1 24 6zM14 24l-4 14M20 24l-2 16M28 24l2 16M34 24l4 14`,"katlanir-cetvel":`M6 30l18-18 6 6-18 18zM24 12l18 18-6 6-18-18M12 30l3 3M18 24l3 3`},te={yilbasi:_.cam,aydinlatma:_.abajur,dekor:`M18 6h12l-2 8c6 3 8 9 8 15 0 8-5 13-12 13S12 37 12 29c0-6 2-12 8-15z`,oyuncak:`M24 8a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM14 40l4-14h12l4 14`,ozel:_.tabela,aksesuar:_[`kulaklik-askisi`]},ne={abajur:[`#B88A1F`,`#FFC861`],avize:[`#2456B8`,`#3FA0E0`],gece:[`#7A3FB8`,`#B98AF0`],cam:[`#1F8A5C`,`#7ED6A8`],sus:[`#C8322A`,`#FF8A7A`],sunnet:[`#2456B8`,`#6FB6FF`],dugun:[`#C8322A`,`#FF7AC8`],bebek:[`#1F8A5C`,`#9BE3BF`],tabela:[`#3E466B`,`#8A93BD`],geyik:[`#8A4B1F`,`#D9A06A`],"kulaklik-askisi":[`#3E466B`,`#9AA2C8`],"ahtapot-anahtarlik":[`#7A3FB8`,`#F29CC0`],"katlanir-cetvel":[`#2456B8`,`#F2C230`]};function re(e){let t=/^#([0-9a-f]{6})$/i.exec(e||``);if(!t)return null;let n=parseInt(t[1],16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255}function ie(e){let t=re(e);return t!=null&&t<.2?`background:rgba(0,0,0,.6);mix-blend-mode:multiply`:t!=null&&t>.88?`background:rgba(255,255,255,.6);mix-blend-mode:screen`:`background:${e};mix-blend-mode:color`}function v(e,t){let n=e.colors.find(e=>e.id===t)||e.colors[0]||{name:``,swatch:`#888`,image:null},r=n.image||e.image,i=!!r&&!n.image,[a,o]=ne[e.id]||[n.swatch?.startsWith(`#`)?n.swatch:`#2A3366`,`#141E4A`];return{color:n,img:r,preview:i,tint:i?ie(n.swatch):``,bg:r?`#0F1530`:`linear-gradient(135deg, ${a}, ${o})`,icon:_[e.id]||te[e.category]||_.tabela}}function y(e,t,{label:n=!0,iconSize:r=64,alt:i=``}={}){let a=v(e,t);return`
    <div class="media" style="background:${m(a.bg)}">
      ${a.img?`<img src="${m(a.img)}" alt="${m(i)}" loading="lazy">`:`<svg class="media-icon" viewBox="0 0 48 48" width="${r}" height="${r}" aria-hidden="true"><path d="${a.icon}"/></svg>`}
      ${a.preview?`<div class="tint" style="${m(a.tint)}"></div>${n?`<span class="chip chip-bottom">${m(a.color.name)} · renk önizlemesi</span>`:``}`:``}
    </div>`}function ae(e){return m(e||`#ccc`)}function b(e,t=`ok`){let n=document.getElementById(`toast`);n||(n=document.createElement(`div`),n.id=`toast`,n.setAttribute(`role`,`status`),document.body.appendChild(n)),n.textContent=e,n.className=`toast show ${t}`,clearTimeout(n._t),n._t=setTimeout(()=>{n.className=`toast`},2600)}function x(){let e=new Date(Date.now()+108e5).getUTCFullYear()+1;return{year:e,ts:Date.UTC(e,0,1,-3,0,0)}}var S={cart:`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11h11l2-8H6.2"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></svg>`,wa:(e=24,t=`#FFFFFF`)=>`<svg viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z"/><path d="M9 9.5c.3 2 2.5 4.2 4.5 4.5l1-1.2 1.8.8c-.2 1-1 1.6-2 1.6-3 0-6.5-3.5-6.5-6.5 0-1 .6-1.8 1.6-2l.8 1.8z"/></svg>`,pause:`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>`,play:`<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>`,insta:(e=22)=>`<svg viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,mail:(e=22)=>`<svg viewBox="0 0 24 24" width="${e}" height="${e}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,up:`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`,menu:`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`};function oe(e=26){let t=[`#FF5A4E`,`#FFC861`,`#3FD08A`,`#4FA8FF`,`#FF7AC8`];return Array.from({length:e},(n,r)=>{let i=t[r%5];return`<div style="margin-top:${Math.round(Math.sin(r/(e-1)*Math.PI)*18)}px"><div class="bulb-cap"></div><div class="bulb" style="background:${i};box-shadow:0 0 14px 4px ${i}99;animation-delay:${(r*.37%1.8).toFixed(2)}s"></div></div>`}).join(``)}var se=`<svg class="box" viewBox="0 0 240 240" width="240" height="240" aria-hidden="true"><rect x="40" y="110" width="160" height="120" rx="10" fill="#C8322A"/><rect x="110" y="110" width="20" height="120" fill="#FFC861"/><g class="lid"><rect x="28" y="80" width="184" height="38" rx="8" fill="#E2483D"/><rect x="110" y="80" width="20" height="38" fill="#FFC861"/><path d="M120 80C100 40 60 44 66 66s34 16 54 14zM120 80c20-40 60-36 54-14s-34 16-54 14z" fill="#FFC861"/></g></svg>`,ce=`<svg viewBox="0 0 460 150" width="460" height="150" aria-hidden="true">
<path d="M460 110 C430 100 410 120 380 108" stroke="#FFC861" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round" fill="none" opacity=".8"/>
<g><ellipse cx="62" cy="78" rx="34" ry="16" fill="#8B5A2B"/><path d="M90 70l16-20 10 4-12 22z" fill="#8B5A2B"/><circle cx="114" cy="50" r="12" fill="#8B5A2B"/><circle cx="125" cy="50" r="4" fill="#E2483D"/><path d="M108 40l-6-16m6 16l4-14m-8-2l-6-4m10 2l6-6" stroke="#5A3A1A" stroke-width="3" stroke-linecap="round"/><g class="legs" style="transform-origin:40px 90px"><path d="M40 90l-8 22M50 92l-4 22" stroke="#5A3A1A" stroke-width="5" stroke-linecap="round"/></g><path d="M78 90l8 22M86 88l12 20" stroke="#5A3A1A" stroke-width="5" stroke-linecap="round"/></g>
<g transform="translate(110 10)"><ellipse cx="62" cy="78" rx="34" ry="16" fill="#9C6A36"/><path d="M90 70l16-20 10 4-12 22z" fill="#9C6A36"/><circle cx="114" cy="50" r="12" fill="#9C6A36"/><circle cx="125" cy="50" r="3" fill="#151515"/><path d="M108 40l-6-16m6 16l4-14m-8-2l-6-4m10 2l6-6" stroke="#5A3A1A" stroke-width="3" stroke-linecap="round"/><g class="legs" style="transform-origin:40px 90px"><path d="M40 90l-8 22M50 92l-4 22" stroke="#5A3A1A" stroke-width="5" stroke-linecap="round"/></g><path d="M78 90l8 22M86 88l12 20" stroke="#5A3A1A" stroke-width="5" stroke-linecap="round"/></g>
<path d="M96 74 C150 80 210 86 270 92" stroke="#FFC861" stroke-width="2" fill="none"/>
<g transform="translate(250 30)"><rect x="70" y="10" width="52" height="40" rx="12" fill="#3A8F5C"/><rect x="88" y="0" width="18" height="16" rx="4" fill="#FFC861"/><circle cx="56" cy="22" r="22" fill="#E2483D"/><circle cx="56" cy="8" r="14" fill="#F6C9A8"/><path d="M42 12c0 20 8 30 14 30s14-10 14-30c-6 6-22 6-28 0z" fill="#FFFFFF"/><path d="M42 4c4-18 26-20 34-4l10 12-6 2-8-8c-8 2-20 2-30-2z" fill="#E2483D"/><rect x="40" y="0" width="34" height="8" rx="4" fill="#FFFFFF"/><path d="M10 40h110c10 0 18-12 18-30h10c0 26-12 44-30 44H24C14 54 8 48 10 40z" fill="#C8322A"/><path d="M14 50h106" stroke="#FFC861" stroke-width="4"/><path d="M0 76h130c10 0 16-6 16-14" stroke="#FFC861" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M30 54v22M100 54v22" stroke="#FFC861" stroke-width="4"/></g>
</svg>`,le=`<svg class="stars" aria-hidden="true"><circle class="tw" cx="12%" cy="22%" r="2" fill="#fff"/><circle class="tw d1" cx="28%" cy="12%" r="1.5" fill="#fff"/><circle class="tw d2" cx="46%" cy="26%" r="2" fill="#FFC861"/><circle class="tw d3" cx="63%" cy="10%" r="1.5" fill="#fff"/><circle class="tw d1" cx="74%" cy="30%" r="2" fill="#fff"/><circle class="tw d2" cx="92%" cy="38%" r="1.5" fill="#fff"/><circle class="tw" cx="6%" cy="44%" r="1.5" fill="#fff"/><circle class="tw d3" cx="38%" cy="40%" r="1.2" fill="#fff"/></svg>`;function ue(e){return`<svg viewBox="0 0 560 470" class="workshop" role="img" aria-label="${e?`Noel Baba ve cinler atölyede 3D yazıcıyla yıldız lamba basıyor`:`3D yazıcı katman katman yıldız lamba basıyor`}">
<circle class="lit" cx="330" cy="250" r="170" fill="#FFC861" opacity=".12"/>
<rect x="250" y="120" width="200" height="262" rx="18" fill="#1B2350" stroke="#46528F" stroke-width="3"/>
<rect x="262" y="146" width="176" height="8" rx="4" fill="#46528F"/>
<g class="nozzle"><rect x="336" y="138" width="28" height="30" rx="6" fill="#FFC861"/><path d="M344 168h12l-6 12z" fill="#FFC861"/></g>
<g class="lit" opacity=".5"><circle cx="350" cy="280" r="70" fill="#FFC861" opacity=".25"/></g>
<path d="M350 206l16 34 37 5-27 25 7 37-33-18-33 18 7-37-27-25 37-5z" fill="#FFC861"/>
<rect class="cover" x="296" y="202" width="108" height="156" fill="#1B2350"/>
<rect x="268" y="358" width="164" height="12" rx="4" fill="#46528F"/>
<rect x="20" y="392" width="520" height="22" rx="11" fill="#2A3366"/>
<g class="belt"><circle cx="170" cy="380" r="13" fill="#E2483D"/><path d="M166 367h8v-6h-8z" fill="#FFC861"/><path d="M220 393l10-30 10 30z" fill="#2FA36B"/><circle cx="270" cy="380" r="12" fill="#3FA0E0"/></g>
${e?`<g class="hop"><circle cx="120" cy="270" r="64" fill="#E2483D"/><rect x="58" y="270" width="124" height="15" fill="#151515"/><rect x="108" y="268" width="24" height="19" rx="3" fill="#FFC861"/><rect x="74" y="318" width="30" height="64" rx="13" fill="#B8322A"/><rect x="136" y="318" width="30" height="64" rx="13" fill="#B8322A"/><circle cx="120" cy="174" r="40" fill="#F6C9A8"/><path d="M78 182c0 50 20 76 42 76s42-26 42-76c-12 12-72 12-84 0z" fill="#FFFFFF"/><path d="M80 164c4-48 76-58 94-12l18 34-13 5-13-23c-18 5-54 5-86-4z" fill="#E2483D"/><rect x="76" y="156" width="88" height="17" rx="8" fill="#FFFFFF"/><circle cx="190" cy="190" r="10" fill="#FFFFFF"/><circle cx="107" cy="182" r="3.5" fill="#151515"/><circle cx="133" cy="182" r="3.5" fill="#151515"/><path d="M168 236c22-6 50-18 74-40" stroke="#E2483D" stroke-width="18" stroke-linecap="round" fill="none"/></g>
<g class="hop hop2"><path d="M470 330l20-64 20 64z" fill="#2FA36B"/><circle cx="510" cy="264" r="7" fill="#FFFFFF"/><circle cx="490" cy="344" r="20" fill="#F6C9A8"/><circle cx="484" cy="342" r="3" fill="#151515"/><circle cx="496" cy="342" r="3" fill="#151515"/><rect x="474" y="362" width="32" height="30" rx="10" fill="#2FA36B"/><rect x="474" y="372" width="32" height="7" fill="#E2483D"/></g>
<g class="hop"><path d="M10 340l16-50 16 50z" fill="#2FA36B"/><circle cx="42" cy="288" r="6" fill="#FFFFFF"/><circle cx="26" cy="354" r="16" fill="#F6C9A8"/><circle cx="21" cy="352" r="2.5" fill="#151515"/><circle cx="31" cy="352" r="2.5" fill="#151515"/><rect x="13" y="368" width="26" height="24" rx="9" fill="#2FA36B"/></g>`:``}
</svg>`}var de=`<svg class="hills" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C240 40 420 150 720 90 S1200 40 1440 110 V220 H0z" fill="#C9D4F2"/><path d="M0 170 C300 110 600 200 900 150 S1300 120 1440 160 V220 H0z" fill="#F4F7FF"/></svg>`,fe=`<svg class="village" viewBox="0 0 1440 160" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g fill="#1B2350"><path d="M120 150v-50l40-34 40 34v50z"/><path d="M230 150v-70l30-26 30 26v70z"/><path d="M1180 150v-56l44-36 44 36v56z"/><path d="M1300 150v-40l30-24 30 24v40z"/></g><g class="win" fill="#FFC861"><rect x="140" y="108" width="14" height="14"/><rect x="168" y="108" width="14" height="14"/><rect x="252" y="96" width="16" height="20"/><rect x="1204" y="104" width="16" height="16"/><rect x="1230" y="104" width="16" height="16"/><rect x="1322" y="118" width="14" height="14"/></g><g fill="#0F3B2E"><path d="M60 150l24-70 24 70z"/><path d="M330 150l20-56 20 56z"/><path d="M1110 150l22-64 22 64z"/><path d="M1390 150l18-52 18 52z"/></g>
<g transform="translate(980 70)"><circle cx="30" cy="66" r="24" fill="#FFFFFF"/><circle cx="30" cy="30" r="17" fill="#FFFFFF"/><path d="M14 42h32v8H14z" fill="#E2483D"/><path d="M38 46l8 18h-8z" fill="#E2483D"/><circle cx="24" cy="26" r="2.5" fill="#151515"/><circle cx="36" cy="26" r="2.5" fill="#151515"/><path d="M30 31l12 3-12 2z" fill="#F08A2B"/><rect x="16" y="6" width="28" height="6" fill="#151515"/><rect x="21" y="-10" width="18" height="18" fill="#151515"/></g>
<g class="hop"><g transform="translate(470 92)"><path d="M0 26l14-34 14 34z" fill="#2FA36B"/><circle cx="28" cy="-8" r="4" fill="#FFFFFF"/><circle cx="14" cy="34" r="11" fill="#F6C9A8"/><rect x="4" y="44" width="20" height="16" rx="6" fill="#2FA36B"/></g></g>
<circle class="ball" cx="500" cy="118" r="7" fill="#FFFFFF"/>
<g class="hop hop2"><g transform="translate(720 92)"><path d="M0 26l14-34 14 34z" fill="#C8322A"/><circle cx="0" cy="-8" r="4" fill="#FFFFFF"/><circle cx="14" cy="34" r="11" fill="#F6C9A8"/><rect x="4" y="44" width="20" height="16" rx="6" fill="#C8322A"/></g></g>
<g class="sled"><g transform="translate(600 40)"><path d="M0 40h50c6 0 10-4 10-10" stroke="#8B5A2B" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="6" y="30" width="44" height="8" rx="3" fill="#E2483D"/><path d="M14 22l10-26 10 26z" fill="#2FA36B"/><circle cx="34" cy="-4" r="4" fill="#FFFFFF"/><circle cx="24" cy="24" r="9" fill="#F6C9A8"/></g></g>
</svg>`,pe=`<svg class="card-snow" viewBox="0 0 300 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 18 C20 0 40 22 60 10 S100 0 120 14 S170 2 190 12 S240 0 260 12 S290 4 300 14 V30 H0z" fill="#F4F7FF"/></svg>`,me=`<svg class="bow" viewBox="0 0 80 40" width="70" height="35" aria-hidden="true"><path d="M40 20C28 2 6 4 8 18s22 10 32 2zM40 20c12-18 34-16 32-2s-22 10-32 2z" fill="#E2483D"/><circle cx="40" cy="20" r="6" fill="#B8322A"/></svg>`,he=`<svg viewBox="0 0 112 160" width="112" height="160" aria-hidden="true"><path d="M40 52L80 2l22 52z" fill="#2FA36B"/><circle cx="80" cy="4" r="7" fill="#FFFFFF"/><rect x="36" y="46" width="72" height="13" rx="6" fill="#FFFFFF"/><path d="M44 72l-16-8 7 18z" fill="#F6C9A8"/><circle cx="72" cy="78" r="28" fill="#F6C9A8"/><circle cx="62" cy="74" r="3.5" fill="#151515"/><circle cx="80" cy="74" r="3.5" fill="#151515"/><circle cx="56" cy="86" r="5" fill="#F29C9C" opacity=".6"/><circle cx="88" cy="86" r="5" fill="#F29C9C" opacity=".6"/><path d="M62 90q10 9 20 0" stroke="#8A3B2B" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="46" y="104" width="64" height="60" rx="16" fill="#2FA36B"/><rect x="46" y="120" width="64" height="9" fill="#E2483D"/><g class="wave"><rect x="18" y="70" width="13" height="42" rx="6" fill="#2FA36B"/><circle cx="24" cy="64" r="9" fill="#F6C9A8"/></g></svg>`,ge=`
<div class="peekR" aria-hidden="true">${he}</div>
<div class="peekL" aria-hidden="true"><div style="transform:scaleX(-1)">${he}</div></div>
<div class="jump" aria-hidden="true"><svg viewBox="0 0 100 150" width="100" height="150"><path d="M30 46l20-44 20 44z" fill="#C8322A"/><circle cx="50" cy="3" r="6" fill="#FFFFFF"/><rect x="27" y="40" width="46" height="11" rx="5" fill="#FFFFFF"/><circle cx="50" cy="68" r="22" fill="#F6C9A8"/><circle cx="43" cy="65" r="3" fill="#151515"/><circle cx="57" cy="65" r="3" fill="#151515"/><path d="M42 77q8 8 16 0" stroke="#8A3B2B" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="32" y="90" width="36" height="44" rx="12" fill="#C8322A"/><rect x="32" y="104" width="36" height="7" fill="#2FA36B"/><path d="M34 96L14 70M66 96l20-26" stroke="#C8322A" stroke-width="10" stroke-linecap="round"/><circle cx="12" cy="66" r="7" fill="#F6C9A8"/><circle cx="88" cy="66" r="7" fill="#F6C9A8"/><path d="M40 134v12M60 134v12" stroke="#2A3366" stroke-width="8" stroke-linecap="round"/></svg></div>
<div class="hang" aria-hidden="true"><svg viewBox="0 0 100 190" width="100" height="190"><path d="M50 0v44" stroke="#C9CFEA" stroke-width="3"/><circle cx="50" cy="46" r="7" fill="#F6C9A8"/><path d="M50 52v18" stroke="#2FA36B" stroke-width="10" stroke-linecap="round"/><g transform="translate(0 40)"><path d="M30 46l20-44 20 44z" fill="#2FA36B" transform="rotate(-12 50 30)"/><rect x="27" y="40" width="46" height="11" rx="5" fill="#FFFFFF"/><circle cx="50" cy="68" r="22" fill="#F6C9A8"/><circle cx="43" cy="65" r="3" fill="#151515"/><circle cx="57" cy="65" r="3" fill="#151515"/><ellipse cx="50" cy="78" rx="5" ry="4" fill="#8A3B2B"/><rect x="32" y="90" width="36" height="44" rx="12" fill="#2FA36B"/><path d="M40 134v12M60 134v12" stroke="#2A3366" stroke-width="8" stroke-linecap="round"/></g><g class="wave" style="animation-duration:.35s"><rect x="72" y="128" width="11" height="34" rx="5" fill="#2FA36B"/><circle cx="77" cy="124" r="7" fill="#F6C9A8"/></g></svg></div>`;function _e(e,t,n){return`<svg viewBox="0 0 320 380" class="orn-preview" role="img" aria-label="Kişiye özel yılbaşı süsü önizlemesi">
<path d="M160 0v60" stroke="#C9CFEA" stroke-width="2"/>
<rect x="138" y="58" width="44" height="28" rx="6" fill="#FFC861"/>
<circle cx="160" cy="220" r="150" fill="${t}" opacity=".18"/>
<circle cx="160" cy="220" r="130" fill="${t}"/>
<ellipse cx="112" cy="160" rx="34" ry="20" fill="#FFFFFF" opacity=".28" transform="rotate(-30 112 160)"/>
<path d="M36 200 C100 230 220 230 284 200" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="3" fill="none" stroke-dasharray="2 10" stroke-linecap="round"/>
<text x="160" y="238" text-anchor="middle" font-family="Caveat, cursive" font-size="58" font-weight="600" fill="#FFFFFF">${String(e).replace(/[&<>"']/g,``)}</text>
<text x="160" y="284" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" fill="#FFFFFF" opacity=".8">YILBAŞI ${n}</text>
</svg>`}var C={products:[],byId:new Map,categories:[]};function ve(e){C.products=e,C.byId=new Map(e.map(e=>[e.id,e]))}var w={},ye=new Map,be=e=>ye.get(e.id)??e.colors[0]?.id??null,xe=(e,t)=>ye.set(e,t);function T(e,t,n=`pick-color`){return e.colors.length<2?``:`<div class="swatches">
    <span class="sw-label">Renk: <strong>${m((e.colors.find(e=>e.id===t)||e.colors[0]).name)}</strong></span>
    ${e.colors.map(r=>`<button type="button" class="sw${r.id===t?` on`:``}" style="background:${ae(r.swatch)}"
      aria-label="${m(r.name)}" aria-pressed="${r.id===t}" data-action="${n}" data-pid="${m(e.id)}" data-cid="${r.id}"></button>`).join(``)}
  </div>`}function E(e){let t=be(e),n=v(e,t),r=`/urun/${encodeURIComponent(e.id)}`;return`
  <article class="gift reveal" data-card="${m(e.id)}">
    ${pe}
    <a class="gift-media" href="${r}" data-link aria-label="${m(e.name)} detayını aç">
      ${y(e,t,{alt:e.name})}
      ${e.tag?`<span class="chip chip-top">${m(e.tag)}</span>`:``}
    </a>
    ${me}
    <div class="gift-head">
      <h3><a href="${r}" data-link>${m(e.name)}</a></h3>
      <span class="price">${h(e.price)}</span>
    </div>
    <p class="muted">${m(e.description)}</p>
    ${T(e,t)}
    <div class="gift-actions">
      ${e.personalized?`<a class="btn btn-red grow" href="${r}" data-link>İsmi yaz, sepete ekle</a>`:`<button type="button" class="btn btn-red grow" data-action="add" data-pid="${m(e.id)}">Sepete ekle</button>`}
      <a class="wa-round" href="${m(g(`Merhaba, ${e.name} (${n.color.name}) hakkında bilgi almak istiyorum.`))}" target="_blank" rel="noopener" aria-label="WhatsApp'tan sor">${S.wa(24)}</a>
    </div>
  </article>`}function D(e){return`
  <a class="mini" href="/urun/${encodeURIComponent(e.id)}" data-link>
    ${y(e,e.colors[0]?.id,{label:!1,iconSize:48})}
    <span class="mini-name">${m(e.name)}</span>
    <span class="mini-price">${h(e.price)}</span>
  </a>`}function O(e,t=`Sepete eklendi ✓`){let n=e.dataset.label||e.textContent;e.dataset.label=n,e.textContent=t,e.classList.add(`btn-ok`),clearTimeout(e._t),e._t=setTimeout(()=>{e.textContent=n,e.classList.remove(`btn-ok`)},1500)}w[`pick-color`]=e=>{let t=C.byId.get(e.dataset.pid);t&&(xe(t.id,Number(e.dataset.cid)),document.querySelectorAll(`[data-card="${CSS.escape(t.id)}"]`).forEach(e=>{let n=document.createElement(`div`);n.innerHTML=E(t);let r=n.firstElementChild;r.classList.add(`in`),e.replaceWith(r)}))},w.add=e=>{let t=C.byId.get(e.dataset.pid);t&&(f.add(t,be(t),1),O(e))};var Se=[{name:`Sünnet Hatırası`,desc:`İsim ve tarihli şehzade figürü, masa süsü veya davetliye hediyelik.`,bg:`linear-gradient(135deg, #2456B8, #3FA0E0)`,icon:`M24 6l4 8 9 1-6 6 2 9-9-5-9 5 2-9-6-6 9-1zM12 40h24M16 34h16`,id:`sunnet`},{name:`Düğün & Nişan`,desc:`İsimli pasta süsü, masa numaraları ve çiftlere özel LED pano.`,bg:`linear-gradient(135deg, #C8322A, #FF7AC8)`,icon:`M24 40S8 30 8 18a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 12-16 22-16 22z`,id:`dugun`},{name:`Yeni Doğan`,desc:`Bebeğin adı, doğum tarihi, saati ve kilosuyla basılan anı panosu.`,bg:`linear-gradient(135deg, #1F8A5C, #7ED6A8)`,icon:`M24 8a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM12 42c0-8 5-14 12-14s12 6 12 14M20 15h.01M28 15h.01`,id:`bebek`},{name:`LED Abajur`,desc:`Katmanlı desenli abajurlar; sıcak LED ile duvara gölge oyunları düşer.`,bg:`linear-gradient(135deg, #B88A1F, #FFC861)`,icon:`M16 8h16l6 18H10zM24 26v12M16 40h16`,id:`abajur`}],k=()=>p.settings?.info||{},Ce=()=>[{q:`Ürünler hangi malzemeden basılıyor?`,a:k().material?`Ürünlerimizi ${k().material} filamentle basıyoruz.`:`[MALZEME BİLGİSİ]`},{q:`Siparişim kaç günde kargoya verilir?`,a:`Hazır ürünler ${k().ship_ready_days||`[X]`} iş gününde, kişiye özel ürünler ${k().ship_custom_days||`[Y]`} iş gününde kargoya verilir.`},{q:`İstediğim isim ve rengi seçebilir miyim?`,a:`Evet. İsim ve rengi ürün sayfasında seçebilir, ek isteklerini WhatsApp üzerinden belirtebilirsin.`},{q:`Kendi tasarımımı bastırabilir miyim?`,a:`Evet. Fotoğraf veya çizimini gönder, sana fiyat ve süre bilgisiyle dönelim.`},{q:`Toplu sipariş (davetiye hediyeliği) alıyor musunuz?`,a:`Evet. Sünnet, düğün ve doğum hediyelikleri için adet ve tarih bilgisini WhatsApp’tan iletmen yeterli.`}],we=[60,110,40,90],A=null,j={name:`Elif`,colorId:null};function Te(e){let t=p.settings?.promo,n=[`İsme özel üretim`,`Katman katman, elde paketlenir`,e?`Yılbaşı koleksiyonu`:`LED aydınlatma`,`WhatsApp'tan kolay sipariş`,`Sünnet · Düğün · Yeni doğan`,t?`${h(t.minTotal)} üzeri %${t.percent} indirim: ${t.code}`:null].filter(Boolean).map(e=>`<span>${m(e)}</span><span class="star">✦</span>`).join(``);return`<div class="marquee" aria-label="Öne çıkanlar"><div class="marq">${n}${n}</div></div>`}function Ee(e){return`
  <section class="hero ${e?`hero-xmas`:`hero-normal`}">
    ${e?`<div class="aur lit"></div><div class="moon"></div>`:``}
    ${le}
    ${e?`<div class="fly">${ce}</div><div class="snow"></div><div class="snow s2"></div><div class="snow s4"></div>`:``}
    <div class="wrap hero-inner">
      <div class="hero-text">
        ${e?`<p class="script">Kuzey Kutbu'ndan değil, atölyemizden...</p>
             <h1>Noel Baba bu yıl <span class="glowtxt">3D yazıcı</span> aldı.</h1>
             <p class="lead">Cinlerimiz gece gündüz katman katman basıyor: LED'li avizeler, ışıl ışıl lambalar ve adınıza özel süsler. Daha önce görmüş gibi hissedeceksiniz, ama hiçbir yerde görmediniz.</p>`:`<p class="script">Atölyemizden evine...</p>
             <h1>Katman katman basılan, <span class="glowtxt">sana özel</span> parçalar.</h1>
             <p class="lead">Dekorasyon, LED aydınlatma, oyuncak ve isme özel hediyeler. Daha önce görmüş gibi hissedeceksiniz, ama hiçbir yerde görmediniz.</p>`}
        <div class="hero-cta">
          <a class="btn btn-red btn-lg glow-red" href="/#urunler" data-link>${e?`Hediyeleri keşfet`:`Ürünleri keşfet`}</a>
          <a class="btn btn-outline btn-lg" href="${e&&C.byId.has(`sus`)?`/#ozel`:`/katalog?kategori=ozel`}" data-link>Adını bastır</a>
        </div>
      </div>
      <div class="hero-art">${ue(e)}</div>
    </div>
    ${e?`${de}${fe}<div class="snow s3"></div>`:``}
  </section>`}function De(e){let t=C.products.filter(e=>e.featured&&e.image).slice(0,4);return t.length?`
  <section class="showcase">
    ${e?`<div class="snow s2"></div>`:``}
    <div class="wrap">
      ${e?`<div class="garland-line"></div>`:``}
      <div class="orn-grid">
        ${t.map((t,n)=>`
        <a href="/urun/${encodeURIComponent(t.id)}" data-link class="orn-item ${e?`swing sw${n+1}`:``}" aria-label="${m(t.name)} ürününü aç">
          ${e?`<span class="orn-string" style="height:${we[n%4]}px"></span><span class="orn-cap"></span>`:``}
          <span class="orn"><img src="${m(t.image)}" alt="${m(t.name)}" loading="lazy"></span>
          <span class="orn-name">${m(t.name)}</span>
          <span class="orn-more">İncele →</span>
        </a>`).join(``)}
      </div>
    </div>
  </section>`:``}function Oe(){return`
  <section class="countdown">
    <p class="eyebrow">YILBAŞI GECESİNE KALAN</p>
    <div class="cd-row" id="cd" aria-label="Yılbaşına kalan süre">
      ${[`GÜN`,`SAAT`,`DAKİKA`,`SANİYE`].map(e=>`<div class="cd-box"><div class="cd-v">–</div><div class="cd-l">${e}</div></div>`).join(``)}
    </div>
  </section>`}function M(){let e=document.getElementById(`cd`);if(!e)return;let t=Math.max(0,Math.floor((x().ts-Date.now())/1e3)),n=Math.floor(t/86400);t-=n*86400;let r=Math.floor(t/3600);t-=r*3600;let i=Math.floor(t/60);t-=i*60;let a=e=>String(e).padStart(2,`0`);[n,a(r),a(i),a(t)].forEach((t,n)=>{e.children[n].firstElementChild.textContent=t})}function ke(e){let t=C.products.filter(e=>e.featured);return`
  <section id="urunler" class="section dark-2 rel">
    ${e?`<div class="snow s2"></div>`:``}
    <div class="wrap rel">
      <h2 class="h2 reveal">${e?`Ağacın altına ne koysak?`:`Rafına ne yakışır?`}</h2>
      <p class="sub">Hepsi atölyemizde katman katman basılır, özenle ${e?`hediye paketine sarılır`:`paketlenir`}.</p>
      <div class="grid-cards">${t.map(E).join(``)}</div>
      <div class="center mt-48"><a class="btn btn-outline-gold btn-lg" href="/katalog" data-link>Tüm kataloğu gör</a></div>
    </div>
  </section>`}function Ae(){return`
  <section id="ozel-gunler" class="section light">
    <div class="wrap">
      <p class="script red">Sadece yılbaşı değil</p>
      <h2 class="h2 reveal">Özel günlere isme özel</h2>
      <p class="sub">Unutulmayacak günler için isim ve tarihle basılan hatıralar. Davetlilere hediyelik de yapıyoruz.</p>
      <div class="grid-occ">
        ${Se.map(e=>{let t=C.byId.get(e.id);return`
          <article class="occ">
            <div class="occ-media" style="background:${e.bg}">
              ${t?.image?`<img src="${m(t.image)}" alt="${m(e.name)}" loading="lazy">`:`<svg viewBox="0 0 48 48" width="56" height="56" aria-hidden="true"><path d="${e.icon}"/></svg>`}
            </div>
            <div class="occ-body">
              <h3>${m(e.name)}</h3>
              <p>${m(e.desc)}</p>
              <div class="occ-actions">
                ${t?`<a class="btn btn-navy grow" href="/urun/${encodeURIComponent(t.id)}" data-link>İncele</a>`:``}
                <a class="btn btn-navy-ghost grow" href="${m(g(`Merhaba, ${e.name} için fiyat almak istiyorum.`))}" target="_blank" rel="noopener">Fiyat al</a>
              </div>
            </div>
          </article>`}).join(``)}
      </div>
    </div>
  </section>`}function je(){let e=C.byId.get(`sus`);if(!e)return``;j.colorId!=null&&e.colors.some(e=>e.id===j.colorId)||(j.colorId=e.colors[0]?.id);let t=e.colors.find(e=>e.id===j.colorId);return`
  <section id="ozel" class="section ornament">
    <div class="wrap two-col">
      <div class="col center-x" id="orn-art">${_e(j.name,t?.swatch||`#C8322A`,x().year)}</div>
      <div class="col">
        <p class="script">En sevilen hediye</p>
        <h2 class="h2 light-text">Sevdiğinin adını ağaca as.</h2>
        <p class="lead-sm">İsmi yaz, rengini seç, önizlemede hemen gör. Aynısını basıp paketleyelim.</p>
        <label class="lbl" for="isim">Süsün üzerindeki isim</label>
        <input id="isim" class="input-dark" type="text" maxlength="12" value="${m(j.name)}" autocomplete="off">
        <p class="lbl mt-20">Renk</p>
        <div class="orn-swatches">
          ${e.colors.map(e=>`<button type="button" class="orn-sw${e.id===j.colorId?` on`:``}" style="background:${m(e.swatch)};--c:${m(e.swatch)}" aria-label="${m(e.name)}" aria-pressed="${e.id===j.colorId}" data-action="orn-color" data-cid="${e.id}"></button>`).join(``)}
        </div>
        <button type="button" class="btn btn-gold btn-lg mt-30" data-action="orn-add">Bu süsü sepete ekle · ${h(e.price)}</button>
      </div>
    </div>
  </section>`}function Me(){return`
  <section id="atolye" class="section light">
    <div class="wrap">
      <h2 class="h2 reveal">Nasıl çalışıyoruz?</h2>
      <div class="grid-steps">
        ${[[`01`,`#E2483D`,`Seç`,`Koleksiyondan bir parça seç ya da aklındaki fikri bize anlat.`],[`02`,`#2FA36B`,`Kişiselleştir`,`İsim, renk ve ışık tonunu belirle. Hediye notunu da ekle.`],[`03`,`#3F7FD0`,`Biz basalım`,`Katman katman basılır, LED'i takılır, hediye paketinde kapına gelir.`]].map(([e,t,n,r])=>`<div class="step"><div class="step-n" style="color:${t}">${e}</div><h3>${n}</h3><p>${r}</p></div>`).join(``)}
      </div>
    </div>
  </section>`}function Ne(e){return/^90\d{10}$/.test(e)?`0${e.slice(2,5)} ${e.slice(5,8)} ${e.slice(8,10)} ${e.slice(10)}`:`+${e}`}function N(e=`Merhaba, DejaVu3D ürünleri hakkında bilgi almak istiyorum.`){let t=p.settings;return`
  <div class="contact-btns">
    <a class="cbtn cbtn-wa" href="${m(g(e))}" target="_blank" rel="noopener">${S.wa(22,`#06240F`)}<span>WhatsApp</span></a>
    ${t.instagram?`<a class="cbtn cbtn-ig" href="https://www.instagram.com/${encodeURIComponent(t.instagram)}/" target="_blank" rel="noopener">${S.insta()}<span>Instagram</span></a>`:``}
    ${t.contactEmail?`<a class="cbtn cbtn-mail" href="mailto:${m(t.contactEmail)}">${S.mail()}<span>E-posta</span></a>`:``}
  </div>`}function Pe(){return`
  <section id="fikir" class="section dark-2">
    <div class="wrap two-col top">
      <div class="col">
        <p class="script">Aklında bir şey mi var?</p>
        <h2 class="h2 light-text">Fikrini anlat, biz basalım.</h2>
        <p class="lead-sm">Bir fotoğraf, bir çizim ya da sadece bir hayal. Gönder, sana fiyat ve süreyle dönelim.</p>
        ${N(`Merhaba, aklımdaki bir ürün için fiyat almak istiyorum.`)}
      </div>
      <div class="col panel" id="idea-box">
        <form id="idea-form" novalidate>
          <div class="grid-2">
            <div><label class="lbl" for="f-ad">Ad soyad</label><input id="f-ad" name="name" class="input-dark" required maxlength="100" autocomplete="name"></div>
            <div><label class="lbl" for="f-tel">Telefon</label><input id="f-tel" name="phone" class="input-dark" type="tel" required maxlength="30" autocomplete="tel"></div>
          </div>
          <label class="lbl mt-16" for="f-tur">Ne için?</label>
          <select id="f-tur" name="type" class="input-dark">
            <option>Yılbaşı hediyesi</option><option>Sünnet</option><option>Düğün / Nişan</option><option>Yeni doğan</option><option>Aydınlatma / Abajur</option><option>Diğer</option>
          </select>
          <label class="lbl mt-16" for="f-not">Fikrini anlat</label>
          <textarea id="f-not" name="message" class="input-dark" rows="4" maxlength="2000"></textarea>
          <label class="lbl mt-16" for="f-foto">Fotoğraf veya çizim (isteğe bağlı, en fazla 5 MB)</label>
          <input id="f-foto" name="photo" type="file" accept="image/jpeg,image/png,image/webp" class="file">
          <p class="msg err" id="idea-err" hidden></p>
          <button type="submit" class="btn btn-gold btn-block mt-22">Gönder</button>
        </form>
      </div>
    </div>
  </section>`}var P=(e,t,n=!1)=>`
  <article class="review"${n?` aria-hidden="true"`:``}>
    <span class="stars-txt" aria-label="${e.rating} yıldız">${`★`.repeat(e.rating)}${`☆`.repeat(5-e.rating)}</span>
    <p>${m(e.text)}</p>
    <p class="review-name">${m(e.name)}${e.product_name&&!t?` · <span class="muted-d">${m(e.product_name)}</span>`:``}</p>
  </article>`;function Fe(e){let t=e.length>=5,n=e.map(e=>P(e)).join(``),r=t?e.map(e=>P(e,``,!0)).join(``):``;return`
    <div class="rv-marquee${t?` moving`:``}">
      <div class="rv-track" style="--dur:${e.length*7}s">${n}${r}</div>
    </div>`}function F(e,t=``){return`
    ${e.length?t?`<div class="reviews-grid">${e.map(e=>P(e,t)).join(``)}</div>`:Fe(e):`<div class="reviews-grid"><p class="empty-note">Henüz yorum yok. Sipariş verdiysen ilk yorumu sen yaz.</p></div>`}
    <form class="review-form" data-form="review" data-pid="${m(t)}">
      <div class="rf-name"><label class="lbl-d" for="r-ad${t}">Adın</label><input id="r-ad${t}" name="name" maxlength="60" class="input-light" autocomplete="given-name"></div>
      <div class="rf-text"><label class="lbl-d" for="r-yorum${t}">Yorumun</label><input id="r-yorum${t}" name="text" maxlength="1000" required class="input-light"></div>
      <div class="rf-stars" role="radiogroup" aria-label="Puan">
        ${[1,2,3,4,5].map(e=>`<button type="button" class="star-btn on" data-action="star" data-n="${e}" role="radio" aria-checked="${e===5}" aria-label="${e} yıldız">★</button>`).join(``)}
        <input type="hidden" name="rating" value="5">
      </div>
      <button type="submit" class="btn btn-navy">Yorum gönder</button>
    </form>
    <p class="msg" data-review-msg hidden></p>`}function Ie(e){return`
  <section id="yorumlar" class="section light pb-0">
    <div class="wrap">
      <h2 class="h2 sm reveal">Müşteri yorumları</h2>
      <p class="sub dark-sub">Sipariş verdiysen deneyimini paylaş. Yorumlar onaylandıktan sonra yayınlanır.</p>
      ${F(e)}
    </div>
  </section>`}function Le(){return`
  <section id="sss" class="section light">
    <div class="wrap narrow">
      <h2 class="h2 sm reveal">Sık sorulanlar</h2>
      ${Ce().map(e=>`<details class="faq"><summary>${m(e.q)}</summary><p>${m(e.a)}</p></details>`).join(``)}
    </div>
  </section>`}function Re(e){return`
  <section class="final">
    ${e?`<div class="snow"></div><div class="snow s3"></div>`:``}
    <div class="wrap narrow center rel">
      ${e?`<h2 class="h2 xl light-text">Yılbaşına yetişsin mi?</h2>
           <p class="lead center">Kişiye özel siparişlerde son gün <strong class="gold">${m(k().last_order_date||`[SON SİPARİŞ TARİHİ]`)}</strong>. Sonrasında yetiştirmek zor.</p>
           <a class="btn btn-red btn-xl glow-red" href="/#urunler" data-link>Hemen sipariş ver</a>`:`<h2 class="h2 xl light-text">Aklındaki hediyeyi birlikte basalım.</h2>
           <p class="lead center">Katalogdan seç ya da fikrini anlat, sana özel üretelim.</p>
           <a class="btn btn-red btn-xl glow-red" href="/katalog" data-link>Kataloğa göz at</a>`}
    </div>
  </section>`}async function ze(){let e=p.settings.season===`yilbasi`,t=await o.reviews().catch(()=>[]);return{title:null,html:`
      ${Ee(e)}
      ${Te(e)}
      ${De(e)}
      ${e?Oe():``}
      ${ke(e)}
      ${Ae()}
      ${e?je():``}
      ${Me()}
      ${Pe()}
      ${Ie(t)}
      ${Le()}
      ${Re(e)}`,mount(t){e&&(M(),A=setInterval(M,1e3)),t.querySelector(`#isim`)?.addEventListener(`input`,e=>{j.name=e.target.value.trim()||` `,I()}),t.querySelector(`#idea-form`)?.addEventListener(`submit`,Be)},unmount(){clearInterval(A)}}}function I(){let e=C.byId.get(`sus`)?.colors.find(e=>e.id===j.colorId),t=document.getElementById(`orn-art`);t&&(t.innerHTML=_e(j.name,e?.swatch||`#C8322A`,x().year))}w[`orn-color`]=e=>{j.colorId=Number(e.dataset.cid),document.querySelectorAll(`.orn-sw`).forEach(e=>{let t=Number(e.dataset.cid)===j.colorId;e.classList.toggle(`on`,t),e.setAttribute(`aria-pressed`,t)}),I()},w[`orn-add`]=e=>{let t=C.byId.get(`sus`),n=j.name.trim();t&&(n?(f.add(t,j.colorId,1,n),O(e)):(b(`Önce süsün üzerine yazılacak ismi yaz.`,`err`),document.getElementById(`isim`)?.focus()))};async function Be(e){e.preventDefault();let t=e.target,n=t.querySelector(`#idea-err`),r=t.querySelector(`button[type=submit]`);n.hidden=!0;let i=new FormData(t),a=i.get(`photo`);if(!a||!a.size)i.delete(`photo`);else if(a.size>5242880){n.textContent=`Fotoğraf en fazla 5 MB olabilir.`,n.hidden=!1;return}r.disabled=!0,r.textContent=`Gönderiliyor…`;try{let e=await o.sendRequest(i);document.getElementById(`idea-box`).innerHTML=`<div class="sent"><h3>Talebin bize ulaştı!</h3><p>${m(e.message)}</p></div>`}catch(e){n.textContent=e.message,n.hidden=!1,r.disabled=!1,r.textContent=`Gönder`}}w.star=e=>{let t=e.closest(`form`),n=Number(e.dataset.n);t.querySelector(`input[name=rating]`).value=n,t.querySelectorAll(`.star-btn`).forEach(e=>{let t=Number(e.dataset.n);e.classList.toggle(`on`,t<=n),e.setAttribute(`aria-checked`,t===n)})},document.addEventListener(`submit`,async e=>{let t=e.target;if(t.dataset.form!==`review`)return;e.preventDefault();let n=t.parentElement.querySelector(`[data-review-msg]`),r=new FormData(t),i=t.querySelector(`button[type=submit]`);i.disabled=!0;try{let e=await o.addReview({name:r.get(`name`),text:r.get(`text`),rating:Number(r.get(`rating`)),productId:t.dataset.pid||void 0});t.reset(),w.star(t.querySelector(`.star-btn[data-n="5"]`)),n.textContent=e.message,n.className=`msg ok`}catch(e){n.textContent=e.message,n.className=`msg err`}n.hidden=!1,i.disabled=!1});var L=e=>String(e||``).toLocaleLowerCase(`tr`);function Ve(e,t){let n=L(t).trim();return C.products.filter(t=>(e===`all`||t.category===e)&&(!n||L(`${t.name} ${t.description} ${t.categoryName}`).includes(n)))}function R(e,t){let n=Ve(e,t);return`
    <p class="count">${n.length} ürün</p>
    <div class="grid-cards">${n.map(E).join(``)}</div>
    ${n.length?``:`<p class="empty-big">Aradığını bulamadın mı? <a href="${m(g(`Merhaba, katalogda bulamadığım bir ürün için yazıyorum.`))}" target="_blank" rel="noopener">WhatsApp'tan yaz</a>, senin için tasarlayalım.</p>`}`}function He(e,t){let n=new URLSearchParams(t),r=n.get(`kategori`)||`all`,i=n.get(`q`)||``;r!==`all`&&!C.categories.some(e=>e.id===r)&&(r=`all`);let a=[{id:`all`,name:`Tümü`},...C.categories];return{title:`Katalog`,html:`
    <section class="page dark">
      <div class="wrap">
        <a class="btn-back" href="/" data-link>← Ana sayfa</a>
        <h1 class="page-title">Katalog</h1>
        <p class="lead-sm">Ürüne tıkla, rengini seç, sepete ekle.</p>
        <label class="sr-only" for="ara">Ürün ara</label>
        <input id="ara" type="search" class="search" placeholder="Ürün ara: ejderha, abajur, sünnet..." value="${m(i)}" autocomplete="off">
        <div class="chips" role="group" aria-label="Kategori">
          ${a.map(e=>`<button type="button" class="chip-btn${e.id===r?` on`:``}" data-cat="${m(e.id)}" aria-pressed="${e.id===r}">${m(e.name)}</button>`).join(``)}
        </div>
        <div id="cat-results">${R(r,i)}</div>
      </div>
    </section>`,mount(e){let t=e.querySelector(`#cat-results`),n=()=>{let e=new URLSearchParams;r!==`all`&&e.set(`kategori`,r),i&&e.set(`q`,i),history.replaceState(null,``,`/katalog${e.toString()?`?${e}`:``}`),t.innerHTML=R(r,i),t.querySelectorAll(`.reveal`).forEach(e=>e.classList.add(`in`))},a;e.querySelector(`#ara`).addEventListener(`input`,e=>{clearTimeout(a),a=setTimeout(()=>{i=e.target.value.trim(),n()},150)}),e.querySelectorAll(`[data-cat]`).forEach(t=>t.addEventListener(`click`,()=>{r=t.dataset.cat,e.querySelectorAll(`[data-cat]`).forEach(e=>{e.classList.toggle(`on`,e===t),e.setAttribute(`aria-pressed`,e===t)}),n()}))}}}var z={kvkk:`KVKK Aydınlatma Metni`,"mesafeli-satis-sozlesmesi":`Mesafeli Satış Sözleşmesi`,"on-bilgilendirme-formu":`Ön Bilgilendirme Formu`,"iade-ve-degisim":`İade ve Değişim`,"gizlilik-ve-cerez":`Gizlilik ve Çerez Politikası`};function Ue(e){let t=z[e[1]];return{title:t,html:`<section class="page dark"><div class="wrap narrow">
      <a class="btn-back" href="/" data-link>← Ana sayfa</a>
      <h1 class="page-title">${m(t)}</h1>
      <div class="card-light prose"><p>[BU METİN HAZIRLANIYOR]</p></div>
    </div></section>`}}function B(e=`Aradığın sayfa bulunamadı.`){return{title:`Sayfa bulunamadı`,html:`<section class="page dark"><div class="wrap narrow center">
      <h1 class="page-title">Hoppala!</h1>
      <p class="lead-sm">${m(e)}</p>
      <a class="btn btn-red btn-lg" href="/katalog" data-link>Kataloğa göz at</a>
    </div></section>`}}var V=null;function We(){return`<div class="detail-media">${y(V.p,V.colorId,{iconSize:96,alt:V.p.name})}</div>`}function Ge(){let e=v(V.p,V.colorId);return g(`Merhaba, ${V.p.name} (${e.color.name}) hakkında bilgi almak istiyorum.`)}async function Ke(e){let t;try{t=await o.product(decodeURIComponent(e[1]))}catch{return B(`Bu ürün bulunamadı ya da artık satışta değil.`)}V={p:t,colorId:t.colors[0]?.id??null,qty:1},C.byId.has(t.id)||C.byId.set(t.id,t),[...t.similar,...t.youMayLike].forEach(e=>{C.byId.has(e.id)||C.byId.set(e.id,e)});let n=p.settings?.promo;return{title:t.name,description:t.description,html:`
    <section class="page dark">
      <div class="wrap">
        <nav class="crumbs" aria-label="Konum">
          <a class="btn-back" href="/katalog" data-link>← Katalog</a>
          <a href="/katalog?kategori=${encodeURIComponent(t.category)}" data-link>${m(t.categoryName)}</a><span>/</span><span class="here">${m(t.name)}</span>
        </nav>
        <div class="detail">
          <div class="detail-left" id="d-media">${We()}</div>
          <div class="detail-right">
            ${t.tag?`<span class="pill">${m(t.tag)}</span>`:``}
            <h1 class="detail-title">${m(t.name)}</h1>
            <div class="detail-price">${h(t.price)}</div>
            <p class="lead-sm">${m(t.description)}</p>
            <div id="d-swatches">${T(t,V.colorId,`d-color`)}</div>
            ${t.personalized?`
              <div>
                <label class="lbl" for="d-note">Basılacak isim / yazı</label>
                <input id="d-note" class="input-dark" maxlength="40" placeholder="Örn. Elif · 12.06.2026" autocomplete="off">
                <p class="hint-d">Bu ürün isme özel basılır. Yazıyı tam olarak görmek istediğin gibi yaz.</p>
              </div>`:``}
            <div class="qty-row"><span class="muted">Adet</span>
              <div class="qty">
                <button type="button" data-action="d-qty" data-d="-1" aria-label="Azalt">−</button>
                <span id="d-qty">1</span>
                <button type="button" data-action="d-qty" data-d="1" aria-label="Arttır">+</button>
              </div>
            </div>
            <div class="buy-row">
              <button type="button" class="btn btn-red btn-lg grow" data-action="d-add">Sepete ekle</button>
              <a class="wa-round lg" id="d-wa" href="${m(Ge())}" target="_blank" rel="noopener" aria-label="WhatsApp'tan sor">${S.wa(26)}</a>
            </div>
            <ul class="info-list">
              ${t.personalized?`<li>Ek isteğin varsa (yazı tipi, tarih vb.) siparişte not olarak belirt</li>`:`<li>İsim veya özel yazı istersen WhatsApp'tan yaz</li>`}
              <li>Kargo: ${m((t.personalized?p.settings.info?.ship_custom_days:p.settings.info?.ship_ready_days)||`[X]`)} iş gününde kargoda</li>
              ${n?`<li>${h(n.minTotal)} üzeri <strong class="gold">${m(n.code)}</strong> ile %${n.percent} indirim</li>`:``}
            </ul>
          </div>
        </div>

        <h2 class="h3-title">Yorumlar</h2>
        <div class="on-dark-reviews">${F(t.reviews,t.id)}</div>

        ${t.similar.length?`<h2 class="h3-title">Benzer ürünler</h2><div class="grid-mini">${t.similar.map(D).join(``)}</div>`:``}
        ${t.youMayLike.length?`<h2 class="h3-title">Bunları da beğenebilirsiniz</h2><div class="grid-mini">${t.youMayLike.map(D).join(``)}</div>`:``}
      </div>
    </section>`}}w[`d-color`]=e=>{V&&(V.colorId=Number(e.dataset.cid),document.getElementById(`d-media`).innerHTML=We(),document.getElementById(`d-swatches`).innerHTML=T(V.p,V.colorId,`d-color`),document.getElementById(`d-wa`).href=Ge())},w[`d-qty`]=e=>{V&&(V.qty=Math.max(1,Math.min(99,V.qty+Number(e.dataset.d))),document.getElementById(`d-qty`).textContent=V.qty)},w[`d-add`]=e=>{if(!V)return;let t=document.getElementById(`d-note`),n=t?t.value.trim():``;t&&!n?(b(`Bu ürün isme özel. Lütfen basılacak ismi yaz.`,`err`),t.focus()):(f.add(V.p,V.colorId,V.qty,n),O(e))};var H=null,qe=()=>H;async function Je(){let e=f.payload();if(!e.length)return H=null,{quote:null};try{return H=await o.quote(e,f.coupon()||void 0),{quote:H}}catch(e){return H=null,{quote:null,error:e.message}}}function Ye(e){return e?`<div class="sum-row"><span>Kargo</span><span>${m(e.shipping==null?`[KARGO BİLGİSİ]`:e.shipping===0?`Ücretsiz`:h(e.shipping))}</span></div>`:``}function Xe(e){let t=p.settings?.shipping;if(!e||!t||t.freeMin==null||e.shipping===0)return``;let n=t.freeMin-(e.subtotal-e.discount);return n>0?`<p class="hint">Kargonun ücretsiz olması için ${h(n)} daha ekle.</p>`:``}function Ze(e){return e?`
    <div class="sum-row"><span>Ara toplam</span><span>${h(e.subtotal)}</span></div>
    ${e.discount?`<div class="sum-row ok"><span>İndirim (${m(e.couponCode)})</span><span>−${h(e.discount)}</span></div>`:``}
    ${Ye(e)}
    <div class="sum-row total"><span>Toplam</span><span>${h(e.total)}</span></div>`:``}function Qe(e){let t=p.settings?.promo;return e?t&&f.coupon()===t.code&&!e.couponCode&&e.subtotal<t.minTotal?`<p class="msg err">Kod geçerli. İndirim için ${h(t.minTotal-e.subtotal)} daha ekle.</p>`:e.couponMessage?`<p class="msg err">${m(e.couponMessage)}</p>`:e.couponCode?`<p class="msg ok">${m(e.couponCode)} uygulandı, indirimin hesaba katıldı.</p>`:t&&!f.coupon()&&e.subtotal>=t.minTotal?`<p class="msg ok">İpucu: ${m(t.code)} koduyla %${t.percent} indirim kazanabilirsin.</p>`:``:``}async function $e(){let e=f.items();if(!e.length)return`<div class="cart-empty"><p>Sepetin şimdilik boş.</p><a class="btn btn-red" href="/katalog" data-link data-action="close-cart">Ürünlere göz at</a></div>`;let{quote:t,error:n}=await Je();return`
    <div class="cart-lines">${e.map((e,n)=>{let r=C.byId.get(e.productId),i=t?.lines[n],a=r?.colors.find(t=>t.id===e.colorId);return`
    <div class="cart-line">
      <div class="cart-thumb">${r?y(r,e.colorId,{label:!1,iconSize:32}):``}</div>
      <div class="cart-info">
        <div class="cart-top"><strong>${m(i?.productName||r?.name||`Ürün`)}</strong>
          <button type="button" class="link-btn" data-action="cart-remove" data-i="${n}" aria-label="Ürünü çıkar">Çıkar</button></div>
        <span class="small muted">${m(i?.colorName||a?.name||``)}${e.note?` · “${m(e.note)}”`:``}${i?` · ${h(i.unitPrice)}`:``}</span>
        <div class="cart-bottom">
          <div class="qty qty-sm">
            <button type="button" data-action="cart-qty" data-i="${n}" data-d="-1" aria-label="Azalt">−</button>
            <span>${e.qty}</span>
            <button type="button" data-action="cart-qty" data-i="${n}" data-d="1" aria-label="Arttır">+</button>
          </div>
          <strong>${i?h(i.lineTotal):``}</strong>
        </div>
      </div>
    </div>`}).join(``)}</div>
    <div class="cart-foot">
      ${n?`<p class="msg err">${m(n)}</p>`:``}
      <form class="coupon-row" data-form="coupon">
        <label class="sr-only" for="kupon">İndirim kodu</label>
        <input id="kupon" name="code" placeholder="İndirim kodu" value="${m(f.coupon())}" autocomplete="off">
        ${f.coupon()?`<button type="button" class="btn-dark ghost" data-action="coupon-clear">Kaldır</button>`:``}
        <button type="submit" class="btn-dark">Uygula</button>
      </form>
      ${Qe(t)}
      ${Ze(t)}
      ${Xe(t)}
      ${t?`<a class="btn btn-red btn-lg" href="/odeme" data-link data-action="close-cart">Siparişi tamamla</a>`:``}
    </div>`}function et(){return`
  <div class="drawer" id="drawer" hidden>
    <button type="button" class="drawer-backdrop" data-action="close-cart" aria-label="Sepeti kapat"></button>
    <aside class="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <div class="drawer-head"><h2 id="drawer-title">Sepetim (<span data-cart-count>0</span>)</h2>
        <button type="button" class="close-x" data-action="close-cart" aria-label="Kapat">✕</button></div>
      <div class="drawer-body" id="drawer-body"></div>
    </aside>
  </div>`}var tt=null;async function U(){let e=document.getElementById(`drawer-body`),t=document.getElementById(`drawer`),n=document.getElementById(`cart-page`);t&&!t.hidden&&e&&(e.innerHTML=await $e()),n&&(n.innerHTML=await $e())}async function nt(){let e=document.getElementById(`drawer`);tt=document.activeElement,e.hidden=!1,document.body.classList.add(`no-scroll`),document.getElementById(`drawer-body`).innerHTML=`<p class="loading">Yükleniyor…</p>`,await U(),e.querySelector(`.close-x`).focus()}function W(){let e=document.getElementById(`drawer`);e&&!e.hidden&&(e.hidden=!0,document.body.classList.remove(`no-scroll`),tt?.focus?.())}w[`open-cart`]=()=>nt(),w[`close-cart`]=()=>W(),w[`cart-remove`]=e=>f.remove(Number(e.dataset.i)),w[`cart-qty`]=e=>{let t=Number(e.dataset.i),n=f.items()[t];n&&f.setQty(t,n.qty+Number(e.dataset.d))},w[`coupon-clear`]=()=>f.setCoupon(``),document.addEventListener(`submit`,e=>{e.target.dataset.form===`coupon`&&(e.preventDefault(),f.setCoupon(new FormData(e.target).get(`code`)||``))}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&W()});function rt(){return{title:`Sepetim`,html:`<section class="page dark"><div class="wrap narrow">
      <h1 class="page-title">Sepetim</h1>
      <div class="card-light cart-page" id="cart-page"><p class="loading">Yükleniyor…</p></div>
    </div></section>`,mount:()=>U()}}async function it(){let{quote:e,error:t}=await Je();return t?`<p class="msg err">${m(t)}</p><a class="btn btn-navy" href="/sepet" data-link>Sepete dön</a>`:e?`
    <h2 class="h4">Sipariş özeti</h2>
    <ul class="sum-lines">
      ${e.lines.map(e=>`<li><span>${m(e.productName)}${e.colorName?` (${m(e.colorName)})`:``}${e.note?` · “${m(e.note)}”`:``} × ${e.qty}</span><strong>${h(e.lineTotal)}</strong></li>`).join(``)}
    </ul>
    ${Ze(e)}
    <a class="link-d" href="/sepet" data-link>Sepeti düzenle</a>`:``}function at(){return f.items().length?{title:`Siparişi tamamla`,html:`
    <section class="page dark">
      <div class="wrap">
        <a class="btn-back" href="/sepet" data-link>← Sepet</a>
        <h1 class="page-title">Siparişi tamamla</h1>
        <div class="checkout">
          <form id="co-form" class="card-light co-form" novalidate>
            <h2 class="h4">İletişim ve teslimat</h2>
            <div class="grid-2">
              <div><label class="lbl-d" for="co-ad">Ad soyad</label><input id="co-ad" name="name" class="input-light" required maxlength="100" autocomplete="name"></div>
              <div><label class="lbl-d" for="co-tel">Telefon</label><input id="co-tel" name="phone" type="tel" class="input-light" required maxlength="30" autocomplete="tel"></div>
            </div>
            <label class="lbl-d mt-16" for="co-adres">Teslimat adresi</label>
            <textarea id="co-adres" name="address" class="input-light" rows="3" maxlength="500" autocomplete="street-address" placeholder="Mahalle, sokak, no, ilçe / il"></textarea>
            <label class="lbl-d mt-16" for="co-not">Sipariş notu (isteğe bağlı)</label>
            <textarea id="co-not" name="note" class="input-light" rows="2" maxlength="500" placeholder="Hediye notu, teslimat isteği..."></textarea>

            <h2 class="h4 mt-30">Ödeme yöntemi</h2>
            <div class="pay-opts">
              <label class="pay-opt" data-pay="card">
                <input type="radio" name="pay" value="card">
                <span><strong>Kredi / banka kartı</strong> <span class="soon">Yakında</span><br><span class="small muted-d">Tek çekim veya taksitli ödeme.</span></span>
              </label>
              <label class="pay-opt on" data-pay="whatsapp">
                <input type="radio" name="pay" value="whatsapp" checked>
                <span><strong>Kapıda ödeme / havale (WhatsApp)</strong><br><span class="small muted-d">Siparişin kaydedilir, ödeme ve kargo detaylarını WhatsApp'tan netleştiririz.</span></span>
              </label>
            </div>
            ${st()}
            <p class="msg err" id="co-err" hidden></p>
            <button type="submit" class="btn btn-wa btn-lg btn-block mt-22" id="co-submit">${S.wa(22,`#06240F`)} Siparişi WhatsApp ile gönder</button>
            <p class="card-soon-note" id="card-note" hidden>Kartla ödeme çok yakında aktif olacak. Şimdilik siparişini <button type="button" class="link-inline" data-action="pay-wa">kapıda ödeme / havale</button> ile verebilirsin.</p>
          </form>
          <aside class="card-light co-summary" id="co-summary"><p class="loading">Yükleniyor…</p></aside>
        </div>
      </div>
    </section>`,async mount(e){e.querySelector(`#co-summary`).innerHTML=await it(),e.querySelector(`#co-form`).addEventListener(`submit`,mt),e.querySelectorAll(`input[name=pay]`).forEach(e=>e.addEventListener(`change`,()=>ct(e.value))),pt(e)}}:{title:`Ödeme`,html:`<section class="page dark"><div class="wrap narrow center">
        <h1 class="page-title">Sepetin boş</h1>
        <p class="lead-sm">Siparişi tamamlamak için önce sepete ürün ekle.</p>
        <a class="btn btn-red btn-lg" href="/katalog" data-link>Kataloğa göz at</a></div></section>`}}var ot=[1,2,3,6,9];function st(){return`
  <div class="card-panel" id="card-panel" hidden>
    <div class="cc-card" id="cc-card" aria-hidden="true">
      <div class="cc-top"><span class="cc-chip"></span><span class="cc-brand" id="cc-brand"></span></div>
      <div class="cc-num" id="cc-num-view">•••• •••• •••• ••••</div>
      <div class="cc-bottom">
        <div class="cc-holder"><small>KART SAHİBİ</small><span id="cc-name-view">AD SOYAD</span></div>
        <div><small>SON KULLANMA</small><span id="cc-exp-view">AA/YY</span></div>
      </div>
    </div>
    <div class="cc-fields">
      <label class="lbl-d" for="cc-number">Kart numarası</label>
      <input id="cc-number" class="input-light" inputmode="numeric" autocomplete="cc-number" placeholder="0000 0000 0000 0000" maxlength="23">
      <p class="field-err" id="cc-number-err" hidden>Kart numarası geçersiz görünüyor.</p>
      <label class="lbl-d mt-16" for="cc-name">Kart üzerindeki isim</label>
      <input id="cc-name" class="input-light" autocomplete="cc-name" placeholder="Ad Soyad" maxlength="50">
      <div class="grid-2 mt-16">
        <div><label class="lbl-d" for="cc-exp">Son kullanma tarihi</label>
          <input id="cc-exp" class="input-light" inputmode="numeric" autocomplete="cc-exp" placeholder="AA/YY" maxlength="5">
          <p class="field-err" id="cc-exp-err" hidden>Tarih geçersiz.</p></div>
        <div><label class="lbl-d" for="cc-cvc">Güvenlik kodu (CVC)</label>
          <input id="cc-cvc" class="input-light" inputmode="numeric" autocomplete="cc-csc" placeholder="•••" maxlength="4"></div>
      </div>
      <h3 class="h5 mt-22">Taksit seçenekleri</h3>
      <div id="cc-installments"><p class="hint">Taksit seçeneklerini görmek için kart numaranı gir.</p></div>
    </div>
  </div>`}function ct(e){let t=e===`card`;document.querySelectorAll(`.pay-opt`).forEach(t=>t.classList.toggle(`on`,t.dataset.pay===e)),document.getElementById(`card-panel`).hidden=!t,document.getElementById(`card-note`).hidden=!t;let n=document.getElementById(`co-submit`),r=qe()?.total;n.disabled=t,n.className=`btn btn-lg btn-block mt-22 ${t?`btn-red`:`btn-wa`}`,n.innerHTML=t?`Kartla öde${r?` · ${h(r)}`:``}`:`${S.wa(22,`#06240F`)} Siparişi WhatsApp ile gönder`}w[`pay-wa`]=()=>{let e=document.querySelector(`input[name=pay][value=whatsapp]`);e.checked=!0,ct(`whatsapp`)};function lt(e){return/^4/.test(e)?`VISA`:/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(e)?`Mastercard`:/^9792/.test(e)?`TROY`:/^3[47]/.test(e)?`AMEX`:``}function ut(e){let t=0;for(let n=0;n<e.length;n++){let r=Number(e[e.length-1-n]);n%2&&(r*=2,r>9&&(r-=9)),t+=r}return t%10==0}function dt(e,t){return t?[e.slice(0,4),e.slice(4,10),e.slice(10,15)].filter(Boolean).join(` `):e.replace(/(.{4})/g,`$1 `).trim()}function ft(e){let t=qe()?.total;return e.length<6||!t?`<p class="hint">Taksit seçeneklerini görmek için kart numaranı gir.</p>`:`
    <div class="inst-list" role="radiogroup" aria-label="Taksit seçenekleri">
      ${ot.map((e,n)=>`
        <label class="inst${n===0?` on`:``}">
          <input type="radio" name="cc-installment" value="${e}" ${n===0?`checked`:``}>
          <span class="inst-n">${e===1?`Tek çekim`:`${e} taksit`}</span>
          <span class="inst-m">${e===1?h(t):`${e} × ${h(Math.round(t/e*100)/100)}`}</span>
        </label>`).join(``)}
    </div>
    <p class="hint">Gösterilen tutarlar bilgi amaçlıdır. Vade farkı ve taksit seçenekleri bankana göre ödeme sırasında netleşir.</p>`}function pt(e){let t=e.querySelector(`#cc-number`),n=e.querySelector(`#cc-name`),r=e.querySelector(`#cc-exp`),i=e.querySelector(`#cc-cvc`);if(!t)return;let a=``;t.addEventListener(`input`,()=>{let n=t.value.replace(/\D/g,``).slice(0,19),r=lt(n);t.value=dt(n,r===`AMEX`),e.querySelector(`#cc-brand`).textContent=r;let i=n.padEnd(16,`•`);e.querySelector(`#cc-num-view`).textContent=dt(i,r===`AMEX`);let o=n.length>=(r===`AMEX`?15:16);e.querySelector(`#cc-number-err`).hidden=!o||ut(n),t.classList.toggle(`invalid`,o&&!ut(n));let s=n.slice(0,6);(s.length===6!=(a.length===6)||s!==a)&&(a=s,e.querySelector(`#cc-installments`).innerHTML=ft(n))}),n.addEventListener(`input`,()=>{e.querySelector(`#cc-name-view`).textContent=n.value.trim().toLocaleUpperCase(`tr`)||`AD SOYAD`}),r.addEventListener(`input`,t=>{let n=r.value.replace(/\D/g,``).slice(0,4);n.length===1&&Number(n)>1&&(n=`0${n}`),r.value=n.length>2||n.length===2&&t.inputType!==`deleteContentBackward`?`${n.slice(0,2)}/${n.slice(2)}`:n,e.querySelector(`#cc-exp-view`).textContent=r.value||`AA/YY`;let i=!1;if(n.length===4){let e=Number(n.slice(0,2)),t=2e3+Number(n.slice(2)),r=new Date;i=e<1||e>12||t<r.getFullYear()||t===r.getFullYear()&&e<r.getMonth()+1}e.querySelector(`#cc-exp-err`).hidden=!i,r.classList.toggle(`invalid`,i)}),i.addEventListener(`input`,()=>{i.value=i.value.replace(/\D/g,``).slice(0,4)}),e.querySelector(`#cc-installments`).addEventListener(`change`,t=>{t.target.name===`cc-installment`&&e.querySelectorAll(`.inst`).forEach(e=>e.classList.toggle(`on`,e.contains(t.target)))})}async function mt(e){e.preventDefault();let t=e.target;if(t.querySelector(`input[name=pay]:checked`)?.value===`card`)return;let n=t.querySelector(`#co-err`),r=t.querySelector(`button[type=submit]`),i=new FormData(t);if(n.hidden=!0,!String(i.get(`name`)).trim()||!String(i.get(`phone`)).trim())n.textContent=`Ad soyad ve telefon zorunlu.`,n.hidden=!1;else{r.disabled=!0;try{let e=await o.createOrder({customer:{name:i.get(`name`),phone:i.get(`phone`),address:i.get(`address`),note:i.get(`note`)},items:f.payload(),couponCode:f.coupon()||void 0});f.clear(),f.setCoupon(``),document.querySelector(`.checkout`).outerHTML=`
      <div class="card-light done">
        <h2 class="h3-dark">${e.demo?`Son bir adım kaldı!`:`Siparişin alındı! 🎉`}</h2>
        ${e.orderNo?`<p>Sipariş numaran: <strong>${m(e.orderNo)}</strong></p>`:``}
        <p>Toplam: <strong>${h(e.total)}</strong></p>
        <p>${e.demo?`Siparişini tamamlamak için`:`Son adım:`} aşağıdaki düğmeyle hazır mesajı WhatsApp'tan bize gönder. Ödeme ve kargo detaylarını oradan netleştireceğiz.</p>
        <a class="btn btn-wa btn-lg" href="${m(e.whatsappUrl)}" target="_blank" rel="noopener">${S.wa(22,`#06240F`)} WhatsApp'ı aç</a>
        <p class="mt-20"><a class="link-d" href="/" data-link>Ana sayfaya dön</a></p>
      </div>`,window.scrollTo({top:0})}catch(e){n.textContent=e.message,n.hidden=!1,r.disabled=!1}}}var ht=document.getElementById(`app`),gt=document.title,_t=document.querySelector(`meta[name=description]`).content;function vt(e){let t=[[`/#urunler`,`Koleksiyon`],[e&&C.byId.has(`sus`)?`/#ozel`:`/katalog?kategori=ozel`,`Adını bastır`],[`/katalog`,`Katalog`],[`/#ozel-gunler`,`Özel Günler`],[`#iletisim`,`Bize Ulaşın`]];return`
  <div class="topbar">
  ${e?`<div class="lights" aria-hidden="true">${oe()}</div>`:``}
  <header class="site-header">
    <a class="logo" href="/" data-link>DejaVu<span class="glowtxt">3D</span></a>
    <button type="button" class="menu-btn" data-action="menu" aria-expanded="false" aria-controls="main-nav" aria-label="Menü">${S.menu}</button>
    <nav id="main-nav" class="main-nav">
      ${t.map(([e,t])=>`<a href="${e}" ${e.startsWith(`#`)?``:`data-link`}>${t}</a>`).join(``)}
    </nav>
    <div class="header-actions">
      ${K()}
      ${e?`<button type="button" class="btn-lights" data-action="lights">Işıkları kapat</button>`:``}
      <button type="button" class="btn-cart" data-action="open-cart" aria-label="Sepet">${S.cart}<span class="cart-word">Sepet</span><span>(<span data-cart-count>0</span>)</span></button>
    </div>
  </header>
  </div>`}var G=()=>localStorage.getItem(`dv-calm`)===`1`;document.body.classList.toggle(`calm`,G());function K(){let e=G(),t=e?`Animasyonları başlat`:`Animasyonları durdur`;return`<button type="button" class="btn-motion" data-action="motion" aria-pressed="${e}" aria-label="${t}" title="${t}">${e?S.play:S.pause}</button>`}function yt(){let e=p.settings,t=e.whatsappNumber===`905000000000`?`[TELEFON]`:Ne(e.whatsappNumber);return`
  <footer id="iletisim" class="site-footer">
    <div class="wrap footer-grid">
      <div>
        <div class="logo sm">DejaVu<span class="gold">3D</span></div>
        <p>Türkiye'de katman katman basılan dekorasyon, aydınlatma ve isme özel hediyeler.</p>
      </div>
      <div>
        <h3>Bize ulaşın</h3>
        ${N()}
      </div>
      <div>
        <h3>Alışveriş</h3>
        <p><a href="/katalog" data-link>Katalog</a></p>
        <p><a href="/sepet" data-link>Sepetim</a></p>
        <p>Kargo: ${m(e.info?.ship_ready_days||`[X]`)} iş gününde kargoda</p>
      </div>
      <div>
        <h3>Yasal</h3>
        ${Object.entries(z).map(([e,t])=>`<p><a href="/${e}" data-link>${m(t)}</a></p>`).join(``)}
      </div>
    </div>
    <div class="wrap footer-bottom">
      © ${new Date().getFullYear()} DejaVu3D · ${m(e.info?.company_name||`[FİRMA UNVANI]`)} · ${m(e.info?.company_address||`[ADRES]`)} · Vergi Dairesi / No: ${m(e.info?.tax_info||`[VERGİ DAİRESİ / NO]`)} · Tel: ${m(t)}${e.contactEmail?` · ${m(e.contactEmail)}`:``}
    </div>
  </footer>`}function bt(){let e=p.settings.promo;return`
  <div class="intro" id="intro" role="dialog" aria-modal="true" aria-label="Hoş geldin hediyesi">
    <div class="snow"></div><div class="snow s4"></div>
    <p class="script intro-title">Sana bir hediyemiz var...</p>
    <div class="intro-box">${se}</div>
    <div class="intro-btns">
      <button type="button" class="btn btn-gold btn-xl" data-action="intro-open">Hediyeni aç</button>
      <button type="button" class="link-btn on-dark" data-action="intro-close">Atla</button>
    </div>
    <div class="coupon-card pop" hidden>
      <p class="script red">Sana özel hediye!</p>
      <div class="coupon-big">%${e.percent}</div>
      <p class="coupon-sub">indirim · ${h(e.minTotal)} ve üzeri siparişlerde</p>
      <div class="coupon-code-row">
        <span class="coupon-code">${m(e.code)}</span>
        <button type="button" class="btn-copy" data-action="intro-copy">Kopyala</button>
      </div>
      <button type="button" class="btn btn-red btn-lg btn-block mt-20" data-action="intro-start">Alışverişe başla</button>
      <p class="small coupon-note">Kod sepetine otomatik eklenir.</p>
    </div>
  </div>`}function xt(){let e=p.settings.season===`yilbasi`;document.body.classList.toggle(`xmas`,e);let t=e&&p.settings.promo&&!sessionStorage.getItem(`dv-intro`);ht.innerHTML=`
    <a class="skip" href="#view">İçeriğe geç</a>
    ${t?bt():``}
    ${vt(e)}
    <main id="view" tabindex="-1"></main>
    ${yt()}
    <a class="wa-float" href="${m(g(`Merhaba, DejaVu3D ürünleri hakkında bilgi almak istiyorum.`))}" target="_blank" rel="noopener" aria-label="WhatsApp'tan yazın">${S.wa(26,`#06240F`)}<span>Sipariş &amp; soru</span></a>
    <button type="button" class="to-top" data-action="to-top" aria-label="Sayfanın başına dön" title="Yukarı çık">${S.up}</button>
    ${et()}
    ${e?`<div class="gsnow" aria-hidden="true"></div><div class="gsnow g2" aria-hidden="true"></div>${ge}`:``}`,t&&document.body.classList.add(`no-scroll`),St()}var q=null;function St(){let e=f.count();document.querySelectorAll(`[data-cart-count]`).forEach(t=>{t.textContent=e});let t=document.querySelector(`.btn-cart`);t&&(t.setAttribute(`aria-label`,`Sepet, ${e} ürün`),q!==null&&e>q&&(t.classList.remove(`bump`),t.offsetWidth,t.classList.add(`bump`))),q=e}function J(){document.querySelector(`.to-top`)?.classList.toggle(`show`,window.scrollY>600),document.querySelector(`.topbar`)?.classList.toggle(`scrolled`,window.scrollY>10)}window.addEventListener(`scroll`,J,{passive:!0}),w[`to-top`]=()=>{window.scrollTo({top:0,behavior:G()?`auto`:`smooth`}),document.querySelector(`.logo`)?.focus({preventScroll:!0})};var Ct=RegExp(`^/(${Object.keys(z).join(`|`)})/?$`),wt=[[/^\/$/,ze],[/^\/katalog\/?$/,He],[/^\/urun\/([^/]+)\/?$/,Ke],[/^\/sepet\/?$/,rt],[/^\/odeme\/?$/,at],[Ct,Ue]],Y=null,Tt=0;async function X(){let e=++Tt,{pathname:t,search:n,hash:r}=location,i=document.getElementById(`view`);Q(),W(),Y?.unmount?.(),Y=null;let a,o=wt.find(([e])=>e.test(t));try{a=o?await o[1](t.match(o[0]),n):B()}catch(e){console.error(e),a=B(`Sayfa yüklenemedi. Lütfen biraz sonra tekrar dene.`)}if(e===Tt){if(Y=a,document.body.dataset.page=/^\/(sepet|odeme)\/?$/.test(t)?`cart`:`other`,i.innerHTML=a.html,document.title=a.title?`${a.title} · DejaVu3D`:gt,document.querySelector(`meta[name=description]`).content=a.description||_t,await a.mount?.(i),Ot(i),r&&r.length>1){let e=document.getElementById(r.slice(1));if(e){e.scrollIntoView(),J();return}}window.scrollTo(0,0),J()}}function Et(e){let t=new URL(e,location.origin);t.pathname===location.pathname&&t.search===location.search&&t.hash?(history.pushState(null,``,t.href),document.getElementById(t.hash.slice(1))?.scrollIntoView({behavior:`smooth`}),Q()):(history.pushState(null,``,t.href),X())}window.addEventListener(`popstate`,X);var Z=`IntersectionObserver`in window?new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`in`),Z.unobserve(e.target))}),{rootMargin:`0px 0px -8% 0px`}):null,Dt=`IntersectionObserver`in window?new IntersectionObserver(e=>e.forEach(e=>e.target.classList.toggle(`offscreen`,!e.isIntersecting)),{rootMargin:`100px 0px`}):null;function Ot(e){Dt?.disconnect(),e.querySelectorAll(`section`).forEach(e=>Dt?.observe(e)),e.querySelectorAll(`.reveal:not(.in)`).forEach(e=>Z?Z.observe(e):e.classList.add(`in`))}document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-action]`);t&&w[t.dataset.action]&&w[t.dataset.action](t,e);let n=e.target.closest(`a[data-link]`);n&&!e.defaultPrevented&&e.button===0&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey?(e.preventDefault(),Et(n.getAttribute(`href`))):e.target.closest(`.main-nav a`)&&Q()});function Q(){document.querySelector(`.main-nav`)?.classList.remove(`open`),document.querySelector(`.menu-btn`)?.setAttribute(`aria-expanded`,`false`)}w.menu=e=>{let t=document.getElementById(`main-nav`).classList.toggle(`open`);e.setAttribute(`aria-expanded`,t)},w.motion=e=>{let t=!G();localStorage.setItem(`dv-calm`,t?`1`:`0`),document.body.classList.toggle(`calm`,t),e.outerHTML=K(),document.querySelector(`.btn-motion`)?.focus(),b(t?`Animasyonlar durduruldu.`:`Animasyonlar başladı.`)},w.lights=e=>{e.textContent=document.body.classList.toggle(`off`)?`Işıkları yak`:`Işıkları kapat`};function $(){let e=document.getElementById(`intro`);e&&(sessionStorage.setItem(`dv-intro`,`1`),e.classList.add(`out`),document.body.classList.remove(`no-scroll`),setTimeout(()=>e.remove(),700))}w[`intro-open`]=()=>{let e=document.getElementById(`intro`);e.classList.add(`open`),e.querySelector(`.intro-btns`).hidden=!0,e.querySelector(`.coupon-card`).hidden=!1,e.querySelector(`[data-action=intro-start]`).focus()},w[`intro-close`]=$,w[`intro-start`]=()=>{f.setCoupon(p.settings.promo.code),$()},w[`intro-copy`]=async e=>{try{await navigator.clipboard.writeText(p.settings.promo.code)}catch{}e.textContent=`Kopyalandı`},f.onChange(()=>{St(),U()});async function kt(){try{let[e,t,n]=await Promise.all([o.settings(),o.products(),o.categories()]);p.settings=e,ve(t),C.categories=n}catch(e){ht.innerHTML=`<div class="boot-error"><h1>DejaVu<span class="gold">3D</span></h1><p>${m(e.message)}</p><button type="button" onclick="location.reload()">Tekrar dene</button></div>`;return}xt(),await X()}window.addEventListener(`error`,e=>{e.message&&console.error(e.message)}),window.addEventListener(`unhandledrejection`,e=>{console.error(e.reason),b(`Bir şeyler ters gitti, lütfen tekrar dene.`,`err`)}),kt();