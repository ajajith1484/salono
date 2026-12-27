# Salono in React

A React version of the free Framer template "Salono" by Mezario (https://salono.framer.website/): 14 page types, the same photos, video, text, logo, layout and motion.

Run it: `npm install`, then `npm run dev` and open http://localhost:5212. `npm run build` writes the finished site to `dist`.

## Where things are
- `src/data/site.js`: menus, prices, opening hours, contact details, questions, history
- `src/data/content.json`: services, articles, reviews, team
- `src/pages`, `src/components`, `src/styles.css`: pages, shared parts and motion, styling
- `public/img`, `public/video`: template pictures and the form video

## Before using it for a real salon
- **Licence:** Framer lists the template as "Remix for Free" with a Limited licence. It allows use and changes in your own and client projects. It does not allow reselling or sharing it as a template, or claiming it as original work.
- **Forms are not connected.** They tell the visitor that nothing was sent. Put a URL that accepts a JSON POST in `formEndpoint` in `src/data/site.js`.
- **Sample content:** people, reviews, company names, phone, email, address and the 1200+ figures come from the template.
- **Leftover text:** some service and article pages still talk about car rental, exactly as the original does.
- The contact map shows the address printed on the page. The original points at Framer's office.
- The original's "Download for free" and "Made in Framer" buttons are left out.
