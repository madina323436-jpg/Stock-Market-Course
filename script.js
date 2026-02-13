const endTime = new Date().getTime() + 2 * 60 * 60 * 1000;

const countdownTimer = setInterval(() => {
  const now = new Date().getTime();
  const diff = endTime - now;

  if (diff <= 0) {
    clearInterval(countdownTimer);
    document.getElementById("countdown").innerHTML = "Offer Expired!";
    return;
  }

  const h = Math.floor(diff / (1000 * 60 * 60));
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById("countdown").innerText =
    String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  document.getElementById("timer").innerText =
    `${String(h).padStart(2,'0')} : ${String(m).padStart(2,'0')} : ${String(s).padStart(2,'0')}`;

}, 1000);

function toggleFAQ(el) {
  const p = el.nextElementSibling;
  p.style.display = p.style.display === "block" ? "none" : "block";
}