import { pageScroll } from "./motion.js";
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
const navigation = $("#nav");
function setMenu(open, restoreFocus = false) {
  menu.setAttribute("aria-expanded", open);
  navigation.hidden = !open;
  if (open) navigation.querySelector("a:not([hidden])").focus();
  else if (restoreFocus) menu.focus();
}
menu.addEventListener("click", () => setMenu(navigation.hidden));
navigation.addEventListener("click", event => {
  if (!event.target.closest("a")) return;
  setMenu(false);
  const target = document.getElementById(event.target.closest("a").hash.slice(1));
  if (target) {
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }
});
document.addEventListener("pointerdown", event => {
  if (!navigation.hidden && !event.target.closest(".site-header")) setMenu(false);
});
document.addEventListener("focusin", event => {
  if (!navigation.hidden && !event.target.closest(".site-header")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !navigation.hidden) setMenu(false, true);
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
dialog.onclose = () => {
  player.replaceChildren();
  pageScroll.start();
};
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
  pageScroll.stop();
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

function cover(item, eager = false) {
  const src = item.poster || (item.url && videoSource(item.url).cover);
  const box = element("span", "cover");
  if (src) {
    const img = new Image();
    img.alt = "";
    img.loading = eager ? "eager" : "lazy";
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
const selected = [...projects, ...films, ...shorts].filter(item => item.featured);
const entries = [];

function show(index) {
  const item = selected[index];
  const isVideo = Boolean(item.url);
  const mediaLink = isVideo ? element("button") : projectLink(item);
  mediaLink.className = "feature-media" + (item.portrait ? " portrait" : "");
  mediaLink.setAttribute("aria-label", (isVideo ? "Play " : "View ") + item.title);
  if (isVideo) mediaLink.onclick = () => play(item);
  const image = cover(item, true);
  if (item.coverAspectRatio) image.style.aspectRatio = item.coverAspectRatio;
  if (item.portrait && image.firstChild) {
    const blur = image.firstChild.cloneNode();
    blur.className = "backdrop";
    blur.onerror = () => blur.remove();
    image.prepend(blur);
  }
  const icon = element("span", "feature-action", isVideo ? "▶" : "")
  if (!isVideo) icon.append(element("span", "arrow-icon arrow-up-right"));
  icon.setAttribute("aria-hidden", "true");
  mediaLink.append(image, icon);

  const caption = element("figcaption", "feature-caption");
  const detail = element("div");
  detail.append(
    element("p", "eyebrow", item.category || item.role || "Video"),
    element("h3", "", item.title)
  );
  if (item.summary) detail.append(element("p", "", item.summary));
  const action = isVideo ? element("button") : projectLink(item);
  action.className = "text-link";
  action.textContent = isVideo ? "Watch edit" : (item.chapters?.length ? "View case study" : "Open project");
  action.append(" ", element("span", "arrow-icon arrow-up-right"));
  if (isVideo) action.onclick = () => play(item);
  caption.append(detail, action);

  const feature = element("figure", "feature");
  feature.append(mediaLink, caption);
  $("#feature").replaceChildren(feature);
  entries.forEach((entry, i) => entry.setAttribute("aria-pressed", i === index));
}

selected.forEach((item, index) => {
  const entry = element("button");
  const caption = element("span");
  caption.append(element("strong", "", item.title), element("small", "", item.category || item.role || "Video"));
  const arrow = element("span", "index-arrow arrow-icon arrow-up-right");
  arrow.setAttribute("aria-hidden", "true");
  entry.append(cover(item), caption, arrow);
  entry.onclick = () => show(index);
  $("#chooser").append(entry);
  entries.push(entry);
});
$("#portfolio").hidden = !selected.length;
if (selected.length) show(0);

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
    const icon = element("span", "play", "▶");
    icon.setAttribute("aria-hidden", "true");
    poster.append(icon);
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
if ($("#portfolio").hidden) $('nav a[href="#portfolio"]').hidden = true;

const reel = $("#short-form .gallery");
const previous = $("#short-prev");
const next = $("#short-next");
function syncReel() {
  const max = reel.scrollWidth - reel.clientWidth;
  $(".reel-controls").hidden = max < 2;
  previous.disabled = reel.scrollLeft < 2;
  next.disabled = reel.scrollLeft >= max - 2;
}
function scrollReel(direction) {
  reel.scrollBy({ left: direction * reel.clientWidth * .84 });
}
previous.onclick = () => scrollReel(-1);
next.onclick = () => scrollReel(1);
reel.addEventListener("scroll", syncReel, { passive: true });
new ResizeObserver(() => requestAnimationFrame(syncReel)).observe(reel);

for (const project of projects) {
  const row = element("article");
  const link = projectLink(project);
  link.textContent = project.title;
  const title = element("h3");
  title.append(link);
  const details = element("div");
  details.append(title, element("span", "project-category", project.category));
  const links = element("div", "project-links");
  for (const [url, action] of [[project.live, "Open app"], [project.source, "View source"]]) {
    if (!url) continue;
    const external = element("a", "", action)
    external.append(" ", element("span", "arrow-icon arrow-up-right"));
    external.href = url;
    links.append(external);
  }
  row.append(details, element("p", "", project.summary), links);
  $("#work-list").append(row);
}

if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior: "instant"});
