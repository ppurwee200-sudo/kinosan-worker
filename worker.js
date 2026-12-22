const BASE_MOVIES = [
  { id: 20, title: "Хожимдсон харуусал", cat: "Драма", dur: "1ц 45м", embedUrl: "https://streamable.com/e/yzivp1", price: 4400 },
  { id: 6, title: "Болор шаахай", cat: "Драма", dur: "1ц 6м", embedUrl: "", price: 4400 },
  { id: 7, title: "Бөгж", cat: "Драма", dur: "58 мин", embedUrl: "", price: 4400 },
  { id: 8, title: "Чадварлаг ажилтнаа алдсан нь", cat: "Драма", dur: "48 мин", embedUrl: "", price: 4400 },
  { id: 9, title: "Чадварлаг бүсгүй", cat: "Драма", dur: "42 мин", embedUrl: "", price: 4400 }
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
  dur: `${75 + (idx % 55)} мин`,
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
      if (!phone || !pin) {
        return json({ ok: false, error: "Утас болон PIN оруулна уу" }, 400);
      }
      const key = `user:${phone}:${pin}`;
      const raw = env.KINOSAN_KV ? await env.KINOSAN_KV.get(key) : null;
      const record = raw
        ? JSON.parse(raw)
        : { phone, pin, status: "unpaid", vipActive: false, unlockedIds: [] };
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

      if (!phone || !pin) {
        return json({ ok: false, error: "Утас болон PIN шаардлагатай" }, 400);
      }

      const key = `user:${phone}:${pin}`;
      const raw = env.KINOSAN_KV ? await env.KINOSAN_KV.get(key) : null;
      const prev = raw ? JSON.parse(raw) : {};

      const record = {
        phone,
        pin,
        plan,
        movieId: movie.id,
        movieTitle: movie.title,
        note,
        status: prev.vipActive || (Array.isArray(prev.unlockedIds) && prev.unlockedIds.includes(movie.id)) ? "approved" : "pending",
        vipActive: Boolean(prev.vipActive),
        unlockedIds: Array.isArray(prev.unlockedIds) ? prev.unlockedIds : [],
        updatedAt: new Date().toISOString()
      };

      if (env.KINOSAN_KV) {
        await env.KINOSAN_KV.put(key, JSON.stringify(record));
      }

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

      if (!phone || !pin) {
        return json({ ok: false, error: "Утас болон PIN шаардлагатай" }, 400);
      }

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

      if (env.KINOSAN_KV) {
        await env.KINOSAN_KV.put(key, JSON.stringify(record));
      }

      return json({ ok: true, status: "approved", record });
    }

    const html = `<!doctype html>
<html lang="mn">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Kinosan — 200 Кино сан</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background:#0f131a; color:#eef2f7; margin:0; padding:16px; }
    .wrap { max-width:680px; margin:0 auto; }
    .card { background:#181f2c; border:1px solid #293347; border-radius:12px; padding:14px; margin-bottom:12px; }
    .movie { display:flex; justify-content:space-between; align-items:center; gap:12px; padding:10px 0; border-bottom:1px solid #253044; }
    .movie:last-child { border-bottom:none; }
    .meta { color:#9fb0c8; font-size:13px; }
    button, input, select { width:100%; box-sizing:border-box; padding:11px 12px; border-radius:8px; border:1px solid #33415c; background:#101622; color:#fff; margin-top:8px; font-size:15px; }
    button { cursor:pointer; font-weight:600; border:none; }
    .btn-play { width:auto; margin-top:0; background:#16a34a; padding:9px 16px; }
    .btn-blue { background:#2563eb; }
    .btn-gray { background:#374151; }
    .btn-amber { background:#d97706; }
    pre { background:#0b0f17; padding:12px; border-radius:10px; overflow:auto; font-size:13px; border:1px solid #263248; }
    iframe { width:100%; height:260px; border:none; border-radius:10px; background:#000; }
    .list-box { max-height:420px; overflow-y:auto; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="card">
      <div><strong>ХААН банк:</strong> ${BANK_INFO.account} (${BANK_INFO.holder})</div>
      <div class="meta" style="margin-top:4px;">VIP багц (200 кино): 9,900₮ | Нэг кино: 4,400₮</div>
    </div>

    <div class="card">
      <h3 style="margin:0 0 6px;">Кинонууд (<span id="movieCount">200</span>)</h3>
      <input id="search" placeholder="Кино нэрээр хайх..." oninput="renderMovies()" />
      <div id="movies" class="list-box"></div>
    </div>

    <div id="playerWrap" class="card" style="display:none;">
      <div id="nowPlaying" style="font-weight:700; margin-bottom:8px;"></div>
      <iframe id="playerFrame" allow="autoplay; fullscreen" allowfullscreen></iframe>
      <div style="margin-top:8px;"><a id="openExternal" href="#" target="_blank" rel="noopener" style="color:#60a5fa;">Шинэ цонхоор нээх</a></div>
    </div>

    <div class="card">
      <h3 style="margin:0 0 6px;">Төлбөр шалгах / Баримт илгээх</h3>
      <input id="phone" placeholder="Утасны дугаар (жнь: 66910065)" />
      <input id="pin" placeholder="PIN код (жнь: 2004)" />
      <select id="plan">
        <option value="single">Нэг кино — 4,400₮</option>
        <option value="vip">VIP багц — 9,900₮</option>
      </select>
      <input id="note" placeholder="Гүйлгээний тэмдэглэл" />
      <button class="btn-blue" onclick="sendReceipt()">Баримт илгээх</button>
      <button class="btn-gray" onclick="syncStatus()">Төлөв шалгах</button>
      <pre id="out">Бэлэн.</pre>
    </div>

    <div class="card">
      <h3 style="margin:0 0 6px;">Админ баталгаажуулалт</h3>
      <input id="adminKey" type="password" placeholder="ADMIN_KEY (Purwee0304)" />
      <button class="btn-amber" onclick="approveUser()">Сонгосон утас/PIN-ийг батлах</button>
    </div>
  </div>

  <script>
    const MOVIES_DATA = ${JSON.stringify(MOVIES)};
    const state = { selectedMovieId: 20, vipActive: false, unlockedIds: [] };

    function renderMovies() {
      const q = (document.getElementById("search").value || "").trim().toLowerCase();
      const filtered = q
        ? MOVIES_DATA.filter(m => m.title.toLowerCase().includes(q))
        : MOVIES_DATA;
      document.getElementById("movieCount").textContent = filtered.length;
      const box = document.getElementById("movies");
      box.innerHTML = filtered.map(m => \`
        <div class="movie">
          <div>
            <div><strong>\${m.title}</strong> \${m.embedUrl ? '<span class="meta">• Бэлэн</span>' : ''}</div>
            <div class="meta">\${m.cat} • \${m.dur}</div>
          </div>
          <button class="btn-play" onclick="playMovie(\${m.id})">Play</button>
        </div>
      \`).join("");
    }

    function readInputs() {
      state.phone = document.getElementById("phone").value.trim();
      state.pin = document.getElementById("pin").value.trim();
    }

    async function syncStatus() {
      readInputs();
      if (!state.phone || !state.pin) {
        document.getElementById("out").textContent = "Утас болон PIN оруулна уу.";
        return;
      }
      try {
        const res = await fetch("/api/status?phone=" + encodeURIComponent(state.phone) + "&pin=" + encodeURIComponent(state.pin));
        const data = await res.json();
        if (data.ok) {
          state.vipActive = Boolean(data.vipActive);
          state.unlockedIds = Array.isArray(data.unlockedIds) ? data.unlockedIds : [];
        }
        document.getElementById("out").textContent = JSON.stringify(data, null, 2);
      } catch (err) {
        document.getElementById("out").textContent = "Сүлжээний алдаа: " + err.message;
      }
    }

    async function sendReceipt() {
      readInputs();
      const plan = document.getElementById("plan").value;
      const note = document.getElementById("note").value.trim();
      const movie = MOVIES_DATA.find(x => x.id === state.selectedMovieId) || MOVIES_DATA[0];
      const res = await fetch("/api/receipt", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ phone: state.phone, pin: state.pin, plan, movieId: movie.id, movieTitle: movie.title, note })
      });
      const data = await res.json();
      document.getElementById("out").textContent = JSON.stringify(data, null, 2);
    }

    async function approveUser() {
      readInputs();
      const adminKey = document.getElementById("adminKey").value.trim();
      const plan = document.getElementById("plan").value;
      const res = await fetch("/api/approve", {
        method: "POST",
        headers: { "content-type": "application/json", "x-admin-key": adminKey },
        body: JSON.stringify({ phone: state.phone, pin: state.pin, plan, movieId: state.selectedMovieId, adminKey })
      });
      const data = await res.json();
      if (data.ok && data.record) {
        state.vipActive = Boolean(data.record.vipActive);
        state.unlockedIds = Array.isArray(data.record.unlockedIds) ? data.record.unlockedIds : [];
      }
      document.getElementById("out").textContent = JSON.stringify(data, null, 2);
    }

    function playMovie(movieId) {
      state.selectedMovieId = movieId;
      const movie = MOVIES_DATA.find(x => x.id === movieId);
      if (!movie) return;
      const ok = state.vipActive || state.unlockedIds.includes(movieId);
      if (!ok) {
        document.getElementById("out").textContent = "«" + movie.title + "» үзэхийн тулд эхлээд төлбөрөө баталгаажуулна уу.";
        return;
      }
      if (!movie.embedUrl) {
        document.getElementById("out").textContent = "«" + movie.title + "» киноны линк хараахан ороогүй байна.";
        return;
      }
      document.getElementById("nowPlaying").textContent = "Тоглож буй: " + movie.title;
      document.getElementById("playerFrame").src = movie.embedUrl;
      document.getElementById("openExternal").href = movie.embedUrl;
      document.getElementById("playerWrap").style.display = "block";
    }

    renderMovies();
  </script>
</body>
</html>`;

    return new Response(html, {
      headers: { "content-type": "text/html; charset=utf-8" }
    });
  }
};
