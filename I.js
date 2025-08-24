// === Подключение анимаций через anime.js ===

// Анимация фона
anime({
  targets: 'body',
  backgroundColor: [
    { value: '#020024' },
    { value: '#090979' },
    { value: '#000000' }
  ],
  duration: 8000,
  easing: 'linear',
  direction: 'alternate',
  loop: true
});

// Анимация появления секций
anime({
  targets: 'section',
  translateY: [100, 0],
  opacity: [0, 1],
  delay: anime.stagger(300),
  easing: 'easeOutExpo'
});

// Геометрические фигуры
function animateShapes() {
  anime({
    targets: '.shape',
    translateX: () => anime.random(-200, 200),
    translateY: () => anime.random(-200, 200),
    rotate: () => anime.random(0, 360),
    scale: () => anime.random(0.5, 1.5),
    duration: 4000,
    easing: 'easeInOutSine',
    complete: animateShapes
  });
}
animateShapes();

// Плавное проявление при скролле
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      anime({
        targets: entry.target,
        opacity: [0, 1],
        translateY: [50, 0],
        duration: 1000,
        easing: 'easeOutExpo'
      });
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


// === Форма с отправкой в Telegram ===
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = form.elements['name'].value;
    const email = form.elements['email'].value;
    const message = form.elements['message'].value;

    const telegramBotToken = "8422248093:AAHfgyXlTxZB_PQxStEQT-OAvaMDk_uU2rI"; // твой токен
    const chatId = "7316921048"; // твой chat_id
    const text = `📩 Новое сообщение с сайта:\n\n👤 Имя: ${name}\n📧 Email: ${email}\n💬 Сообщение: ${message}`;

    try {
      const response = await fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text: text })
      });

      if (response.ok) {
        alert("✅ Сообщение отправлено!");
        form.reset();
      } else {
        alert("❌ Ошибка при отправке.");
      }
    } catch (error) {
      alert("🚫 Нет соединения с Telegram.");
      console.error(error);
    }
  });
}
