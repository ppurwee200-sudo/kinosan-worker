const JSON_HEADERS = {
  "content-type": "application/json; charset=utf-8",
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET,POST,OPTIONS",
  "access-control-allow-headers": "content-type,x-admin-key"
};

const POSTER_BASE = "https://raw.githubusercontent.com/ppurwee200-sudo/kinosan-worker/main/";

const MOVIES = [
  // === 1. НҮҮРЭН ТАЛЫН ЭХЭНД ГАРАХ 43 ПОСТЕРТОЙ КИНО ===
  { id: 101, title: "Зөрүүд ноёныг номхотгосон нь", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25298.jpg", video: "", vip: true, featured: true },
  { id: 102, title: "Хааны нууц", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25345.jpg", video: "", vip: true, featured: true },
  { id: 103, title: "Алдартай одоос тарган хатан болсон нь", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25346.jpg", video: "", vip: true, featured: true },
  { id: 104, title: "Миний эхнэр жанжин", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25347.jpg", video: "", vip: true, featured: true },
  { id: 105, title: "Аавыг хаан болгох даалгавар", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25348.jpg", video: "", vip: true, featured: true },
  { id: 106, title: "Хааны ордны нууц", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25349.jpg", video: "", vip: true, featured: true },
  { id: 107, title: "Дур булаам хатны хүч", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25350.jpg", video: "", vip: true, featured: true },
  { id: 108, title: "Гүнжийн өнгөрсөн нууц", year: "2026", duration: "1ц 30м", genre: "Гэрлэлт", price: "4,400₮", poster: POSTER_BASE + "posters/25351.jpg", video: "", vip: true, featured: true },
  { id: 109, title: "Цөлөгдсөн гүнж", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25352.jpg", video: "", vip: true, featured: true },
  { id: 110, title: "Мөнгөн цуст хатан (Хадмал)", year: "2026", duration: "1ц 30м", genre: "Мафи, гэмт хэрэг", price: "4,400₮", poster: POSTER_BASE + "posters/25353.jpg", video: "", vip: true, featured: true },
  { id: 111, title: "Салхин сүргийн хатан Ариа", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25354.jpg", video: "", vip: true, featured: true },
  { id: 112, title: "Тарган хатны өөрчлөлт", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25355.jpg", video: "", vip: true, featured: true },
  { id: 113, title: "Мажонгийн хатан", year: "2026", duration: "1ц 30м", genre: "Гэрлэлт", price: "4,400₮", poster: POSTER_BASE + "posters/25356.jpg", video: "", vip: true, featured: true },
  { id: 114, title: "Бооцооны хатан", year: "2026", duration: "1ц 30м", genre: "Мафи, гэмт хэрэг", price: "4,400₮", poster: POSTER_BASE + "posters/25357.jpg", video: "", vip: true, featured: true },
  { id: 115, title: "Хэний ч мэдэхгүй хаан", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25358.jpg", video: "", vip: true, featured: true },
  { id: 116, title: "Тарган хатны өөрчлөлт (2)", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25359.jpg", video: "", vip: true, featured: true },
  { id: 117, title: "Жинхэнэ хатан", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25360.jpg", video: "", vip: true, featured: true },
  { id: 118, title: "Далайн хааны охин 1-р анги", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25361.jpg", video: "", vip: true, featured: true },
  { id: 119, title: "Дайчин эзэнд олзлогдсон гүнж", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25362.jpg", video: "", vip: true, featured: true },
  { id: 120, title: "Далайн хааны охин 2-р анги", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25363.jpg", video: "", vip: true, featured: true },
  { id: 121, title: "Дахин учирсан хайр", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25364.jpg", video: "", vip: true, featured: true },
  { id: 122, title: "Солигдсон амьдрал", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25365.jpg", video: "", vip: true, featured: true },
  { id: 123, title: "Ирээдүйд дахин төрсөн элэнц эмээ", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25366.jpg", video: "", vip: true, featured: true },
  { id: 124, title: "Нууц агуу их мастер", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25367.jpg", video: "", vip: true, featured: true },
  { id: 125, title: "Тэнгэрийн орныг түйвээсэн Сүн Укун", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25368.jpg", video: "", vip: true, featured: true },
  { id: 126, title: "Элсэн цөлийн нууц", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25369.jpg", video: "", vip: true, featured: true },
  { id: 127, title: "Нөхрийн нууц", year: "2026", duration: "1ц 30м", genre: "Гэрлэлт", price: "4,400₮", poster: POSTER_BASE + "posters/25370.jpg", video: "", vip: true, featured: true },
  { id: 128, title: "Үхлийн зам", year: "2026", duration: "1ц 30м", genre: "Мафи, гэмт хэрэг", price: "4,400₮", poster: POSTER_BASE + "posters/25371.jpg", video: "", vip: true, featured: true },
  { id: 129, title: "Ирээдүйд дахин төрсөн элэнц эмээ (2)", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25372.jpg", video: "", vip: true, featured: true },
  { id: 130, title: "Ирээдүйгээс ирсэн тэрбумтан", year: "2026", duration: "1ц 30м", genre: "Тэрбумтан", price: "4,400₮", poster: POSTER_BASE + "posters/25373.jpg", video: "", vip: true, featured: true },
  { id: 131, title: "Дахин төрсөн мафийн босс", year: "2026", duration: "1ц 30м", genre: "Мафи, гэмт хэрэг", price: "4,400₮", poster: POSTER_BASE + "posters/25374.jpg", video: "", vip: true, featured: true },
  { id: 132, title: "Мафийн боссын гэрээт хайр", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25375.jpg", video: "", vip: true, featured: true },
  { id: 133, title: "Мафийн боссын бяцхан гүнж", year: "2026", duration: "1ц 30м", genre: "Гэр бүл", price: "4,400₮", poster: POSTER_BASE + "posters/25376.jpg", video: "", vip: true, featured: true },
  { id: 134, title: "Ааваа ээж ядуу биш, тэр тэрбумтаны охин", year: "2026", duration: "1ц 30м", genre: "Тэрбумтан", price: "4,400₮", poster: POSTER_BASE + "posters/25377.jpg", video: "", vip: true, featured: true },
  { id: 135, title: "Далдыг харагч тэрбумтан", year: "2026", duration: "1ц 30м", genre: "Тэрбумтан", price: "4,400₮", poster: POSTER_BASE + "posters/25378.jpg", video: "", vip: true, featured: true },
  { id: 136, title: "Ядуу нөхрийн нууц", year: "2026", duration: "1ц 30м", genre: "Гэрлэлт", price: "4,400₮", poster: POSTER_BASE + "posters/25379.jpg", video: "", vip: true, featured: true },
  { id: 137, title: "Саятан хүүтэй гуйлгачин ээж", year: "2026", duration: "1ц 30м", genre: "Тэрбумтан", price: "4,400₮", poster: POSTER_BASE + "posters/25380.jpg", video: "", vip: true, featured: true },
  { id: 138, title: "Мафийн босс бяцхан охины биед сэрсэн нь", year: "2026", duration: "1ц 30м", genre: "Мафи, гэмт хэрэг", price: "4,400₮", poster: POSTER_BASE + "posters/25381.jpg", video: "", vip: true, featured: true },
  { id: 139, title: "Мафийн боссын гэрээт эхнэр", year: "2026", duration: "1ц 30м", genre: "Гэрлэлт", price: "4,400₮", poster: POSTER_BASE + "posters/25382.jpg", video: "", vip: true, featured: true },
  { id: 140, title: "Мафийн боссын 18-тай гэргий", year: "2026", duration: "1ц 30м", genre: "Хайр дурлал", price: "4,400₮", poster: POSTER_BASE + "posters/25383.jpg", video: "", vip: true, featured: true },
  { id: 141, title: "Бодол уншдаг нөхөр ба хорон санаат эхнэр", year: "2026", duration: "1ц 30м", genre: "Гэрлэлт", price: "4,400₮", poster: POSTER_BASE + "posters/25405.jpg", video: "", vip: true, featured: true },
  { id: 142, title: "Тоглоомын хаан дүрэмгүй ертөнцийн ноён", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25406.jpg", video: "", vip: true, featured: true },
  { id: 143, title: "Цаг хугацаагаар аялагч тэнгэрлэг эмч", year: "2026", duration: "1ц 30м", genre: "Адал явдал", price: "4,400₮", poster: POSTER_BASE + "posters/25407.jpg", video: "", vip: true, featured: true },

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

function renderHTML() {
  const hero = MOVIES[0];
  return `<!DOCTYPE html>
<html lang="mn">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>КиноСан</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
  body{background:#0d0905;color:#fff;padding-bottom:76px}
  .topbar{display:flex;align-items:center;gap:10px;padding:12px 14px;position:sticky;top:0;background:rgba(13,9,5,.94);backdrop-filter:blur(8px);z-index:20;border-bottom:1px solid #24190d}
  .logo{display:flex;align-items:center;gap:8px;font-weight:800;font-size:18px;white-space:nowrap}
  .logo-icon{width:30px;height:30px;border-radius:50%;background:#f59e0b;color:#000;display:flex;align-items:center;justify-content:center;font-size:12px}
  .search{flex:1;background:#1a130b;border:1px solid #352514;border-radius:999px;padding:8px 14px;color:#fff;font-size:14px;outline:none}
  .wrap{padding:14px;max-width:680px;margin:0 auto}
  .hero{background:linear-gradient(180deg,#2a1c0d 0%,#120c07 100%);border:1px solid #3a2713;border-radius:18px;padding:16px;text-align:center;margin-bottom:16px}
  .hero-poster{position:relative;width:100%;max-width:260px;height:340px;margin:0 auto 14px;border-radius:14px;overflow:hidden;border:1px solid #4c3318;background:#1c140b}
  .hero-poster img{width:100%;height:100%;object-fit:cover;display:block}
  .hero-badge{position:absolute;left:8px;bottom:8px;background:rgba(0,0,0,.78);color:#fff;padding:4px 8px;border-radius:8px;font-size:12px}
  .hero h1{font-size:21px;margin-bottom:4px}
  .hero p{color:#cbbba0;font-size:13px;margin-bottom:14px}
  .btn-row{display:flex;gap:10px;justify-content:center}
  .btn{border:none;border-radius:12px;padding:11px 18px;font-weight:700;font-size:14px;cursor:pointer}
  .btn-primary{background:#f59e0b;color:#000}
  .btn-sec{background:#1c140c;color:#fff;border:1px solid #4b341c}
  .vip-box{background:linear-gradient(90deg,#2d1e0d,#1c1309);border:1px solid #4c3419;border-radius:16px;padding:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}
  .vip-tag{display:inline-block;background:#f59e0b;color:#000;font-size:11px;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:6px}
  .vip-box h3{font-size:17px;margin-bottom:2px}
  .vip-box p{font-size:12px;color:#cbbba0}
  .sec-head{display:flex;justify-content:space-between;align-items:center;margin:18px 0 10px}
  .sec-head h2{font-size:18px}
  .sec-head span{font-size:12px;color:#cbbba0}
  .genres{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px}
  .genre-card{background:linear-gradient(135deg,#2e1f0e,#171008);border:1px solid #3c2915;border-radius:14px;padding:14px;cursor:pointer}
  .genre-card b{display:block;font-size:15px;margin-bottom:2px}
  .genre-card small{color:#cbbba0;font-size:12px}
  .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
  .card{background:#171009;border:1px solid #2e2011;border-radius:12px;overflow:hidden;cursor:pointer}
  .card-img{position:relative;width:100%;aspect-ratio:2/3;background:linear-gradient(180deg,#30200f,#120c06)}
  .card-img img{width:100%;height:100%;object-fit:cover;display:block}
  .tag{position:absolute;top:6px;left:6px;background:#f59e0b;color:#000;font-size:10px;font-weight:800;padding:2px 6px;border-radius:6px}
  .play-dot{position:absolute;right:6px;bottom:6px;background:rgba(0,0,0,.72);color:#fff;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px}
  .card-title{padding:6px;font-size:12px;font-weight:600;line-height:1.25}
  .bottom-nav{position:fixed;bottom:0;left:0;right:0;background:#120c07;border-top:1px solid #2b1e10;display:flex;justify-content:space-around;padding:8px 0;z-index:30}
  .nav-item{color:#cbbba0;font-size:11px;text-align:center;cursor:pointer}
  .nav-item.active{color:#f59e0b;font-weight:700}
  .modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.8);display:none;align-items:center;justify-content:center;padding:14px;z-index:50}
  .modal{background:#19120a;border:1px solid #442f18;border-radius:16px;padding:16px;width:100%;max-width:420px;max-height:90vh;overflow:auto}
  .modal h3{margin-bottom:8px}
  .modal p{font-size:13px;color:#cbbba0;margin-bottom:10px;line-height:1.45}
  .bank-box{background:#120c07;border:1px solid #3c2915;border-radius:12px;padding:12px;font-size:13px;margin-bottom:12px;line-height:1.6}
  .input{width:100%;padding:10px 12px;border-radius:10px;border:1px solid #442f18;background:#120c07;color:#fff;margin-bottom:10px;font-size:14px}
  .hidden{display:none!important}
</style>
</head>
<body>
<div class="topbar">
  <div class="logo" onclick="showTab('home')"><div class="logo-icon">▶</div>КиноСан</div>
  <input id="searchInput" class="search" placeholder="Кино хайх" oninput="renderMovies()">
</div>

<div class="wrap">
  <div id="homeTab">
    <div class="hero">
      <div class="hero-poster">
        <img src="${hero.poster}" alt="${hero.title}">
        <div class="hero-badge">${hero.duration} • HD</div>
      </div>
      <h1>${hero.title}</h1>
      <p>${hero.genre} • ${hero.price}</p>
      <div class="btn-row">
        <button class="btn btn-primary" onclick="openMovie(${hero.id})">▶ Тоглуулах</button>
        <button class="btn btn-sec" onclick="openMovie(${hero.id})">ⓘ Дэлгэрэнгүй</button>
      </div>
    </div>

    <div class="vip-box">
      <div>
        <div class="vip-tag">Хямдарсан</div>
        <h3>5000 кино, 1 жил • 9,900₮</h3>
        <p>Нэг кино 4,400₮ • Дансаар шилжүүлээд баримт илгээнэ</p>
      </div>
      <button class="btn btn-primary" onclick="openPay(0,'vip')">Төлбөр<br>төлөх</button>
    </div>

    <div class="sec-head"><h2>Төрлөөр үзэх</h2><span>6 төрөл</span></div>
    <div class="genres" id="genreList"></div>

    <div class="sec-head"><h2>Санал болгох</h2><span id="recCount"></span></div>
    <div class="grid" id="recGrid"></div>
  </div>

  <div id="allTab" class="hidden">
    <div class="sec-head"><h2>Бүх кино</h2><span id="allCount"></span></div>
    <div class="grid" id="allGrid"></div>
  </div>

  <div id="meTab" class="hidden">
    <div class="bank-box">
      <h3 style="margin-bottom:8px">Миний бүртгэл</h3>
      <input id="mePhone" class="input" placeholder="Утасны дугаар">
      <input id="mePin" class="input" placeholder="4 оронтой PIN">
      <button class="btn btn-primary" style="width:100%" onclick="checkStatus()">Эрх шалгах</button>
      <p id="statusMsg" style="margin-top:10px;color:#f59e0b"></p>
    </div>
  </div>
</div>

<div class="bottom-nav">
  <div class="nav-item active" id="navHome" onclick="showTab('home')">⌂<br>Нүүр</div>
  <div class="nav-item" id="navAll" onclick="showTab('all')">⊞<br>Бүх кино</div>
  <div class="nav-item" id="navMe" onclick="showTab('me')">☺<br>Миний</div>
</div>

<div class="modal-bg" id="modalBg" onclick="if(event.target===this)closeModal()">
  <div class="modal" id="modalBody"></div>
</div>

<script>
const MOVIES = ${JSON.stringify(MOVIES)};
const GENRES = ${JSON.stringify(GENRES)};
let selectedGenre = "";

function showTab(t){
  document.getElementById("homeTab").classList.toggle("hidden", t!=="home");
  document.getElementById("allTab").classList.toggle("hidden", t!=="all");
  document.getElementById("meTab").classList.toggle("hidden", t!=="me");
  document.getElementById("navHome").classList.toggle("active", t==="home");
  document.getElementById("navAll").classList.toggle("active", t==="all");
  document.getElementById("navMe").classList.toggle("active", t==="me");
}

function cardHTML(m){
  const img = m.poster ? '<img src="'+m.poster+'" alt="'+m.title+'" loading="lazy" onerror="this.style.display=\'none\'">' : '';
  return '<div class="card" onclick="openMovie('+m.id+')">'
    + '<div class="card-img">'+img+'<span class="tag">'+(m.featured?'Нээлттэй':'Хуучин')+'</span><span class="play-dot">▶</span></div>'
    + '<div class="card-title">'+m.title+'</div></div>';
}

function renderGenres(){
  document.getElementById("genreList").innerHTML = GENRES.map(g =>
    '<div class="genre-card" onclick="filterGenre(\''+g.name+'\')"><b>'+g.name+'</b><small>'+g.count+'</small></div>'
  ).join("");
}

function filterGenre(name){
  selectedGenre = name;
  showTab("all");
  renderMovies();
}

function renderMovies(){
  const q = (document.getElementById("searchInput").value || "").toLowerCase().trim();
  const list = MOVIES.filter(m => (!q || m.title.toLowerCase().includes(q)) && (!selectedGenre || m.genre === selectedGenre));
  document.getElementById("recCount").textContent = MOVIES.length + " кино";
  document.getElementById("recGrid").innerHTML = MOVIES.map(cardHTML).join("");
  document.getElementById("allCount").textContent = list.length + " кино" + (selectedGenre ? " • " + selectedGenre : "");
  document.getElementById("allGrid").innerHTML = list.map(cardHTML).join("");
}

function openMovie(id){
  const m = MOVIES.find(x => x.id === id);
  if(!m) return;
  const img = m.poster ? '<img src="'+m.poster+'" style="width:100%;max-height:260px;object-fit:cover;border-radius:10px;margin-bottom:10px">' : '';
  const vid = m.video ? '<a href="'+m.video+'" target="_blank" class="btn btn-primary" style="display:block;text-align:center;text-decoration:none;margin-bottom:8px">▶ Видео үзэх</a>' : '';
  document.getElementById("modalBody").innerHTML = img
    + '<h3>'+m.title+'</h3>'
    + '<p>'+m.genre+' • '+m.duration+' • '+m.price+'</p>'
    + vid
    + '<button class="btn btn-primary" style="width:100%;margin-bottom:8px" onclick="openPay('+m.id+',\'single\')">1 кино авах — 4,400₮</button>'
    + '<button class="btn btn-sec" style="width:100%;margin-bottom:8px" onclick="openPay('+m.id+',\'vip\')">VIP (1 жил) — 9,900₮</button>'
    + '<button class="btn btn-sec" style="width:100%" onclick="closeModal()">Хаах</button>';
  document.getElementById("modalBg").style.display = "flex";
}

function openPay(movieId, plan){
  const price = plan === "vip" ? "9,900₮" : "4,400₮";
  document.getElementById("modalBody").innerHTML =
    '<h3>Төлбөр төлөх ('+price+')</h3>'
    + '<div class="bank-box">Банк: <b>ХААН банк</b><br>Данс: <b>5314473318</b><br>Нэр: <b>П.Бат-Эрдэнэ</b><br>Дүн: <b>'+price+'</b></div>'
    + '<input id="payPhone" class="input" placeholder="Таны утасны дугаар">'
    + '<input id="payPin" class="input" placeholder="4 оронтой PIN">'
    + '<input id="payNote" class="input" placeholder="Гүйлгээний утга / баримт">'
    + '<button class="btn btn-primary" style="width:100%;margin-bottom:8px" onclick="sendReceipt('+movieId+',\''+plan+'\')">Баримт илгээх</button>'
    + '<button class="btn btn-sec" style="width:100%" onclick="closeModal()">Хаах</button>';
  document.getElementById("modalBg").style.display = "flex";
}

async function sendReceipt(movieId, plan){
  const phone = document.getElementById("payPhone").value;
  const pin = document.getElementById("payPin").value;
  const note = document.getElementById("payNote").value;
  const res = await fetch("/api/receipt", {
    method:"POST",
    headers:{"content-type":"application/json"},
    body: JSON.stringify({ phone, pin, movieId, plan, note })
  });
  const data = await res.json();
  document.getElementById("modalBody").innerHTML = '<h3>Илгээгдлээ!</h3><p>'+(data.ok ? 'Төлбөрийн баримтыг хүлээн авлаа. Удахгүй эрхийг нээж өгнө.' : 'Алдаа гарлаа.')+'</p><button class="btn btn-primary" style="width:100%" onclick="closeModal()">Ойлголоо</button>';
}

async function checkStatus(){
  const p = document.getElementById("mePhone").value;
  const pin = document.getElementById("mePin").value;
  const res = await fetch("/api/status?phone="+encodeURIComponent(p)+"&pin="+encodeURIComponent(pin));
  const data = await res.json();
  document.getElementById("statusMsg").textContent = "Төлөв: " + (data.status || "unpaid");
}

function closeModal(){ document.getElementById("modalBg").style.display = "none"; }

renderGenres();
renderMovies();
</script>
</body>
</html>`;
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: JSON_HEADERS });
    }

    const url = new URL(request.url);
    const db = env.KINOSAN_DB;

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(renderHTML(), {
        headers: { "content-type": "text/html; charset=utf-8" }
      });
    }

    if (url.pathname === "/api/movies") {
      return new Response(JSON.stringify({ ok: true, movies: MOVIES }), { headers: JSON_HEADERS });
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
