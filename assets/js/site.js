// Durrat Al Qassim Chalet — Shared JS Helpers (Official Dual Numbers + Partner Attribution)
window.DURRA = {
  name: "شاليه درة القصيم",
  owner: "صالح الرشيد",
  address: "القاع البارد، بريدة 52363، القصيم",
  coords: { lat: 26.344813, lng: 44.021563, plusCode: "7HR682VC+WJ" },
  mapsUrl: "https://maps.app.goo.gl/77HDFperJjV2dSuv9?g_st=ac",
  siteUrl: "https://nanamiturknanaturk-rgb.github.io/durrat-al-qassim/",
  cfUrl: "https://durra-alqassim.pages.dev",
  email: "doort00qassim@gmail.com",
  phones: {
    primary: { local: "0553453710", intl: "966553453710", label: "الرقم الأساسي" },
    secondary: { local: "0565858321", intl: "966565858321", label: "الرقم الثاني الرسمي" }
  }
};

function getPartnerRef() {
  const params = new URLSearchParams(window.location.search);
  const urlRef = params.get("ref");
  if (urlRef && urlRef.trim()) {
    const clean = urlRef.trim().slice(0, 40).replace(/[<>"']/g, "");
    try { localStorage.setItem("durra_ref", clean); } catch(e) {}
    return clean;
  }
  try { return localStorage.getItem("durra_ref") || ""; } catch(e) { return ""; }
}

function waLink(target, message) {
  const phone = target === "secondary" ? DURRA.phones.secondary.intl : DURRA.phones.primary.intl;
  const ref = getPartnerRef();
  let fullMsg = message || "السلام عليكم، أستفسر عن توفر شاليه درة القصيم (القاع البارد، بريدة).";
  if (ref && !fullMsg.includes(ref)) {
    fullMsg += `\nكود الإحالة/الشريك: ${ref}`;
  }
  return `https://wa.me/${phone}?text=${encodeURIComponent(fullMsg)}`;
}

function copyText(text, btn) {
  if (!navigator.clipboard) {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand("copy"); document.body.removeChild(ta);
  } else {
    navigator.clipboard.writeText(text);
  }
  if (btn) {
    const old = btn.textContent;
    btn.textContent = "✅ تم النسخ!";
    setTimeout(() => { btn.textContent = old; }, 1800);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Show partner referral banner if ?ref= present
  const ref = getPartnerRef();
  const rb = document.getElementById("refBanner");
  if (rb && ref) {
    rb.innerHTML = `🤝 أهلاً بك! وصلت عبر شريكنا المعتمد (كود: <span dir="ltr">${ref}</span>) — سيُرفق الكود تلقائياً عند مراسلتنا لتثبيت أولوية الرد.`;
    rb.classList.add("show");
  }

  // Mobile nav toggle
  const mb = document.querySelector(".menu-btn");
  const nl = document.querySelector(".nav-links");
  if (mb && nl) {
    mb.addEventListener("click", () => nl.classList.toggle("open"));
  }

  // Update floating WhatsApp links with ref if present
  document.querySelectorAll("[data-wa]").forEach(a => {
    const which = a.getAttribute("data-wa");
    const msg = a.getAttribute("data-msg") || "";
    a.setAttribute("href", waLink(which, msg));
  });

  // Gallery filter
  const fbtns = document.querySelectorAll(".filter-btn[data-filter]");
  const gitems = document.querySelectorAll(".gallery-item[data-cat]");
  fbtns.forEach(b => {
    b.addEventListener("click", () => {
      fbtns.forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      const cat = b.getAttribute("data-filter");
      gitems.forEach(it => {
        const cats = (it.getAttribute("data-cat") || "").split(" ");
        it.classList.toggle("hidden", cat !== "all" && !cats.includes(cat));
      });
    });
  });

  // Lightbox
  const lb = document.getElementById("lightbox");
  if (lb) {
    const lbImg = lb.querySelector("img");
    const lbCap = lb.querySelector(".lightbox-cap");
    gitems.forEach(it => {
      it.addEventListener("click", () => {
        const im = it.querySelector("img");
        lbImg.src = im.src;
        lbImg.alt = im.alt;
        lbCap.textContent = it.querySelector("span")?.textContent || im.alt;
        lb.classList.add("open");
      });
    });
    lb.addEventListener("click", (e) => {
      if (e.target === lb || e.target.classList.contains("lightbox-close")) lb.classList.remove("open");
    });
  }
});
