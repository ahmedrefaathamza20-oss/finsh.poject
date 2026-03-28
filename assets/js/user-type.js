// الزر الأول
document.getElementById("button1").addEventListener("click", function() {
    window.location.href = "home-page.html"; // رابط الصفحة الأولى
});



document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("startMeetingBtn");

  if (!startBtn) {
    console.error("زر بدء الاجتماع مش موجود. لازم تضيف id='startMeetingBtn' للزر.");
    return;
  }

  startBtn.addEventListener("click", () => {
    const selected = document.querySelector('input[name="user"]:checked');

    if (!selected) {
      alert("اختار نوع المستخدم الأول");
      return;
    }

    // normal / deaf
    const role = selected.value || selected.id;

    // Room ID (تلقائي)
    const roomId = (crypto.randomUUID?.() || String(Date.now())).slice(0, 8);

    // خزّنهم (يفيدوا بعدين)
    localStorage.setItem("role", role);
    localStorage.setItem("roomId", roomId);

    // حسب كلامك: meeting-1 = صم وبكم, meeting-2 = شخص طبيعي
    let target = "";
    if (role === "deaf") target = "meeting-1.html";
    else if (role === "normal") target = "meeting-2.html";
    else {
      alert("اختيار غير معروف");
      return;
    }

    window.location.href = `${target}?room=${encodeURIComponent(roomId)}`;
  });
});