// غيّر الرقم أدناه إلى رقم واتساب مؤسستك بصيغة دولية دون + أو مسافات.
const WHATSAPP_NUMBER = "213XXXXXXXXX";

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const whatsappLink = document.getElementById("whatsappLink");
whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}`;
whatsappLink.target = "_blank";
whatsappLink.rel = "noopener";

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "السلام عليكم، أريد طلب عرض سعر لخدمة تنظيف.",
    `الاسم: ${data.get("name")}`,
    `الهاتف: ${data.get("phone")}`,
    `الخدمة: ${data.get("service")}`,
    `التفاصيل: ${data.get("details") || "لا توجد"}`
  ].join("\\n");

  if (WHATSAPP_NUMBER.includes("X")) {
    alert("قبل استقبال الطلبات، افتح ملف script.js واستبدل WHATSAPP_NUMBER برقم واتساب مؤسستك.");
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
