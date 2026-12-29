# Narexh — Naresh Choudhary

Static HTML, CSS and JavaScript for the portfolio. Vercel can serve the repository root directly. To preview locally, run `python3 -m http.server 8000` in this directory and visit [localhost](http://localhost:8000/). Use an HTTP server so the browser can load the JavaScript modules.

## The studio and archive

The one-screen studio in [index.html](index.html) includes its own styles, animation logic and embedded fonts. The studio reads the same two content lists as the [work archive](archive.html). Scroll down or choose **portfolio** to enter the laptop. Use the arrow keys, swipe, or select the laptop screen to switch cases. **My studio** returns from the laptop. The badge links to About.

The studio photography and transition stream from the supplied Higgs and CloudFront URLs. The animated previews for Afterlight and 35mm are silent browser captures of the public projects. Visitors who prefer reduced motion see still covers. The archive keeps native scrolling and the original video links.

## Add a video

Open [content/videos.js](content/videos.js). Paste an object between the square brackets of the appropriate list, including the trailing comma. Replace the sample details before saving. The order in each list sets the order on the page.

For a **long-form** film, add this to `longForm`. The first entry makes [Long form](index.html#long-form) visible. A landscape poster at 1280 × 720 fits the grid.

```js
{
  title: "Film title",
  url: "https://www.youtube.com/watch?v=VIDEO_ID",
  poster: "assets/posters/film.webp",
  year: 2026,
  role: "Editor",
  featured: true,
  summary: "What the film is about and what I edited.",
},
```

For a **short**, add this to `shortForm`. The [Short form](index.html#short-form) contact sheet uses portrait images, ideally 720 × 1280.

```js
{
  title: "Short title",
  url: "https://www.youtube.com/shorts/VIDEO_ID",
  poster: "assets/posters/short.webp",
  role: "Editing and motion graphics",
},
```

- Supply a title and a URL. YouTube watch, Shorts and youtu.be links, Vimeo links and direct MP4 URLs are supported. Use an embeddable video. The player also links to the original.
- Drop your WebP, JPG or PNG in [assets/posters/](assets/posters/) and use the exact filename, including case. Omit `poster` for automatic YouTube thumbnails or a plain play tile for other providers. A portrait crop from your edit gives the best result for Shorts.
- The year, role, featured flag and summary are optional. Use a short sentence for featured work. Playback starts on selection and the player is removed when you close it.
- Keep a list empty with `[]` to hide that gallery.

## Add a project

Paste this into the `projects` list in [content/projects.js](content/projects.js). Edit the description to include your contribution and any collaborators. Omit `live` when only the source is public.

```js
{
  title: "Project name",
  category: "Web app",
  summary: "What I built and who uses it.",
  source: "https://github.com/nareshfr/REPOSITORY",
  live: "https://example.com/",
  poster: "assets/posters/project.webp",
  featured: true,
},
```

Set `featured: true` to show an item on the [laptop](index.html#portfolio). Featured projects appear first, then long-form films and shorts, each in list order. Include a poster for reduced motion. For a moving project preview add a field such as `preview: "assets/demo.webm",` pointing to a silent WebM or MP4. Featured videos can play directly from their URL. Omit the flag to keep an item in its regular section.

Project titles open the live URL or source by default. For a case study, follow the 35mm example and add a unique `slug`, `tools` and a `chapters` list. Each chapter takes a title, text and optionally an image path and descriptive alt text. Its address is `project.html?id=YOUR_SLUG`.

## Media

The [Afterlight](https://github.com/nareshfr/afterlight) stills come from the playable chase, holographic preview and amber dunes captures. The [35mm](https://github.com/nareshfr/35mm) cover uses its social image. The case study shows the [guest app](https://35mm.social/) home and Taste Galaxy. The nine portrait posters come from Naresh's original YouTube uploads. [Geist](assets/fonts/OFL.txt) is bundled under the SIL Open Font License.
