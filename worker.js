const BASE_MOVIES = [
  { id: 20, title: "Хожимдсон харуусал", cat: "Драма", dur: "1ц 45м", isNew: true, poster: "", embedUrl: "https://streamable.com/e/yzivp1", price: 4400 },
  { id: 6, title: "Болор шаахай", cat: "Драма", dur: "1ц 6м", isNew: true, poster: "", embedUrl: "", price: 4400 },
  { id: 7, title: "Бөгж", cat: "Драма", dur: "58 мин", isNew: false, poster: "", embedUrl: "", price: 4400 },
  { id: 8, title: "Чадварлаг ажилтнаа алдсан нь", cat: "Драма", dur: "48 мин", isNew: false, poster: "", embedUrl: "", price: 4400 },
  { id: 9, title: "Чадварлаг бүсгүй", cat: "Драма", dur: "42 мин", isNew: false, poster: "", embedUrl: "", price: 4400 }
];

const EXTRA_TITLES = [
  "Сүүдэрт үлдсэн захиа", "Шөнийн галт тэрэг", "Цасны хэлтэрхий", "Сүүлчийн уулзалт", "Нууц товчооны сүүдэр",
  "Алтан бороо", "Хөх тэнгэрийн дор", "Уйлах эрхгүй зүрх", "Мартагдсан дурсамж", "Хаврын салхи",
  "Ганц ширхэг нулимс", "Хар шувууны жигүүр", "Тэнгэрийн хүү", "Улаан дэнлүү", "Салхины ая",
  "Цаг хугацааны эргүүлэг", "Хүслийн хэлхээ", "Гэгээн өглөө", "Бүрэнхий хот", "Мөнгөн сар",
  "Зүрхний хэмнэл", "Эргэж ирээгүй хавар", "Хязгааргүй тусгал", "Намрын навчис", "Галт зүрх",
  "Чимээгүй хонх", "Цагаан шөнө", "Хар дарсан зүүд", "Тэнгисийн гүн", "Уулын оргил",
  "Сүүлчийн бүжиг", "Нууц цэцэрлэг", "Гэрлийн туяа", "Хүйтэн үнсэлт", "Алдагдсан цаг",
  "Хөх сувд", "Салхинд хийссэн үгс", "Зоригт аялагч", "Төөрсөн сүнс", "Шөнийн гэрэл",
  "Эгшигт зүрх", "Хүнд ачаа", "Нарны хэлтэрхий", "Цасан дээрх мөр", "Ганцаардлын арал",
  "Хар салхи", "Тэнгэрийн заадас", "Сүүлийн найдвар", "Улаан цэцэг", "Мөнхийн гэрээ",
  "Дурлалын түүх", "Хөх манан", "Цаггүй ертөнц", "Гэгээн шөнө", "Хүслийн од",
  "Салхины хүч", "Эргэлтийн цэг", "Хар чулуу", "Тэнгэрийн хаалга", "Усны дусал",
  "Шөнийн салхи", "Цагаан буга", "Хязгааргүй орон зай", "Намрын бороо", "Галт бороо",
  "Чимээгүй тангараг", "Цасан шуурга", "Гэрэлт ирээдүй", "Хар толь", "Тэнгисийн салхи",
  "Уулын цуурай", "Сүүлчийн амьсгал", "Нууц хайрцаг", "Гэгээн хүсэл", "Хүйтэн өдөр",
  "Алтан од", "Хөх зүрх", "Цаг хугацааны гэрч", "Зүрхний нууц", "Эргэн санахүй",
  "Хар шуурга", "Тэнгэрийн бэлэг", "Улаан сар", "Мөнгөн бороо", "Дурсамжийн хэлхээ",
  "Хүслийн гүүр", "Гэрэл сүүдэр", "Шөнийн цэцэг", "Цагаан үүл", "Хязгааргүй зам",
  "Намрын шөнө", "Галт уул", "Чимээгүй хөндий", "Цасан охин", "Гэгээн зам",
  "Хар дэлбээ", "Тэнгисийн гэрэл", "Уулын нуур", "Сүүлчийн захидал", "Нууц тэмдэг",
  "Гэрлийн хурд", "Хүйтэн зүрх", "Алтан нар", "Хөх салхи", "Цаг хугацааны урсгал",
  "Зүрхний дуу", "Эргэлзээ", "Хар аянга", "Тэнгэрийн нулимс", "Улаан торго",
  "Мөнгөн гэрэл", "Дурлалын сүүдэр", "Хүслийн далай", "Гэрэлт зам", "Шөнийн шувуу",
  "Цагаан морь", "Хязгааргүй хүсэл", "Намрын өглөө", "Галт шувуу", "Чимээгүй өрөө",
  "Цасан хүн", "Гэгээн тэнгэр", "Хар бүргэд", "Тэнгисийн зүүд", "Уулын сүүдэр",
  "Сүүлчийн мөрөөдөл", "Нууц өрөө", "Гэрлийн оч", "Хүйтэн шөнө", "Алтан хөндий",
  "Хөх уулс", "Цаг хугацааны төгсгөл", "Зүрхний гэрэл", "Эргэж үл ирэх", "Хар манан",
  "Тэнгэрийн хэл", "Улаан дарс", "Мөнгөн од", "Дурсамжийн салхи", "Хүслийн шувуу",
  "Гэрэлт шөнө", "Шөнийн хүн", "Цагаан эрвээхэй", "Хязгааргүй тэнгэр", "Намрын дуу",
  "Галт үдэш", "Чимээгүй аялал", "Цасан чимээ", "Гэгээн уулзалт", "Хар загас",
  "Тэнгисийн хүү", "Уулын салхи", "Сүүлчийн алхам", "Нууц гэрэл", "Гэрлийн бөмбөг",
  "Хүйтэн салхи", "Алтан зүрх", "Хөх шувуу", "Цаг хугацааны эзэн", "Зүрхний хэл",
  "Эргэн ирэлт", "Хар цэцэг", "Тэнгэрийн гэрэл", "Улаан гэрэл", "Мөнгөн зам",
  "Дурлалын гэрч", "Хүслийн өдөр", "Гэрэлт ирээдүй II", "Шөнийн урсгал", "Цагаан гэрэл",
  "Хязгааргүй зүрх", "Намрын сүүдэр", "Галт нүд", "Чимээгүй зүрх", "Цасан дунд",
  "Гэгээн дурсамж", "Хар сүүдэр", "Тэнгисийн эзэн", "Уулын цэцэг", "Сүүлчийн шөнө",
  "Нууц аялгуу", "Гэрлийн тусгал", "Хүйтэн гэрэл", "Алтан үе", "Хөх од",
  "Цаг хугацааны зураг", "Зүрхний өнгө", "Эргэх орчлон", "Хар үнс", "Тэнгэрийн сүүдэр",
  "Улаан манан", "Мөнгөн зүрх", "Дурсамжийн гэрэл", "Хүслийн сүүлчийн од"
];

