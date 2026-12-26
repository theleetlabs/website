# theleetlabs website

A static site with no build step. Preview it with:

```sh
python3 -m http.server 4137
```

Then open http://localhost:4137. To deploy, upload this folder to any static host.

- `index.html` is the home page. It only shows what has been released. Each release gets its own folder with the details, like `leet-type/`.
- `updates.html` is where people ask for updates, and `privacy.html` says what we collect. `fonts.html` only forwards old links to `leet-type/`.
- `site.js` runs the letters at the bottom of every page and the message about the fonts repo. `home.js` runs the three font samples. The logo that builds itself at the top of the home page is an inline SVG in `index.html`, moved by `style.css`. `main.js` runs the gallery and playground on the Leet Type page.
- Light mode is the default. `theme.js` remembers when someone picks dark.
- The style and script links end in `?v=4`. Raise the number on every page when you change those files, so visitors don't get old copies.
- The header and footer are repeated on all four pages, so change them in each one.
- The Discord invite is in the header and footer of all four pages, and on a button on the home page. If the invite changes, replace it in each one.
- Don't name unreleased products anywhere in this folder, including comments, file names and form values. Use the category and "Beta coming soon".
- `style.css` starts with the colour and font variables.
- Each gallery picture has two files in `assets/img`: 2000 px wide, and a `-1200` copy for smaller screens. To add one, copy a `<figure>` in `#gallery`.
- `assets/fonts` includes the licences for the three Leet fonts (SIL OFL). Keep them with the fonts.
- The font download buttons link to the v0.6 release of `theleetlabs/leet-type`. Update the links, versions and sizes when there is a new release.
- When the fonts change, replace the `.woff2` files and update the `data-has` character ranges in `leet-type/index.html`.
- `404.html` uses root-relative paths, so it expects the site to be at the top of a domain.
- `assets/img/share.png` is the link preview image. Its full address is set in `og:image` on each page.
- `CNAME` tells GitHub Pages to serve the site at theleetlabs.com. Other hosts ignore it.
- For now, the button in `updates.html` opens an email to hello@theleetlabs.com with the ticked topics filled in. To switch to Buttondown, bring back the form from the commit "Add privacy page", add the Buttondown username to the end of its `action`, remove `disabled` from its button, and update `privacy.html`. Keep double opt-in on.
- The logo files come from the brand kit: `favicon.ico`, and in `assets/img` the favicon, touch icon, share image, `lockup-white.svg` (header) and `1337-sticker.svg` (404 page only). `hero-mark.svg` is the kit's dark app icon without its tile. `lockup-white.svg` and `mark-white.svg` are used as masks, so the header logo takes the text colour. `cube.svg` is the cube from the logo, used as the handle of the size slider on the Leet Type page.
- Keep `privacy.html` true. It says there are no cookies, analytics or ads, and that open and click tracking are off in Buttondown. Update it before changing any of that.
