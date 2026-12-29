import { projects } from "./content/projects.js";
import { longForm, shortForm } from "./content/videos.js";

const $ = selector => document.querySelector(selector);
function element(tag, className = "", text = "") {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

const menu = $(".menu");
function setMenu(open) {
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close" : "Menu";
  $("#nav").classList.toggle("open", open);
}
menu.onclick = () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  setMenu(open);
  if (open) $("#nav a").focus();
};
document.addEventListener("focusin", event => {
  if (!event.target.closest("header")) setMenu(false);
});
$("#nav").onclick = () => setMenu(false);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

function videoSource(url) {
  if (!URL.canParse(url, location.href)) return {};
  const { hostname, pathname, searchParams } = new URL(url, location.href);
  const host = hostname.replace(/^(www\.|m\.)/, "");
  const parts = pathname.split("/").filter(Boolean);
  if (["youtube.com", "youtube-nocookie.com", "youtu.be"].includes(host)) {
    const id = host === "youtu.be" ? parts[0] : searchParams.get("v") || parts[1];
    if (!/^[\w-]{11}$/.test(id)) return {};
    return {
      embed: "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&playsinline=1",
      cover: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"
    };
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const index = parts.findIndex(value => /^\d+$/.test(value));
    if (index < 0) return {};
    const embed = new URL("https://player.vimeo.com/video/" + parts[index]);
    const hash = searchParams.get("h") || parts[index + 1];
    if (hash) embed.searchParams.set("h", hash);
    embed.searchParams.set("autoplay", "1");
    return { embed: embed.href };
  }
  return { mp4: /\.mp4$/i.test(pathname) };
}

const dialog = $("dialog");
const player = $("#player");
$(".close").onclick = () => dialog.close();
dialog.onclose = () => player.replaceChildren();
dialog.onclick = event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
};

function play(video) {
  const { embed, mp4 } = videoSource(video.url);
  $("#playing").textContent = video.title;
  $("#original").href = video.url;
  dialog.classList.toggle("portrait", video.portrait);
  const error = () => player.replaceChildren(element("p", "", "This video couldn’t load. Open the original below."));
  player.replaceChildren();
  dialog.showModal();
  if (!embed && !mp4) return error();

  const media = element(mp4 ? "video" : "iframe");
  media.title = video.title;
  media.onerror = () => {
    if (media.isConnected) error();
  };
  if (mp4) {
    media.controls = true;
    media.playsInline = true;
    media.autoplay = true;
    if (video.poster) media.poster = video.poster;
    media.onloadedmetadata = () => {
      if (media.isConnected) dialog.classList.toggle("portrait", media.videoHeight > media.videoWidth);
    };
  } else {
    media.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture";
    media.allowFullscreen = true;
  }
  media.src = embed || video.url;
  player.append(media);
}

function cover(item) {
  const src = item.poster || (item.url && videoSource(item.url).cover);
  const box = element("span", "cover");
  if (src) {
    const img = new Image();
    img.alt = "";
    img.loading = "lazy";
    img.onerror = () => {
      const fallback = item.url && videoSource(item.url).cover;
      if (fallback && img.src !== fallback) img.src = fallback;
      else img.remove();
    };
    img.src = src;
    box.append(img);
  }
  return box;
}

function projectLink(item) {
  const link = element("a");
  link.href = item.slug && item.chapters?.length
    ? "project.html?id=" + encodeURIComponent(item.slug)
    : item.live || item.source;
  return link;
}

const films = longForm.map(video => ({ ...video, portrait: false }));
const shorts = shortForm.map(video => ({ ...video, portrait: true }));
function renderGallery(id, videos) {
  if (!videos.length) return;
  const section = $("#" + id);
  section.hidden = false;
  const anchor = element("a", "", section.querySelector("h3").textContent);
  anchor.href = "#" + id;
  $("#formats").append(anchor);
  for (const video of videos) {
    const button = element("button", "video-card");
    const poster = cover(video);
    poster.append(element("i", "play"));
    button.append(poster, element("span", "", video.title));
    const credit = [video.role, video.year].filter(Boolean).join(" · ");
    if (credit) button.append(element("small", "", credit));
    button.onclick = () => play(video);
    section.querySelector(".gallery").append(button);
  }
}
renderGallery("long-form", films);
renderGallery("short-form", shorts);
$("#video").hidden = !(films.length || shorts.length);
if ($("#video").hidden) $('nav a[href="#video"]').hidden = true;

for (const project of projects) {
  const row = element("article");
  const link = projectLink(project);
  link.textContent = project.title;
  const title = element("h3");
  title.append(link);
  const links = element("div", "project-links");
  for (const [url, action] of [[project.live, "Open app"], [project.source, "View source"]]) {
    if (!url) continue;
    const external = element("a", "", action + " ↗");
    external.href = url;
    links.append(external);
  }
  row.append(title, element("p", "", project.summary), links);
  $("#work-list").append(row);
}

if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior: "instant"});
