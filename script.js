const PROFILE={email:"saieshsai2003@gmail.com",github:"https://github.com/saieshsai2003-prog",linkedin:"https://linkedin.com/in/saiesh-m-156bb1351"};
document.documentElement.dataset.theme=localStorage.getItem("portfolio-theme")||"light";
const themeToggle=document.getElementById("themeToggle"),themeIcon=document.getElementById("themeIcon");
function updateThemeIcon(){themeIcon.textContent=document.documentElement.dataset.theme==="dark"?"☼":"☾"}
themeToggle.addEventListener("click",()=>{const next=document.documentElement.dataset.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=next;localStorage.setItem("portfolio-theme",next);updateThemeIcon()});updateThemeIcon();
document.getElementById("year").textContent=new Date().getFullYear();
const emailLink=document.getElementById("emailLink"),emailText=document.getElementById("emailText");emailLink.href=`mailto:${PROFILE.email}`;emailText.textContent=PROFILE.email;
document.getElementById("githubLink").href=PROFILE.github;document.getElementById("linkedinLink").href=PROFILE.linkedin;
document.querySelectorAll(".hero-socials a").forEach(a=>{if(a.textContent.includes("GitHub"))a.href=PROFILE.github;if(a.textContent.includes("LinkedIn"))a.href=PROFILE.linkedin});
const menuToggle=document.getElementById("menuToggle"),navLinks=document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>{const open=navLinks.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open))});
navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}));
const progress=document.getElementById("progress");window.addEventListener("scroll",()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=`${max>0?(window.scrollY/max)*100:0}%`},{passive:true});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));