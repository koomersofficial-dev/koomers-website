// ===== EDIT THESE =====
const CFG = {
  portal: "https://koomers.lg.accuratess.com/",
  email: "koomersofficial@gmail.com",
  phone: "+20 106 292 4201",
  map: "6 Ahmed Zaki, Al Khassah, Hada'iq El Qobbah, Cairo Governorate 4381610",
  wa: "201062924201",
}; // wa = WhatsApp number, international format, digits only (e.g. 2010xxxxxxxx)
// ======================
const T = {
  en: {
    t_home: "Home",
    t_about: "About",
    t_partner: "Become a partner",
    t_market: "Marketplace",
    t_contact: "Contact",
    portal: "Partner portal",
    h1: "Every parcel, routed.",
    hs: "Koomers moves shipments across Egypt with live tracking and cash-on-delivery collection built in.",
    b1: "Become a partner",
    b2: "Contact us",
    sv: "What we run for you",
    s1: "Delivery",
    s1p: "Door-to-door delivery to every zone we cover.",
    s2: "Cash on delivery",
    s2p: "We collect cash from your customers and settle it to you on a fixed schedule.",
    s3: "Tracking",
    s3p: "Every status change is logged, with public tracking for your customers.",
    s4: "Returns",
    s4p: "Failed deliveries come back to you, with clear fees per zone.",
    hw: "How a shipment moves",
    p1: "Create",
    p1p: "You create the shipment in the partner portal.",
    p2: "Pick up",
    p2p: "Our courier collects it from you.",
    p3: "Deliver",
    p3p: "The parcel reaches your customer, and cash is collected if needed.",
    p4: "Settle",
    p4p: "Your payout arrives with fees deducted and recorded.",
    mk: "Koomers Marketplace is on its way",
    mkb: "See what is coming",
    ab: "About Koomers",
    ab1: "Koomers is an Egyptian logistics company built for online sellers. We pick up, deliver and collect cash so you can focus on selling.",
    ab2: "Our system tracks every shipment and every pound, from pickup to payout.",
    v1: "Clear pricing",
    v1p: "Prices follow the destination zone, with custom rates for partners.",
    v2: "Accountable",
    v2p: "Every shipment has a status trail and every settlement is recorded.",
    v3: "Built for Egypt",
    v3p: "Designed around how Egyptian commerce works, including cash on delivery.",
    ct: "Contact us",
    cts: "Tell us what you ship and where. We will reply with next steps.",
    nm: "Your name",
    ph: "Phone number",
    ms: "Message",
    sd: "Send on WhatsApp",
    ad: "Address",
    pn: "Phone",
    em: "Email",
    addr: "Cairo, Egypt",
    pt: "Ship with Koomers",
    pts: "Partner accounts are created by our team. Existing partners can sign in to the portal.",
    po: "Open partner portal",
    rq: "Request an account",
    q1: "Contact us",
    q1p: "Tell us about your business and shipping volume.",
    q2: "We set you up",
    q2p: "We create your account and agree your zone prices.",
    q3: "Start shipping",
    q3p: "Create shipments in the portal and track them live.",
    mt: "Koomers Marketplace",
    cs: "Coming soon",
    mts: "One place to buy from Egyptian sellers, delivered by Koomers.",
    nt: "Get notified",
    m1: "Delivery by Koomers",
    m1p: "Every order ships and is tracked through our network.",
    m2: "Egyptian sellers",
    m2p: "Shops from across Egypt, in one storefront.",
    m3: "Pay on delivery",
    m3p: "Pay when your order arrives.",
    ft: "Logistics for Egypt",
    rt: "All rights reserved",
  },
  ar: {
    t_home: "الرئيسية",
    t_about: "من نحن",
    t_partner: "كن شريكاً",
    t_market: "السوق",
    t_contact: "تواصل معنا",
    portal: "بوابة الشركاء",
    h1: "كل شحنة في مسارها الصحيح.",
    hs: "كومرز تنقل شحناتك في أنحاء مصر مع تتبع مباشر وتحصيل نقدي عند التسليم.",
    b1: "كن شريكاً",
    b2: "تواصل معنا",
    sv: "ما نديره لك",
    s1: "التوصيل",
    s1p: "توصيل من الباب إلى الباب لكل منطقة نغطيها.",
    s2: "الدفع عند الاستلام",
    s2p: "نحصّل النقدية من عملائك ونحوّلها لك وفق جدول ثابت.",
    s3: "التتبع",
    s3p: "نسجّل كل تغيير في حالة الشحنة، مع تتبع عام لعملائك.",
    s4: "المرتجعات",
    s4p: "الشحنات غير المسلّمة تعود إليك برسوم واضحة لكل منطقة.",
    hw: "كيف تتحرك الشحنة",
    p1: "الإنشاء",
    p1p: "تنشئ الشحنة من بوابة الشركاء.",
    p2: "الاستلام",
    p2p: "يستلمها المندوب منك.",
    p3: "التسليم",
    p3p: "تصل الشحنة إلى عميلك ويتم التحصيل عند الحاجة.",
    p4: "التسوية",
    p4p: "يصلك مستحقاتك بعد خصم الرسوم وتسجيلها.",
    mk: "سوق كومرز في الطريق",
    mkb: "اعرف ما القادم",
    ab: "عن كومرز",
    ab1: "كومرز شركة لوجستيات مصرية صُممت للبائعين عبر الإنترنت. نستلم ونوصّل ونحصّل النقدية لتتفرغ أنت للبيع.",
    ab2: "يتابع نظامنا كل شحنة وكل جنيه، من الاستلام حتى صرف المستحقات.",
    v1: "أسعار واضحة",
    v1p: "الأسعار حسب منطقة الوجهة، مع أسعار خاصة للشركاء.",
    v2: "مسؤولية كاملة",
    v2p: "لكل شحنة سجل حالات، وكل تسوية مسجّلة.",
    v3: "مصمم لمصر",
    v3p: "مبني على طريقة عمل التجارة في مصر، ومنها الدفع عند الاستلام.",
    ct: "تواصل معنا",
    cts: "أخبرنا ماذا تشحن وإلى أين. سنرد عليك بالخطوات التالية.",
    nm: "اسمك",
    ph: "رقم الهاتف",
    ms: "رسالتك",
    sd: "أرسل عبر واتساب",
    ad: "العنوان",
    pn: "الهاتف",
    em: "البريد الإلكتروني",
    addr: "القاهرة، مصر",
    pt: "اشحن مع كومرز",
    pts: "يقوم فريقنا بإنشاء حسابات الشركاء. الشركاء الحاليون يمكنهم تسجيل الدخول إلى البوابة.",
    po: "افتح بوابة الشركاء",
    rq: "اطلب حساباً",
    q1: "تواصل معنا",
    q1p: "أخبرنا عن نشاطك وحجم شحناتك.",
    q2: "نجهّز حسابك",
    q2p: "ننشئ حسابك ونتفق على أسعار المناطق.",
    q3: "ابدأ الشحن",
    q3p: "أنشئ الشحنات من البوابة وتابعها مباشرة.",
    mt: "سوق كومرز",
    cs: "قريباً",
    mts: "مكان واحد للشراء من بائعين مصريين، والتوصيل من كومرز.",
    nt: "أبلغني عند الإطلاق",
    m1: "توصيل من كومرز",
    m1p: "كل طلب يُشحن ويُتتبع عبر شبكتنا.",
    m2: "بائعون مصريون",
    m2p: "متاجر من كل أنحاء مصر في واجهة واحدة.",
    m3: "الدفع عند الاستلام",
    m3p: "ادفع عندما يصلك طلبك.",
    ft: "لوجستيات لمصر",
    rt: "جميع الحقوق محفوظة",
  },
};
const page = document.body.dataset.page,
  pages = [
    ["home", "index.html"],
    ["about", "about.html"],
    ["partner", "partner.html"],
    ["market", "marketplace.html"],
    ["contact", "contact.html"],
  ];