const EXTRA_MOVIES = EXTRA_TITLES.map((title, idx) => ({
  id: 100 + idx,
  title,
  cat: idx % 3 === 0 ? "Драма" : idx % 3 === 1 ? "Триллер" : "Романтик",
  dur: `${1 + (idx % 2)}ц ${15 + (idx % 40)}м`,
  isNew: idx < 12,
  poster: "",
  embedUrl: "",
  price: 4400
}));

const MOVIES = [...BASE_MOVIES, ...EXTRA_MOVIES];

const BANK_INFO = {
  bank: "ХААН банк",
  account: "5314473318",
  holder: "П.Бат-Эрдэнэ",
  vipPrice: 9900,
  singlePrice: 4400
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" }
  });
}

async function notifyTelegram(env, text) {
  if (!env.TG_BOT_TOKEN || !env.TG_CHAT_ID) return;
  await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: env.TG_CHAT_ID, text })
  }).catch(() => {});
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/movies") {
      return json({ ok: true, count: MOVIES.length, movies: MOVIES, bank: BANK_INFO });
    }

    if (url.pathname === "/api/status" && request.method === "GET") {
      const phone = (url.searchParams.get("phone") || "").trim();
      const pin = (url.searchParams.get("pin") || "").trim();
      if (!phone || !pin) return json({ ok: false, error: "Утас болон PIN оруулна уу" }, 400);
      const key = `user:${phone}:${pin}`;
      const raw = env.KINOSAN_KV ? await env.KINOSAN_KV.get(key) : null;
      const record = raw ? JSON.parse(raw) : { phone, pin, status: "unpaid", vipActive: false, unlockedIds: [] };
      return json({ ok: true, status: record.status, record, ...record });
    }

    if (url.pathname === "/api/receipt" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const phone = String(body.phone || "").trim();
      const pin = String(body.pin || "").trim();
      const plan = body.plan === "vip" ? "vip" : "single";
      const movieId = Number(body.movieId || 20);
      const movie = MOVIES.find((m) => m.id === movieId) || MOVIES[0];
      const note = String(body.note || "").trim();
      if (!phone || !pin) return json({ ok: false, error: "Утас болон PIN шаардлагатай" }, 400);

      const key = `user:${phone}:${pin}`;
      const raw = env.KINOSAN_KV ? await env.KINOSAN_KV.get(key) : null;
      const prev = raw ? JSON.parse(raw) : {};
      const unlockedIds = Array.isArray(prev.unlockedIds) ? prev.unlockedIds : [];
      const already = Boolean(prev.vipActive) || unlockedIds.includes(movie.id);

      const record = {
        phone,
        pin,
        plan,
        movieId: movie.id,
        movieTitle: movie.title,
        note,
        status: already ? "approved" : "pending",
        vipActive: Boolean(prev.vipActive),
        unlockedIds,
        updatedAt: new Date().toISOString()
      };
      if (env.KINOSAN_KV) await env.KINOSAN_KV.put(key, JSON.stringify(record));

      await notifyTelegram(
        env,
        `🎬 Шинэ баримт\nУтас: ${phone}\nPIN: ${pin}\nБагц: ${plan === "vip" ? "VIP (9,900₮)" : "Нэг кино (4,400₮)"}\nКино: ${movie.title} (#${movie.id})\nТэмдэглэл: ${note || "-"}`
      );
      return json({ ok: true, status: record.status, record });
    }

    if (url.pathname === "/api/approve" && request.method === "POST") {
      const adminKey = request.headers.get("x-admin-key") || "";
      const body = await request.json().catch(() => ({}));
      const providedKey = adminKey || String(body.adminKey || "");
      if (!env.ADMIN_KEY || providedKey !== env.ADMIN_KEY) {
        return json({ ok: false, error: "ADMIN_KEY буруу байна" }, 401);
      }
      const phone = String(body.phone || "").trim();
      const pin = String(body.pin || "").trim();
      const plan = body.plan === "vip" ? "vip" : "single";
      const movieId = Number(body.movieId || 20);
      const movie = MOVIES.find((m) => m.id === movieId) || MOVIES[0];
      if (!phone || !pin) return json({ ok: false, error: "Утас болон PIN шаардлагатай" }, 400);

      const key = `user:${phone}:${pin}`;
      const raw = env.KINOSAN_KV ? await env.KINOSAN_KV.get(key) : null;
      const prev = raw ? JSON.parse(raw) : {};
      const unlockedSet = new Set(Array.isArray(prev.unlockedIds) ? prev.unlockedIds : []);
      const vipActive = plan === "vip" ? true : Boolean(prev.vipActive);
      if (!vipActive) unlockedSet.add(movie.id);

      const record = {
        ...prev,
        phone,
        pin,
        plan,
        movieId: movie.id,
        movieTitle: movie.title,
        status: "approved",
        vipActive,
        unlockedIds: Array.from(unlockedSet),
        approvedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      if (env.KINOSAN_KV) await env.KINOSAN_KV.put(key, JSON.stringify(record));
      return json({ ok: true, status: "approved", record });
    }

    if (url.pathname === "/admin") {
      const adminHtml = `<!doctype html>
<html lang="mn">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>КиноСан Админ</title>
  <style>
    body{margin:0;background:#0b0c0e;color:#f4f6f8;font-family:system-ui,-apple-system,sans-serif;padding:16px}
    .box{max-width:440px;margin:0 auto;background:#15171c;border:1px solid #262a33;border-radius:14px;padding:16px}
    input,select,button{width:100%;box-sizing:border-box;margin-top:10px;padding:12px;border-radius:10px;border:1px solid #262a33;font-size:15px}
    input,select{background:#101217;color:#f4f6f8}
    button{background:#f59e0b;color:#111;font-weight:800;border:none;cursor:pointer}
    pre{background:#0a0c10;border:1px solid #262a33;border-radius:10px;padding:10px;font-size:12px;overflow:auto;margin-top:12px}
  </style>
</head>
<body>
  <div class="box">
    <h2 style="margin:0 0 8px;">Админ баталгаажуулалт</h2>
    <input id="phone" placeholder="Утас (жнь: 66910065)" />
    <input id="pin" placeholder="4 оронтой PIN (жнь: 2004)" />
    <select id="plan">
      <option value="vip">VIP багц (9,900₮)</option>
      <option value="single">Нэг кино (4,400₮)</option>
    </select>
    <input id="movieId" type="number" value="20" placeholder="Movie ID" />
    <input id="adminKey" type="password" placeholder="ADMIN_KEY" />
    <button onclick="approve()">Батлах</button>
    <pre id="out">Бэлэн.</pre>
  </div>
  <script>
    async function approve(){
      const phone = document.getElementById("phone").value.trim();
      const pin = document.getElementById("pin").value.trim();
      const plan = document.getElementById("plan").value;
      const movieId = Number(document.getElementById("movieId").value || 20);
      const adminKey = document.getElementById("adminKey").value.trim();
      const res = await fetch("/api/approve", {
        method: "POST",
        headers: { "content-type": "application/json", "x-admin-key": adminKey },
        body: JSON.stringify({ phone, pin, plan, movieId, adminKey })
      });
      const data = await res.json();
      document.getElementById("out").textContent = JSON.stringify(data, null, 2);
    }
  </script>
</body>
</html>`;
      return new Response(adminHtml, { headers: { "content-type": "text/html; charset=utf-8" } });
    }

    const html = `<!doctype html>
<html lang="mn">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1" />
  <title>КиноСан</title>
  <style>
    :root { --bg:#0b0c0e; --card:#15171c; --line:#262a33; --txt:#f4f6f8; --mut:#9aa3b2; --gold:#f59e0b; --gold2:#eab308; }
    * { box-sizing:border-box; }
    body { margin:0; background:var(--bg); color:var(--txt); font-family:system-ui,-apple-system,sans-serif; padding-bottom:84px; }
    .topbar { position:sticky; top:0; z-index:20; background:rgba(11,12,14,.95); backdrop-filter:blur(8px); border-bottom:1px solid var(--line); padding:10px 14px; display:flex; gap:10px; align-items:center; }
    .brand { display:flex; align-items:center; gap:8px; font-weight:800; font-size:18px; white-space:nowrap; }
    .logo-dot { width:26px; height:26px; border-radius:7px; background:var(--gold); color:#111; display:grid; place-items:center; font-size:13px; }
    .search { flex:1; background:#1a1d24; border:1px solid var(--line); color:var(--txt); border-radius:999px; padding:9px 14px; font-size:14px; outline:none; }
    .wrap { max-width:540px; margin:0 auto; padding:12px 14px; }
    .promo { background:linear-gradient(135deg,#241d11,#15171c); border:1px solid rgba(245,158,11,.45); border-radius:16px; padding:16px; margin-bottom:14px; }
    .badge { display:inline-block; background:var(--gold); color:#111; font-weight:800; font-size:12px; padding:4px 10px; border-radius:999px; }
    .price { font-size:30px; font-weight:900; margin:10px 0 4px; }
    .btn-gold { width:100%; background:linear-gradient(90deg,var(--gold),var(--gold2)); color:#111; font-weight:800; border:none; border-radius:12px; padding:13px; font-size:15px; cursor:pointer; }
    .chips { display:flex; gap:8px; overflow-x:auto; padding:4px 0 12px; scrollbar-width:none; }
    .chip { border:1px solid var(--line); background:#171a20; color:var(--txt); padding:8px 14px; border-radius:999px; font-size:13px; white-space:nowrap; cursor:pointer; }
    .chip.active { background:#fff; color:#111; border-color:#fff; font-weight:700; }
    .sec-head { display:flex; justify-content:space-between; align-items:baseline; margin:8px 0 10px; }
    .sec-title { font-size:19px; font-weight:800; margin:0; }
    .grid { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; }
    .poster { position:relative; aspect-ratio:2/3; border-radius:12px; overflow:hidden; background:linear-gradient(160deg,#252a36,#12141a); border:1px solid var(--line); cursor:pointer; display:flex; flex-direction:column; justify-content:flex-end; padding:8px; }
    .tag-new { position:absolute; top:7px; right:7px; background:var(--gold); color:#111; font-size:10px; font-weight:900; padding:2px 6px; border-radius:6px; }
    .poster-title { font-size:11px; font-weight:800; line-height:1.2; text-shadow:0 2px 8px rgba(0,0,0,.9); }
    .card-title { font-size:12px; font-weight:700; margin-top:6px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .meta { font-size:11px; color:var(--mut); margin-top:2px; }
    .card { background:var(--card); border:1px solid var(--line); border-radius:14px; padding:14px; margin-bottom:12px; }
    .steps { display:flex; justify-content:space-between; margin-bottom:14px; }
    .step { flex:1; text-align:center; font-size:12px; color:var(--mut); }
    .step span { display:inline-grid; place-items:center; width:26px; height:26px; border-radius:999px; background:#232730; margin-bottom:4px; font-weight:700; }
    .step.active { color:var(--gold); font-weight:700; }
    .step.active span { background:var(--gold); color:#111; }
    .opt { border:1px solid var(--line); background:#111318; border-radius:12px; padding:12px; margin-bottom:10px; cursor:pointer; display:flex; justify-content:space-between; align-items:center; }
    .opt.active { border-color:var(--gold); background:#231d12; }
    input, select { width:100%; background:#101217; border:1px solid var(--line); color:var(--txt); border-radius:10px; padding:11px 12px; font-size:15px; margin-top:8px; }
    .row-kv { display:flex; justify-content:space-between; align-items:center; padding:9px 0; border-bottom:1px solid var(--line); font-size:14px; }
    .copy-btn { background:#242832; color:#fff; border:1px solid #383e4d; border-radius:8px; padding:6px 10px; font-size:12px; cursor:pointer; }
    iframe { width:100%; height:250px; border:none; border-radius:12px; background:#000; }
    pre { background:#0a0c10; border:1px solid var(--line); border-radius:10px; padding:10px; font-size:12px; overflow:auto; }
    .nav { position:fixed; bottom:0; left:0; right:0; background:#12141a; border-top:1px solid var(--line); display:grid; grid-template-columns:repeat(3,1fr); padding:8px 0; z-index:30; }
    .nav button { background:none; border:none; color:var(--mut); font-size:12px; cursor:pointer; display:flex; flex-direction:column; align-items:center; gap:3px; }
    .nav button.active { color:var(--gold); font-weight:700; }
  </style>
</head>
<body>
  <div class="topbar">
    <div class="brand"><span class="logo-dot">▶</span>КиноСан</div>
    <input id="search" class="search" placeholder="Кино хайх" oninput="render()" />
  </div>

  <div class="wrap">
    <div id="tab-home">
      <div class="promo">
        <span class="badge">VIP багц • 200 кино</span>
        <div class="price">9,900₮</div>
        <div class="meta">Нэг кино: 4,400₮ • ${BANK_INFO.bank} ${BANK_INFO.account} (${BANK_INFO.holder})</div>
        <button class="btn-gold" style="margin-top:12px;" onclick="openPay('vip', 20)">Төлбөр төлөх</button>
      </div>

      <div class="chips" id="catChips"></div>
      <div class="sec-head">
        <h2 class="sec-title" id="secTitle">Бүх кино</h2>
        <span class="meta" id="secCount">200 кино</span>
      </div>
      <div class="grid" id="movieGrid"></div>
    </div>

    <div id="tab-pay" style="display:none;">
      <div class="card">
        <div class="steps">
          <div class="step active" id="st1"><span>1</span><br/>Сонгох</div>
          <div class="step" id="st2"><span>2</span><br/>Утас</div>
          <div class="step" id="st3"><span>3</span><br/>Төлөх</div>
        </div>

        <div id="payStep1">
          <div class="opt" id="optSingle" onclick="pickPlan('single')">
            <div><strong id="pickedMovieName">Хожимдсон харуусал</strong><div class="meta">Зөвхөн энэ кино</div></div>
            <strong>4,400₮</strong>
          </div>
          <div class="opt active" id="optVip" onclick="pickPlan('vip')">
            <div><strong>VIP багц (200 кино)</strong><div class="meta">Бүх кино нээгдэнэ</div></div>
            <strong>9,900₮</strong>
          </div>
          <button class="btn-gold" onclick="goStep(2)">Үргэлжлүүлэх</button>
        </div>

        <div id="payStep2" style="display:none;">
          <div class="meta">SMS ирэхгүй. Утас болон 4 оронтой PIN код оруулна.</div>
          <input id="phone" placeholder="Утасны дугаар (жнь: 66910065)" />
          <input id="pin" placeholder="4 оронтой PIN (жнь: 2004)" />
          <button class="btn-gold" style="margin-top:12px;" onclick="goStep(3)">Үргэлжлүүлэх</button>
        </div>

        <div id="payStep3" style="display:none;">
          <div class="row-kv"><span>Банк</span><strong>${BANK_INFO.bank}</strong></div>
          <div class="row-kv"><span>Данс</span><strong>${BANK_INFO.account}</strong><button class="copy-btn" onclick="copyAcc()">Хуулах</button></div>
          <div class="row-kv"><span>Нэр</span><strong>${BANK_INFO.holder}</strong></div>
          <div class="row-kv"><span>Дүн</span><strong id="payAmount">9,900₮</strong></div>
          <input id="note" placeholder="Гүйлгээний тэмдэглэл / баримтын дугаар" />
          <button class="btn-gold" style="margin-top:12px;" onclick="sendReceipt()">Баримт илгээх</button>
          <button class="copy-btn" style="width:100%;margin-top:8px;padding:10px;" onclick="syncStatus()">Төлөв шалгах</button>
        </div>
      </div>

      <div id="playerBox" class="card" style="display:none;">
        <div id="nowPlaying" style="font-weight:800;margin-bottom:8px;"></div>
        <iframe id="playerFrame" allow="autoplay; fullscreen" allowfullscreen></iframe>
        <div style="margin-top:8px;"><a id="openExt" href="#" target="_blank" rel="noopener" style="color:#f59e0b;">Шинэ цонхоор нээх</a></div>
      </div>

      <div class="card">
        <div style="font-weight:700;margin-bottom:6px;">Төлөв / Хариу</div>
        <pre id="out">Бэлэн.</pre>
      </div>
    </div>

    <div id="tab-me" style="display:none;">
      <div class="card">
        <div style="font-size:20px;font-weight:800;" id="mePhone">Утас оруулаагүй</div>
        <div class="meta" id="meStatus">Төлөв: unpaid</div>
        <button class="btn-gold" style="margin-top:12px;" onclick="openPay('vip', state.selectedMovieId)">Төлбөр төлөх</button>
      </div>
    </div>
  </div>

  <div class="nav">
    <button id="navHome" class="active" onclick="switchTab('home')"><span>⌂</span>Нүүр</button>
    <button id="navPay" onclick="switchTab('pay')"><span>⊞</span>Төлбөр</button>
    <button id="navMe" onclick="switchTab('me')"><span>●</span>Миний</button>
  </div>

  <script>
    const MOVIES = ${JSON.stringify(MOVIES)};
    const CATS = ["Бүгд", "Драма", "Триллер", "Романтик"];
    const state = { cat: "Бүгд", plan: "vip", selectedMovieId: 20, vipActive: false, unlockedIds: [] };

    function switchTab(t) {
      ["home","pay","me"].forEach(k => {
        document.getElementById("tab-" + k).style.display = k === t ? "block" : "none";
      });
      document.getElementById("navHome").classList.toggle("active", t === "home");
      document.getElementById("navPay").classList.toggle("active", t === "pay");
      document.getElementById("navMe").classList.toggle("active", t === "me");
    }

    function openPay(plan, movieId) {
      state.plan = plan;
      state.selectedMovieId = movieId || 20;
      const m = MOVIES.find(x => x.id === state.selectedMovieId) || MOVIES[0];
      document.getElementById("pickedMovieName").textContent = m.title;
      pickPlan(plan);
      switchTab("pay");
      goStep(1);
    }

    function pickPlan(plan) {
      state.plan = plan;
      document.getElementById("optSingle").classList.toggle("active", plan === "single");
      document.getElementById("optVip").classList.toggle("active", plan === "vip");
      document.getElementById("payAmount").textContent = plan === "vip" ? "9,900₮" : "4,400₮";
    }

    function goStep(n) {
      [1,2,3].forEach(i => {
        document.getElementById("payStep" + i).style.display = i === n ? "block" : "none";
        document.getElementById("st" + i).classList.toggle("active", i <= n);
      });
    }

    function copyAcc() {
      navigator.clipboard?.writeText("${BANK_INFO.account}");
      document.getElementById("out").textContent = "Данс хуулагдлаа: ${BANK_INFO.account}";
    }

    function renderChips() {
      const box = document.getElementById("catChips");
      box.innerHTML = CATS.map(c => \`<button class="chip \${state.cat===c?'active':''}" onclick="setCat('\${c}')">\${c}</button>\`).join("");
    }

    function setCat(c) { state.cat = c; renderChips(); render(); }

    function render() {
      const q = (document.getElementById("search").value || "").trim().toLowerCase();
      const list = MOVIES.filter(m => (state.cat === "Бүгд" || m.cat === state.cat) && (!q || m.title.toLowerCase().includes(q)));
      document.getElementById("secTitle").textContent = state.cat;
      document.getElementById("secCount").textContent = list.length + " кино";
      document.getElementById("movieGrid").innerHTML = list.map(m => \`
        <div onclick="onMovieClick(\${m.id})">
          <div class="poster">
            \${m.isNew ? '<span class="tag-new">ШИНЭ</span>' : ''}
            <div class="poster-title">\${m.title}</div>
          </div>
          <div class="card-title">\${m.title}</div>
          <div class="meta">\${m.dur}</div>
        </div>
      \`).join("");
    }

    function onMovieClick(id) {
      state.selectedMovieId = id;
      const m = MOVIES.find(x => x.id === id);
      if (!m) return;
      const ok = state.vipActive || state.unlockedIds.includes(id);
      if (ok && m.embedUrl) {
        switchTab("pay");
        document.getElementById("nowPlaying").textContent = "Тоглож буй: " + m.title;
        document.getElementById("playerFrame").src = m.embedUrl;
        document.getElementById("openExt").href = m.embedUrl;
        document.getElementById("playerBox").style.display = "block";
        return;
      }
      openPay("single", id);
    }

    function creds() {
      return {
        phone: document.getElementById("phone").value.trim(),
        pin: document.getElementById("pin").value.trim()
      };
    }

    function updateMe(status) {
      const { phone } = creds();
      document.getElementById("mePhone").textContent = phone || "Утас оруулаагүй";
      document.getElementById("meStatus").textContent = "Төлөв: " + status;
    }

    async function sendReceipt() {
      const { phone, pin } = creds();
      const note = document.getElementById("note").value.trim();
      const m = MOVIES.find(x => x.id === state.selectedMovieId) || MOVIES[0];
      const res = await fetch("/api/receipt", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ phone, pin, plan: state.plan, movieId: m.id, note })
      });
      const data = await res.json();
      updateMe(data.status || "pending");
      document.getElementById("out").textContent = JSON.stringify(data, null, 2);
    }

    async function syncStatus() {
      const { phone, pin } = creds();
      const res = await fetch("/api/status?phone=" + encodeURIComponent(phone) + "&pin=" + encodeURIComponent(pin));
      const data = await res.json();
      if (data.ok) {
        state.vipActive = Boolean(data.vipActive);
        state.unlockedIds = Array.isArray(data.unlockedIds) ? data.unlockedIds : [];
      }
      updateMe(data.status || "unpaid");
      document.getElementById("out").textContent = JSON.stringify(data, null, 2);
    }

    renderChips();
    render();
  </script>
</body>
</html>`;

    return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
  }
};
