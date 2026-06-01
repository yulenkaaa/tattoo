///Telegram

const TOKEN = "8021711688:AAE7D3K3kVf7gNUXgNSsqc_jEMpQP-7lJnw";
const CHAT_ID = "1344739217";
document.getElementById("form_container").addEventListener("submit", function(e) {
  e.preventDefault();

  const form = e.target;

  const text = `
♦️♦️♦️ NEW ENTRY ♦️♦️♦️

Name: ${form.firstname.value}
Surname: ${form.lastname.value}
Phone number: ${form.phone.value}
Email: ${form.email.value}
Master: ${form.artists.value}
Date: ${form.date.value}
Time: ${form.time.value}
Comment: ${form.message.value || "—"}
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
    document.getElementById("status").innerText = "Application submitted ✅";
    form.reset();
  })
  .catch(() => {
    document.getElementById("status").innerText = "Error, please try again ❌";
  });
});
