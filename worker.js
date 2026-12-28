const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET,POST,OPTIONS",
  "access-control-allow-headers": "content-type,authorization,x-admin-key"
};

const POSTER_BASE = "https://raw.githubusercontent.com/ppurwee200-sudo/kinosan-worker/main/";
const QPAY_QR_URL = POSTER_BASE + encodeURIComponent("QPay - 2026-12-02T140604.207.png");
const NY_BG_URL = POSTER_BASE + "1798060635450.jpg";
const INTRO_VIDEO_URL = POSTER_BASE + "intro.mp4";
const WELCOME_VIDEO_URL = POSTER_BASE + "intro.mp4";
const GREETING_TEXT = "Тавтай морил! Таны авсан эрх бүр оюутны сургалтын төлбөр, шинэ киноны санд дэмжлэг болно. Баярлалаа.";

const PRIORITY_BOTTOM_TWO = ["image_b8c2eab8.jpg", "image_dcbcc28c.jpg"];
const NEW_MOVIE_FILES = [];

const POSTERS = [
  "image_1450d072.jpg","image_1be9ece1.jpg","image_1e284183.jpg","image_26ec55a2.jpg",
  "image_2adf17d9.jpg","image_2b594b8c.jpg","image_3d8989ac.jpg","image_4b58351e.jpg",
  "image_5272527c.jpg","image_5571f1f1.jpg","image_572b9819.jpg","image_5732694.jpg",
  "image_59970e53.jpg","image_5f3678d0.jpg","image_6228a235.jpg","image_62b59695.jpg",
  "image_69d5c9ed.jpg","image_6c16a549.jpg","image_6e52c21f.jpg","image_71b9fbe3.jpg",
  "image_7319200.jpg","image_79630a1e.jpg","image_7a56938b.jpg","image_7b84c5fd.jpg",
  "image_7be0a63.jpg","image_7bfcdbae.jpg","image_828ecfdc.jpg","image_839e61ab.jpg",
  "image_85f3f272.jpg","image_87bf37b8.jpg","image_8babe4ee.jpg","image_8c015b3d.jpg",
  "image_91ada08a.jpg","image_938e4869.jpg","image_94d981b.jpg","image_954e1950.jpg",
  "image_992fe559.jpg","image_9e0df169.jpg","image_a6d8f2ef.jpg","image_a823cc97.jpg",
  "image_aa63f810.jpg","image_aac74e16.jpg","image_abf9e0a9.jpg","image_ae03a4bf.jpg",
  "image_b11824ee.jpg","image_bfe41385.jpg","image_c0b98e73.jpg","image_c13f748a.jpg",
  "image_c152f8d3.jpg","image_c364a07d.jpg","image_c3d9815d.jpg","image_cdd05852.jpg",
  "image_d1f34469.jpg","image_ddc2cd7d.jpg","image_e2ceff59.jpg","image_e732fac0.jpg",
  "image_e9e7d9c0.jpg","image_ecdbe6c6.jpg","image_ef610f4e.jpg","image_f6f3e821.jpg",
  "image_fd68e64.jpg","image_fefa7dfa.jpg","image_ff74aa5a.jpg"
];

const GENRES = [
  { name: "Хайр дурлал", count: "300 кино", img: POSTER_BASE + POSTERS[1] },
  { name: "Гэр бүл", count: "427 кино", img: POSTER_BASE + POSTERS[0] },
  { name: "Гэрлэлт", count: "241 кино", img: POSTER_BASE + POSTERS[3] },
  { name: "Тэрбумтан", count: "207 кино", img: POSTER_BASE + POSTERS[5] },
  { name: "Адал явдал", count: "209 кино", img: POSTER_BASE + POSTERS[2] },
  { name: "Мафи, гэмт хэрэг", count: "111 кино", img: POSTER_BASE + POSTERS[7] }
];

const PLANS = [
  { id: "single", label: "Дан кино", days: 0, price: "4,400₮", desc: "Сонгосон 1 киног нээх" },
  { id: "1m", label: "1 сарын эрх", days: 30, price: "9,900₮", desc: "Бүх кино болон шинээр орох кинонууд" },
  { id: "2m", label: "2 сарын эрх", days: 60, price: "15,000₮", desc: "Бүх кино болон шинээр орох кинонууд" },
  { id: "6m", label: "6 сарын эрх", days: 180, price: "35,000₮", desc: "Бүх кино болон шинээр орох кинонууд" },
  { id: "1y", label: "1 жил", days: 365, price: "65,000₮", desc: "Бүх кино болон шинээр орох кинонууд" }
];

const LEGACY_MOVIES = [
  { id: 1, title: "Шидэт мэлхий унасан хүү", year: "2026", duration: "1ц 25м", genre: "Гэр бүл", audio: "Монгол дуу", views: "5.8K", price: "4,400₮", poster: POSTER_BASE + POSTERS[0], video: "" },
  { id: 6, title: "Болор шаахай", year: "2025", duration: "1ц 32м", genre: "Хайр дурлал", audio: "Монгол дуу", views: "4.9K", price: "4,400₮", poster: POSTER_BASE + POSTERS[1], video: "" },
  { id: 20, title: "Шинэ кино #20", year: "2026", duration: "1ц 40м", genre: "Адал явдал", audio: "Хадмал", views: "3.2K", price: "4,400₮", poster: POSTER_BASE + POSTERS[2], video: "" },
  { id: 21, title: "Хожимдсон харуусал", year: "2026", duration: "1ц 38м", genre: "Гэр бүл", audio: "Монгол дуу", views: "5.7K", price: "4,400₮", poster: POSTER_BASE + POSTERS[3], video: "https://streamable.com/yzivp1" },
  { id: 22, title: "Нэг зүсэм мах", year: "2026", duration: "1ц 28м", genre: "Гэмт хэрэг", audio: "Монгол дуу", views: "4.1K", price: "4,400₮", poster: POSTER_BASE + POSTERS[4], video: "https://streamable.com/7zmgf2" },
  { id: 23, title: "Шуналын хариу", year: "2026", duration: "1ц 35м", genre: "Тэрбумтан", audio: "Хадмал", views: "3.8K", price: "4,400₮", poster: POSTER_BASE + POSTERS[5], video: "https://streamable.com/mfy9ro" },
  { id: 24, title: "Анхны хайраа хүлээсэн арван жил", year: "2026", duration: "1ц 44м", genre: "Хайр дурлал", audio: "Монгол дуу", views: "6.1K", price: "4,400₮", poster: POSTER_BASE + POSTERS[6], video: "https://streamable.com/8uyaut" },
  { id: 25, title: "Бохир мөнгө", year: "2026", duration: "1ц 31м", genre: "Мафи, гэмт хэрэг", audio: "Монгол дуу", views: "4.4K", price: "4,400₮", poster: POSTER_BASE + POSTERS[7], video: "https://streamable.com/2wghpx" },
  { id: 26, title: "Хойд ээж", year: "2026", duration: "1ц 27м", genre: "Гэр бүл", audio: "Хадмал", views: "2.9K", price: "4,400₮", poster: POSTER_BASE + POSTERS[8], video: "https://streamable.com/5ik1o6" },
  { id: 27, title: "Миний ээж", year: "2026", duration: "1ц 36м", genre: "Гэр бүл", audio: "Монгол дуу", views: "5.2K", price: "4,400₮", poster: POSTER_BASE + POSTERS[9], video: "https://streamable.com/kamchb" }
];

const NEW_MOVIES = POSTERS.map((file, i) => ({
  id: 101 + i,
  title: "Шинэ кино #" + (i + 1),
  year: "2026",
  duration: "1ц 35м",
  genre: GENRES[i % GENRES.length].name,
  audio: i % 3 === 0 ? "Хадмал" : "Монгол дуу",
  views: (1.2 + (i % 45) * 0.1).toFixed(1) + "K",
  price: "4,400₮",
  poster: POSTER_BASE + file,
  video: ""
}));

function fileNameFromPoster(url) {
  const clean = String(url || "").split("?")[0];
  return decodeURIComponent(clean.split("/").pop() || "");
}

function makeCustomMovie(file, idx) {
  const cleanFile = String(file || "").trim();
  return {
    id: 9000 + idx,
    title: "Онцгой кино #" + (idx + 1),
    year: "2026",
    duration: "1ц 35м",
    genre: GENRES[idx % GENRES.length].name,
    audio: "Монгол дуу",
    views: "9.9K",
    price: "4,400₮",
    poster: POSTER_BASE + encodeURIComponent(cleanFile),
    video: ""
  };
}

