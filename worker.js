const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET,POST,OPTIONS",
  "access-control-allow-headers": "content-type,x-admin-key"
};

const MOVIES = [
  { id: 1, title: "Шидэт мэлхий унасан хүү", year: "2026", duration: "1ц 25м", genre: "Гэр бүл", price: "4,400₮", video: "" },
  { id: 6, title: "Болор шаахай", year: "2025", duration: "1ц 32м", genre: "Хайр дурлал", price: "4,400₮", video: "" },
  { id: 20, title: "Шинэ кино #20", year: "2026", duration: "1ц 40м", genre: "Адал явдал", price: "4,400₮", video: "" },
  { id: 21, title: "Хожимдсон харуусал", year: "2026", duration: "1ц 38м", genre: "Гэр бүл", price: "4,400₮", video: "https://streamable.com/yzivp1" },
  { id: 22, title: "Нэг зүсэм мах", year: "2026", duration: "1ц 28м", genre: "Гэмт хэрэг", price: "4,400₮", video: "https://streamable.com/7zmgf2" },
  { id: 23, title: "Шуналын хариу", year: "2026", duration: "1ц 35м", genre: "Тэрбумтан", price: "4,400₮", video: "https://streamable.com/mfy9ro" },
  { id: 24, title: "Анхны хайраа хүлээсэн арван жил", year: "2026", duration: "1ц 44м", genre: "Хайр дурлал", price: "4,400₮", video: "https://streamable.com/8uyaut" },
  { id: 25, title: "Бохир мөнгө", year: "2026", duration: "1ц 31м", genre: "Мафи, гэмт хэрэг", price: "4,400₮", video: "https://streamable.com/2wghpx" },
  { id: 26, title: "Хойд ээж", year: "2026", duration: "1ц 27м", genre: "Гэр бүл", price: "4,400₮", video: "https://streamable.com/5ik1o6" },
  { id: 27, title: "Миний ээж", year: "2026", duration: "1ц 36м", genre: "Гэр бүл", price: "4,400₮", video: "https://streamable.com/kamchb" }
];

const GENRES = [
  { name: "Хайр дурлал", count: "300 кино" },
  { name: "Гэр бүл", count: "427 кино" },
  { name: "Гэрлэлт", count: "241 кино" },
  { name: "Тэрбумтан", count: "207 кино" },
  { name: "Адал явдал", count: "209 кино" },
  { name: "Мафи, гэмт хэрэг", count: "111 кино" }
];

const cleanPhone = (p) => String(p || "").replace(/\D/g, "");
const userKey = (p) => "user:" + cleanPhone(p);
const pendingKey = (p) => "pending:" + cleanPhone(p);

