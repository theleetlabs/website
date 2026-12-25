# theleetlabs website

A static site with no build step. Preview it with:

```sh
python3 -m http.server 4137
```

Then open http://localhost:4137. To deploy, upload this folder to any static host.

- `index.html` is the home page, with one `.cat` row for each category. `fonts.html` is Leet Type and `updates.html` is the email signup. `privacy.html` says what we collect.
- The header and footer are repeated on all four pages, so change them in each one.
- Don't name unreleased products anywhere in this folder, including comments, file names and form values. Use the category and "Beta coming soon".
- `style.css` starts with the colour and font variables.
- `main.js` runs the gallery viewer and the playground.
- Each gallery picture has two files in `assets/img`: 2000 px wide, and a `-1200` copy for smaller screens. To add one, copy a `<figure>` in `#gallery`.
- `assets/fonts` includes the licences for the three Leet fonts (SIL OFL). Keep them with the fonts.
- The font download buttons link to the v0.6 release of `theleetlabs/leet-type`. Update the links, versions and sizes when there is a new release.
- When the fonts change, replace the `.woff2` files and update the `data-has` character ranges in `fonts.html`.
- `404.html` uses root-relative paths, so it expects the site to be at the top of a domain.
- `assets/img/share.png` is the link preview image. Its full address is set in `og:image` on each page.
- `CNAME` tells GitHub Pages to serve the site at theleetlabs.com. Other hosts ignore it.
- The email form in `updates.html` posts to Buttondown. To turn it on, add the Buttondown username to the end of the form's `action`, remove `disabled` from its button and delete the "Sign-ups aren't open yet" line. Keep double opt-in on in Buttondown, so people confirm their address before they're added. The ticked categories arrive as the tags `ai-tools`, `apps` and `fonts`.
- The logo files come from the brand kit: `favicon.ico`, and in `assets/img` the favicon, touch icon, share image, `lockup-white.svg` (header) and `1337-sticker.svg` (404 page only). `hero-mark.svg` is the kit's dark app icon without its tile. The header, masthead and footer stay dark in both modes, so they always use the white lockup.
- Keep `privacy.html` true. It says there are no cookies, analytics or ads, and that open and click tracking are off in Buttondown. Update it before changing any of that.
