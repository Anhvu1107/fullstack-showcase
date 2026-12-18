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
  const box = document.querySelector("#identity"),
    vi = document.documentElement.lang === "vi";
  try {
    const res = await fetch("/api/session", { cache: "no-store" });
    if (!res.ok) throw Error();
    const { user } = await res.json();
    const text = document.createElement("span"),
      title = document.createElement("strong"),
      small = document.createElement("small"),
      link = document.createElement("a");
    title.textContent = user
      ? vi
        ? "Đã đăng nhập · Không gian riêng"
        : "Signed in · Personal workspace"
      : vi
        ? "Trải nghiệm bản chạy thật"
        : "Try the live apps";
    if (user) {
      const id = document.createElement("code");
      id.textContent = user.id;
      small.append(vi ? "Mã chia sẻ của bạn  " : "Your workspace ID  ", id);
    } else
      small.textContent = vi
        ? "Mở ứng dụng bất kỳ sau khi đăng nhập. Chỉ dùng dữ liệu mẫu."
        : "Open any project after signing in. Please use sample data only.";
    text.append(title, small);
    link.target = "_top";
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
    box.replaceChildren(text, link);
  } catch {
    box.textContent = vi
      ? "Không thể kết nối. Vui lòng tải lại trang."
      : "Connection unavailable. Reload to try again.";
  }
}
window.addEventListener("pageshow", identity);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) void identity();
});
