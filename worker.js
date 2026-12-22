const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET,POST,OPTIONS",
  "access-control-allow-headers": "content-type,x-admin-key"
};

const MOVIES = [
  { id: 1, title: "Шидэт мэлхий унасан хүү", year: "2026", tag: "VIP / 4,400₮", poster: "https://placehold.co/400x560/18181b/f59e0b?text=Movie+1", video: "" },
  { id: 6, title: "Болор шаахай", year: "2025", tag: "4,400₮", poster: "https://placehold.co/400x560/18181b/f59e0b?text=Movie+6", video: "" },
  { id: 20, title: "Шинэ кино #20", year: "2026", tag: "VIP", poster: "https://placehold.co/400x560/18181b/f59e0b?text=Movie+20", video: "" },
  { id: 21, title: "Хожимдсон харуусал", year: "2026", tag: "Дуу оруулгатай", poster: "https://placehold.co/400x560/18181b/f59e0b?text=Hojimdsen+Haruusal", video: "https://streamable.com/yzivp1" },
  { id: 22, title: "Нэг зүсэм мах", year: "2026", tag: "Дуу оруулгатай", poster: "https://placehold.co/400x560/18181b/f59e0b?text=Neg+Zusem+Mah", video: "https://streamable.com/7zmgf2" },
  { id: 23, title: "Шуналын хариу", year: "2026", tag: "Дуу оруулгатай", poster: "https://placehold.co/400x560/18181b/f59e0b?text=Shunalyn+Hariu", video: "https://streamable.com/mfy9ro" },
  { id: 24, title: "Анхны хайраа хүлээсэн арван жил", year: "2026", tag: "Дуу оруулгатай", poster: "https://placehold.co/400x560/18181b/f59e0b?text=Anhny+Hairaa+Huleesen+10+Jil", video: "https://streamable.com/8uyaut" },
  { id: 25, title: "Бохир мөнгө", year: "2026", tag: "Дуу оруулгатай", poster: "https://placehold.co/400x560/18181b/f59e0b?text=Bohir+Mongo", video: "https://streamable.com/2wghpx" },
  { id: 26, title: "Хойд ээж", year: "2026", tag: "Дуу оруулгатай", poster: "https://placehold.co/400x560/18181b/f59e0b?text=Hoid+Eej", video: "https://streamable.com/5ik1o6" },
  { id: 27, title: "Миний ээж", year: "2026", tag: "Дуу оруулгатай", poster: "https://placehold.co/400x560/18181b/f59e0b?text=Minii+Eej", video: "https://streamable.com/kamchb" }
];

const cleanPhone = (p) => String(p || "").replace(/\D/g, "");
const userKey = (p) => `user:${cleanPhone(p)}`;
const maskPhone = (p) => {
  const d = cleanPhone(p);
  return d.length >= 6 ? `${d.slice(0, 2)}**${d.slice(-4)}` : d || "94**5824";
};

