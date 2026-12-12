const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    menuBtn.textContent =
        navMenu.classList.contains("active")
            ? "✕"
            : "☰";
});

document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});


// Reveal animation

const revealElements =
    document.querySelectorAll(
        ".section, .project-card, .skill, .timeline-item, .ai-card, .cert-card"
    );

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});


// Add reveal styles dynamically

const revealStyle = document.createElement("style");

revealStyle.innerHTML = `

.reveal {
    opacity: 0;
    transform: translateY(30px);
    transition:
        opacity 0.7s ease,
        transform 0.7s ease;
}

.reveal.visible {
    opacity: 1;
    transform: translateY(0);
}

`;

document.head.appendChild(revealStyle);
// Flip cards — Full Stack / Projects / AI Lab
var ICONS = {
office: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2.2"/><circle cx="16" cy="10" r="1.6"/><path d="M13.5 15.5h4M5.5 8.5h4"/>',
utensils: '<path d="M6 3v7M3.5 3v4a2.5 2.5 0 0 0 5 0V3M6 12.5V21M17 3c-1.8 1.6-2.6 4-2.6 6.2 0 1.9.9 2.8 2.6 2.8V21"/>',
trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"/><path d="M7 5H4a3 3 0 0 0 3.2 4M17 5h3a3 3 0 0 1-3.2 4M12 14v3M8.5 20.5h7M10 17h4l.7 3.5H9.3L10 17Z"/>',
chart: '<path d="M4 4v16h16"/><path d="M8 16v-5M12 16V8M16 16v-8"/>',
plane: '<path d="M3 12.5 21 4l-5.5 16-3.2-6.3L3 12.5Z"/><path d="M12.3 13.7 21 4"/>',
sparkles: '<path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="M19 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z"/>',
briefcase: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v2M3 13h18"/>',
pulse: '<path d="M3 12h4l2.5-6 4 12L16 12h5"/>',
book: '<path d="M12 6c-1.8-1.6-4.2-2.2-8-2v14c3.8-.2 6.2.4 8 2 1.8-1.6 4.2-2.2 8-2V4c-3.8-.2-6.2.4-8 2Z"/><path d="M12 6v14"/>',
scale: '<path d="M12 4v16M7 20h10M12 6H5m7 0h7"/><path d="M5 6l-2.4 5a3.4 3.4 0 0 0 4.8 0L5 6ZM19 6l-2.4 5a3.4 3.4 0 0 0 4.8 0L19 6Z"/>',
        bellOff: '<path d="M18 9a6 6 0 1 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9Z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/><path d="M4 4l16 16"/>'
};
var MOTIF = '<svg width="210" height="150" viewBox="0 0 210 150"><rect x="4" y="4" width="202" height="142" rx="10"/><path d="M4 52h202M4 100h202M72 4v142M140 4v142"/><circle cx="105" cy="76" r="26" stroke-dasharray="4 5"/><circle cx="105" cy="76" r="5"/><circle cx="128" cy="60" r="4"/></svg>';
var SECTIONS = {
"grid-fullstack": [
{ num: "01", badge: "LIVE", icon: "office", accent: "#4ade80", glow: "rgba(74,222,128,.15)", wide: true, motif: true, cat: "Real-Time Virtual Office · Internship Project", title: "ProxiSpeak", what: "A virtual office that works like a real one — sign in, join a room with a code, and walk your avatar around a shared office floor. Voice is proximity-based: you hear the people standing near you, just like walking up to someone's desk.", why: "Video calls feel flat — everyone is locked in one grid. I wanted remote work to feel like a place, where conversations start naturally by walking over to a person.", techGroups: [ { label: "Frontend (mine)", items: ["React", "Canvas", "Socket.IO client", "WebRTC", "Web Audio", "Render"] }, { label: "Backend (teammate)", items: ["Node / Express", "MongoDB", "Socket.IO"] } ], context: "Infotact Solutions internship · my role: frontend · live-tested multiplayer + mic with multiple users", roomCode: "UKAC-LQD3", link: "https://proxispeak-frontend.onrender.com/" },
{ num: "02", badge: "LIVE", icon: "utensils", accent: "#fbbf24", glow: "rgba(251,191,36,.13)", cat: "Full-Stack Business System", title: "Lumière — Restaurant Management", what: "Customer ordering site plus an admin dashboard for orders, billing, inventory, staff, salaries, expenses and reporting — the whole restaurant in one system.", why: "Small restaurants juggle orders, billing and stock across notebooks and separate apps. One connected system removes that daily friction.", tech: ["Firebase", "Admin Dashboard", "Billing", "Inventory"], context: "Live product · customer site + admin panel", link: "https://nexzworks-d1ebc.web.app/" },
{ num: "03", badge: "LIVE", icon: "trophy", accent: "#facc15", glow: "rgba(250,204,21,.12)", cat: "Group Accountability", title: "Bro's Leveling", what: "XP-based accountability app where friends assign tasks, upload proof, verify completion, chat and climb a shared leaderboard.", why: "Solo goals die quietly. Making progress visible to your group — with XP and proof — keeps everyone honest and moving.", tech: ["Firebase", "Gamification", "Group Chat", "Leaderboard"], context: "Live product · built for friend groups", link: "https://adorable-llama-b10378.netlify.app/" }
],
"grid-projects": [
{ num: "04", badge: "LIVE", icon: "chart", accent: "#60a5fa", glow: "rgba(96,165,250,.14)", cat: "Student Productivity", title: "Attendo", what: "Timetable-driven attendance tracker with per-period marking, holiday-aware percentage calculation, subject analytics and a simulator that predicts your future attendance before you bunk.", why: "Every student guesses their attendance and bunk margin. Attendo gives exact numbers from your real timetable — no guessing, no surprises at semester end.", tech: ["JavaScript", "Capacitor", "Cloudflare Workers", "AI Timetable Scan", "Netlify"], context: "Live on web + Android app · used daily", link: "https://attendo-android.netlify.app/" },
{ num: "05", badge: "LIVE", icon: "plane", accent: "#38bdf8", glow: "rgba(56,189,248,.13)", cat: "Travel & Finance", title: "Travel Expenser", what: "Tracks trip spending, keeps expenses organized and supports splitting shared costs between travelers, so nobody has to do maths at the end of a trip.", why: "Group trips always end with confusing screenshots and half-remembered payments. This keeps every expense and split in one clear place.", tech: ["Expense Tracking", "Cost Splitting", "Responsive UI"], context: "Live product · mobile-first design", link: "https://precious-fenglisu-f4186e.netlify.app/" },
{ num: "06", badge: "CLIENT", icon: "sparkles", accent: "#a78bfa", glow: "rgba(167,139,250,.15)", wide: true, cat: "Freelance Microsite", title: "Custom Celebration Experience", what: "Freelance single-page experience built for a client's personal celebration, focused on visual storytelling, responsive design and polished presentation.", why: "A personal celebration deserved more than a plain photo dump — a small, crafted web experience the client could share with anyone.", tech: ["Freelance", "Frontend", "Netlify"], context: "Client work · delivered & deployed", link: "https://effortless-druid-2066f4.netlify.app/" },
          {
            num: "07", badge: "LIVE", icon: "bellOff", accent: "#e07856", glow: "rgba(224,120,86,.14)", wide: true,
            cat: "Android App \u00b7 Location Automation",
            title: "SilentZone",
            what: "Native Android app that silences your phone automatically in places you choose \u2014 college, library, office \u2014 and returns it to normal when you leave. It also watches manual silent: a reminder every 10 minutes, auto-normal after 30, plus a silent lock for exams.",
            why: "I kept forgetting to silent my phone in class, then forgot to turn it back on and missed calls. SilentZone handles both sides automatically, based on where I am.",
            tech: ["Kotlin", "Jetpack Compose", "Geofencing", "OpenStreetMap", "Foreground Service"],
            context: "Live on GitHub \u00b7 APK download available",
            link: "https://github.com/mdzaid2808/SilentZone/releases/download/v1.0/SilentZone-v1.0.apk",
            linkLabel: "Download APK"
          }
],
"grid-ai": [
{ num: "AI 01", badge: "LIVE", icon: "briefcase", accent: "#a78bfa", glow: "rgba(167,139,250,.14)", cat: "Career AI", title: "CareerSpring", what: "AI career companion that helps users review resumes, explore career paths, build personalized learning roadmaps and prepare for interviews through guided AI assistance.", why: "Students know they need a roadmap but not where to start. CareerSpring turns a resume into a clear, personal next-step plan.", tech: ["Streamlit", "Career AI", "Resume Analysis"], context: "AI Lab · live demo", link: "https://career-spring-fncchxgz3f2ym9lgnzuace.streamlit.app/" },
{ num: "AI 02", badge: "LIVE", icon: "pulse", accent: "#f87171", glow: "rgba(248,113,113,.12)", cat: "Medical AI", title: "Medora AI", what: "AI-powered medical information assistant built to make health-related information easier to understand through conversational guidance and an accessible interactive interface.", why: "Health information online is either too technical or too scattered. A calm conversational assistant makes it understandable for anyone.", tech: ["Streamlit", "Medical AI", "Assistant"], context: "AI Lab · live demo", link: "https://medora-ai-bxcg8apuvao3lmbopxynyx.streamlit.app/" },
{ num: "AI 03", badge: "LIVE", icon: "book", accent: "#34d399", glow: "rgba(52,211,153,.12)", cat: "Learning AI", title: "Lumio AI", what: "Learning-focused AI assistant designed as a modern digital tutor, helping users interact with educational content through a clean conversational experience.", why: "Reading alone rarely sticks. A tutor you can question anytime turns passive study material into an active conversation.", tech: ["Vercel", "Learning AI", "AI Tutor"], context: "AI Lab · live demo", link: "https://lumio-ai-kappa.vercel.app/" },
{ num: "AI 04", badge: "LIVE", icon: "scale", accent: "#fbbf24", glow: "rgba(251,191,36,.12)", cat: "Legal AI", title: "LexiSure", what: "AI legal assistant designed for legal-information Q&A and guided assistance, presenting complex legal topics through a simpler conversational interface.", why: "Legal language scares people away from understanding their own rights. LexiSure explains it in plain, simple words first.", tech: ["Streamlit", "Legal AI", "Q&A Assistant"], context: "AI Lab · live demo", link: "https://lexisure-legal-assistant-ayrvvjbecrn2okjk62yesa.streamlit.app/" }
]
};
function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;"); }
function chipList(items){ return items.map(function(t){ return '<span class="chip">'+esc(t)+'</span>'; }).join(""); }
function cardHTML(p){
var techHTML = p.techGroups
? '<div class="tech-groups">' + p.techGroups.map(function(g){ return '<div class="tech-group"><span class="tech-group-label">'+esc(g.label)+'</span>'+chipList(g.items)+'</div>'; }).join("") + '</div>'
: '<div class="chips">'+chipList(p.tech)+'</div>';
var roomNote = p.roomCode ? '<p class="room-note">Room code <span class="room-code">'+esc(p.roomCode)+'</span> \u2014 sign in, then Join meeting</p>' : '';
var badgeCls = p.badge === "CLIENT" ? "badge client" : "badge";
return '' +
'<article class="flip'+(p.wide ? " wide" : "")+'" tabindex="0" role="button" aria-pressed="false" aria-label="'+esc(p.title)+' — flip card for details" style="--accent:'+p.accent+';--glow:'+p.glow+'">' +
'<div class="inner">' +
'<div class="face front">' +
(p.motif ? '<div class="motif" aria-hidden="true">'+MOTIF+'</div>' : '') +
'<div class="watermark" aria-hidden="true"><svg viewBox="0 0 24 24">'+ICONS[p.icon]+'</svg></div>' +
'<div class="face-top"><span class="'+badgeCls+'"><span class="dot"></span>'+p.badge+'</span><span class="num">'+p.num+'</span></div>' +
'<div class="icon-box" aria-hidden="true"><svg viewBox="0 0 24 24">'+ICONS[p.icon]+'</svg></div>' +
'<div class="front-main">' +
'<p class="cat">'+esc(p.cat)+'</p>' +
'<h3 class="title">'+esc(p.title)+'</h3>' +
'<span class="flip-hint"><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5"/></svg><span class="hint-hover">Hover to see details</span><span class="hint-tap">Tap to see details</span></span>' +
'</div>' +
'</div>' +
'<div class="face back" inert>' +
'<div class="face-top"><h3>'+esc(p.title)+'</h3><span class="num">'+p.num+'</span></div>' +
'<p class="label">What it is</p><p>'+esc(p.what)+'</p>' +
'<p class="label">Why I built it</p><p>'+esc(p.why)+'</p>' +
'<p class="label">Tech stack</p>'+techHTML+roomNote +
'<div class="back-foot"><span class="context">'+esc(p.context)+'</span>' +
'<a class="live-link" href="'+p.link+'" target="_blank" rel="noopener">' + (p.linkLabel || "Live demo") + ' &#8599;</a></div>' +
'</div>' +
'</div>' +
'</article>';
}
Object.keys(SECTIONS).forEach(function(id){ document.getElementById(id).innerHTML = SECTIONS[id].map(cardHTML).join(""); });
var canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
function setFlipped(card, on){
card.classList.toggle("flipped", on);
card.setAttribute("aria-pressed", on ? "true" : "false");
var front = card.querySelector(".face.front");
var back = card.querySelector(".face.back");
if (on){ front.setAttribute("inert",""); back.removeAttribute("inert"); }
else { back.setAttribute("inert",""); front.removeAttribute("inert"); }
}
document.querySelectorAll(".flip").forEach(function(card){
card.addEventListener("mouseenter", function(){ if (canHover.matches) setFlipped(card, true); });
card.addEventListener("mouseleave", function(){ if (canHover.matches) setFlipped(card, false); });
card.addEventListener("click", function(e){
if (e.target.closest("a")) return;
if (!canHover.matches) setFlipped(card, !card.classList.contains("flipped"));
});
card.addEventListener("keydown", function(e){
if (e.target !== card) return;
if (e.key === "Enter" || e.key === " "){ e.preventDefault(); setFlipped(card, !card.classList.contains("flipped")); }
});
card.addEventListener("focusout", function(e){
if (!card.contains(e.relatedTarget) && !card.matches(":hover")) setFlipped(card, false);
});
});