function defaultRecord(phone, pin) {
  return {
    phone: cleanPhone(phone),
    pin: String(pin || ""),
    memberId: "SK9IM7HGM4",
    status: "unpaid",
    vipActive: false,
    unlockedIds: [],
    payments: []
  };
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: JSON_HEADERS });
    }

    const url = new URL(request.url);
    const db = env.KINOSAN_DB;

    if (url.pathname === "/api/movies") {
      return new Response(JSON.stringify({ ok: true, movies: MOVIES }), { headers: JSON_HEADERS });
    }

    if (url.pathname === "/api/status") {
      const phone = cleanPhone(url.searchParams.get("phone") || "");
      const pin = url.searchParams.get("pin") || "";
      const saved = db ? await db.get(userKey(phone), "json") : null;
      const record = saved ? Object.assign(defaultRecord(phone, pin), saved) : defaultRecord(phone, pin);
      return new Response(JSON.stringify({ ok: true, status: record.status, record }), { headers: JSON_HEADERS });
    }

    if (url.pathname === "/api/receipt" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const phone = cleanPhone(body.phone || "");
      const pin = String(body.pin || "");
      const movieId = Number(body.movieId || 0);
      const plan = String(body.plan || "single");
      const movie = MOVIES.find((m) => m.id === movieId);
      const key = userKey(phone);
      const prev = (db ? await db.get(key, "json") : null) || defaultRecord(phone, pin);
      const updatedAt = new Date().toISOString();
      const pendingMovieTitle = movie ? movie.title : (body.movieTitle || "");
      const note = String(body.note || "");

      const next = Object.assign({}, prev, {
        phone,
        pin: pin || prev.pin,
        status: prev.vipActive ? "active" : "pending",
        pendingPlan: plan,
        pendingMovieId: movieId || prev.pendingMovieId || 0,
        pendingMovieTitle,
        note,
        updatedAt
      });

      if (db && phone) {
        await db.put(key, JSON.stringify(next));
        await db.put(pendingKey(phone), JSON.stringify({
          phone,
          pin: next.pin,
          plan,
          movieId,
          movieTitle: pendingMovieTitle,
          note,
          updatedAt
        }));
      }
      return new Response(JSON.stringify({ ok: true, status: next.status, record: next }), { headers: JSON_HEADERS });
    }

    if (url.pathname === "/api/pending") {
      const adminKey = request.headers.get("x-admin-key") || url.searchParams.get("adminKey") || "";
      if (!env.ADMIN_KEY || adminKey !== env.ADMIN_KEY) {
        return new Response(JSON.stringify({ ok: false, error: "unauthorized" }), { status: 401, headers: JSON_HEADERS });
      }
      const list = db ? await db.list({ prefix: "pending:" }) : { keys: [] };
      const items = [];
      for (const k of list.keys) {
        const val = await db.get(k.name, "json");
        if (val) items.push(val);
      }
      items.sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
      return new Response(JSON.stringify({ ok: true, items }), { headers: JSON_HEADERS });
    }

    if (url.pathname === "/api/approve" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const adminKey = request.headers.get("x-admin-key") || body.adminKey || "";
      if (!env.ADMIN_KEY || adminKey !== env.ADMIN_KEY) {
        return new Response(JSON.stringify({ ok: false, error: "unauthorized" }), { status: 401, headers: JSON_HEADERS });
      }
      const phone = cleanPhone(body.phone || "");
      const movieId = Number(body.movieId || 0);
      const isVip = body.plan === "vip" || body.vip === true;
      const key = userKey(phone);
      const prev = (db ? await db.get(key, "json") : null) || defaultRecord(phone, body.pin || "");
      const unlockedIds = Array.from(new Set([].concat(prev.unlockedIds || [], movieId ? [movieId] : [])));
      const movie = MOVIES.find((m) => m.id === movieId);
      const next = Object.assign({}, prev, {
        phone,
        pin: body.pin ? String(body.pin) : prev.pin,
        status: "active",
        vipActive: Boolean(prev.vipActive || isVip),
        unlockedIds,
        payments: [{
          title: isVip ? "VIP багц • 1 жил (9,900₮)" : (movie ? movie.title + " (4,400₮)" : ("Кино #" + (movieId || ""))),
          date: new Date().toISOString().slice(0, 10)
        }].concat(prev.payments || []),
        updatedAt: new Date().toISOString()
      });
      if (db && phone) {
        await db.put(key, JSON.stringify(next));
        await db.delete(pendingKey(phone));
      }
      return new Response(JSON.stringify({ ok: true, status: "active", record: next }), { headers: JSON_HEADERS });
    }

    if (url.pathname === "/" || url.pathname === "/me" || url.pathname === "/admin") {
      return new Response(renderHtml(url.pathname), {
        headers: { "content-type": "text/html; charset=utf-8" }
      });
    }

    return new Response("Not found", { status: 404 });
  }
};

