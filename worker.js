const MOVIES = [
  {
    id: 20,
    title: "Хожимдсон харуусал",
    cat: "Драма",
    dur: "1ц 45м",
    embedUrl: "https://streamable.com/e/yzivp1",
    price: 4400
  },
  { id: 6, title: "Болор шаахай", cat: "Драма", dur: "1ц 6м", embedUrl: "", price: 4400 },
  { id: 7, title: "Бөгж", cat: "Драма", dur: "58 мин", embedUrl: "", price: 4400 },
  { id: 8, title: "Чадварлаг ажилтнаа алдсан нь", cat: "Драма", dur: "48 мин", embedUrl: "", price: 4400 },
  { id: 9, title: "Чадварлаг бүсгүй", cat: "Драма", dur: "42 мин", embedUrl: "", price: 4400 }
];

const BANK_INFO = {
  bank: "ХААН банк",
  account: "5314473318",
  holder: "П.Бат-Эрдэнэ",
  vipPrice: 9900,
  singlePrice: 4400
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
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
      return json({ ok: true, movies: MOVIES, bank: BANK_INFO });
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
        : { status: "unpaid", vipActive: false, unlockedIds: [] };
      return json({ ok: true, ...record, record });
    }

    if (url.pathname === "/api/receipt" && request.method === "POST") {
      const contentType = request.headers.get("content-type") || "";
      let phone = "";
      let pin = "";
      let plan = "single";
      let movieId = 20;
      let movieTitle = "Хожимдсон харуусал";
      let note = "";

      if (contentType.includes("multipart/form-data")) {
        const form = await request.formData();
        phone = String(form.get("phone") || "").trim();
        pin = String(form.get("pin") || "").trim();
        plan = String(form.get("plan") || "single").trim();
        movieId = Number(form.get("movieId") || 20);
        movieTitle = String(form.get("movieTitle") || "Хожимдсон харуусал").trim();
        note = String(form.get("note") || "").trim();
      } else {
        const body = await request.json().catch(() => ({}));
        phone = String(body.phone || "").trim();
        pin = String(body.pin || "").trim();
        plan = String(body.plan || "single").trim();
        movieId = Number(body.movieId || 20);
        movieTitle = String(body.movieTitle || "Хожимдсон харуусал").trim();
        note = String(body.note || "").trim();
      }

      if (!phone || !pin) {
        return json({ ok: false, error: "Утас болон PIN шаардлагатай" }, 400);
      }

      const key = `user:${phone}:${pin}`;
      const existingRaw = env.KINOSAN_KV ? await env.KINOSAN_KV.get(key) : null;
      const existing = existingRaw
        ? JSON.parse(existingRaw)
        : { status: "unpaid", vipActive: false, unlockedIds: [] };

      const record = {
        phone,
        pin,
        plan,
        movieId,
        movieTitle,
        note,
        status: "pending",
        vipActive: Boolean(existing.vipActive),
        unlockedIds: Array.isArray(existing.unlockedIds) ? existing.unlockedIds : [],
        updatedAt: new Date().toISOString()
      };

      if (env.KINOSAN_KV) {
        await env.KINOSAN_KV.put(key, JSON.stringify(record));
      }

      const planLabel = plan === "vip" ? "VIP багц (9,900₮)" : "Нэг кино (4,400₮)";
      await notifyTelegram(
        env,
        `Шинэ төлбөрийн баримт\nКино: ${movieTitle} (#${movieId})\nБагц: ${planLabel}\nУтас: ${phone}\nPIN: ${pin}\nТэмдэглэл: ${note || "-"}\nТөлөв: Хүлээгдэж буй`
      );

      return json({ ok: true, status: "pending", record });
    }

    if (url.pathname === "/api/approve" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      if (!env.ADMIN_KEY || body.adminKey !== env.ADMIN_KEY) {
        return json({ ok: false, error: "Admin key буруу" }, 401);
      }
      const phone = String(body.phone || "").trim();
      const pin = String(body.pin || "").trim();
      const key = `user:${phone}:${pin}`;
      const raw = env.KINOSAN_KV ? await env.KINOSAN_KV.get(key) : null;
      if (!raw) {
        return json({ ok: false, error: "Хэрэглэгч олдсонгүй" }, 404);
      }
      const record = JSON.parse(raw);
      const isVip = body.vip === true || body.plan === "vip";
      const ids = Array.isArray(body.unlockedIds) ? body.unlockedIds : [20];
      record.status = "paid";
      record.vipActive = isVip ? true : Boolean(record.vipActive);
      record.unlockedIds = Array.from(new Set([...(record.unlockedIds || []), ...ids]));
      record.updatedAt = new Date().toISOString();

      if (env.KINOSAN_KV) {
        await env.KINOSAN_KV.put(key, JSON.stringify(record));
      }
      return json({ ok: true, record });
    }

    const html = `<!doctype html>
<html lang="mn">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Кино Сан</title>
  <style>
    body{font-family:system-ui,sans-serif;background:#0f1115;color:#f3f4f6;margin:0;padding:16px}
    .card{max-width:720px;margin:0 auto;background:#181b22;border:1px solid #2a2f3a;border-radius:14px;padding:18px}
    h1{margin:0 0 8px;font-size:22px}
    h3{margin:16px 0 8px;font-size:16px}
    .bank{background:#11141a;border-radius:10px;padding:12px;margin:12px 0;line-height:1.6}
    .movie{display:flex;justify-content:space-between;align-items:center;gap:8px;background:#11141a;border:1px solid #2a2f3a;border-radius:10px;padding:10px;margin:8px 0}
    .movie button{width:auto;padding:8px 14px;margin:0;background:#16a34a}
    input,select,button{width:100%;padding:10px;margin:6px 0;border-radius:8px;border:1px solid #374151;background:#0f1115;color:#fff;box-sizing:border-box}
    button{background:#2563eb;border:none;font-weight:600;cursor:pointer}
    iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:10px;margin-top:12px}
    .msg{margin-top:10px;padding:10px;border-radius:8px;background:#1f2937;white-space:pre-line}
  </style>
</head>
<body>
  <div class="card">
    <h1>Кино Сан</h1>
    <div class="bank">
      <strong>${BANK_INFO.bank}:</strong> ${BANK_INFO.account} (${BANK_INFO.holder})<br/>
      <strong>VIP багц:</strong> ${BANK_INFO.vipPrice.toLocaleString()}₮ &nbsp;|&nbsp; <strong>Нэг кино:</strong> ${BANK_INFO.singlePrice.toLocaleString()}₮
    </div>

    <div id="playerWrap" style="display:none;margin-top:12px;">
      <div id="nowPlaying" style="font-weight:600;margin-bottom:6px;"></div>
      <iframe id="playerFrame" src="" allowfullscreen></iframe>
    </div>

    <h3>Кинонууд</h3>
    <div id="movieList"></div>

    <h3>Төлбөр шалгах / Баримт илгээх</h3>
    <input id="phone" placeholder="Утасны дугаар" />
    <input id="pin" placeholder="PIN код" />
    <select id="plan">
      <option value="single">Нэг кино — 4,400₮</option>
      <option value="vip">VIP багц — 9,900₮</option>
    </select>
    <input id="note" placeholder="Гүйлгээний утга / нэр" />
    <button onclick="sendReceipt()">Баримт илгээх</button>
    <button onclick="syncStatus()" style="background:#374151">Төлөв шалгах</button>
    <div id="out" class="msg">Бэлэн.</div>
  </div>

  <script>
    const MOVIES_DATA = ${JSON.stringify(MOVIES)};
    const state = { phone: "", pin: "", vipActive: false, unlockedIds: [], selectedMovieId: 20 };

    function renderMovies() {
      const box = document.getElementById("movieList");
      box.innerHTML = MOVIES_DATA.map(m =>
        '<div class="movie">' +
          '<div><strong>' + m.title + '</strong><br/><small>' + m.cat + ' • ' + m.dur + '</small></div>' +
          '<button onclick="playMovie(' + m.id + ')">Play</button>' +
        '</div>'
      ).join("");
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
        body: JSON.stringify({
          phone: state.phone,
          pin: state.pin,
          plan,
          movieId: movie.id,
          movieTitle: movie.title,
          note
        })
      });
      const data = await res.json();
      document.getElementById("out").textContent = JSON.stringify(data, null, 2);
    }

    function playMovie(movieId) {
      state.selectedMovieId = movieId;
      const movie = MOVIES_DATA.find(x => x.id === movieId);
      if (!movie) return;
      const ok = state.vipActive || state.unlockedIds.includes(movieId);
      if (!ok) {
        document.getElementById("out").textContent = "«" + movie.title + "» үзэхийн тулд төлбөрөө баталгаажуулна уу.";
        return;
      }
      if (!movie.embedUrl) {
        document.getElementById("out").textContent = "«" + movie.title + "» киноны линк хараахан ороогүй байна.";
        return;
      }
      document.getElementById("nowPlaying").textContent = "Тоглож буй: " + movie.title;
      document.getElementById("playerFrame").src = movie.embedUrl;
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
