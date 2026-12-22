const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET,POST,OPTIONS",
  "access-control-allow-headers": "content-type,x-admin-key"
};

const POSTER_BASE = "https://raw.githubusercontent.com/ppurwee200-sudo/kinosan-worker/main/";

const MOVIES = [
  // === 1. НҮҮРЭН ТАЛЫН ЭХЭНД ГАРАХ 43 ПОСТЕРТОЙ КИНО ===
  { id: 101, title: "Зөрүүд ноёныг номхотгосон нь", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25298.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 102, title: "Хааны нууц", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25345.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 103, title: "Алдартай одоос тарган хатан болсон нь", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25346.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 104, title: "Миний эхнэр жанжин", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25347.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 105, title: "Аавыг хаан болгох даалгавар", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25348.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 106, title: "Хааны ордны нууц", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25349.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 107, title: "Дур булаам хатны хүч", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25350.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 108, title: "Гүнжийн өнгөрсөн нууц", year: "2026", duration: "1ц 30м", genre: "Гэрлэлт", price: "4,400₮", poster: POSTER_BASE + "posters/25351.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 109, title: "Цөлөгдсөн гүнж", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25352.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 110, title: "Мөнгөн цуст хатан (Хадмал)", year: "2026", duration: "1ц 30м", genre: "Мафи, гэмт хэрэг", price: "4,400₮", poster: POSTER_BASE + "posters/25353.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 111, title: "Салхин сүргийн хатан Ариа", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25354.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 112, title: "Тарган хатны өөрчлөлт", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25355.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 113, title: "Мажонгийн хатан", year: "2026", duration: "1ц 30м", genre: "Гэрлэлт", price: "4,400₮", poster: POSTER_BASE + "posters/25356.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 114, title: "Бооцооны хатан", year: "2026", duration: "1ц 30м", genre: "Мафи, гэмт хэрэг", price: "4,400₮", poster: POSTER_BASE + "posters/25357.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 115, title: "Хэний ч мэдэхгүй хаан", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25358.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 116, title: "Тарган хатны өөрчлөлт (2)", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25359.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 117, title: "Жинхэнэ хатан", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25360.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 118, title: "Далайн хааны охин 1-р анги", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25361.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 119, title: "Дайчин эзэнд олзлогдсон гүнж", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25362.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 120, title: "Далайн хааны охин 2-р анги", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25363.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 121, title: "Дахин учирсан хайр", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25364.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 122, title: "Солигдсон амьдрал", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25365.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 123, title: "Ирээдүйд дахин төрсөн элэнц эмээ", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25366.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 124, title: "Нууц агуу их мастер", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25367.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 125, title: "Тэнгэрийн орныг түйвээсэн Сүн Укун", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25368.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 126, title: "Элсэн цөлийн нууц", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25369.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 127, title: "Нөхрийн нууц", year: "2026", duration: "1ц 30м", genre: "Гэрлэлт", price: "4,400₮", poster: POSTER_BASE + "posters/25370.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 128, title: "Үхлийн зам", year: "2026", duration: "1ц 30м", genre: "Мафи, гэмт хэрэг", price: "4,400₮", poster: POSTER_BASE + "posters/25371.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 129, title: "Ирээдүйд дахин төрсөн элэнц эмээ (2)", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25372.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 130, title: "Ирээдүйгээс ирсэн тэрбумтан", year: "2026", duration: "1ц 30м", genre: "Тэрбумтан", price: "4,400₮", poster: POSTER_BASE + "posters/25373.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 131, title: "Дахин төрсөн мафийн босс", year: "2026", duration: "1ц 30м", genre: "Мафи, гэмт хэрэг", price: "4,400₮", poster: POSTER_BASE + "posters/25374.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 132, title: "Мафийн боссын гэрээт хайр", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25375.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 133, title: "Мафийн боссын бяцхан гүнж", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25376.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 134, title: "Ааваа ээж ядуу биш, тэр тэрбумтаны охин", year: "2026", duration: "1ц 30м", genre: "Тэрбумтан", price: "4,400₮", poster: POSTER_BASE + "posters/25377.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 135, title: "Далдыг харагч тэрбумтан", year: "2026", duration: "1ц 30м", genre: "Тэрбумтан", price: "4,400₮", poster: POSTER_BASE + "posters/25378.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 136, title: "Ядуу нөхрийн нууц", year: "2026", duration: "1ц 30м", genre: "Гэрлэлт", price: "4,400₮", poster: POSTER_BASE + "posters/25379.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 137, title: "Саятан хүүтэй гуйлгачин ээж", year: "2026", duration: "1ц 30м", genre: "Тэрбумтан", price: "4,400₮", poster: POSTER_BASE + "posters/25380.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 138, title: "Мафийн босс бяцхан охины биед сэрсэн нь", year: "2026", duration: "1ц 30м", genre: "Мафи, гэмт хэрэг", price: "4,400₮", poster: POSTER_BASE + "posters/25381.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 139, title: "Мафийн боссын гэрээт эхнэр", year: "2026", duration: "1ц 30м", genre: "Гэрлэлт", price: "4,400₮", poster: POSTER_BASE + "posters/25382.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 140, title: "Мафийн боссын 18-тай гэргий", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25383.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 141, title: "Бодол уншдаг нөхөр ба хорон санаат эхнэр", year: "2026", duration: "1ц 30м", genre: "Гэрлэлт", price: "4,400₮", poster: POSTER_BASE + "posters/25405.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 142, title: "Тоглоомын хаан дүрэмгүй ертөнцийн ноён", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25406.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },
  { id: 143, title: "Цаг хугацаагаар аялагч тэнгэрлэг эмч", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25407.jpg", video: "", vip: true, featured: true, playablePreview: true, status: "coming_soon" },

  // === 2. ХУУЧИН 10 КИНО (STREAMABLE ЛИНКҮҮДТЭЙГЭЭ) ===
  { id: 1, title: "Шидэт мэлхий унасан хүү", year: "2026", duration: "1ц 25м", genre: "Гэр бүл", price: "4,400₮", poster: "", video: "", featured: false },
  { id: 6, title: "Болор шаахай", year: "2025", duration: "1ц 32м", genre: "Хайр дурлал", price: "4,400₮", poster: "", video: "", featured: false },
  { id: 20, title: "Шинэ кино #20", year: "2026", duration: "1ц 40м", genre: "Адал явдал", price: "4,400₮", poster: "", video: "", featured: false },
  { id: 21, title: "Хожимдсон харуусал", year: "2026", duration: "1ц 38м", genre: "Гэр бүл", price: "4,400₮", poster: "", video: "https://streamable.com/yzivp1", featured: false },
  { id: 22, title: "Нэг зүсэм мах", year: "2026", duration: "1ц 28м", genre: "Гэмт хэрэг", price: "4,400₮", poster: "", video: "https://streamable.com/7zmgf2", featured: false },
  { id: 23, title: "Шуналын хариу", year: "2026", duration: "1ц 35м", genre: "Тэрбумтан", price: "4,400₮", poster: "", video: "https://streamable.com/mfy9ro", featured: false },
  { id: 24, title: "Анхны хайраа хүлээсэн арван жил", year: "2026", duration: "1ц 44м", genre: "Хайр дурлал", price: "4,400₮", poster: "", video: "https://streamable.com/8uyaut", featured: false },
  { id: 25, title: "Бохир мөнгө", year: "2026", duration: "1ц 31м", genre: "Мафи, гэмт хэрэг", price: "4,400₮", poster: "", video: "https://streamable.com/2wghpx", featured: false },
  { id: 26, title: "Хойд ээж", year: "2026", duration: "1ц 27м", genre: "Гэр бүл", price: "4,400₮", poster: "", video: "https://streamable.com/5ik1o6", featured: false },
  { id: 27, title: "Миний ээж", year: "2026", duration: "1ц 36м", genre: "Гэр бүл", price: "4,400₮", poster: "", video: "https://streamable.com/kamchb", featured: false }
];

const GENRES = [
  { name: "Хайр дурлал", count: "300 кино" },
  { name: "Гэр бүл", count: "427 кино" },
  { name: "Гэрлэлт", count: "241 кино" },
  { name: "Тэрбумтан", count: "207 кино" },
  { name: "Адал явдал", count: "209 кино" },
  { name: "Мафи, гэмт хэрэг", count: "111 кино" }
];

const PAYMENT_INFO = {
  singlePrice: 4400,
  vipPrice: 9900,
  vipDuration: "1 жил",
  bank: "ХААН банк",
  iban: "18000500",
  account: "5314473318",
  holder: "П.Бат-Эрдэнэ"
};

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
      const featuredOnly = url.searchParams.get("featured") === "1";
      const list = featuredOnly ? MOVIES.filter((m) => m.featured) : MOVIES;
      return new Response(
        JSON.stringify({ ok: true, payment: PAYMENT_INFO, movies: list }),
        { headers: JSON_HEADERS }
      );
    }

    if (url.pathname === "/api/genres") {
      return new Response(JSON.stringify({ ok: true, genres: GENRES }), { headers: JSON_HEADERS });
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
      for (const k of list.keys || []) {
        const val = await db.get(k.name, "json");
        if (val) items.push(val);
      }
      return new Response(JSON.stringify({ ok: true, pending: items }), { headers: JSON_HEADERS });
    }

    if (url.pathname === "/api/admin/approve" && request.method === "POST") {
      const adminKey = request.headers.get("x-admin-key") || "";
      if (env.ADMIN_KEY && adminKey !== env.ADMIN_KEY) {
        return new Response(JSON.stringify({ ok: false, error: "unauthorized" }), { status: 401, headers: JSON_HEADERS });
      }

      const body = await request.json().catch(() => ({}));
      const phone = cleanPhone(body.phone || "");
      const movieId = Number(body.movieId || 0) || null;
      const vipActive = Boolean(body.vipActive);

      const saved = db ? await db.get(userKey(phone), "json") : null;
      const record = Object.assign(defaultRecord(phone, ""), saved || {});
      record.status = "approved";
      if (vipActive) record.vipActive = true;
      if (movieId && !record.unlockedIds.includes(movieId)) {
        record.unlockedIds.push(movieId);
      }

      if (db && phone) {
        await db.put(userKey(phone), JSON.stringify(record));
        await db.delete(pendingKey(phone));
      }

      return new Response(JSON.stringify({ ok: true, record }), { headers: JSON_HEADERS });
    }

    return new Response(JSON.stringify({ ok: false, error: "not_found" }), { status: 404, headers: JSON_HEADERS });
  }
};