document.getElementById("hdr").outerHTML =
  `<header><div class="w"><a class="logo" href="index.html"><img src="assets/logo.png" alt="Koomers"></a><button class="menu" aria-label="Menu">☰</button><nav>${pages.map((p) => `<a href="${p[1]}" data-t="t_${p[0]}" class="${p[0] == page ? "on" : ""}"></a>`).join("")}<a href="${CFG.portal}" target="_blank" rel="noopener" data-t="portal"></a></nav><button class="lang"></button></div></header>`;
document.getElementById("ftr").outerHTML =
  `<footer><div class="w"><img src="assets/logo.png" alt="Koomers"><span><span data-t="ft"></span> · © ${new Date().getFullYear()} Koomers · <span data-t="rt"></span></span></div></footer>`;
document.querySelector(".menu").onclick = () =>
  document.querySelector("nav").classList.toggle("open");
document
  .querySelectorAll("[data-portal]")
  .forEach((a) => (a.href = CFG.portal));
document
  .querySelectorAll("[data-cfg]")
  .forEach((e) => (e.textContent = CFG[e.dataset.cfg]));
document
  .querySelectorAll("[data-mail]")
  .forEach((a) => (a.href = "mailto:" + CFG.email));
const mp = document.getElementById("map");
if (mp)
  mp.src =
    "https://maps.google.com/maps?q=" +
    encodeURIComponent(CFG.map) +
    "&output=embed";
