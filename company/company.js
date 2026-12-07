(function(){
const NAV=[["Home","/company/home"],["Our Company","/company/our-company"],["Our Work","/company/our-work"],["Careers","/company/careers"],["Investors","/company/investors"],["Contact","/company/contact"]];
const path=location.pathname.replace(/\.html$/,"").replace(/\/$/,"");
const nav=NAV.map(([l,h])=>`<li><a href="${h}"${path===h?' class="on"':''}>${l}</a></li>`).join("");
const msg="Lego City County Metropolitan Transportation Authority is now City Metro Transit.";
const closed=(()=>{try{return sessionStorage.getItem("cmtNotice")}catch(e){return null}})();
document.getElementById("site-header").innerHTML=`${closed?"":`<div class="notice" id="notice">${msg} <a href="/company/renaming">Read the notice</a><button aria-label="Dismiss">&times;</button></div>`}
<div class="util"><div class="wrap"><span>City Metro Transit · 2500 Transportation Way, Lego City, Republic States 10001</span><span><a href="https://citymetro.xyz">Riders: citymetro.xyz</a> &nbsp;|&nbsp; 213-CM-HELP</span></div></div>
<header class="top"><div class="wrap"><div class="hd"><button class="tg" aria-label="Menu" aria-expanded="false" aria-controls="mainnav"><span></span><span></span><span></span></button><a class="brand" href="/company/home"><img src="/logo.png" alt=""><b>City Metro Transit</b></a><span class="hr"><a href="https://citymetro.xyz">City Metro &rarr;</a></span></div></div>
<div class="bar"><div class="wrap"><nav id="mainnav" aria-label="Main"><ul>${nav}</ul></nav></div></div></header>`;
const tg=document.querySelector(".tg"),n=document.querySelector("header nav");
const shut=()=>{n.classList.remove("open");tg.setAttribute("aria-expanded","false");document.documentElement.classList.remove("lock")};
const place=()=>{const h=document.querySelector("header.top").getBoundingClientRect().bottom;n.style.setProperty("--hh",Math.round(h)+"px")};
tg.onclick=()=>{place();const o=n.classList.toggle("open");tg.setAttribute("aria-expanded",o);document.documentElement.classList.toggle("lock",o)};
n.querySelectorAll("a").forEach(a=>a.addEventListener("click",shut));
document.addEventListener("keydown",e=>{if(e.key==="Escape")shut()});
addEventListener("resize",()=>{if(innerWidth>860)shut()});
const nb=document.querySelector("#notice button");if(nb)nb.onclick=()=>{try{sessionStorage.setItem("cmtNotice","1")}catch(e){}document.getElementById("notice").remove()};
document.getElementById("site-footer").innerHTML=`<footer class="ft"><div class="wrap"><div class="fc">
<div><p class="name">City Metro Transit</p><p>City Metro Transit Building<br>2500 Transportation Way<br>Lego City, Republic States 10001</p><p>213-CM-HELP<br><a href="mailto:hello@citymetro.xyz">hello@citymetro.xyz</a><br>Open 8 AM to 5 PM daily</p></div>
<div><h4>Company</h4><ul>${NAV.slice(1).map(([l,h])=>`<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
<div><h4>City Metro</h4><ul><li><a href="https://citymetro.xyz">citymetro.xyz</a></li><li><a href="https://trip-planner.citymetro.xyz">Trip Planner</a></li><li><a href="https://alerts.citymetro.xyz">Service Alerts</a></li><li><a href="https://support.citymetro.xyz">Rider Support</a></li><li><a href="https://mybrickpass.citymetro.xyz">MyBrickPass</a></li></ul></div>
<div><h4>Legal</h4><ul><li><a href="/terms">Terms of Service</a></li><li><a href="/privacy">Privacy Policy</a></li></ul></div></div>
<div class="disc"><span>© 2026 City Metro Transit. City Metro™ is an unregistered trademark of City Metro Transit.</span><span><strong>City Metro Transit is not a real government organization.</strong> It is a fictional, Lego City-themed project.</span></div></div></footer>`;
})();
