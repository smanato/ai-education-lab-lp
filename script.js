const launchTime = Date.parse(document.getElementById("launch-time").dateTime);
const launchStatus = document.getElementById("launch-status");
const openingLabels = document.querySelectorAll("#hero-opening, [data-opening-label]");
const countdown = document.getElementById("time-left");
const remainingLabel = document.getElementById("time-remaining");
const checkoutLinks = document.querySelectorAll("[data-checkout-url]");
let timer;

const masthead = document.querySelector(".masthead");
if (masthead && "ResizeObserver" in window) {
  const updateAnchorOffset = () => {
    const height = Math.ceil(masthead.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--anchor-offset", `${height + 12}px`);
  };
  updateAnchorOffset();
  new ResizeObserver(updateAnchorOffset).observe(masthead);
}

function showLaunchState() {
  window.clearTimeout(timer);
  const remaining = launchTime - Date.now();

  if (remaining > 0) {
    const totalMinutes = Math.ceil(remaining / 60000);
    const days = Math.floor(totalMinutes / 1440);
    const hours = Math.floor((totalMinutes % 1440) / 60);
    const minutes = totalMinutes % 60;
    remainingLabel.textContent = `あと ${days ? days + "日 " : ""}${days || hours ? hours + "時間 " : ""}${minutes}分`;
    countdown.hidden = false;
    timer = window.setTimeout(showLaunchState, remaining % 60000 || 60000);
    return;
  }

  countdown.hidden = true;
  for (const label of openingLabels) {
    label.textContent = "参加申し込み受付中";
  }
  launchStatus.replaceChildren(
    "ご希望のプランを", document.createElement("wbr"),
    "選んで、", document.createElement("wbr"),
    "申し込み画面へ", document.createElement("wbr"),
    "お進みください。"
  );
  for (const link of checkoutLinks) {
    const state = link.closest(".plan").querySelector(".plan-state");
    if (link.dataset.checkoutUrl) {
      link.href = link.dataset.checkoutUrl;
      link.hidden = false;
      state.hidden = true;
    } else {
      state.replaceChildren("申し込み先を", document.createElement("wbr"), "準備しています");
    }
  }
}

for (const link of checkoutLinks) {
  link.addEventListener("click", () => {
    try {
      sessionStorage.setItem("aiEducationLabClicked", "true");
    } catch {
      // The checkout link still works if the browser disables storage.
    }
  });
}

for (const button of document.querySelectorAll("[data-copy]")) {
  const promptText = document.getElementById(button.dataset.copy);
  const result = button.parentElement.querySelector(".copy-result");
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(promptText.textContent);
      result.textContent = "聞き方をコピーしました。";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(promptText);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      result.replaceChildren("上の文章を選択して", document.createElement("wbr"), "コピーしてください。");
    }
  });
}

showLaunchState();
window.addEventListener("pageshow", showLaunchState);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) showLaunchState();
});
