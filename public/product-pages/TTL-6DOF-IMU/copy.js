const english = document.documentElement.lang === "en";
const statusLine = document.querySelector(".copy-status");
for (const button of document.querySelectorAll("[data-copy]")) {
  const source = document.getElementById(button.dataset.copy);
  const label = button.textContent;
  let reset;
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(source.textContent);
      button.textContent = english ? "Copied" : "已复制";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(source);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = english ? "Copy manually" : "请手动复制";
    }
    statusLine.textContent = button.textContent;
    clearTimeout(reset);
    reset = setTimeout(() => { button.textContent = label; }, 2400);
  });
}
