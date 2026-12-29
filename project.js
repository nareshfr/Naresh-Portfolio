import { projects } from "./content/projects.js";

const slug = new URLSearchParams(location.search).get("id");
const project = projects.find(item => item.slug === slug && item.chapters?.length);

if (project) {
  document.title = project.title + " — Naresh Choudhary";
  document.querySelector("h1").textContent = project.title;
  document.querySelector("#category").textContent = [project.category, project.tools].filter(Boolean).join("  /  ");
  document.querySelector(".summary").textContent = project.summary;

  for (const [url, action] of [[project.live, "Open app"], [project.source, "View source"]]) {
    if (!url) continue;
    const link = document.createElement("a");
    link.href = url;
    link.textContent = action + " ";
    const arrow = document.createElement("span");
    arrow.className = "arrow-icon arrow-up-right";
    link.append(arrow);
    document.querySelector(".actions").append(link);
  }

  for (const chapter of project.chapters) {
    const section = document.createElement("section");
    const title = document.createElement("h2");
    title.textContent = chapter.title;
    const text = document.createElement("p");
    text.textContent = chapter.text;
    section.append(title, text);
    if (chapter.image) {
      const image = new Image();
      image.src = chapter.image;
      image.alt = chapter.alt;
      section.append(image);
    }
    document.querySelector("#chapters").append(section);
  }
}
