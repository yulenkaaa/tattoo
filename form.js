///Telegram

const TOKEN = "8021711688:AAE7D3K3kVf7gNUXgNSsqc_jEMpQP-7lJnw";
const CHAT_ID = "1344739217";
document.getElementById("form_container").addEventListener("submit", function(e) {
  e.preventDefault();

  const form = e.target;

  const text = `
♦️♦️♦️ НОВИЙ ЗАПИС ♦️♦️♦️

Ім'я: ${form.firstname.value}
Прізвище: ${form.lastname.value}
Номер телефону: ${form.phone.value}
Електронна пошта: ${form.email.value}
Майстер: ${form.artists.value}
Дата: ${form.date.value}
Час: ${form.time.value}
Коментар: ${form.message.value || "—"}
  `;

  fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: text
    })
  })
  .then(() => {
    document.getElementById("status").innerText = "Заявку надіслано ✅";
    form.reset();
  })
  .catch(() => {
    document.getElementById("status").innerText = "Помилка, спробуйте ще раз ❌";
  });
});