function orderMoviesWithPriority(extraNewFiles = []) {
  const baseList = [...NEW_MOVIES, ...LEGACY_MOVIES];
  const byFile = new Map();
  for (const m of baseList) {
    const fn = fileNameFromPoster(m.poster);
    if (fn && !byFile.has(fn)) byFile.set(fn, m);
  }

  const ordered = [];
  const usedIds = new Set();
  const pushMovie = (m) => {
    if (!m || usedIds.has(m.id)) return;
    usedIds.add(m.id);
    ordered.push(m);
  };

  // 1. Доод талын 2 зураг хамгийн эхэнд
  PRIORITY_BOTTOM_TWO.forEach((fn, idx) => {
    pushMovie(byFile.get(fn) || makeCustomMovie(fn, idx));
  });

  // 2. Шинэ кинонууд (код + KV)
  const allNew = [...NEW_MOVIE_FILES, ...(Array.isArray(extraNewFiles) ? extraNewFiles : [])];
  allNew.forEach((fn, idx) => {
    const clean = String(fn || "").trim();
    if (!clean) return;
    pushMovie(byFile.get(clean) || makeCustomMovie(clean, 100 + idx));
  });

  // 3. Үлдсэн хуучин кинонууд
  for (const m of baseList) pushMovie(m);

  return ordered;
}

const MOVIES = orderMoviesWithPriority();

const cleanPhone = (p) => String(p || "").replace(/\D/g, "");
const userKey = (p) => "user:" + cleanPhone(p);
const pendingKey = (p) => "pending:" + cleanPhone(p);
const sessionKey = (t) => "session:" + String(t || "").trim();

function makeMemberId() {
  return String(Math.floor(10000000 + Math.random() * 90000000));
}

function defaultRecord(phone) {
  return {
    phone: cleanPhone(phone),
    pin: "",
    memberId: makeMemberId(),
    createdAt: new Date().toISOString().slice(0, 10).replace(/-/g, "."),
    status: "unpaid",
    vipActive: false,
    expiresAt: "",
    unlockedIds: [],
    savedIds: [],
    payments: []
  };
}

function sanitizeRecord(r) {
  const now = Date.now();
  const expTs = r.expiresAt ? Date.parse(r.expiresAt) : 0;
  const activePass = Boolean(r.vipActive && (!expTs || expTs > now));
  const unlockedIds = Array.isArray(r.unlockedIds) ? r.unlockedIds : [];
  const status = activePass ? "active" : (unlockedIds.length > 0 ? "single" : (r.status === "pending" ? "pending" : "unpaid"));
  return {
    phone: r.phone,
    memberId: r.memberId,
    createdAt: r.createdAt || "",
    status,
    vipActive: activePass,
    expiresAt: r.expiresAt || "",
    unlockedIds,
    savedIds: Array.isArray(r.savedIds) ? r.savedIds : [],
    payments: Array.isArray(r.payments) ? r.payments : []
  };
}

function jsonRes(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
}

function getBearerToken(request) {
  const h = request.headers.get("authorization") || "";
  return h.toLowerCase().startsWith("bearer ") ? h.slice(7).trim() : "";
}

async function getSessionUser(request, env) {
  const db = env.KINOSAN_DB;
  const token = getBearerToken(request);
  if (!token || !db) return null;
  const sess = await db.get(sessionKey(token), "json");
  if (!sess || !sess.phone) return null;
  const phone = cleanPhone(sess.phone);
  const rec = await db.get(userKey(phone), "json");
  if (!rec) return null;
  return { token, phone, rec };
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: JSON_HEADERS });
    }

    const url = new URL(request.url);
    const db = env.KINOSAN_DB;

    if (url.pathname === "/api/movies") {
      const storedNew = db ? ((await db.get("movies:new_files", "json")) || []) : [];
      const movies = orderMoviesWithPriority(storedNew);
      return jsonRes({ ok: true, movies, plans: PLANS });
    }

    if (url.pathname === "/api/movies/add" && request.method === "POST") {
      const adminKey = request.headers.get("x-admin-key") || "";
      const body = await request.json().catch(() => ({}));
      const keyCheck = adminKey || body.adminKey || "";
      if (!env.ADMIN_KEY || keyCheck !== env.ADMIN_KEY) {
        return jsonRes({ ok: false, error: "unauthorized" }, 401);
      }
      if (!db) return jsonRes({ ok: false, error: "KINOSAN_DB холболт олдсонгүй." }, 500);

      const incoming = Array.isArray(body.files) ? body.files : [];
      const current = (await db.get("movies:new_files", "json")) || [];
      const merged = Array.from(new Set([...incoming, ...current].map((x) => String(x || "").trim()).filter(Boolean)));
      await db.put("movies:new_files", JSON.stringify(merged));
      return jsonRes({ ok: true, movies: orderMoviesWithPriority(merged) });
    }

    if (url.pathname === "/api/auth" && request.method === "POST") {
      const body = await request.json().catch(() => ({}));
      const mode = body.mode === "register" ? "register" : "login";
      const phone = cleanPhone(body.phone);
      const pin = String(body.pin || "").trim();

      if (phone.length < 8 || pin.length < 4) {
        return jsonRes({ ok: false, error: "8 оронтой утасны дугаар болон 4+ оронтой PIN оруулна уу." }, 400);
      }
      if (!db) {
        return jsonRes({ ok: false, error: "KINOSAN_DB холболт олдсонгүй." }, 500);
      }

      const key = userKey(phone);
      const existing = await db.get(key, "json");

      if (mode === "register") {
        if (existing && existing.pin) {
          return jsonRes({ ok: false, error: "Энэ дугаар бүртгэлтэй байна. Нэвтрэх табаар орно уу." }, 409);
        }
        const rec = Object.assign(defaultRecord(phone), existing || {}, {
          phone,
          pin,
          memberId: existing && existing.memberId ? existing.memberId : makeMemberId()
        });
        await db.put(key, JSON.stringify(rec));

        const token = crypto.randomUUID();
        await db.put(sessionKey(token), JSON.stringify({ phone }), { expirationTtl: 60 * 60 * 24 * 30 });
        return jsonRes({ ok: true, token, record: sanitizeRecord(rec) });
      }

      if (!existing || !existing.pin || existing.pin !== pin) {
        return jsonRes({ ok: false, error: "Дугаар эсвэл PIN буруу байна. Шинэ бол Бүртгүүлэх дарна уу." }, 401);
      }

      const token = crypto.randomUUID();
      await db.put(sessionKey(token), JSON.stringify({ phone }), { expirationTtl: 60 * 60 * 24 * 30 });
      return jsonRes({ ok: true, token, record: sanitizeRecord(existing) });
    }

    if (url.pathname === "/api/change-pin" && request.method === "POST") {
      const auth = await getSessionUser(request, env);
      if (!auth) return jsonRes({ ok: false, error: "Нэвтэрнэ үү." }, 401);

      const body = await request.json().catch(() => ({}));
      const oldPin = String(body.oldPin || "").trim();
      const newPin = String(body.newPin || "").trim();
      if (newPin.length < 4) return jsonRes({ ok: false, error: "Шинэ PIN 4+ оронтой байна." }, 400);
      if (auth.rec.pin !== oldPin) return jsonRes({ ok: false, error: "Хуучин PIN буруу байна." }, 401);

      auth.rec.pin = newPin;
      await db.put(userKey(auth.phone), JSON.stringify(auth.rec));
      return jsonRes({ ok: true, message: "PIN амжилттай солигдлоо." });
    }

    if (url.pathname === "/api/saved" && request.method === "POST") {
      const auth = await getSessionUser(request, env);
      if (!auth) return jsonRes({ ok: false, error: "Нэвтэрнэ үү." }, 401);

      const body = await request.json().catch(() => ({}));
      const movieId = Number(body.movieId || 0);
      if (!movieId) return jsonRes({ ok: false, error: "Киноны ID буруу." }, 400);

      const current = Array.isArray(auth.rec.savedIds) ? auth.rec.savedIds : [];
      const idx = current.indexOf(movieId);
      if (idx === -1) current.push(movieId);
      else current.splice(idx, 1);

      auth.rec.savedIds = current;
      await db.put(userKey(auth.phone), JSON.stringify(auth.rec));
      return jsonRes({ ok: true, savedIds: current, record: sanitizeRecord(auth.rec) });
    }

    if (url.pathname === "/api/status") {
      const auth = await getSessionUser(request, env);
      if (!auth) {
        return jsonRes({ ok: true, authenticated: false, status: "unpaid", record: null });
      }
      const san = sanitizeRecord(auth.rec);
      return jsonRes({
        ok: true,
        authenticated: true,
        status: san.status,
        record: san
      });
    }

    if (url.pathname === "/api/logout" && request.method === "POST") {
      const token = getBearerToken(request);
      if (token && db) await db.delete(sessionKey(token));
      return jsonRes({ ok: true });
    }

    if (url.pathname === "/api/receipt" && request.method === "POST") {
      const auth = await getSessionUser(request, env);
      if (!auth) return jsonRes({ ok: false, error: "Эхлээд нэвтэрнэ үү." }, 401);
      if (!db) return jsonRes({ ok: false, error: "KINOSAN_DB холболт олдсонгүй." }, 500);

      const body = await request.json().catch(() => ({}));
      const movieId = Number(body.movieId || 0);
      const plan = String(body.plan || "single");
      const movie = MOVIES.find((m) => m.id === movieId);
      const updatedAt = new Date().toISOString();
      const pendingMovieTitle = movie ? movie.title : String(body.movieTitle || "");
      const note = String(body.note || "").slice(0, 200);

      const next = Object.assign({}, auth.rec, {
        phone: auth.phone,
        status: auth.rec.vipActive ? "active" : "pending",
        pendingPlan: plan,
        pendingMovieId: movieId || auth.rec.pendingMovieId || 0,
        pendingMovieTitle,
        note,
        updatedAt
      });

      await db.put(userKey(auth.phone), JSON.stringify(next));
      await db.put(pendingKey(auth.phone), JSON.stringify({
        phone: auth.phone,
        memberId: next.memberId,
        plan,
        movieId,
        movieTitle: pendingMovieTitle,
        note,
        updatedAt
      }));

      const san = sanitizeRecord(next);
      return jsonRes({ ok: true, status: san.status, record: san });
    }

    if (url.pathname === "/api/pending") {
      const adminKey = request.headers.get("x-admin-key") || url.searchParams.get("adminKey") || "";
      if (!env.ADMIN_KEY || adminKey !== env.ADMIN_KEY) {
        return jsonRes({ ok: false, error: "unauthorized" }, 401);
      }
      if (!db) return jsonRes({ ok: true, items: [] });

      const list = await db.list({ prefix: "pending:" });
      const items = [];
      for (const k of list.keys) {
        const val = await db.get(k.name, "json");
        if (val) items.push(val);
      }
      items.sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
      return jsonRes({ ok: true, items });
    }

    if (url.pathname === "/api/users") {
      const adminKey = request.headers.get("x-admin-key") || url.searchParams.get("adminKey") || "";
      if (!env.ADMIN_KEY || adminKey !== env.ADMIN_KEY) {
        return jsonRes({ ok: false, error: "unauthorized" }, 401);
      }
      if (!db) return jsonRes({ ok: true, total: 0, vipCount: 0, singleCount: 0, users: [] });

      const users = [];
      let vipCount = 0;
      let singleCount = 0;
      let cursor = undefined;
      do {
        const page = await db.list({ prefix: "user:", cursor });
        for (const k of page.keys) {
          const val = await db.get(k.name, "json");
          if (val) {
            const san = sanitizeRecord(val);
            if (san.vipActive) vipCount++;
            else if (san.unlockedIds.length > 0) singleCount++;
            users.push(san);
          }
        }
        cursor = page.list_complete ? undefined : page.cursor;
      } while (cursor);

      users.sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
      return jsonRes({ ok: true, total: users.length, vipCount, singleCount, users });
    }

    if (url.pathname === "/api/approve" && request.method === "POST") {
      const adminKey = request.headers.get("x-admin-key") || "";
      const body = await request.json().catch(() => ({}));
      const keyCheck = adminKey || body.adminKey || "";
      if (!env.ADMIN_KEY || keyCheck !== env.ADMIN_KEY) {
        return jsonRes({ ok: false, error: "unauthorized" }, 401);
      }
      if (!db) return jsonRes({ ok: false, error: "KINOSAN_DB холболт олдсонгүй." }, 500);

      const phone = cleanPhone(body.phone || "");
      if (phone.length < 8) return jsonRes({ ok: false, error: "Зөв утасны дугаар оруулна уу." }, 400);

      const movieId = Number(body.movieId || 0);
      const planId = String(body.plan || "single");
      const planObj = PLANS.find((p) => p.id === planId) || PLANS[0];
      const isPass = planObj.days > 0 || body.vip === true;

      const key = userKey(phone);
      const prev = (await db.get(key, "json")) || defaultRecord(phone);
      const unlockedIds = Array.from(new Set([].concat(prev.unlockedIds || [], movieId ? [movieId] : [])));
      const movie = MOVIES.find((m) => m.id === movieId);

      const baseTs = prev.expiresAt && Date.parse(prev.expiresAt) > Date.now() ? Date.parse(prev.expiresAt) : Date.now();
      const nextExpiresAt = isPass ? new Date(baseTs + planObj.days * 86400000).toISOString() : (prev.expiresAt || "");
      const nextVipActive = Boolean(prev.vipActive || isPass);

      const next = Object.assign({}, prev, {
        phone,
        status: nextVipActive ? "active" : "single",
        vipActive: nextVipActive,
        expiresAt: nextExpiresAt,
        unlockedIds,
        payments: [{
          title: isPass ? (planObj.label + " (" + planObj.price + ")") : (movie ? movie.title + " (4,400₮)" : ("Кино #" + (movieId || ""))),
          date: new Date().toISOString().slice(0, 10)
        }].concat(prev.payments || []),
        updatedAt: new Date().toISOString()
      });

      await db.put(key, JSON.stringify(next));
      await db.delete(pendingKey(phone));
      const san = sanitizeRecord(next);
      return jsonRes({ ok: true, status: san.status, record: san });
    }

    if (url.pathname === "/" || url.pathname === "/me" || url.pathname === "/plans" || url.pathname === "/catalog" || url.pathname === "/admin") {
      const storedNew = db ? ((await db.get("movies:new_files", "json")) || []) : [];
      const orderedMovies = orderMoviesWithPriority(storedNew);
      return new Response(renderHtml(url.pathname, orderedMovies), {
        headers: { "content-type": "text/html; charset=utf-8" }
      });
    }

    return new Response("Not found", { status: 404 });
  }
};

