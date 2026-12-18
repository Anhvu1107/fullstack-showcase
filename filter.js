const projects = [...document.querySelectorAll("article")];
const buttons = [...document.querySelectorAll("nav button")];
buttons.forEach((button, i) =>
  button.addEventListener("click", () => {
    buttons.forEach((item) =>
      item.setAttribute("aria-pressed", String(item === button)),
    );
    projects.forEach(
      (item) =>
        (item.hidden = !!i && item.dataset.group !== button.textContent.trim()),
    );
    document.querySelector("output").textContent =
      projects.filter((item) => !item.hidden).length +
      (document.documentElement.lang === "vi" ? " dự án" : " projects");
    const target = document.querySelector(".lang");
    const page = target.getAttribute("href").split("?")[0];
    target.setAttribute("href", i ? page + "?group=" + i : page);
  }),
);
const initialGroup = Number(new URLSearchParams(location.search).get("group"));
if (initialGroup && filtersExist(initialGroup)) buttons[initialGroup].click();
function filtersExist(index) {
  return Number.isInteger(index) && index > 0 && index < buttons.length;
}

if (
  ["localhost", "127.0.0.1"].includes(location.hostname) &&
  location.port === "4100"
) {
  for (const link of document.querySelectorAll("a[data-port]")) {
    link.href = "http://" + location.hostname + ":" + link.dataset.port + "/";
    const name = link.closest("article").querySelector("h2").textContent.trim();
    const action =
      document.documentElement.lang === "vi" ? "Mở ứng dụng" : "Open app";
    if (link.classList.contains("launch")) link.textContent = action;
    else link.setAttribute("aria-label", action + " " + name);
  }
}
