const langBtn = document.getElementById("langBtn");
const content = document.getElementById("content");

let isArabic = true;

langBtn.addEventListener("click", () => {
  if (isArabic) {
    // English mode
    content.innerHTML = `
      <h1>Eyad Mahmoud</h1>
      <p>Web developer specializing in creating professional websites using HTML, CSS, JavaScript, and Python.</p>
      <a href="https://wa.me/201068096367" target="_blank" class="btn">Contact on WhatsApp</a>
    `;
    langBtn.textContent = "العربية";
    document.body.dir = "ltr";
  } else {
    // Arabic mode
    content.innerHTML = `
      <h1>إياد محمود</h1>
      <p>مطور ويب متخصص في إنشاء مواقع احترافية باستخدام HTML وCSS وJavaScript وPython.</p>
      <a href="https://wa.me/201068096367" target="_blank" class="btn">تواصل على واتساب</a>
    `;
    langBtn.textContent = "English";
    document.body.dir = "rtl";
  }
  isArabic = !isArabic;
});
