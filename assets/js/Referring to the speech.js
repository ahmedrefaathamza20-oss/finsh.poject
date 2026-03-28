document.addEventListener("DOMContentLoaded", async () => {
  const video = document.getElementById("camVideo");
  const translatedEl = document.getElementById("translatedText");
  const speakBtn = document.getElementById("speakBtn");

  // تأكد إن العناصر موجودة
  if (!video || !translatedEl) {
    console.error("Missing elements:", { video, translatedEl, speakBtn });
    return;
  }

  let stream = null;
  let lastText = "";

  function setTranslation(text) {
    lastText = text || "";
    translatedEl.textContent = lastText || "....";
  }

  // 1) فتح الكاميرا
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    video.srcObject = stream;

    // بعض المتصفحات تحتاج play
    await video.play().catch(() => {});
  } catch (err) {
    console.error(err);
    alert("مش قادر أشغل الكاميرا. اعمل Allow من المتصفح أو اقفل أي برنامج ماسك الكاميرا.");
    return;
  }

  // 2) Demo نصوص
  const demo = ["ممكن تساعدني؟", "أنا محتاج ماء", "شكراً", "مع السلامة"];
  let i = 0;
  setInterval(() => {
    setTranslation(demo[i % demo.length]);
    i++;
  }, 1500);

  // 3) استماع (Text-to-Speech)
  speakBtn?.addEventListener("click", () => {
    if (!lastText) return;
    const u = new SpeechSynthesisUtterance(lastText);
    u.lang = "ar";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  });

  // 4) اقفل الكاميرا عند الخروج
  window.addEventListener("beforeunload", () => {
    stream?.getTracks()?.forEach(t => t.stop());
  });
});