function renderHtml(route) {
  const safeRoute = JSON.stringify(route);
  const safeMovies = JSON.stringify(MOVIES);
  const safeGenres = JSON.stringify(GENRES);

  return "<!doctype html><html lang=\"mn\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">"
    + "<title>КиноСан</title>"
    + "<style>"
    + "*{box-sizing:border-box}"
    + "body{margin:0;background:#090807;color:#f4f4f5;font-family:system-ui,-apple-system,sans-serif;padding-bottom:84px}"
    + ".top{position:sticky;top:0;z-index:30;display:flex;gap:10px;align-items:center;padding:12px 14px;background:rgba(13,12,10,0.95);backdrop-filter:blur(10px);border-bottom:1px solid #26221b}"
    + ".brand{display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:800;font-size:19px;color:#fff;white-space:nowrap}"
    + ".mark{width:28px;height:28px;border-radius:999px;background:#f59e0b;color:#111;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900}"
    + ".search{flex:1;background:#191714;border:1px solid #2e2920;color:#fff;padding:10px 15px;border-radius:999px;outline:none;font-size:14px}"
    + ".wrap{max-width:780px;margin:0 auto;padding:14px}"
    + ".hero{position:relative;border-radius:18px;overflow:hidden;border:1px solid #2e2618;background:radial-gradient(circle at 50% 18%,#6b3f0c 0%,#26190a 48%,#0d0c0a 100%);padding:26px 18px 22px;text-align:center}"
    + ".hero-poster{width:190px;max-width:56%;aspect-ratio:2/3;margin:0 auto 14px;border-radius:14px;background:linear-gradient(160deg,#f59e0b22,#181511 55%,#0b0a09);border:1px solid #f59e0b44;display:flex;flex-direction:column;justify-content:flex-end;padding:12px;box-shadow:0 18px 40px rgba(0,0,0,0.65)}"
    + ".hero-title{font-size:21px;font-weight:800;line-height:1.25}"
    + ".hero-sub{font-size:12px;color:#d4d4d8;margin-top:4px}"
    + ".hero-actions{display:flex;justify-content:center;gap:10px;margin-top:14px;flex-wrap:wrap}"
    + ".btn-gold{background:#f59e0b;color:#111;border:0;padding:10px 18px;border-radius:10px;font-weight:800;font-size:14px;cursor:pointer}"
    + ".btn-dark{background:#23201b;color:#f4f4f5;border:1px solid #3a342a;padding:10px 16px;border-radius:10px;font-weight:700;font-size:14px;cursor:pointer}"
    + ".btn-sm{background:#28231b;color:#fbbf24;border:1px solid #57431b;padding:7px 12px;border-radius:8px;font-weight:700;font-size:12px;cursor:pointer}"
    + ".banner{margin-top:14px;background:linear-gradient(90deg,#2c1e07,#18130a);border:1px solid #785312;border-radius:16px;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;gap:12px}"
    + ".pill{display:inline-block;background:#f59e0b;color:#111;font-size:11px;font-weight:800;padding:3px 8px;border-radius:6px;margin-bottom:6px}"
    + ".sec-head{display:flex;justify-content:space-between;align-items:center;margin:22px 0 10px}"
    + ".sec-title{font-size:18px;font-weight:800}"
    + ".sec-link{font-size:13px;color:#a1a1aa;cursor:pointer}"
    + ".g-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}"
    + ".g-card{position:relative;border-radius:12px;overflow:hidden;border:1px solid #28231b;padding:16px 14px;cursor:pointer;min-height:84px;display:flex;flex-direction:column;justify-content:flex-end;background:linear-gradient(120deg,rgba(245,158,11,0.22),rgba(18,16,13,0.95))}"
    + ".g-name{font-size:15px;font-weight:800}"
    + ".g-cnt{font-size:12px;color:#d4d4d8;margin-top:2px}"
    + ".m-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}"
    + ".m-card{cursor:pointer}"
    + ".m-poster{aspect-ratio:2/3;border-radius:12px;border:1px solid #2b251c;background:radial-gradient(circle at 50% 20%,#4a3110 0%,#161411 72%);position:relative;padding:8px;display:flex;align-items:flex-end}"
    + ".m-badge{position:absolute;top:7px;left:7px;background:rgba(15,14,12,0.85);color:#fbbf24;border:1px solid #f59e0b55;font-size:10px;font-weight:700;padding:2px 6px;border-radius:6px}"
    + ".m-dur{font-size:11px;color:#e4e4e7;background:rgba(0,0,0,0.65);padding:2px 6px;border-radius:6px}"
    + ".m-title{font-size:13px;font-weight:700;margin-top:6px;line-height:1.25}"
    + ".m-meta{font-size:11px;color:#a1a1aa;margin-top:2px}"
    + ".backdrop{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,0.78);display:flex;align-items:center;justify-content:center;padding:16px}"
    + ".modal{width:100%;max-width:450px;background:#171512;border:1px solid #352d20;border-radius:18px;padding:16px;position:relative;max-height:90vh;overflow:auto}"
    + ".close{position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:999px;border:0;background:#26231d;color:#fff;font-size:16px;cursor:pointer}"
    + ".m-head{display:flex;gap:12px;align-items:center}"
    + ".m-thumb{width:76px;aspect-ratio:2/3;border-radius:10px;background:radial-gradient(circle at top,#6b3f0c,#151310);border:1px solid #f59e0b44;flex-shrink:0}"
    + ".modal-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}"
    + ".plan-box{margin-top:12px;background:#1f1b15;border:1px solid #4a3a1d;border-radius:12px;padding:12px}"
    + ".plan-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}"
    + ".plan-opt{background:#14120f;border:1px solid #383024;border-radius:10px;padding:10px;cursor:pointer}"
    + ".plan-opt.active{border-color:#f59e0b;background:#291f0d}"
    + ".bank-box{margin-top:10px;background:#11100d;border:1px solid #2d261b;border-radius:10px;padding:10px;font-size:12.5px;line-height:1.6}"
    + ".input,.select{width:100%;background:#12100d;border:1px solid #352e23;color:#fff;padding:10px 12px;border-radius:10px;margin-top:8px;font-size:13px}"
    + ".nav{position:fixed;bottom:0;left:0;right:0;z-index:40;background:#0e0d0b;border-top:1px solid #242019;display:flex;justify-content:space-around;padding:10px 0}"
    + ".nav button{background:none;border:0;color:#a1a1aa;font-size:12px;font-weight:700;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px}"
    + ".nav button.active{color:#f59e0b}"
    + ".box{background:#151310;border:1px solid #2b251c;border-radius:14px;padding:14px;margin-top:12px}"
    + ".req-item{border-top:1px solid #26221b;padding:10px 0;display:flex;justify-content:space-between;align-items:center;gap:8px}"
    + "</style></head><body>"
    + "<div class=\"top\"><div class=\"brand\" onclick=\"go('/')\"><span class=\"mark\">▶</span><span>КиноСан</span></div><input id=\"q\" class=\"search\" placeholder=\"Кино хайх\" oninput=\"render()\"></div>"
    + "<div class=\"wrap\" id=\"app\"></div>"
    + "<div id=\"modalRoot\"></div>"
    + "<div class=\"nav\">"
    + "<button id=\"n_home\" onclick=\"go('/')\"><span>⌂</span><span>Нүүр</span></button>"
    + "<button id=\"n_all\" onclick=\"go('/#all')\"><span>⊞</span><span>Бүх кино</span></button>"
    + "<button id=\"n_me\" onclick=\"go('/me')\"><span>☺</span><span>Миний</span></button>"
    + "</div>"
    + "<script>"
    + "var route=" + safeRoute + ";"
    + "var movies=" + safeMovies + ";"
    + "var genres=" + safeGenres + ";"
    + "var selectedGenre='';"
    + "var phone=localStorage.getItem('ks_phone')||'94005824';"
    + "var pin=localStorage.getItem('ks_pin')||'0304';"
    + "var adminKey=sessionStorage.getItem('ks_admin_key')||'';"
    + "var pendingItems=[];"
    + "var savedIds=JSON.parse(localStorage.getItem('ks_saved')||'[]');"
    + "var rec={status:'unpaid',vipActive:false,unlockedIds:[],payments:[]};"
    + "var modalMovie=null;var playing=false;var selectedPlan='single';var payMsg='';"
    + "function go(path){if(path==='/#all'){route='/';selectedGenre='';history.pushState({},'','/');}else{history.pushState({},'',path);route=path;}modalMovie=null;playing=false;render();if(path==='/#all'){setTimeout(function(){var el=document.getElementById('allSec');if(el)el.scrollIntoView({behavior:'smooth'});},40);}}"
    + "window.onpopstate=function(){route=location.pathname;modalMovie=null;playing=false;render();};"
    + "function norm(s){return String(s||'').toLowerCase().trim();}"
    + "function maskPhone(p){var d=String(p||'').replace(/\\D/g,'');return d.length>=6?d.slice(0,2)+'**'+d.slice(-4):(d||'94**5824');}"
    + "function canWatch(m){return Boolean(rec.vipActive||rec.status==='active'||rec.status==='paid'||(rec.unlockedIds||[]).indexOf(m.id)!==-1);}"
    + "function playerHtml(url){if(!url)return '<div class=\"box\" style=\"color:#fbbf24;font-size:13px\">Эрх нээгдсэн. Видео холбоос удахгүй нэмэгдэнэ.</div>';var sm=url.match(/streamable\\.com\\/(?:e\\/)?([a-zA-Z0-9]+)/);if(sm)return '<iframe src=\"https://streamable.com/e/'+sm[1]+'\" allowfullscreen style=\"width:100%;aspect-ratio:16/9;border:0;margin-top:12px;border-radius:12px;background:#000\"></iframe>';return '<video controls autoplay style=\"width:100%;margin-top:12px;border-radius:12px;background:#000\" src=\"'+url+'\"></video>';}"
    + "async function loadState(){try{var s=await fetch('/api/status?phone='+encodeURIComponent(phone)+'&pin='+encodeURIComponent(pin)).then(function(r){return r.json();});rec=s.record||rec;}catch(e){}render();}"
    + "function cardHtml(m){var ok=canWatch(m);return '<div class=\"m-card\" onclick=\"openModal('+m.id+',false)\"><div class=\"m-poster\"><span class=\"m-badge\">'+(ok?'Нээлттэй':m.price)+'</span><span class=\"m-dur\">'+m.duration+'</span></div><div class=\"m-title\">'+m.title+'</div><div class=\"m-meta\">'+m.genre+' • '+m.year+'</div></div>';}"
    + "function renderPendingHtml(){if(!pendingItems.length)return '<div style=\"color:#a1a1aa;font-size:13px;margin-top:8px\">Хүлээгдэж буй хүсэлт алга.</div>';return pendingItems.map(function(it,idx){return '<div class=\"req-item\"><div><div style=\"font-weight:700;font-size:13px\">'+(it.phone||'')+' • '+(it.plan==='vip'?'VIP (9,900₮)':'Кино #'+(it.movieId||'')+' '+(it.movieTitle||''))+'</div><div style=\"font-size:12px;color:#a1a1aa\">'+(it.note||'Тэмдэглэлгүй')+'</div></div><button class=\"btn-sm\" onclick=\"fillPending('+idx+')\">Бөглөх</button></div>';}).join('');}"
    + "function render(){"
    + "document.getElementById('n_home').className=route==='/'?'active':'';"
    + "document.getElementById('n_me').className=route==='/me'?'active':'';"
    + "var app=document.getElementById('app');"
    + "if(route==='/admin'){app.innerHTML='<div class=\"box\"><div style=\"font-weight:800;font-size:17px\">Админ самбар</div><input id=\"a_key\" class=\"input\" type=\"password\" value=\"'+adminKey+'\" placeholder=\"ADMIN_KEY\"><div class=\"modal-actions\"><button class=\"btn-dark\" onclick=\"loadPending()\">Хүсэлт татах</button><button class=\"btn-dark\" onclick=\"go(\\'/me\\')\">Миний руу</button></div><div id=\"a_pending\" style=\"margin-top:10px\">'+renderPendingHtml()+'</div><input id=\"a_phone\" class=\"input\" value=\"'+phone+'\" placeholder=\"Утас\"><input id=\"a_pin\" class=\"input\" value=\"'+pin+'\" placeholder=\"PIN\"><select id=\"a_plan\" class=\"select\"><option value=\"single\">Нэг кино (4,400₮)</option><option value=\"vip\">VIP багц • 1 жил (9,900₮)</option></select><input id=\"a_movie\" class=\"input\" value=\"21\" placeholder=\"Киноны ID\"><div class=\"modal-actions\"><button class=\"btn-gold\" onclick=\"approveAdmin()\">Батлах</button><button class=\"btn-dark\" onclick=\"go(\\'/\\')\">Нүүр руу</button></div><pre id=\"a_out\" class=\"box\" style=\"white-space:pre-wrap;color:#a1a1aa;font-size:12px\">Бэлэн.</pre></div>';renderModal();return;}"
    + "if(route==='/me'){var paid=Boolean(rec.vipActive||rec.status==='active'||rec.status==='paid');var savedMovies=movies.filter(function(m){return savedIds.indexOf(m.id)!==-1;});var pays=(rec.payments||[]).map(function(p){return '<div style=\"padding:6px 0;border-bottom:1px solid #26221b\">'+p.date+' • '+p.title+'</div>';}).join('');app.innerHTML='<div class=\"box\"><div style=\"font-weight:800;font-size:19px\">'+maskPhone(phone)+'</div><div style=\"font-size:12px;color:#a1a1aa\">ID '+(rec.memberId||'SK9IM7HGM4')+' • Төлөв: '+(rec.status||'unpaid')+'</div></div><div class=\"banner\"><div><span class=\"pill\">'+(paid?'Идэвхтэй':'Төлбөртэй')+'</span><div style=\"font-weight:800;font-size:16px\">'+(paid?(rec.vipActive?'VIP багц идэвхтэй':'Төлбөр баталгаажсан'):'5000 кино, 1 жил • 9,900₮')+'</div><div style=\"font-size:12px;color:#d4d4d8;margin-top:2px\">Нэг кино: 4,400₮</div></div><button class=\"btn-gold\" onclick=\"openModal('+(movies[3]?movies[3].id:1)+',false)\">'+(paid?'Кино үзэх':'Төлбөр төлөх')+'</button></div><div class=\"box\"><div style=\"font-weight:800;font-size:15px\">Хадгалсан ('+savedMovies.length+')</div><div style=\"margin-top:8px;color:#d4d4d8;font-size:13px\">'+(savedMovies.length?savedMovies.map(function(m){return '<div style=\"padding:6px 0;border-bottom:1px solid #26221b;cursor:pointer\" onclick=\"openModal('+m.id+',false)\">▶ '+m.title+'</div>';}).join(''):'Хадгалсан кино алга.')+'</div></div><div class=\"box\"><div style=\"font-weight:800;font-size:15px\">Төлбөрийн түүх</div><div style=\"margin-top:8px;color:#d4d4d8;font-size:13px\">'+(pays||'Төлбөр бүртгэгдээгүй.')+'</div></div><div class=\"box\"><div style=\"font-weight:700;font-size:14px\">Дугаар солих</div><input id=\"l_phone\" class=\"input\" value=\"'+phone+'\" placeholder=\"Утас\"><input id=\"l_pin\" class=\"input\" value=\"'+pin+'\" placeholder=\"PIN\"><button class=\"btn-gold\" style=\"margin-top:10px\" onclick=\"saveLogin()\">Хадгалах</button></div>';renderModal();return;}"
    + "var qEl=document.getElementById('q');var q=norm(qEl?qEl.value:'');"
    + "var filtered=movies.filter(function(m){var okG=!selectedGenre||m.genre===selectedGenre;var okQ=!q||norm(m.title).indexOf(q)!==-1||norm(m.genre).indexOf(q)!==-1||String(m.id)===q;return okG&&okQ;});"
    + "var hero=movies[3]||movies[0];"
    + "var heroHtml=!q&&!selectedGenre?'<div class=\"hero\"><div class=\"hero-poster\"><span class=\"m-dur\" style=\"align-self:flex-start\">'+hero.duration+' • HD</span></div><div class=\"hero-title\">'+hero.title+'</div><div class=\"hero-sub\">'+hero.genre+' • '+hero.price+'</div><div class=\"hero-actions\"><button class=\"btn-gold\" onclick=\"openModal('+hero.id+',true)\">▶ Тоглуулах</button><button class=\"btn-dark\" onclick=\"openModal('+hero.id+',false)\">ⓘ Дэлгэрэнгүй</button></div></div>':'';"
    + "var bannerHtml=!q&&!selectedGenre?'<div class=\"banner\"><div><span class=\"pill\">Хямдарсан</span><div style=\"font-weight:800;font-size:16px\">5000 кино, 1 жил • 9,900₮</div><div style=\"font-size:12px;color:#d4d4d8;margin-top:2px\">Нэг кино 4,400₮ • Дансаар шилжүүлээд баримт илгээнэ</div></div><button class=\"btn-gold\" onclick=\"openModal('+hero.id+',false)\">Төлбөр төлөх</button></div>':'';"
    + "var genreHtml=!q?'<div class=\"sec-head\"><div class=\"sec-title\">Төрлөөр үзэх</div>'+(selectedGenre?'<div class=\"sec-link\" onclick=\"clearGenre()\">Бүгдийг харах</div>':'')+'</div><div class=\"g-grid\">'+genres.map(function(g){var active=selectedGenre===g.name?'style=\"border-color:#f59e0b\"':'';return '<div class=\"g-card\" '+active+' onclick=\"pickGenre(\\''+g.name+'\\')\"><div class=\"g-name\">'+g.name+'</div><div class=\"g-cnt\">'+g.count+'</div></div>';}).join('')+'</div>':'';"
    + "var listHtml='<div id=\"allSec\" class=\"sec-head\"><div class=\"sec-title\">'+(selectedGenre?selectedGenre:(q?'Хайлтын үр дүн':'Санал болгох'))+'</div><div class=\"sec-link\">'+filtered.length+' кино</div></div><div class=\"m-grid\">'+(filtered.length?filtered.map(cardHtml).join(''):'<div class=\"box\" style=\"grid-column:1/-1;color:#a1a1aa\">Тохирох кино олдсонгүй.</div>')+'</div>';"
    + "app.innerHTML=heroHtml+bannerHtml+genreHtml+listHtml;"
    + "renderModal();"
    + "}"
    + "function renderModal(){"
    + "var root=document.getElementById('modalRoot');"
    + "if(!modalMovie){root.innerHTML='';return;}"
    + "var saved=savedIds.indexOf(modalMovie.id)!==-1;"
    + "var ok=canWatch(modalMovie);"
    + "var payHtml=ok?playerHtml(modalMovie.video):(playing?'<div class=\"plan-box\"><div style=\"font-weight:800;font-size:14px\">Багц сонгох</div><div class=\"plan-row\"><div class=\"plan-opt '+(selectedPlan==='single'?'active':'')+'\" onclick=\"pickPlan(\\'single\\')\"><div style=\"font-weight:800;font-size:13px\">Зөвхөн энэ кино</div><div style=\"color:#fbbf24;font-weight:800;margin-top:2px\">4,400₮</div></div><div class=\"plan-opt '+(selectedPlan==='vip'?'active':'')+'\" onclick=\"pickPlan(\\'vip\\')\"><div style=\"font-weight:800;font-size:13px\">VIP багц (1 жил)</div><div style=\"color:#fbbf24;font-weight:800;margin-top:2px\">9,900₮</div></div></div><div class=\"bank-box\"><b>ХААН банк:</b> 5314473318<br><b>Нэр:</b> П.Бат-Эрдэнэ<br><b>Дүн:</b> '+(selectedPlan==='vip'?'9,900₮':'4,400₮')+'</div><input id=\"r_phone\" class=\"input\" value=\"'+phone+'\" placeholder=\"Утасны дугаар\"><input id=\"r_note\" class=\"input\" placeholder=\"Гүйлгээний утга / баримтын дугаар\"><button class=\"btn-gold\" style=\"width:100%;margin-top:10px\" onclick=\"sendReceipt('+modalMovie.id+')\">Баримт илгээх</button>'+(payMsg?'<div style=\"margin-top:8px;font-size:12.5px;color:#fbbf24\">'+payMsg+'</div>':'')+'</div>':'<div class=\"plan-box\" style=\"display:flex;justify-content:space-between;align-items:center\"><div><div style=\"font-weight:800;font-size:13px\">Энэ кино '+modalMovie.price+'</div><div style=\"font-size:12px;color:#a1a1aa\">VIP багц (1 жил) 9,900₮</div></div><button class=\"btn-gold\" onclick=\"startPlay()\">Төлөх</button></div>');"
    + "root.innerHTML='<div class=\"backdrop\" onclick=\"if(event.target===this)closeModal()\"><div class=\"modal\"><button class=\"close\" onclick=\"closeModal()\">✕</button><div class=\"m-head\"><div class=\"m-thumb\"></div><div><div style=\"font-size:18px;font-weight:800\">'+modalMovie.title+'</div><div style=\"font-size:12px;color:#a1a1aa;margin-top:3px\">'+modalMovie.duration+' • HD • '+modalMovie.genre+'</div></div></div><div class=\"modal-actions\"><button class=\"btn-gold\" onclick=\"startPlay()\">'+(ok?'▶ Тоглуулах':'Төлбөр төлөх')+'</button><button class=\"btn-dark\" onclick=\"toggleSave('+modalMovie.id+')\">'+(saved?'♥ Хадгалсан':'♡ Хадгалах')+'</button></div>'+payHtml+'</div></div>';"
    + "}"
    + "window.openModal=function(id,autoPlay){modalMovie=movies.find(function(m){return m.id===id;})||null;playing=Boolean(autoPlay);payMsg='';renderModal();};"
    + "window.closeModal=function(){modalMovie=null;playing=false;payMsg='';renderModal();};"
    + "window.startPlay=function(){playing=true;renderModal();};"
    + "window.pickPlan=function(p){selectedPlan=p;renderModal();};"
    + "window.pickGenre=function(g){selectedGenre=selectedGenre===g?'':g;render();};"
    + "window.clearGenre=function(){selectedGenre='';render();};"
    + "window.toggleSave=function(id){var i=savedIds.indexOf(id);if(i===-1)savedIds.push(id);else savedIds.splice(i,1);localStorage.setItem('ks_saved',JSON.stringify(savedIds));renderModal();};"
    + "window.saveLogin=function(){phone=(document.getElementById('l_phone').value||'').replace(/\\D/g,'');pin=document.getElementById('l_pin').value||'';localStorage.setItem('ks_phone',phone);localStorage.setItem('ks_pin',pin);loadState();};"
    + "window.sendReceipt=async function(movieId){var pEl=document.getElementById('r_phone');var nEl=document.getElementById('r_note');phone=(pEl?pEl.value:phone).replace(/\\D/g,'');localStorage.setItem('ks_phone',phone);var note=nEl?nEl.value:'';var r=await fetch('/api/receipt',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({phone:phone,pin:pin,movieId:movieId,plan:selectedPlan,note:note})}).then(function(res){return res.json();});rec=r.record||rec;payMsg='Баримт бүртгэгдлээ (pending). Админ баталснаар нээгдэнэ.';renderModal();render();};"
    + "window.loadPending=async function(){var out=document.getElementById('a_out');adminKey=(document.getElementById('a_key').value||'').trim();sessionStorage.setItem('ks_admin_key',adminKey);if(out)out.textContent='Татаж байна...';try{var res=await fetch('/api/pending',{headers:{'x-admin-key':adminKey}});var data=await res.json();if(!res.ok){if(out)out.textContent=JSON.stringify(data,null,2);return;}pendingItems=data.items||[];render();if(document.getElementById('a_out'))document.getElementById('a_out').textContent='Хүсэлт: '+pendingItems.length;}catch(e){if(out)out.textContent='Алдаа: '+e.message;}};"
    + "window.fillPending=function(idx){var it=pendingItems[idx];if(!it)return;document.getElementById('a_phone').value=it.phone||'';document.getElementById('a_pin').value=it.pin||'';document.getElementById('a_plan').value=it.plan==='vip'?'vip':'single';document.getElementById('a_movie').value=it.movieId||21;};"
    + "window.approveAdmin=async function(){var out=document.getElementById('a_out');var p=(document.getElementById('a_phone').value||'').replace(/\\D/g,'');var pn=document.getElementById('a_pin').value||'';var plan=document.getElementById('a_plan').value;var movieId=Number(document.getElementById('a_movie').value||0);var key=(document.getElementById('a_key').value||'').trim();adminKey=key;sessionStorage.setItem('ks_admin_key',adminKey);out.textContent='Илгээж байна...';try{var res=await fetch('/api/approve',{method:'POST',headers:{'content-type':'application/json','x-admin-key':key},body:JSON.stringify({phone:p,pin:pn,plan:plan,movieId:movieId,adminKey:key})});var data=await res.json();out.textContent=JSON.stringify(data,null,2);if(res.ok){pendingItems=pendingItems.filter(function(x){return x.phone!==p;});if(p===phone)rec=data.record||rec;render();}}catch(e){out.textContent='Алдаа: '+e.message;}};"
    + "render();loadState();"
    + "</script></body></html>";
}
