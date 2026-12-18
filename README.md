# 3D Electronics

Website for my small business in Kingston, ON. I do electronics repair, parts sourcing, logo and web design, and 3D printing.

Live at https://dreydondobson.github.io/3delectronics-site/

Plain HTML, CSS and a bit of JS. No frameworks, no build step. It's hosted on GitHub Pages and the forms go through Web3Forms.

## Pages

- `index.html` - home/about
- `services.html` - what I offer
- `pricing.html` - rough prices
- `book.html` - booking/quote form
- `contact.html` - contact form
- `blog.html` - guides and FAQ
- `thanks.html` - shows after a form is sent
- `styles.css` / `script.js` - styling, mobile menu, form handling
- `images/` - logos, banner, a few logo drafts

## Forms

Pages can't handle form posts on its own, so both forms send to Web3Forms, which emails them to me. The access key goes in the hidden `access_key` field in `contact.html` and `book.html` (still a placeholder for now). Until it's in, the forms just say they aren't connected yet.

There's a hidden `botcheck` field for spam.

## Notes to self

- Security headers are done with `<meta>` tags in each page's `<head>` since Pages doesn't allow custom headers (CSP only allows my own files plus Web3Forms).
- When I change `styles.css` or `script.js`, bump the `?v=` number on the links so browsers grab the new version.
- The `og:` tags and business info in `index.html` point at 3delectronics.ca. Update them if the domain changes.
- To test locally: `python -m http.server 8000`, then go to localhost:8000.
