export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/status" && request.method === "GET") {
      const phone = (url.searchParams.get("phone") || "").trim();
      const pin = (url.searchParams.get("pin") || "").trim();
      if (!phone || !pin) return Response.json({ ok: false });
      const raw = env.KINOSAN_KV ? await env.KINOSAN_KV.get(`user:${phone}:${pin}`) : null;
      const rec = raw ? JSON.parse(raw) : { status: "unpaid", vipActive: false, unlockedIds: [] };
      return Response.json({ ok: true, ...rec });
    }

    if (url.pathname === "/api/receipt" && request.method === "POST") {
      const form = await request.formData();
      const phone = String(form.get("phone") || "").trim();
      const pin = String(form.get("pin") || "").trim();
      const plan = String(form.get("plan") || "vip_9900");
      const movieId = Number(form.get("movieId") || 0) || null;
      const movieTitle = String(form.get("movieTitle") || "");
      const receiptFile = form.get("receipt");

      if (env.KINOSAN_KV && phone && pin) {
        const key = `user:${phone}:${pin}`;
        const cur = JSON.parse((await env.KINOSAN_KV.get(key)) || '{"status":"pending","vipActive":false,"unlockedIds":[]}');
        cur.status = "pending";
        cur.lastPlan = plan;
        cur.lastMovieId = movieId;
        cur.updatedAt = Date.now();
        await env.KINOSAN_KV.put(key, JSON.stringify(cur));
      }

      const caption =
        `Шинэ төлбөрийн баримт\n` +
        `Багц: ${plan}\n` +
        (movieTitle ? `Кино: ${movieTitle} (#${movieId})\n` : "") +
        `Утас: ${phone || "—"}\n` +
        `PIN: ${pin || "—"}\n` +
        `Төлөв: Хүлээгдэж буй`;

      if (env.TG_BOT_TOKEN && env.TG_CHAT_ID) {
        if (receiptFile && typeof receiptFile === "object" && receiptFile.size > 0) {
          const tgForm = new FormData();
          tgForm.append("chat_id", env.TG_CHAT_ID);
          tgForm.append("caption", caption);
          tgForm.append("photo", receiptFile, receiptFile.name || "receipt.jpg");
          await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendPhoto`, {
            method: "POST",
            body: tgForm,
          });
        } else {
          await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendMessage`, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ chat_id: env.TG_CHAT_ID, text: caption }),
          });
        }
      }

      if (env.WEBHOOK_URL) {
        await fetch(env.WEBHOOK_URL, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ phone, pin, plan, movieId, movieTitle, status: "pending", ts: Date.now() }),
        });
      }

      return Response.json({ ok: true, status: "pending" });
    }

    if (url.pathname === "/api/admin/approve" && request.method === "POST") {
      const key = request.headers.get("x-admin-key") || "";
      if (!env.ADMIN_KEY || key !== env.ADMIN_KEY) {
        return new Response("Unauthorized", { status: 401 });
      }
      const { phone, pin, mode, movieId } = await request.json();
      if (!env.KINOSAN_KV) return Response.json({ ok: false, error: "KV missing" }, { status: 500 });

      const storageKey = `user:${String(phone).trim()}:${String(pin).trim()}`;
      const cur = JSON.parse((await env.KINOSAN_KV.get(storageKey)) || '{"status":"pending","vipActive":false,"unlockedIds":[]}');
      if (mode === "vip") {
        cur.vipActive = true;
        cur.status = "paid";
      } else if (mode === "movie" && movieId) {
        const idNum = Number(movieId);
        if (!cur.unlockedIds.includes(idNum)) cur.unlockedIds.push(idNum);
        cur.status = "paid";
      }
      await env.KINOSAN_KV.put(storageKey, JSON.stringify(cur));
      return Response.json({ ok: true, record: cur });
    }

    return new Response(HTML, {
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  },
};

