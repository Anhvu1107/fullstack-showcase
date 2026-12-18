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

async function identity() {
  const box = document.querySelector("#identity");
  const vi = document.documentElement.lang === "vi";
  const link = document.createElement("a");
  link.target = "_top";
  try {
    const response = await fetch("/api/session", { cache: "no-store" });
    if (!response.ok) throw Error();
    const { user } = await response.json();
    if (user) link.dataset.signedIn = "";
    link.href =
      (user ? "/signout-with-chatgpt" : "/signin-with-chatgpt") +
      "?return_to=" +
      encodeURIComponent(location.pathname + location.search);
    link.textContent = user
      ? vi
        ? "Đăng xuất"
        : "Sign out"
      : vi
        ? "Đăng nhập bằng ChatGPT"
        : "Sign in with ChatGPT";
  } catch {
    link.href = location.href;
    link.textContent = vi ? "Thử kết nối lại" : "Retry connection";
  }
  box.replaceChildren(link);
}
window.addEventListener("pageshow", identity);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) void identity();
});
