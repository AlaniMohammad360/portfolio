# How this site works

## Run it
`npm install`, copy `.env.example` to `.env`, then `npm run dev`.

## Folders
- `src/data/`: your content. Start here.
- `src/pages/`: one component per URL.
- `src/components/`: pieces shared by several pages.
- `public/`: files copied unchanged into the build (CV, images, `_redirects`).

## Data flow
A data file exports an array. A page imports it and uses `.map()` to draw it.
Data goes down to child components as **props**. Children report back by calling
functions they were given, such as `onClose`.

## React concepts to look for
| Concept | Where |
| --- | --- |
| Components and props | `components/ui.jsx` |
| `useState` and controlled inputs | `pages/Contact.jsx` |
| Derived data (filter during render) | `components/Filterable.jsx` |
| Function as `children` | `Filterable` used in `pages/Projects.jsx` |
| `useEffect` and `useRef` | `components/Modal.jsx`, `components/Layout.jsx` |
| Routing | `App.jsx` |

## Styling
Tailwind utility classes. Colors live in `src/index.css`; change them there.

## Try these
1. Add a project in `data/projects.js` with a new category and watch a filter appear.
2. Add a `featured` field and show a label on featured projects.
3. Add a new page: create it, add a `<Route>`, then add it to `links` in `Layout.jsx`.

## Before you publish
- Replace all sample content, including the name and description in `index.html`.
- `VITE_` variables end up in the public bundle, so never put secrets in them.