function defaultRecord(phone = "", pin = "") {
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
      const record = saved ? { ...defaultRecord(phone, pin), ...saved } : defaultRecord(phone, pin);
      return new Response(JSON.stringify({ ok: true, status: record.status, record }), { headers: JSON_HEADERS });
    }

    if (url.pathname === "/api/receipt" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const phone = cleanPhone(body.phone || "");
      const pin = String(body.pin || "");
      const movieId = Number(body.movieId || 0);
      const movie = MOVIES.find((m) => m.id === movieId);
      const key = userKey(phone);
      const prev = (db ? await db.get(key, "json") : null) || defaultRecord(phone, pin);
      const next = {
        ...prev,
        phone,
        pin: pin || prev.pin,
        status: prev.vipActive ? "active" : "pending",
        pendingMovieId: movieId || prev.pendingMovieId || 0,
        pendingMovieTitle: movie ? movie.title : (body.movieTitle || ""),
        note: String(body.note || ""),
        updatedAt: new Date().toISOString()
      };
      if (db && phone) await db.put(key, JSON.stringify(next));
      return new Response(JSON.stringify({ ok: true, status: next.status, record: next }), { headers: JSON_HEADERS });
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
      const unlockedIds = Array.from(new Set([...(prev.unlockedIds || []), ...(movieId ? [movieId] : [])]));
      const movie = MOVIES.find((m) => m.id === movieId);
      const next = {
        ...prev,
        phone,
        pin: body.pin ? String(body.pin) : prev.pin,
        status: "active",
        vipActive: Boolean(prev.vipActive || isVip),
        unlockedIds,
        payments: [
          {
            title: isVip ? "VIP багц" : (movie ? movie.title : `Кино #${movieId || ""}`),
            date: new Date().toISOString().slice(0, 10)
          },
          ...(prev.payments || [])
        ],
        updatedAt: new Date().toISOString()
      };
      if (db && phone) await db.put(key, JSON.stringify(next));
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
  return `<!doctype html><html lang="mn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>КиноСан</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;background:#09090b;color:#f4f4f5;font-family:system-ui,-apple-system,sans-serif;padding-bottom:76px}
  .top{position:sticky;top:0;z-index:20;display:flex;gap:10px;align-items:center;padding:12px 14px;background:#111114;border-bottom:1px solid #242429}
  .logo{font-weight:800;color:#fbbf24;cursor:pointer;white-space:nowrap}
  .search{flex:1;background:#1a1a1f;border:1px solid #2c2c34;color:#fff;padding:9px 14px;border-radius:999px;outline:none}
  .wrap{max-width:780px;margin:0 auto;padding:14px}
  .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
  .card{background:#121216;border:1px solid #222228;border-radius:10px;overflow:hidden;cursor:pointer}
  .card img{width:100%;aspect-ratio:3/4;object-fit:cover;display:block}
  .meta{padding:8px}
  .title{font-size:12.5px;font-weight:700;line-height:1.3}
  .tag{font-size:11px;color:#fbbf24;margin-top:4px}
  .box{background:#121216;border:1px solid #222228;border-radius:12px;padding:14px;margin-top:12px}
  .banner{display:flex;justify-content:space-between;align-items:center;gap:12px;background:linear-gradient(90deg,#2c2006,#17140d);border-color:#6b4f0b}
  .btn{background:#f59e0b;color:#111;font-weight:700;border:0;padding:10px 14px;border-radius:8px;cursor:pointer}
  .btn-ghost{background:#1c1c22;color:#e4e4e7;border:1px solid #303038;font-weight:600;padding:9px 12px;border-radius:8px;cursor:pointer}
  .input,.select{width:100%;background:#18181d;border:1px solid #2d2d36;color:#fff;padding:10px 12px;border-radius:8px;margin-top:8px}
  .muted{color:#a1a1aa;font-size:13px}
  .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
  .nav{position:fixed;bottom:0;left:0;right:0;display:flex;justify-content:space-around;background:#101014;border-top:1px solid #23232a;padding:12px 0}
  .nav a{color:#e4e4e7;text-decoration:none;font-size:13px;font-weight:600}
  .foot{text-align:center;color:#71717a;font-size:12px;margin-top:28px}
</style></head><body>
  <div class="top">
    <div class="logo" onclick="go('/')">▶ КиноСан</div>
    <input id="q" class="search" placeholder="Кино хайх" oninput="render()">
  </div>
  <div class="wrap" id="app"></div>
  <div class="foot">Тусламж • Үйлчилгээний нөхцөл • Нууцлал<br>© КиноСан</div>
  <div class="nav">
    <a href="/" onclick="event.preventDefault();go('/')">Нүүр</a>
    <a href="/#all" onclick="event.preventDefault();go('/')">Бүх кино</a>
    <a href="/me" onclick="event.preventDefault();go('/me')">Миний</a>
  </div>
  <script>
    let route = ${JSON.stringify(route)};
    let phone = localStorage.getItem("ks_phone") || "94005824";
    let pin = localStorage.getItem("ks_pin") || "0304";
    let savedIds = JSON.parse(localStorage.getItem("ks_saved") || "[]");
    let movies = [], rec = { unlockedIds: [], payments: [] }, activeMovie = null, showLogin = false;

    function go(path){
      history.pushState({}, "", path);
      route = path;
      activeMovie = null;
      render();
    }
    window.onpopstate = () => { route = location.pathname; render(); };

    function maskPhone(p){
      const d = String(p || "").replace(/\\D/g, "");
      return d.length >= 6 ? d.slice(0,2) + "**" + d.slice(-4) : (d || "94**5824");
    }

    async function loadState(){
      const [m, s] = await Promise.all([
        fetch("/api/movies").then(r=>r.json()),
        fetch("/api/status?phone="+encodeURIComponent(phone)+"&pin="+encodeURIComponent(pin)).then(r=>r.json())
      ]);
      movies = m.movies || [];
      rec = s.record || rec;
      render();
    }

    function canWatch(m){
      return Boolean(rec.vipActive || rec.status === "active" || rec.status === "paid" || (rec.unlockedIds || []).includes(m.id));
    }

    function playerHtml(url){
      if(!url) return '<div class="muted" style="margin-top:8px">Эрх нээгдсэн. Видео холбоос удахгүй нэмэгдэнэ.</div>';
      const sm = url.match(/streamable\\.com\\/(?:e\\/)?([a-zA-Z0-9]+)/);
      if(sm){
        return '<iframe src="https://streamable.com/e/'+sm[1]+'" allowfullscreen style="width:100%;aspect-ratio:16/9;border:0;margin-top:10px;border-radius:8px"></iframe>';
      }
      return '<video controls autoplay style="width:100%;margin-top:10px;border-radius:8px" src="'+url+'"></video>';
    }

    function render(){
      const app = document.getElementById("app");
      if(route === "/admin"){
        app.innerHTML = \`
          <div class="box">
            <div style="font-weight:700;font-size:17px">Админ баталгаажуулалт</div>
            <input id="a_phone" class="input" value="\${phone}" placeholder="Утас">
            <input id="a_pin" class="input" value="\${pin}" placeholder="PIN">
            <select id="a_plan" class="select">
              <option value="single">Нэг кино</option>
              <option value="vip">VIP багц</option>
            </select>
            <input id="a_movie" class="input" value="6" placeholder="Киноны ID">
            <input id="a_key" class="input" type="password" placeholder="ADMIN_KEY">
            <div class="row">
              <button class="btn" onclick="approveAdmin()">Батлах</button>
              <button class="btn-ghost" onclick="go('/me')">Миний руу</button>
            </div>
            <pre id="a_out" class="box muted" style="white-space:pre-wrap">Бэлэн.</pre>
          </div>\`;
        return;
      }

      if(route === "/me"){
        const paid = Boolean(rec.vipActive || rec.status === "active" || rec.status === "paid");
        const savedMovies = movies.filter(m => savedIds.includes(m.id));
        const pays = (rec.payments || []).map(p => p.date + " • " + p.title).join(" | ");
        app.innerHTML = \`
          <div style="font-weight:800;font-size:20px">\${maskPhone(phone)}</div>
          <div class="muted">ID \${rec.memberId || "SK9IM7HGM4"}</div>
          <div class="box banner">
            <div>
              <div style="font-weight:700">\${paid ? (rec.vipActive ? "VIP идэвхтэй" : "Төлбөр баталгаажсан") : "Төлбөр төлөөгүй"}</div>
              <div class="muted">5000 кино, 3 сар</div>
            </div>
            <button class="btn" onclick="go('/')">\${paid ? "Кино үзэх" : "Төлбөр төлөх"}</button>
          </div>
          <div class="box">
            <div style="font-weight:700">Хадгалсан</div>
            <div class="muted" style="margin-top:6px">\${savedMovies.length ? savedMovies.map(m=>m.title).join(", ") : "Хадгалсан кино алга. Кино дээр «Хадгалах» дарна уу."}</div>
          </div>
          <div class="box">
            <div style="font-weight:700">Төлбөр</div>
            <div class="muted" style="margin-top:6px">\${pays || "Төлбөр хийгээгүй байна."}</div>
          </div>
          <div class="row">
            <button class="btn-ghost" onclick="showLogin=!showLogin;render()">Дугаар солих</button>
            <button class="btn-ghost" onclick="logoutMe()">Гарах</button>
          </div>
          \${showLogin ? \`
            <div class="box">
              <input id="l_phone" class="input" value="\${phone}" placeholder="Утасны дугаар">
              <input id="l_pin" class="input" value="\${pin}" placeholder="4 оронтой PIN">
              <button class="btn" style="margin-top:10px" onclick="saveLogin()">Нэвтрэх</button>
            </div>\` : ""}\`;
        return;
      }

      const q = (document.getElementById("q")?.value || "").toLowerCase();
      const filtered = movies.filter(m => m.title.toLowerCase().includes(q));
      const boxHtml = activeMovie ? \`
        <div class="box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <div style="font-weight:700;font-size:16px">\${activeMovie.title}</div>
            <button class="btn-ghost" onclick="toggleSave(\${activeMovie.id})">\${savedIds.includes(activeMovie.id) ? "Хадгалсан" : "Хадгалах"}</button>
          </div>
          \${canWatch(activeMovie)
            ? playerHtml(activeMovie.video)
            : \`<div class="muted" style="margin-top:8px">ХААН банк: 5314473318 (П.Бат-Эрдэнэ) • Төлөв: \${rec.status || "unpaid"}</div>
               <input id="r_note" class="input" placeholder="Гүйлгээний утга / тайлбар">
               <div class="row">
                 <button class="btn" onclick="sendReceipt(\${activeMovie.id})">Баримт илгээх</button>
                 <button class="btn-ghost" onclick="loadState()">Төлөв шалгах</button>
               </div>\`
          }
        </div>\` : "";

      app.innerHTML = boxHtml + \`
        <div class="grid" style="margin-top:12px">
          \${filtered.map(m => \`
            <div class="card" onclick="openMovie(\${m.id})">
              <img src="\${m.poster}" alt="\${m.title}">
              <div class="meta">
                <div class="title">\${m.title}</div>
                <div class="tag">\${canWatch(m) ? "Үзэх эрхтэй" : m.tag}</div>
              </div>
            </div>\`).join("")}
        </div>\`;
    }

    window.openMovie = (id) => { activeMovie = movies.find(m => m.id === id) || null; render(); window.scrollTo({top:0,behavior:"smooth"}); };
    window.toggleSave = (id) => {
      savedIds = savedIds.includes(id) ? savedIds.filter(x => x !== id) : [...savedIds, id];
      localStorage.setItem("ks_saved", JSON.stringify(savedIds));
      render();
    };
    window.saveLogin = () => {
      phone = (document.getElementById("l_phone").value || "").replace(/\\D/g, "");
      pin = document.getElementById("l_pin").value || "";
      localStorage.setItem("ks_phone", phone);
      localStorage.setItem("ks_pin", pin);
      showLogin = false;
      loadState();
    };
    window.logoutMe = () => {
      localStorage.removeItem("ks_phone");
      localStorage.removeItem("ks_pin");
      phone = ""; pin = "";
      showLogin = true;
      render();
    };
    window.sendReceipt = async (movieId) => {
      const note = document.getElementById("r_note")?.value || "";
      const r = await fetch("/api/receipt", {
        method: "POST",
        headers: {"content-type":"application/json"},
        body: JSON.stringify({ phone, pin, movieId, note })
      }).then(r=>r.json());
      rec = r.record || rec;
      render();
    };
    window.approveAdmin = async () => {
      const out = document.getElementById("a_out");
      const p = (document.getElementById("a_phone").value || "").replace(/\\D/g, "");
      const pn = document.getElementById("a_pin").value || "";
      const plan = document.getElementById("a_plan").value;
      const movieId = Number(document.getElementById("a_movie").value || 0);
      const key = document.getElementById("a_key").value || "";
      out.textContent = "Илгээж байна...";
      try {
        const res = await fetch("/api/approve", {
          method: "POST",
          headers: {"content-type":"application/json","x-admin-key":key},
          body: JSON.stringify({ phone:p, pin:pn, plan, movieId, adminKey:key })
        });
        const data = await res.json();
        out.textContent = JSON.stringify(data, null, 2);
        if(res.ok && p === phone){ rec = data.record || rec; }
      } catch(e){
        out.textContent = "Алдаа: " + e.message;
      }
    };
    loadState();
  </script>
</body></html>`;
}
