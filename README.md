# sbwebdesign.ch — local mirror

A byte-for-byte copy of the live site's production build, taken 2026-12-06: every HTML page, the Vite-built JS and CSS, the GSAP and three.js WebGL scenes, the self-hosted fonts (Bricolage Grotesque and JetBrains Mono, all subsets) and all images.

## Run

    python3 serve.py 8080

Then open http://localhost:8080.

`serve.py` copies what the live server's .htaccess does:
- clean URLs: /about is served from about.html
- /project?p=<slug> is served from project.html, which reads the slug in JS
- any unknown path gets 404.html with status 404

On Apache, the original .htaccess rules do the same job. On Netlify, Vercel or nginx, add the equivalent rewrites.