function setLang(l) {
  try {
    localStorage.setItem("lang", l);
  } catch (e) {}
  document.documentElement.lang = l;
  document.documentElement.dir = l == "ar" ? "rtl" : "ltr";
  document
    .querySelectorAll("[data-t]")
    .forEach((e) => (e.textContent = T[l][e.dataset.t]));
  document.querySelector(".lang").textContent = l == "ar" ? "EN" : "عربي";
  document
    .querySelectorAll("[data-ph]")
    .forEach((e) => (e.placeholder = T[l][e.dataset.ph]));
  document.title = T[l]["t_" + page] + " | Koomers";
  window.L = l;
}
document.querySelector(".lang").onclick = () =>
  setLang(L == "ar" ? "en" : "ar");
let sv;
try {
  sv = localStorage.getItem("lang");
} catch (e) {}
setLang(sv || "ar");
const f = document.querySelector("form");
if (f)
  f.onsubmit = (e) => {
    e.preventDefault();
    const d = new FormData(f);
    window.open(
      "https://wa.me/" +
        CFG.wa +
        "?text=" +
        encodeURIComponent(
          d.get("m") + "\n\n" + d.get("n") + " - " + d.get("p"),
        ),
      "_blank",
      "noopener",
    );
  };
document
  .querySelectorAll("[data-cfg=phone]")
  .forEach((a) => (a.href = "tel:" + CFG.phone.replace(/\s/g, "")));
const io = new IntersectionObserver((es) =>
  es.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  }),
);
document.querySelectorAll(".rv").forEach((e) => io.observe(e));
(function () {
  const c = document.getElementById("net");
  if (!c) return;
  const x = c.getContext("2d"),
    rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let W,
    H,
    N = [],
    P = [];
  function init() {
    const r = c.getBoundingClientRect(),
      d = devicePixelRatio || 1;
    W = r.width;
    H = r.height;
    c.width = W * d;
    c.height = H * d;
    x.setTransform(d, 0, 0, d, 0, 0);
    N = Array.from({ length: Math.round((W * H) / 22000) }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
    }));
    P = [];
  }
  function draw() {
    x.clearRect(0, 0, W, H);
    const Ls = [];
    for (const a of N) {
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > W) a.vx *= -1;
      if (a.y < 0 || a.y > H) a.vy *= -1;
    }
    for (let i = 0; i < N.length; i++)
      for (let j = i + 1; j < N.length; j++) {
        const a = N[i],
          b = N[j],
          d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 170) {
          Ls.push([a, b]);
          x.strokeStyle = `rgba(242,118,11,${0.25 * (1 - d / 170)})`;
          x.beginPath();
          x.moveTo(a.x, a.y);
          x.lineTo(b.x, b.y);
          x.stroke();
        }
      }
    x.fillStyle = "rgba(242,118,11,.6)";
    for (const a of N) x.fillRect(a.x - 2, a.y - 2, 4, 4);
    if (Ls.length && P.length < 14 && Math.random() < 0.05)
      P.push({ l: Ls[(Math.random() * Ls.length) | 0], t: 0 });
    P = P.filter((p) => p.t < 1);
    x.fillStyle = "#FFB067";
    x.shadowColor = "#F2760B";
    x.shadowBlur = 12;
    for (const p of P) {
      p.t += 0.012;
      const [a, b] = p.l;
      x.fillRect(
        a.x + (b.x - a.x) * p.t - 3,
        a.y + (b.y - a.y) * p.t - 3,
        6,
        6,
      );
    }
    x.shadowBlur = 0;
    if (!rm) requestAnimationFrame(draw);
  }
  init();
  draw();
  addEventListener("resize", () => {
    init();
    rm && draw();
  });
})();