const HTML = `<!doctype html>
<html lang="mn">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Кино Сан</title>
  <style>
    :root{
      --bg:#0b0b0c;--card:#151519;--card2:#1c1c22;--gold:#f5b400;
      --text:#f3f4f6;--muted:#9ca3af;--line:#292932;--frame:#3d3112;
    }
    *{box-sizing:border-box}
    body{margin:0;background:var(--bg);color:var(--text);font-family:system-ui,-apple-system,sans-serif;padding-bottom:78px}
    header{position:sticky;top:0;z-index:10;background:rgba(11,11,12,.96);border-bottom:1px solid var(--line);padding:12px}
    .top{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
    .brand-wrap{display:flex;align-items:center;gap:8px}
    .brand{color:var(--gold);font-weight:900;font-size:18px;letter-spacing:.2px}
    .badge{font-size:11px;background:#242014;color:var(--gold);padding:4px 8px;border-radius:999px;border:1px solid #4a3b12}
    input,select{width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line);background:#121216;color:#fff;margin:6px 0}
    .chips{display:flex;gap:6px;overflow-x:auto;padding-top:6px}
    .chip{white-space:nowrap;padding:6px 10px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--muted);font-size:12px;cursor:pointer}
    .chip.active{background:var(--gold);color:#111;border-color:var(--gold);font-weight:800}
    main{padding:12px}
    .promo{background:linear-gradient(135deg,#241d0b,#151519);border:2px solid var(--frame);border-radius:14px;padding:14px;margin-bottom:12px}
    .row-btn{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
    .gold-btn{width:100%;padding:12px;border-radius:10px;border:0;background:var(--gold);color:#111;font-weight:900;cursor:pointer;margin-top:8px}
    .ghost-btn{width:100%;padding:12px;border-radius:10px;border:1px solid var(--line);background:var(--card2);color:#fff;font-weight:700;cursor:pointer;margin-top:8px}
    .sec-title{font-weight:800;font-size:15px;margin:14px 0 8px}
    .cat-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
    .cat-card{background:linear-gradient(180deg,#1a1814,#131317);border:1.5px solid var(--frame);border-radius:12px;padding:12px;cursor:pointer}
    .top10{display:flex;gap:10px;overflow-x:auto;padding-bottom:4px}
    .top-card{position:relative;min-width:130px;cursor:pointer}
    .top-num{position:absolute;left:6px;bottom:34px;font-size:34px;font-weight:900;color:#fff;text-shadow:0 2px 10px #000}
    .grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
    @media(min-width:640px){.grid{grid-template-columns:repeat(4,1fr)}}
    .item{cursor:pointer}
    .poster{
      aspect-ratio:2/3;
      background:radial-gradient(circle at top,#2a2211,#141418 70%);
      border:2px solid var(--frame);
      border-radius:12px;
      overflow:hidden;
      display:flex;align-items:center;justify-content:center;
      padding:8px;text-align:center;font-size:12px;font-weight:700;
      box-shadow:inset 0 0 0 1px rgba(245,180,0,.16);
    }
    .poster img{width:100%;height:100%;object-fit:cover;display:block}
    .title{font-size:12px;margin-top:5px;line-height:1.25}
    .dur{font-size:11px;color:var(--muted);margin-top:2px}
    .card{background:var(--card);border:1.5px solid var(--frame);border-radius:14px;padding:14px;margin-bottom:12px}
    .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;text-align:center;font-size:12px}
    .step{padding:8px;border-radius:8px;background:var(--card2);color:var(--muted);cursor:pointer}
    .step.active{background:var(--gold);color:#111;font-weight:800}
    .copy-row{display:flex;justify-content:space-between;align-items:center;background:#101014;border:1px solid var(--line);border-radius:10px;padding:10px;margin:6px 0;font-size:13px;cursor:pointer}
    .copy-btn{background:#25252e;color:#fff;border:0;border-radius:8px;padding:6px 10px;cursor:pointer;font-size:12px}
    .note{text-align:center;color:#d1d5db;font-size:12px;margin-top:8px}
    nav.bottom{position:fixed;bottom:0;left:0;right:0;display:grid;grid-template-columns:repeat(3,1fr);background:#101014;border-top:1px solid var(--line);z-index:20}
    nav.bottom button{background:none;border:0;color:var(--muted);padding:12px 6px;font-size:12px;font-weight:700;cursor:pointer}
    nav.bottom button.active{color:var(--gold)}
    .modal{position:fixed;inset:0;background:rgba(0,0,0,.78);display:none;align-items:center;justify-content:center;padding:14px;z-index:30}
    .modal.open{display:flex}
    .box{width:100%;max-width:440px;background:var(--card);border:1.5px solid var(--frame);border-radius:14px;padding:16px}
  </style>
</head>
<body>
  <header>
    <div class="top">
      <div class="brand-wrap">
        <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#f5b400"/>
          <path d="M13 10.5L22.5 16L13 21.5V10.5Z" fill="#0b0b0c"/>
        </svg>
        <div class="brand">Кино Сан</div>
      </div>
      <div class="badge" id="statusBadge">Төлөөгүй</div>
    </div>
    <input id="q" placeholder="Кино хайх..." />
    <div class="chips" id="chips"></div>
  </header>

  <main id="view"></main>

  <nav class="bottom">
    <button id="tab-home" class="active" onclick="setTab('home')">Нүүр</button>
    <button id="tab-all" onclick="setTab('all')">Бүх кино</button>
    <button id="tab-me" onclick="setTab('me')">Миний</button>
  </nav>

  <div id="modal" class="modal" onclick="if(event.target===this)closeModal()">
    <div class="box" id="modalBox"></div>
  </div>

  <script>
    const BANK = "ХААН банк";
    const ACCOUNT = "5314473318";
    const HOLDER = "П.Бат-Эрдэнэ";
    const CATS = ["Бүгд","Драма","Нууцлаг","Адал явдалт","Аймшиг","Эмч, эмнэлэг"];

    const MOVIES = [
      { id:20, title:"Хожимдсон харуусал", dur:"2ц 8м", cat:"Драма", posterUrl:"", embedUrl:"https://streamable.com/e/yzivp1" },
      { id:1, title:"Галт шувууны сэргэн мандалт", dur:"1ц 36м", cat:"Адал явдалт", posterUrl:"", embedUrl:"" },
      { id:2, title:"Бурхадын дунд", dur:"1ц 29м", cat:"Адал явдалт", posterUrl:"", embedUrl:"" },
      { id:3, title:"300 фунтын жинтэй 'тарган гахай", dur:"57 мин", cat:"Драма", posterUrl:"", embedUrl:"" },
      { id:4, title:"Механик киноны өөр хувилбар", dur:"1ц 21м", cat:"Адал явдалт", posterUrl:"", embedUrl:"" },
      { id:5, title:"Чи надаас зугтаж чадахгүй", dur:"1ц 28м", cat:"Нууцлаг", posterUrl:"", embedUrl:"" },
      { id:6, title:"Болор шаахай", dur:"1ц 6м", cat:"Драма", posterUrl:"", embedUrl:"" },
      { id:7, title:"Бөгж", dur:"58 мин", cat:"Драма", posterUrl:"", embedUrl:"" },
      { id:8, title:"Чадварлаг ажилтнаа алдсан нь", dur:"48 мин", cat:"Драма", posterUrl:"", embedUrl:"" },
      { id:9, title:"Чадварлаг бүсгүй", dur:"42 мин", cat:"Драма", posterUrl:"", embedUrl:"" }
    ];

    let state = JSON.parse(localStorage.getItem("kinosan_state_v2") || "null") || {
      tab:"home", cat:"Бүгд", step:1,
      plan:"VIP багц (9,900₮)", amount:"9,900₮",
      movieId:null, movieTitle:"",
      phone:"", pin:"", status:"Төлөөгүй",
      vipActive:false, unlockedIds:[], saved:[], history:[]
    };

    function save(){
      localStorage.setItem("kinosan_state_v2", JSON.stringify(state));
      document.getElementById("statusBadge").textContent = state.status;
    }

    async function syncStatus(){
      if (!state.phone || !state.pin) return;
      try {
        const res = await fetch(`/api/status?phone=${encodeURIComponent(state.phone)}&pin=${encodeURIComponent(state.pin)}`);
        const data = await res.json();
        if (data.ok) {
          state.vipActive = !!data.vipActive;
          state.unlockedIds = Array.isArray(data.unlockedIds) ? data.unlockedIds : [];
          if (data.status === "paid") state.status = "Баталгаажсан";
          else if (data.status === "pending") state.status = "Хүлээгдэж буй";
          save();
        }
      } catch (_) {}
    }

    function setTab(t){
      state.tab = t;
      ["home","all","me"].forEach(k => document.getElementById("tab-"+k).classList.toggle("active", k === t));
      save();
      render();
    }

    function renderChips(){
      document.getElementById("chips").innerHTML = CATS.map(c =>
        `<div class="chip ${state.cat===c?'active':''}" onclick="pickCat('${c}')">${c}</div>`
      ).join("");
    }

    function pickCat(c){
      state.cat = c; state.tab = "all";
      save(); renderChips(); render();
    }

    function toggleSave(id){
      const i = state.saved.indexOf(id);
      if (i >= 0) state.saved.splice(i, 1);
      else state.saved.push(id);
      save(); openMovie(id);
    }

    async function playOrPay(id){
      await syncStatus();
      const m = MOVIES.find(x => x.id === id);
      const ok = state.vipActive || state.unlockedIds.includes(id);
      if (!ok || !m.embedUrl) {
        closeModal();
        state.movieId = m.id; state.movieTitle = m.title;
        state.plan = "Нэг кино (4,400₮)"; state.amount = "4,400₮"; state.step = 1;
        save(); setTab("pay");
        return;
      }
      document.getElementById("modalBox").innerHTML = `
        <h3 style="margin:0 0 8px">${m.title}</h3>
        <div style="aspect-ratio:16/9;background:#000;border-radius:10px;overflow:hidden">
          <iframe src="${m.embedUrl}" style="width:100%;height:100%;border:0" allow="autoplay; fullscreen" allowfullscreen></iframe>
        </div>
        <button class="ghost-btn" onclick="closeModal()">Хаах</button>
      `;
      document.getElementById("modal").classList.add("open");
    }

    function openMovie(id){
      const m = MOVIES.find(x => x.id === id);
      const isSaved = state.saved.includes(id);
      state.movieId = m.id; state.movieTitle = m.title;
      save();
      document.getElementById("modalBox").innerHTML = `
        <h3 style="margin:0 0 4px">${m.title}</h3>
        <div style="color:#9ca3af;font-size:13px">${m.cat} · ${m.dur} · HD</div>
        <div class="row-btn">
          <button class="gold-btn" onclick="playOrPay(${m.id})">▶ Тоглуулах</button>
          <button class="ghost-btn" onclick="toggleSave(${m.id})">${isSaved ? "✓ Хадгалсан" : "♡ Хадгалах"}</button>
        </div>
        <div class="copy-row" style="margin-top:10px" onclick="closeModal();state.plan='Нэг кино (4,400₮)';state.amount='4,400₮';setTab('pay')">
          <span>Энэ кино <b>4,400₮</b> · VIP <b>9,900₮</b></span><span>›</span>
        </div>
      `;
      document.getElementById("modal").classList.add("open");
    }

    function closeModal(){ document.getElementById("modal").classList.remove("open"); }
    function copyText(txt){ navigator.clipboard?.writeText(txt); alert("Хууллаа: " + txt); }

    function movieGridHtml(list){
      return `<div class="grid">${list.map(m => `
        <div class="item" onclick="openMovie(${m.id})">
          <div class="poster">${m.posterUrl ? `<img src="${m.posterUrl}" alt="${m.title}">` : m.title}</div>
          <div class="title">${m.title}</div>
          <div class="dur">${m.dur}</div>
        </div>
      `).join("")}</div>`;
    }

    function render(){
      const v = document.getElementById("view");
      if (state.tab === "home") {
        v.innerHTML = `
          <div class="promo">
            <div class="badge" style="display:inline-block;margin-bottom:6px">Хямдарсан</div>
            <div style="font-size:18px;font-weight:900">VIP багц · 9,900₮</div>
            <div style="color:#d1d5db;font-size:13px;margin-top:4px">Нэг кино: 4,400₮ · ${BANK} ${ACCOUNT} (${HOLDER})</div>
            <button class="gold-btn" onclick="state.movieId=null;state.movieTitle='';state.plan='VIP багц (9,900₮)';state.amount='9,900₮';state.step=1;setTab('pay')">Төлбөр төлөх</button>
          </div>
          <div class="sec-title">Төрлөөр үзэх</div>
          <div class="cat-grid">${CATS.slice(1).map(c => `<div class="cat-card" onclick="pickCat('${c}')"><b>${c}</b><div style="color:#9ca3af;font-size:12px">Каталог үзэх</div></div>`).join("")}</div>
          <div class="sec-title">Топ 10 кино</div>
          <div class="top10">${MOVIES.map((m, idx) => `
            <div class="top-card" onclick="openMovie(${m.id})">
              <div class="poster">${m.posterUrl ? `<img src="${m.posterUrl}" alt="${m.title}">` : m.title}</div>
              <div class="top-num">${idx + 1}</div>
              <div class="title">${m.title}</div>
            </div>
          `).join("")}</div>
          <div class="sec-title">Санал болгох</div>
          ${movieGridHtml(MOVIES.slice(0, 8))}
        `;
      } else if (state.tab === "all") {
        const q = document.getElementById("q").value.trim().toLowerCase();
        const list = MOVIES.filter(m => (state.cat === "Бүгд" || m.cat === state.cat) && (!q || m.title.toLowerCase().includes(q)));
        v.innerHTML = `<div class="sec-title">${state.cat}</div>${movieGridHtml(list)}`;
      } else if (state.tab === "me") {
        const savedMovies = MOVIES.filter(m => state.saved.includes(m.id));
        v.innerHTML = `
          <div class="card">
            <div style="font-weight:900;font-size:16px">${state.phone || "Утас оруулаагүй"}</div>
            <div style="color:#9ca3af;font-size:13px;margin:4px 0">Төлөв: <b>${state.status}</b> · VIP: <b>${state.vipActive ? "Идэвхтэй" : "Үгүй"}</b></div>
            <button class="ghost-btn" onclick="syncStatus().then(render)">Төлөв шинэчлэх</button>
            <button class="gold-btn" onclick="setTab('pay')">Төлбөр төлөх</button>
          </div>
          <div class="sec-title">Хадгалсан кино</div>
          ${savedMovies.length ? movieGridHtml(savedMovies) : '<div class="card" style="color:#9ca3af">Хадгалсан кино алга.</div>'}
          <div class="sec-title">Төлбөрийн түүх</div>
          ${state.history.length ? state.history.map(h => `<div class="card"><b>${h.plan}</b> · ${h.amount}<div style="color:#9ca3af;font-size:12px">${h.status}</div></div>`).join("") : '<div class="card" style="color:#9ca3af">Түүх алга.</div>'}
        `;
      } else if (state.tab === "pay") {
        v.innerHTML = `
          <div class="steps">
            <div class="step ${state.step===1?'active':''}" onclick="state.step=1;render()">1. Сонгох</div>
            <div class="step ${state.step===2?'active':''}" onclick="state.step=2;render()">2. Утас/PIN</div>
            <div class="step ${state.step===3?'active':''}" onclick="state.step=3;render()">3. Төлөх</div>
          </div>
          <div class="card">
            <select id="planSel" onchange="onPlanChange()">
              <option value="VIP багц (9,900₮)|9,900₮" ${state.amount==='9,900₮'?'selected':''}>VIP багц — 9,900₮</option>
              <option value="Нэг кино (4,400₮)|4,400₮" ${state.amount==='4,400₮'?'selected':''}>Нэг кино — 4,400₮</option>
            </select>
            ${state.movieTitle ? `<div style="font-size:12px;color:var(--gold);margin-bottom:6px">Кино: ${state.movieTitle}</div>` : ""}
            <input id="ph" placeholder="Утасны дугаар" value="${state.phone}" oninput="state.phone=this.value;save()">
            <input id="pn" placeholder="4 оронтой код (PIN)" maxlength="4" value="${state.pin}" oninput="state.pin=this.value;save()">
            <div class="copy-row" onclick="copyText('${BANK}')"><span>Банк: <b>${BANK}</b></span><button class="copy-btn">Хуулах</button></div>
            <div class="copy-row" onclick="copyText('${ACCOUNT}')"><span>Данс: <b>${ACCOUNT}</b></span><button class="copy-btn">Хуулах</button></div>
            <div class="copy-row" onclick="copyText('${HOLDER}')"><span>Нэр: <b>${HOLDER}</b></span><button class="copy-btn">Хуулах</button></div>
            <input type="file" id="rc" accept="image/*">
            <button class="gold-btn" onclick="submitReceipt()">Баримт илгээх</button>
            <div class="note">✓ Нэг л удаа төлнө</div>
          </div>
        `;
      }
    }

    function onPlanChange(){
      const [plan, amount] = document.getElementById("planSel").value.split("|");
      state.plan = plan; state.amount = amount; state.step = 3; save();
    }

    async function submitReceipt(){
      const phone = (document.getElementById("ph")?.value || state.phone || "").trim();
      const pin = (document.getElementById("pn")?.value || state.pin || "").trim();
      if (!phone || pin.length < 4) return alert("Утасны дугаар болон 4 оронтой PIN кодоо оруулна уу.");
      state.phone = phone; state.pin = pin;

      const fd = new FormData();
      fd.append("phone", phone); fd.append("pin", pin);
      fd.append("plan", state.plan);
      if (state.movieId) fd.append("movieId", String(state.movieId));
      if (state.movieTitle) fd.append("movieTitle", state.movieTitle);
      const file = document.getElementById("rc")?.files?.[0];
      if (file) fd.append("receipt", file);

      await fetch("/api/receipt", { method: "POST", body: fd });
      state.status = "Хүлээгдэж буй";
      state.history.unshift({ plan: state.plan, amount: state.amount, status: "Хүлээгдэж буй" });
      save(); setTab("me");
    }

    document.getElementById("q").addEventListener("input", () => {
      if (state.tab === "home") setTab("all");
      else render();
    });

    renderChips(); save(); syncStatus().then(render);
  </script>
</body>
</html>`;
