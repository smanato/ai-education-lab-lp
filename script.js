const deadline = new Date("2026-04-30T23:59:59+09:00").getTime();
const countdown = document.getElementById("countdown");

function pad(value) {
  return String(value).padStart(2, "0");
}

function renderCountdown() {
  const diff = Math.max(0, deadline - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  countdown.textContent = `${days}日 ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

document.querySelectorAll("[data-cta]").forEach((link) => {
  link.addEventListener("click", () => {
    sessionStorage.setItem("aiEducationLabClicked", "true");
  });
});

renderCountdown();
setInterval(renderCountdown, 1000);