function renderHtml(route, orderedMovies = MOVIES) {
  const safeRoute = JSON.stringify(route);
  const safeMovies = JSON.stringify(orderedMovies);
  const safeGenres = JSON.stringify(GENRES);
  const safePlans = JSON.stringify(PLANS);

  return "<!doctype html><html lang=\"mn\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">"
    + "<title>Оюутан</title>"
    + "<style>"
    + "*{box-sizing:border-box}"
    + "body{margin:0;background:linear-gradient(180deg,rgba(18,12,38,0.68) 0%,rgba(10,12,26,0.88) 100%),url(" + JSON.stringify(NY_BG_URL) + ") center/cover no-repeat scroll;min-height:100vh;color:#f4f4f5;font-family:system-ui,-apple-system,sans-serif;padding-bottom:96px;position:relative;overflow-x:hidden}"
    + "@keyframes nyMarquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}"
    + ".ticker{margin-top:10px;padding:10px 12px;border-radius:12px;background:rgba(15,12,32,0.78);border:1px solid rgba(251,191,36,0.38);font-size:12.5px;color:#fde68a;line-height:1.5;overflow:hidden;white-space:nowrap}"
    + ".ticker-inner{display:inline-flex;gap:48px;animation:nyMarquee 18s linear infinite}"
    + ".top{position:sticky;top:0;z-index:30;display:flex;gap:8px;align-items:center;padding:12px 14px;background:rgba(13,12,10,0.95);backdrop-filter:blur(10px);border-bottom:1px solid #26221b}"
    + ".brand{display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:800;font-size:18px;color:#fff;white-space:nowrap}"
    + ".mark{width:28px;height:28px;border-radius:999px;background:#f59e0b;color:#111;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900}"
    + ".search{flex:1;background:#191714;border:1px solid #2e2920;color:#fff;padding:10px 14px;border-radius:999px;outline:none;font-size:14px;min-width:0}"
    + ".wrap{max-width:780px;margin:0 auto;padding:14px}"
    + ".hero{position:relative;border-radius:18px;overflow:hidden;border:1px solid rgba(251,191,36,0.35);background:radial-gradient(circle at 50% 15%,rgba(251,191,36,0.28) 0%,rgba(88,28,135,0.52) 48%,rgba(11,15,30,0.96) 100%);padding:18px 16px 20px;text-align:center;box-shadow:0 18px 45px rgba(0,0,0,0.55)}"
    + ".hero-poster{width:100%;max-width:100%;aspect-ratio:16/9;margin:0 auto 14px;border-radius:14px;overflow:hidden;background:#181511;border:1px solid #f59e0b44;display:flex;flex-direction:column;justify-content:flex-end;position:relative;box-shadow:0 18px 40px rgba(0,0,0,0.65)}"
    + ".hero-poster video,.hero-poster img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}"
    + ".hero-title{font-size:21px;font-weight:800;line-height:1.25}"
    + ".hero-sub{font-size:12px;color:#d4d4d8;margin-top:4px}"
    + ".hero-actions{display:flex;justify-content:center;gap:10px;margin-top:14px;flex-wrap:wrap}"
    + ".btn-gold{background:#f59e0b;color:#111;border:0;padding:10px 16px;border-radius:12px;font-weight:800;font-size:13.5px;cursor:pointer}"
    + ".btn-dark{background:#23201b;color:#f4f4f5;border:1px solid #3a342a;padding:10px 14px;border-radius:12px;font-weight:700;font-size:13.5px;cursor:pointer}"
    + ".btn-sm{background:#28231b;color:#fbbf24;border:1px solid #57431b;padding:7px 11px;border-radius:9px;font-weight:700;font-size:12px;cursor:pointer;white-space:nowrap}"
    + ".banner{margin-top:14px;background:linear-gradient(90deg,rgba(127,29,29,0.55),rgba(120,53,15,0.55),rgba(15,23,42,0.92));border:1px solid rgba(251,191,36,0.45);border-radius:16px;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;gap:12px}"
    + ".pill{display:inline-block;background:#f59e0b;color:#111;font-size:11px;font-weight:800;padding:3px 8px;border-radius:6px;margin-bottom:6px}"
    + ".sec-head{display:flex;justify-content:space-between;align-items:center;margin:22px 0 10px}"
    + ".sec-title{font-size:18px;font-weight:800}"
    + ".sec-link{font-size:13px;color:#a1a1aa;cursor:pointer}"
    + ".chips{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}"
    + ".chip{background:#191714;border:1px solid #2e2920;color:#d4d4d8;padding:7px 13px;border-radius:999px;font-size:12.5px;font-weight:700;cursor:pointer}"
    + ".chip.active{background:#f59e0b;color:#111;border-color:#f59e0b}"
    + ".g-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}"
    + ".g-card{position:relative;overflow:hidden;border-radius:12px;border:1px solid #28231b;padding:16px 14px;cursor:pointer;min-height:96px;display:flex;flex-direction:column;justify-content:flex-end;background:#141210}"
    + ".g-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.42;display:block}"
    + ".g-card::after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(12,10,18,0.25) 0%,rgba(12,10,18,0.88) 100%)}"
    + ".g-name,.g-cnt{position:relative;z-index:2}"
    + ".g-name{font-size:15px;font-weight:800}"
    + ".g-cnt{font-size:12px;color:#d4d4d8;margin-top:2px}"
    + ".m-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}"
    + ".m-card{cursor:pointer}"
    + ".m-poster{aspect-ratio:2/3;border-radius:12px;overflow:hidden;border:1px solid #2b251c;background:#161411;position:relative;padding:8px;display:flex;align-items:flex-end}"
    + ".m-poster img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}"
    + ".m-badge{position:relative;z-index:2;background:rgba(15,14,12,0.85);color:#fbbf24;border:1px solid #f59e0b55;font-size:10px;font-weight:700;padding:2px 6px;border-radius:6px;margin-right:auto;align-self:flex-start}"
    + ".m-dur{position:relative;z-index:2;font-size:11px;color:#e4e4e7;background:rgba(0,0,0,0.65);padding:2px 6px;border-radius:6px}"
    + ".m-title{font-size:13px;font-weight:700;margin-top:6px;line-height:1.25}"
    + ".m-meta{font-size:11px;color:#a1a1aa;margin-top:2px}"
    + ".profile-card{background:linear-gradient(180deg,#2d1c3d 0%,#151310 55%);border:1px solid #352d20;border-radius:18px;padding:18px;margin-top:12px;text-align:center}"
    + ".avatar{width:76px;height:76px;border-radius:999px;margin:0 auto 10px;background:#f59e0b;color:#111;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900}"
    + ".stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}"
    + ".stats-3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}"
    + ".stat{background:#151310;border:1px solid #2b251c;border-radius:14px;padding:14px;cursor:pointer}"
    + ".stat-num{font-size:22px;font-weight:900;color:#fbbf24}"
    + ".menu-item{background:#151310;border:1px solid #2b251c;border-radius:14px;padding:14px 16px;margin-top:10px;display:flex;justify-content:space-between;align-items:center;cursor:pointer}"
    + ".plan-card{background:#151310;border:1px solid #352d20;border-radius:16px;padding:16px;margin-top:12px;display:flex;justify-content:space-between;align-items:center;gap:12px;cursor:pointer}"
    + ".plan-card.active{border-color:#f59e0b;background:linear-gradient(90deg,#2c1e07,#151310)}"
    + ".backdrop{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,0.78);display:flex;align-items:center;justify-content:center;padding:16px}"
    + ".modal{width:100%;max-width:460px;background:#171512;border:1px solid #352d20;border-radius:18px;padding:16px;position:relative;max-height:90vh;overflow:auto}"
    + ".close{position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:999px;border:0;background:#26231d;color:#fff;font-size:16px;cursor:pointer}"
    + ".m-head{display:flex;gap:12px;align-items:center}"
    + ".m-thumb{width:76px;aspect-ratio:2/3;border-radius:10px;overflow:hidden;background:#151310;border:1px solid #f59e0b44;flex-shrink:0}"
    + ".m-thumb img{width:100%;height:100%;object-fit:cover;display:block}"
    + ".modal-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}"
    + ".pay-tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}"
    + ".pay-tab{background:#191714;border:1px solid #352e23;color:#d4d4d8;padding:9px 10px;border-radius:10px;font-weight:800;font-size:13px;cursor:pointer}"
    + ".pay-tab.active{background:#f59e0b;color:#111;border-color:#f59e0b}"
    + ".bank-box{margin-top:10px;background:#11100d;border:1px solid #2d261b;border-radius:12px;padding:12px;font-size:12.5px;line-height:1.65}"
    + ".input,.select{width:100%;background:#12100d;border:1px solid #352e23;color:#fff;padding:10px 12px;border-radius:10px;margin-top:8px;font-size:13px}"
    + ".nav{position:fixed;bottom:10px;left:12px;right:12px;z-index:40;background:rgba(20,18,15,0.96);border:1px solid #2f291e;border-radius:22px;display:flex;justify-content:space-around;padding:9px 4px;backdrop-filter:blur(10px)}"
    + ".nav button{background:none;border:0;color:#a1a1aa;font-size:11.5px;font-weight:700;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 10px;border-radius:14px}"
    + ".nav button.active{color:#111;background:#f59e0b}"
    + ".box{background:#151310;border:1px solid #2b251c;border-radius:14px;padding:14px;margin-top:12px}"
    + ".req-item{border-top:1px solid #26221b;padding:10px 0;display:flex;justify-content:space-between;align-items:center;gap:8px}"
    + "</style></head><body>"
    + "<div class=\"top\"><div class=\"brand\" onclick=\"go('/')\"><span class=\"mark\">▶</span><span>Оюутан</span></div><input id=\"q\" class=\"search\" placeholder=\"Кино хайх...\" oninput=\"render()\"><button id=\"topAuthBtn\" class=\"btn-sm\" onclick=\"go('/me')\">Нэвтрэх</button></div>"
    + "<div class=\"wrap\" id=\"app\"></div>"
    + "<div id=\"modalRoot\"></div>"
    + "<div class=\"nav\">"
    + "<button id=\"n_home\" onclick=\"go('/')\"><span>⌂</span><span>Нүүр</span></button>"
    + "<button id=\"n_cat\" onclick=\"go('/catalog')\"><span>⊞</span><span>Бүх кино</span></button>"
    + "<button id=\"n_plans\" onclick=\"go('/plans')\"><span>★</span><span>Багц</span></button>"
    + "<button id=\"n_me\" onclick=\"go('/me')\"><span>☺</span><span>Миний</span></button>"
    + "</div>"
    + "<script>"
    + "localStorage.removeItem('ks_phone');localStorage.removeItem('ks_pin');"
    + "var currentRoute=" + safeRoute + ";"
    + "var movies=" + safeMovies + ";"
    + "var genres=" + safeGenres + ";"
    + "var plans=" + safePlans + ";"
    + "var QPAY_QR_URL=" + JSON.stringify(QPAY_QR_URL) + ";"
    + "var INTRO_VIDEO_URL=" + JSON.stringify(INTRO_VIDEO_URL) + ";"
    + "var WELCOME_VIDEO_URL=" + JSON.stringify(WELCOME_VIDEO_URL) + ";"
    + "var GREETING_TEXT=" + JSON.stringify(GREETING_TEXT) + ";"
    + "var selectedGenre='';var selectedAudio='Бүгд';"
    + "var authToken=localStorage.getItem('ks_token_v6')||'';"
    + "var phone=localStorage.getItem('ks_phone_v6')||'';"
    + "var authMode='login';var authMsg='';var pinMsg='';var openSection='';"
    + "var adminKey=sessionStorage.getItem('ks_admin_key')||'';"
    + "var pendingItems=[];"
    + "var userStats={total:0,vipCount:0,singleCount:0,users:[]};"
    + "var rec={memberId:'',createdAt:'',status:'unpaid',vipActive:false,expiresAt:'',unlockedIds:[],savedIds:[],payments:[]};"
    + "var modalMovie=null;var modalMode='movie';var payMethod='qpay';var playing=false;var selectedPlan='1m';var payMsg='';var showWelcome=false;"
    + "window.__heroIntroDone=window.__heroIntroDone||false;"
    + "var heroSoundUnlocked=false;"
    + "function esc(s){return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\"/g,'&quot;').replace(/'/g,'&#39;');}"
    + "function norm(s){return String(s||'').toLowerCase().trim();}"
    + "function isLoggedIn(){return Boolean(authToken && phone);}"
    + "function maskPhone(p){var d=String(p||'').replace(/\\D/g,'');return d.length>=6?d.slice(0,2)+'**'+d.slice(-4):d;}"
    + "function canWatch(m){if(!isLoggedIn()||!m||!m.id)return false;return Boolean(rec.vipActive||(rec.unlockedIds||[]).indexOf(m.id)!==-1);}"
    + "function daysLeft(){if(!rec.expiresAt)return 0;var d=Math.ceil((Date.parse(rec.expiresAt)-Date.now())/86400000);return d>0?d:0;}"
    + "function syncSoundBtn(hv){var sb=document.getElementById('soundBtn');if(!sb||!hv)return;if(window.__heroIntroDone){sb.textContent=hv.muted?'🔇 Loop':'🔊 Дуутай';}else{sb.textContent=hv.muted?'🔇 Дуугүй':'🔊 Эхлэл';}}"
    + "function playHero(){var hv=document.getElementById('heroVid');if(!hv)return;if(!hv.dataset.bound){hv.dataset.bound='1';hv.addEventListener('ended',function(){window.__heroIntroDone=true;hv.loop=true;hv.muted=true;hv.defaultMuted=true;syncSoundBtn(hv);hv.play().catch(function(){});});}if(window.__heroIntroDone){hv.loop=true;hv.muted=true;hv.defaultMuted=true;syncSoundBtn(hv);hv.play().catch(function(){});return;}if(hv.dataset.started)return;hv.dataset.started='1';hv.loop=false;hv.muted=false;hv.defaultMuted=false;hv.volume=1;var p=hv.play();if(p&&p.catch){p.catch(function(){hv.muted=true;hv.defaultMuted=true;syncSoundBtn(hv);hv.play().catch(function(){});});}syncSoundBtn(hv);}"
    + "window.toggleHeroSound=function(){var hv=document.getElementById('heroVid');if(!hv)return;hv.muted=!hv.muted;hv.defaultMuted=hv.muted;heroSoundUnlocked=!hv.muted;if(!hv.muted){hv.volume=1;hv.play().catch(function(){});}syncSoundBtn(hv);};"
    + "window.copyText=function(txt,btn){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){if(btn){var o=btn.textContent;btn.textContent='Хуулсан ✓';setTimeout(function(){btn.textContent=o;},1500);}});}else{var el=document.createElement('textarea');el.value=txt;document.body.appendChild(el);el.select();document.execCommand('copy');document.body.removeChild(el);if(btn){var o=btn.textContent;btn.textContent='Хуулсан ✓';setTimeout(function(){btn.textContent=o;},1500);}}};"
    + "function playerHtml(url){return '<div class=\"box\" style=\"color:#fbbf24;font-size:13px\">Эрх нээгдсэн. Видео холбоос удахгүй нэмэгдэнэ.</div>';}"
    + "function go(path){history.pushState({},'',path);currentRoute=path;modalMovie=null;playing=false;render();}"
    + "window.onpopstate=function(){currentRoute=location.pathname;modalMovie=null;playing=false;render();};"
    + "async function loadState(){if(!authToken){rec={memberId:'',createdAt:'',status:'unpaid',vipActive:false,expiresAt:'',unlockedIds:[],savedIds:[],payments:[]};render();return;}try{var res=await fetch('/api/status',{headers:{'authorization':'Bearer '+authToken}});var s=await res.json();if(s.authenticated&&s.record){rec=s.record;phone=s.record.phone||phone;localStorage.setItem('ks_phone_v6',phone);}else{authToken='';phone='';localStorage.removeItem('ks_token_v6');localStorage.removeItem('ks_phone_v6');}}catch(e){}render();}"
    + "function cardHtml(m){var ok=canWatch(m);var img=m.poster?'<img src=\"'+esc(m.poster)+'\" alt=\"'+esc(m.title)+'\" loading=\"lazy\" onerror=\"this.style.display=\\'none\\'\">':'';return '<div class=\"m-card\" onclick=\"openModal('+m.id+',false)\"><div class=\"m-poster\">'+img+'<span class=\"m-badge\">'+(ok?'Нээлттэй':esc(m.price))+'</span><span class=\"m-dur\">'+esc(m.duration)+'</span></div><div class=\"m-title\">'+esc(m.title)+'</div><div class=\"m-meta\">'+esc(m.audio)+' • '+esc(m.views)+'</div></div>';}"
    + "function renderPendingHtml(){if(!pendingItems.length)return '<div style=\"color:#a1a1aa;font-size:13px;margin-top:8px\">Хүлээгдэж буй хүсэлт алга.</div>';return pendingItems.map(function(it,idx){return '<div class=\"req-item\"><div><div style=\"font-weight:700;font-size:13px\">'+esc(it.phone||'')+' • '+esc(it.plan||'single')+'</div><div style=\"font-size:12px;color:#a1a1aa\">'+esc(it.note||'Тэмдэглэлгүй')+'</div></div><button class=\"btn-sm\" onclick=\"fillPending('+idx+')\">Бөглөх</button></div>';}).join('');}"
    + "function renderUsersHtml(){var list=userStats.users||[];if(!list.length)return '<div style=\"color:#a1a1aa;font-size:13px;margin-top:8px\">Бүртгэлтэй хэрэглэгч татагдаагүй байна.</div>';return list.slice(0,50).map(function(u){var tag=u.vipActive?'VIP':((u.unlockedIds||[]).length+' дан');return '<div class=\"req-item\" style=\"cursor:pointer\" onclick=\"pickUser(\\''+esc(u.phone||'')+'\\')\"><div><div style=\"font-weight:700;font-size:13px\">'+esc(u.phone||'')+' • ID '+esc(u.memberId||'-')+'</div><div style=\"font-size:12px;color:#a1a1aa\">'+esc(u.createdAt||'')+' • '+esc(tag)+'</div></div><span class=\"btn-sm\">Сонгох</span></div>';}).join('');}"
    + "function render(){"
    + "document.getElementById('n_home').className=currentRoute==='/'?'active':'';"
    + "document.getElementById('n_cat').className=currentRoute==='/catalog'?'active':'';"
    + "document.getElementById('n_plans').className=currentRoute==='/plans'?'active':'';"
    + "document.getElementById('n_me').className=currentRoute==='/me'?'active':'';"
    + "var tb=document.getElementById('topAuthBtn');if(tb){tb.textContent=isLoggedIn()?('ID '+(rec.memberId||'')):'Нэвтрэх';}"
    + "var app=document.getElementById('app');"
    + "if(currentRoute==='/admin'){app.innerHTML='<div class=\"box\"><div style=\"font-weight:800;font-size:17px\">Админ самбар</div><input id=\"a_key\" class=\"input\" type=\"password\" value=\"'+esc(adminKey)+'\" placeholder=\"ADMIN_KEY\"><div class=\"modal-actions\" style=\"grid-template-columns:1fr 1fr 1fr\"><button class=\"btn-dark\" onclick=\"loadPending()\">Хүсэлт татах</button><button class=\"btn-dark\" onclick=\"loadUsers()\">Бүртгэл татах</button><button class=\"btn-dark\" onclick=\"go(\\'/me\\')\">Миний руу</button></div><div class=\"stats-3\"><div class=\"stat\"><div class=\"stat-num\">'+esc(userStats.total||0)+'</div><div style=\"font-size:12px;color:#d4d4d8\">Нийт бүртгэл</div></div><div class=\"stat\"><div class=\"stat-num\">'+esc(userStats.vipCount||0)+'</div><div style=\"font-size:12px;color:#d4d4d8\">VIP идэвхтэй</div></div><div class=\"stat\"><div class=\"stat-num\">'+esc(userStats.singleCount||0)+'</div><div style=\"font-size:12px;color:#d4d4d8\">Дан кинотой</div></div></div><div id=\"a_pending\" style=\"margin-top:10px\">'+renderPendingHtml()+'</div><div class=\"box\" style=\"margin-top:12px\"><div style=\"font-weight:800;font-size:14px\">Бүртгэлтэй хэрэглэгчид ('+(userStats.users||[]).length+')</div>'+renderUsersHtml()+'</div><input id=\"a_phone\" class=\"input\" placeholder=\"Утас\"><select id=\"a_plan\" class=\"select\"><option value=\"single\">Дан кино (4,400₮)</option><option value=\"1m\">1 сар (9,900₮)</option><option value=\"2m\">2 сар (15,000₮)</option><option value=\"6m\">6 сар (35,000₮)</option><option value=\"1y\">1 жил (65,000₮)</option></select><input id=\"a_movie\" class=\"input\" value=\"21\" placeholder=\"Киноны ID\"><div class=\"modal-actions\"><button class=\"btn-gold\" onclick=\"approveAdmin()\">Батлах</button><button class=\"btn-dark\" onclick=\"go(\\'/\\')\">Нүүр руу</button></div><pre id=\"a_out\" class=\"box\" style=\"white-space:pre-wrap;color:#a1a1aa;font-size:12px\">Бэлэн.</pre></div>';renderModal();return;}"
    + "if(currentRoute==='/plans'){app.innerHTML='<div style=\"text-align:center;margin-top:8px\"><div class=\"pill\">ОЮУТАН • ҮЗЭХ ЭРХ</div><div style=\"font-size:22px;font-weight:900\">Багцаа сонгоно уу</div><div style=\"font-size:13px;color:#a1a1aa;margin-top:4px\">Бүх кино болон шинээр орох кинонууд нэг дор</div></div>'+plans.map(function(p){var act=selectedPlan===p.id?'active':'';return '<div class=\"plan-card '+act+'\" onclick=\"openPlanModal(\\''+p.id+'\\')\"><div><div style=\"font-weight:800;font-size:16px\">'+esc(p.label)+'</div><div style=\"font-size:12.5px;color:#d4d4d8;margin-top:3px\">'+esc(p.desc)+'</div></div><div style=\"text-align:right\"><div style=\"font-size:19px;font-weight:900;color:#fbbf24\">'+esc(p.price)+'</div><span class=\"btn-sm\" style=\"display:inline-block;margin-top:6px\">Сонгох</span></div></div>';}).join('')+'<div class=\"box\" style=\"font-size:12.5px;color:#d4d4d8;line-height:1.7\">• Автоматаар мөнгө суутгахгүй<br>• QPay эсвэл дансаар шилжүүлээд баримт илгээнэ<br>• Төлбөр батлагдахад үзэх эрх идэвхжинэ</div>';renderModal();return;}"
    + "if(currentRoute==='/catalog'){var qEl=document.getElementById('q');var q=norm(qEl?qEl.value:'');var list=movies.filter(function(m){var okA=selectedAudio==='Бүгд'||m.audio===selectedAudio;var okG=!selectedGenre||m.genre===selectedGenre;var okQ=!q||norm(m.title).indexOf(q)!==-1||norm(m.genre).indexOf(q)!==-1||String(m.id)===q;return okA&&okG&&okQ;});app.innerHTML='<div class=\"sec-title\">Бүх кино ('+list.length+')</div><div class=\"chips\">'+['Бүгд','Монгол дуу','Хадмал'].map(function(a){return '<button class=\"chip '+(selectedAudio===a?'active':'')+'\" onclick=\"selectedAudio=\\''+a+'\\';render()\">'+a+'</button>';}).join('')+'</div><div class=\"m-grid\">'+list.map(cardHtml).join('')+'</div>';renderModal();return;}"
    + "if(currentRoute==='/me'){if(!isLoggedIn()){app.innerHTML='<div class=\"box\"><div style=\"display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px\"><button class=\"'+(authMode==='login'?'btn-gold':'btn-dark')+'\" onclick=\"authMode=\\'login\\';authMsg=\\'\\';render()\">Нэвтрэх</button><button class=\"'+(authMode==='register'?'btn-gold':'btn-dark')+'\" onclick=\"authMode=\\'register\\';authMsg=\\'\\';render()\">Бүртгүүлэх</button></div><div style=\"font-weight:800;font-size:18px\">'+(authMode==='register'?'Шинэ бүртгэл үүсгэх':'Бүртгэлээрээ нэвтрэх')+'</div><input id=\"auth_phone\" class=\"input\" type=\"tel\" placeholder=\"Утасны дугаар (8 орон)\" autocomplete=\"off\"><input id=\"auth_pin\" class=\"input\" type=\"password\" maxlength=\"8\" placeholder=\"PIN код (4+ орон)\" autocomplete=\"new-password\"><button class=\"btn-gold\" style=\"width:100%;margin-top:10px\" onclick=\"submitAuth()\">'+(authMode==='register'?'Бүртгүүлэх':'Нэвтрэх')+'</button>'+(authMsg?'<div style=\"margin-top:10px;font-size:12.5px;color:#fbbf24\">'+esc(authMsg)+'</div>':'')+'</div>';renderModal();return;}var left=daysLeft();var savedIds=rec.savedIds||[];var unlockedIds=rec.unlockedIds||[];var savedMovies=movies.filter(function(m){return savedIds.indexOf(m.id)!==-1;});var unlockedMovies=movies.filter(function(m){return unlockedIds.indexOf(m.id)!==-1;});var pays=(rec.payments||[]).map(function(p){return '<div style=\"padding:7px 0;border-bottom:1px solid #26221b\">'+esc(p.date)+' • '+esc(p.title)+'</div>';}).join('');var extra='';if(openSection==='saved')extra='<div class=\"box\"><div style=\"font-weight:800\">Хадгалсан кино ('+savedMovies.length+')</div>'+(savedMovies.length?savedMovies.map(function(m){return '<div style=\"padding:8px 0;border-bottom:1px solid #26221b;cursor:pointer\" onclick=\"openModal('+m.id+',false)\">▶ '+esc(m.title)+'</div>';}).join(''):'<div style=\"color:#a1a1aa;font-size:13px;margin-top:8px\">Хадгалсан кино алга.</div>')+'</div>';if(openSection==='unlocked')extra='<div class=\"box\"><div style=\"font-weight:800\">Нээгдсэн кино ('+unlockedMovies.length+')</div>'+(unlockedMovies.length?unlockedMovies.map(function(m){return '<div style=\"padding:8px 0;border-bottom:1px solid #26221b;cursor:pointer\" onclick=\"openModal('+m.id+',true)\">▶ '+esc(m.title)+'</div>';}).join(''):'<div style=\"color:#a1a1aa;font-size:13px;margin-top:8px\">Дан кино нээгдээгүй байна.</div>')+'</div>';if(openSection==='payments')extra='<div class=\"box\"><div style=\"font-weight:800\">Төлбөрийн түүх</div><div style=\"margin-top:8px;font-size:13px;color:#d4d4d8\">'+(pays||'Төлбөр бүртгэгдээгүй.')+'</div></div>';if(openSection==='pin')extra='<div class=\"box\"><div style=\"font-weight:800\">PIN солих</div><input id=\"old_pin\" class=\"input\" type=\"password\" placeholder=\"Хуучин PIN\"><input id=\"new_pin\" class=\"input\" type=\"password\" placeholder=\"Шинэ PIN (4+ орон)\"><button class=\"btn-gold\" style=\"margin-top:10px\" onclick=\"changePin()\">Хадгалах</button>'+(pinMsg?'<div style=\"margin-top:8px;font-size:12.5px;color:#fbbf24\">'+esc(pinMsg)+'</div>':'')+'</div>';app.innerHTML='<div class=\"profile-card\"><div style=\"display:flex;justify-content:flex-end\"><button class=\"btn-dark\" onclick=\"logoutAuth()\">Гарах</button></div><div class=\"avatar\">'+esc(maskPhone(phone).slice(0,2))+'</div><div style=\"font-size:22px;font-weight:900\">'+esc(rec.memberId||'-')+'</div><div style=\"font-size:12.5px;color:#d4d4d8;margin-top:4px\">'+(rec.createdAt?esc(rec.createdAt)+'-нд бүртгүүлсэн • ':'')+esc(maskPhone(phone))+'</div><div class=\"banner\" style=\"text-align:left\"><div><div style=\"font-size:16px;font-weight:900\">'+(rec.vipActive?(left+' хоног үлдлээ'):'Эрх идэвхгүй')+'</div><div style=\"font-size:12px;color:#d4d4d8\">'+(rec.expiresAt?esc(rec.expiresAt.slice(0,10))+' хүртэл':'Багц сонгож идэвхжүүлнэ')+'</div></div><button class=\"btn-gold\" onclick=\"go(\\'/plans\\')\">Багц авах</button></div></div>'+'<div class=\"stats\"><div class=\"stat\" onclick=\"openSection=\\'unlocked\\';render()\"><div class=\"stat-num\">'+unlockedIds.length+'</div><div style=\"font-size:13px;color:#d4d4d8\">Дан кино</div></div><div class=\"stat\" onclick=\"openSection=\\'saved\\';render()\"><div class=\"stat-num\">'+savedIds.length+'</div><div style=\"font-size:13px;color:#d4d4d8\">Дараа үзэх</div></div></div>'+'<div class=\"menu-item\" onclick=\"openSection=openSection===\\'payments\\'?\\'\\':\\'payments\\';render()\"><div><div style=\"font-weight:800\">Төлбөрийн түүх</div><div style=\"font-size:12px;color:#a1a1aa\">'+(rec.payments||[]).length+' төлбөр</div></div><span>⌄</span></div>'+'<div class=\"menu-item\" onclick=\"openSection=openSection===\\'pin\\'?\\'\\':\\'pin\\';render()\"><div><div style=\"font-weight:800\">PIN солих</div><div style=\"font-size:12px;color:#a1a1aa\">Нэвтрэх код</div></div><span>⌄</span></div>'+'<div class=\"menu-item\" onclick=\"go(\\'/plans\\')\"><div><div style=\"font-weight:800\">Миний үзэх эрх</div><div style=\"font-size:12px;color:#a1a1aa\">'+(rec.vipActive?'VIP идэвхтэй':'Багц харах')+'</div></div><span>›</span></div>'+extra;renderModal();return;}"
    + "var qEl=document.getElementById('q');var q=norm(qEl?qEl.value:'');"
    + "var filtered=movies.filter(function(m){var okG=!selectedGenre||m.genre===selectedGenre;var okQ=!q||norm(m.title).indexOf(q)!==-1||norm(m.genre).indexOf(q)!==-1||String(m.id)===q;return okG&&okQ;});"
    + "var hero=movies[0];"
    + "var heroMedia='<video id=\"heroVid\" src=\"'+esc(INTRO_VIDEO_URL)+'\" playsinline preload=\"auto\" disablepictureinpicture controlslist=\"nodownload nofullscreen noremoteplayback\" style=\"position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block\"></video><button type=\"button\" id=\"soundBtn\" onclick=\"event.stopPropagation();toggleHeroSound()\" style=\"position:absolute;right:10px;bottom:10px;z-index:5;background:rgba(0,0,0,0.65);color:#fbbf24;border:1px solid rgba(251,191,36,0.45);border-radius:999px;padding:6px 10px;font-size:12px;font-weight:800;cursor:pointer\">🔊 Эхлэл</button>';"
    + "var tickerHtml='<div class=\"ticker\"><div class=\"ticker-inner\"><span>'+esc(GREETING_TEXT)+'</span><span>'+esc(GREETING_TEXT)+'</span></div></div>';"
    + "var heroHtml=!q&&!selectedGenre&&hero?'<div class=\"hero\"><div class=\"hero-poster\">'+heroMedia+'<span class=\"m-dur\" style=\"align-self:flex-start\">Шинэ оны мэнд</span></div>'+tickerHtml+'<div class=\"hero-title\" style=\"margin-top:12px\">Оюутан • Шинэ оны мэндчилгээ</div><div class=\"hero-sub\">Бүртгүүлээд эрх авч, оюутан хүнийг дэмжээрэй</div><div class=\"hero-actions\"><button class=\"btn-gold\" onclick=\"go(\\'/plans\\')\">★ Эрх авах</button><button class=\"btn-dark\" onclick=\"go(\\'/me\\')\">Бүртгүүлэх</button></div></div>':'';"
    + "var bannerHtml=!q&&!selectedGenre?'<div class=\"banner\"><div><span class=\"pill\">Хямдарсан</span><div style=\"font-weight:800;font-size:16px\">1 сар 9,900₮ • 1 жил 65,000₮</div><div style=\"font-size:12px;color:#d4d4d8;margin-top:2px\">Дан кино 4,400₮ • QPay эсвэл дансаар шилжүүлнэ</div></div><button class=\"btn-gold\" onclick=\"go(\\'/plans\\')\">Багц авах</button></div>':'';"
    + "var genreHtml=!q?'<div class=\"sec-head\"><div class=\"sec-title\">Төрлөөр үзэх</div>'+(selectedGenre?'<div class=\"sec-link\" onclick=\"selectedGenre=\\'\\';render()\">Бүгдийг харах</div>':'')+'</div><div class=\"g-grid\">'+genres.map(function(g){var active=selectedGenre===g.name?'style=\"border-color:#f59e0b\"':'';var bgImg=g.img?'<img src=\"'+esc(g.img)+'\" alt=\"'+esc(g.name)+'\" loading=\"lazy\" onerror=\"this.style.display=\\'none\\'\">':'';return '<div class=\"g-card\" '+active+' onclick=\"selectedGenre=selectedGenre===\\''+g.name+'\\'?\\'\\':\\''+g.name+'\\';render()\">'+bgImg+'<div class=\"g-name\">'+esc(g.name)+'</div><div class=\"g-cnt\">'+esc(g.count)+'</div></div>';}).join('')+'</div>':'';"
    + "var listHtml='<div class=\"sec-head\"><div class=\"sec-title\">'+(selectedGenre?esc(selectedGenre):(q?'Хайлтын үр дүн':'Хамгийн их үзэлттэй'))+'</div><div class=\"sec-link\" onclick=\"go(\\'/catalog\\')\">Бүгд ('+filtered.length+')</div></div><div class=\"m-grid\">'+filtered.slice(0,18).map(cardHtml).join('')+'</div>';"
    + "app.innerHTML=heroHtml+bannerHtml+genreHtml+listHtml;"
    + "renderModal();"
    + "setTimeout(playHero,100);"
    + "}"
    + "function renderModal(){"
    + "var root=document.getElementById('modalRoot');"
    + "if(showWelcome){root.innerHTML='<div class=\"backdrop\" onclick=\"if(event.target===this){showWelcome=false;renderModal();}\"><div class=\"modal\"><button class=\"close\" onclick=\"showWelcome=false;renderModal()\">✕</button><div style=\"font-size:18px;font-weight:800;margin-bottom:6px\">Шинэ оны мэнд!</div><div style=\"font-size:13px;color:#d4d4d8;margin-bottom:10px\">'+esc(GREETING_TEXT)+'</div><video src=\"'+esc(WELCOME_VIDEO_URL)+'\" autoplay loop muted playsinline style=\"width:100%;border-radius:12px;background:#000\"></video><button class=\"btn-gold\" style=\"width:100%;margin-top:10px\" onclick=\"showWelcome=false;renderModal()\">Кино үзэх</button></div></div>';return;}"
    + "if(!modalMovie){root.innerHTML='';return;}"
    + "var pObj=plans.find(function(p){return p.id===selectedPlan;})||plans[0];"
    + "var tabHtml='<div class=\"pay-tabs\"><button type=\"button\" class=\"pay-tab '+(payMethod==='qpay'?'active':'')+'\" onclick=\"payMethod=\\'qpay\\';renderModal()\">QPay</button><button type=\"button\" class=\"pay-tab '+(payMethod==='bank'?'active':'')+'\" onclick=\"payMethod=\\'bank\\';renderModal()\">Данс</button></div>';"
    + "var methodBody=payMethod==='qpay'?'<div style=\"margin-top:10px;display:grid;gap:10px\"><div style=\"background:#fff;padding:10px;border-radius:12px;text-align:center\"><img src=\"'+esc(QPAY_QR_URL)+'\" alt=\"QPay QR\" style=\"width:190px;max-width:100%;height:auto;display:block;margin:0 auto\" onerror=\"this.parentNode.style.display=\\'none\\'\"></div><div style=\"font-size:12px;color:#d4d4d8\">QR уншуулж төлөөд баримт илгээнэ үү; дүн таарахгүй бол Данс табаар шилжүүлнэ үү.</div></div>':'<div style=\"margin-top:10px;display:grid;gap:8px\"><div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px\"><span><b>ХААН банк:</b> 5314473318</span><button type=\"button\" class=\"btn-sm\" onclick=\"copyText(\\'5314473318\\',this)\">Хуулах</button></div><div><b>Нэр:</b> П.Бат-Эрдэнэ</div><div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px\"><span><b>Гүйлгээний утга:</b> ID '+esc(rec.memberId||'-')+'</span><button type=\"button\" class=\"btn-sm\" onclick=\"copyText(\\'ID '+esc(rec.memberId||'')+'\\',this)\">Хуулах</button></div></div>';"
    + "var bankHtml=tabHtml+methodBody;"
    + "if(modalMode==='plan'){"
    + "var planPayHtml=!isLoggedIn()?'<div class=\"bank-box\"><div style=\"font-weight:800;font-size:14px\">Эхлээд нэвтэрнэ үү</div><div style=\"color:#a1a1aa;margin-top:4px\">Төлбөр бүртгүүлэхийн тулд өөрийн дугаар, PIN-ээр нэвтэрнэ үү.</div><button class=\"btn-gold\" style=\"width:100%;margin-top:10px\" onclick=\"go(\\'/me\\')\">Нэвтрэх / Бүртгүүлэх</button></div>':'<div class=\"bank-box\"><div style=\"font-weight:800;font-size:14px\">Сонгосон багц: '+esc(pObj.label)+' ('+esc(pObj.price)+')</div><select class=\"select\" onchange=\"selectedPlan=this.value;renderModal()\">'+plans.map(function(p){return '<option value=\"'+p.id+'\" '+(p.id===selectedPlan?'selected':'')+'>'+esc(p.label)+' — '+esc(p.price)+'</option>';}).join('')+'</select>'+bankHtml+'<input id=\"r_note\" class=\"input\" placeholder=\"Гүйлгээний утга / баримтын дугаар\"><button class=\"btn-gold\" style=\"width:100%;margin-top:10px\" onclick=\"sendReceipt(0)\">Баримт илгээх</button>'+(payMsg?'<div style=\"margin-top:8px;color:#fbbf24\">'+esc(payMsg)+'</div>':'')+'</div>';"
    + "root.innerHTML='<div class=\"backdrop\" onclick=\"if(event.target===this)closeModal()\"><div class=\"modal\"><button class=\"close\" onclick=\"closeModal()\">✕</button><div style=\"font-size:18px;font-weight:800;margin-bottom:4px\">Багцын төлбөр</div><div style=\"font-size:12.5px;color:#a1a1aa\">QPay эсвэл дансаа сонгож шилжүүлээд баримт илгээнэ үү</div>'+planPayHtml+'</div></div>';"
    + "return;"
    + "}"
    + "var saved=(rec.savedIds||[]).indexOf(modalMovie.id)!==-1;"
    + "var ok=canWatch(modalMovie);"
    + "var thumbImg=modalMovie.poster?'<img src=\"'+esc(modalMovie.poster)+'\" alt=\"'+esc(modalMovie.title)+'\" onerror=\"this.style.display=\\'none\\'\">':'';"
    + "var payHtml='';"
    + "if(ok){payHtml=playerHtml(modalMovie.video);}"
    + "else if(playing){if(!isLoggedIn()){payHtml='<div class=\"bank-box\"><div style=\"font-weight:800;font-size:14px\">Эхлээд нэвтэрнэ үү</div><div style=\"color:#a1a1aa;margin-top:4px\">Төлбөр бүртгүүлэхийн тулд өөрийн дугаар, PIN-ээр нэвтэрнэ үү.</div><button class=\"btn-gold\" style=\"width:100%;margin-top:10px\" onclick=\"go(\\'/me\\')\">Нэвтрэх / Бүртгүүлэх</button></div>';}else{payHtml='<div class=\"bank-box\"><div style=\"font-weight:800;font-size:14px\">Сонгосон багц: '+esc(pObj.label)+' ('+esc(pObj.price)+')</div><select class=\"select\" onchange=\"selectedPlan=this.value;renderModal()\">'+plans.map(function(p){return '<option value=\"'+p.id+'\" '+(p.id===selectedPlan?'selected':'')+'>'+esc(p.label)+' — '+esc(p.price)+'</option>';}).join('')+'</select>'+bankHtml+'<input id=\"r_note\" class=\"input\" placeholder=\"Гүйлгээний утга / баримтын дугаар\"><button class=\"btn-gold\" style=\"width:100%;margin-top:10px\" onclick=\"sendReceipt('+modalMovie.id+')\">Баримт илгээх</button>'+(payMsg?'<div style=\"margin-top:8px;color:#fbbf24\">'+esc(payMsg)+'</div>':'')+'</div>';}}"
    + "else{payHtml='<div class=\"bank-box\" style=\"display:flex;justify-content:space-between;align-items:center\"><div><div style=\"font-weight:800\">Энэ кино '+esc(modalMovie.price)+'</div><div style=\"color:#a1a1aa;font-size:12px\">'+esc(modalMovie.audio)+' • '+esc(modalMovie.views)+' үзэлт</div></div><button class=\"btn-gold\" onclick=\"playing=true;renderModal()\">Төлөх</button></div>';}"
    + "root.innerHTML='<div class=\"backdrop\" onclick=\"if(event.target===this)closeModal()\"><div class=\"modal\"><button class=\"close\" onclick=\"closeModal()\">✕</button><div class=\"m-head\"><div class=\"m-thumb\">'+thumbImg+'</div><div><div style=\"font-size:18px;font-weight:800\">'+esc(modalMovie.title)+'</div><div style=\"font-size:12px;color:#a1a1aa;margin-top:3px\">'+esc(modalMovie.duration)+' • '+esc(modalMovie.audio)+' • '+esc(modalMovie.genre)+'</div></div></div><div class=\"modal-actions\"><button class=\"btn-gold\" onclick=\"playing=true;renderModal()\">'+(ok?'▶ Үзэх':'Төлбөр төлөх')+'</button><button class=\"btn-dark\" onclick=\"toggleSave('+modalMovie.id+')\">'+(saved?'♥ Хадгалсан':'♡ Хадгалах')+'</button></div>'+payHtml+'</div></div>';"
    + "}"
    + "window.openPlanModal=function(planId){modalMode='plan';payMethod='qpay';selectedPlan=planId||'1m';modalMovie={id:0,title:''};playing=true;payMsg='';renderModal();};"
    + "window.openModal=function(id,autoPlay){modalMode='movie';payMethod='qpay';modalMovie=movies.find(function(m){return m.id===id;})||null;playing=Boolean(autoPlay);payMsg='';renderModal();};"
    + "window.closeModal=function(){modalMovie=null;playing=false;payMsg='';renderModal();};"
    + "window.toggleSave=async function(id){if(!isLoggedIn()){go('/me');return;}var res=await fetch('/api/saved',{method:'POST',headers:{'content-type':'application/json','authorization':'Bearer '+authToken},body:JSON.stringify({movieId:id})});var data=await res.json();if(data.ok&&data.record)rec=data.record;renderModal();if(currentRoute==='/me')render();};"
    + "window.submitAuth=async function(){var p=(document.getElementById('auth_phone').value||'').replace(/\\D/g,'');var pn=(document.getElementById('auth_pin').value||'').trim();authMsg='Түр хүлээнэ үү...';render();try{var res=await fetch('/api/auth',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({mode:authMode,phone:p,pin:pn})});var data=await res.json();if(data.ok&&data.token){authToken=data.token;phone=data.record.phone||p;rec=data.record;localStorage.setItem('ks_token_v6',authToken);localStorage.setItem('ks_phone_v6',phone);if(authMode==='register'){showWelcome=true;}authMsg='';}else{authMsg=data.error||'Алдаа гарлаа.';}}catch(e){authMsg='Алдаа: '+e.message;}render();};"
    + "window.changePin=async function(){var oldPin=(document.getElementById('old_pin').value||'').trim();var newPin=(document.getElementById('new_pin').value||'').trim();pinMsg='Хадгалж байна...';render();try{var res=await fetch('/api/change-pin',{method:'POST',headers:{'content-type':'application/json','authorization':'Bearer '+authToken},body:JSON.stringify({oldPin:oldPin,newPin:newPin})});var data=await res.json();pinMsg=data.ok?data.message:(data.error||'Алдаа');}catch(e){pinMsg='Алдаа: '+e.message;}render();};"
    + "window.logoutAuth=async function(){var t=authToken;authToken='';phone='';openSection='';rec={memberId:'',createdAt:'',status:'unpaid',vipActive:false,expiresAt:'',unlockedIds:[],savedIds:[],payments:[]};localStorage.removeItem('ks_token_v6');localStorage.removeItem('ks_phone_v6');if(t){try{await fetch('/api/logout',{method:'POST',headers:{'authorization':'Bearer '+t}});}catch(e){}}render();};"
    + "window.sendReceipt=async function(movieId){if(!authToken){go('/me');return;}var note=(document.getElementById('r_note').value||'');var res=await fetch('/api/receipt',{method:'POST',headers:{'content-type':'application/json','authorization':'Bearer '+authToken},body:JSON.stringify({movieId:movieId,plan:selectedPlan,note:note})});var data=await res.json();if(data.ok&&data.record)rec=data.record;payMsg=data.ok?'Баримт бүртгэгдлээ (pending). Админ баталснаар нээгдэнэ.':(data.error||'Алдаа гарлаа.');renderModal();if(currentRoute==='/me')render();};"
    + "window.loadPending=async function(){var out=document.getElementById('a_out');adminKey=(document.getElementById('a_key').value||'').trim();sessionStorage.setItem('ks_admin_key',adminKey);if(out)out.textContent='Татаж байна...';try{var res=await fetch('/api/pending',{headers:{'x-admin-key':adminKey}});var data=await res.json();if(!res.ok){if(out)out.textContent=JSON.stringify(data,null,2);return;}pendingItems=data.items||[];render();var out2=document.getElementById('a_out');if(out2)out2.textContent='Хүсэлт: '+pendingItems.length;}catch(e){if(out)out.textContent='Алдаа: '+e.message;}};"
    + "window.loadUsers=async function(){var out=document.getElementById('a_out');adminKey=(document.getElementById('a_key').value||'').trim();sessionStorage.setItem('ks_admin_key',adminKey);if(out)out.textContent='Бүртгэл татаж байна...';try{var res=await fetch('/api/users',{headers:{'x-admin-key':adminKey}});var data=await res.json();if(!res.ok){if(out)out.textContent=JSON.stringify(data,null,2);return;}userStats=data;render();var out2=document.getElementById('a_out');if(out2)out2.textContent='Нийт бүртгэл: '+data.total+' | VIP: '+data.vipCount+' | Дан кино: '+data.singleCount;}catch(e){if(out)out.textContent='Алдаа: '+e.message;}};"
    + "window.pickUser=function(p){var el=document.getElementById('a_phone');if(el)el.value=p||'';};"
    + "window.fillPending=function(idx){var it=pendingItems[idx];if(!it)return;document.getElementById('a_phone').value=it.phone||'';document.getElementById('a_plan').value=it.plan||'single';document.getElementById('a_movie').value=it.movieId||21;};"
    + "window.approveAdmin=async function(){var out=document.getElementById('a_out');var p=(document.getElementById('a_phone').value||'').replace(/\\D/g,'');var plan=document.getElementById('a_plan').value;var movieId=Number(document.getElementById('a_movie').value||0);var key=(document.getElementById('a_key').value||'').trim();adminKey=key;sessionStorage.setItem('ks_admin_key',adminKey);if(out)out.textContent='Илгээж байна...';try{var res=await fetch('/api/approve',{method:'POST',headers:{'content-type':'application/json','x-admin-key':key},body:JSON.stringify({phone:p,plan:plan,movieId:movieId})});var data=await res.json();if(out)out.textContent=JSON.stringify(data,null,2);if(res.ok){pendingItems=pendingItems.filter(function(x){return x.phone!==p;});if(p===phone&&data.record)rec=data.record;render();}}catch(e){if(out)out.textContent='Алдаа: '+e.message;}};"
    + "document.addEventListener('pointerdown',function(){if(window.__heroIntroDone||heroSoundUnlocked)return;var hv=document.getElementById('heroVid');if(!hv)return;hv.muted=false;hv.defaultMuted=false;hv.volume=1;heroSoundUnlocked=true;hv.play().catch(function(){});syncSoundBtn(hv);},{once:true,passive:true});"
    + "document.addEventListener('visibilitychange',function(){if(!document.hidden)playHero();});"
    + "window.addEventListener('pageshow',playHero);"
    + "render();loadState();"
    + "</script></body></html>";
}
