# Naresh Choudhary

Static HTML, CSS and JavaScript for the portfolio. Vercel can serve the repository root directly. To preview locally, run `python3 -m http.server 8000` in this directory and visit [localhost](http://localhost:8000/). Use an HTTP server so the browser can load the JavaScript modules.

## Change the hero background

Put the media in `assets/` and update [content/site.js](content/site.js).

- For a still, set `image: "assets/my-cover.webp"` and leave `video` empty.
- For a moving background, set `video: "assets/my-reel.mp4"`. Optionally set `image` to the still shown before playback and when reduced motion is enabled.
- Leave both values as `""` for a plain black hero. The background video is always muted.

## Add a video

Open [content/videos.js](content/videos.js). Paste an object between the square brackets of the appropriate list, including the trailing comma. Replace the sample details before saving. The order in each list sets the order on the page.

### Horizontal videos

Add landscape videos to `longForm`, even if they’re short. The first entry shows the [Long form](index.html#long-form) section in the Video Library. Use a 16:9 poster, such as 1280 × 720.

```js
{
  title: "Film title",
  url: "https://www.youtube.com/watch?v=VIDEO_ID",
  poster: "assets/posters/film.webp",
  year: 2026,
  role: "Editor",
},
```

### Vertical videos and Shorts

Add portrait videos to `shortForm`. The [Short form](index.html#short-form) carousel uses 9:16 posters, such as 720 × 1280.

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

## Pin or replace a video in Selected Work

In [content/videos.js](content/videos.js), the current pinned video is **Real Estate Ad** in `shortForm`.

1. Add the video you want to pin to `longForm` or `shortForm`.
2. Put `featured: true,` in its entry. Add a `summary` if you want a caption in Selected Work.
3. Remove `featured: true` from **Real Estate Ad** to keep it in the library and remove its pin.

To replace the existing ad everywhere, edit its `title`, `url`, `poster`, and `summary` directly and keep `featured: true`. You can pin multiple videos. Selected Work lists featured projects first, then pinned horizontal videos and pinned shorts in list order.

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

Set `featured: true` to include an item in [Selected work](index.html#portfolio). Featured projects appear first, then long-form films and shorts, each in list order. The first item supplies the initial featured cover. Choose a wide still with the subject near the middle. Omit the flag to keep an item in its regular section.

Project titles open the live URL or source by default. For a case study, follow the 35mm example and add a unique `slug`, `tools` and a `chapters` list. Each chapter takes a title, text and optionally an image path and descriptive alt text. Its address is `project.html?id=YOUR_SLUG`.

## Media

The opening uses a silent loop cut from Naresh’s [Afterlight](https://github.com/nareshfr/afterlight) screen recording. The supplied Holographic cockpit still appears in Selected Work, the featured project link, and the first chapter of the case study. The [35mm](https://github.com/nareshfr/35mm) cover uses its social image. The case study shows the [guest app](https://35mm.social/) home and Taste Galaxy. The nine portrait posters come from Naresh's original YouTube uploads. [Geist](assets/fonts/OFL.txt) is bundled under the SIL Open Font License.
