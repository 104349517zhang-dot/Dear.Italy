# Dear Italy

## Project overview

Dear Italy is a digital photography exhibition exploring the historical and social transformation of modern Italy. It considers geographical isolation, cultural identity, human connection, and institutional confinement through photographs and documentary film stills.

## Project purpose

Created for a university web design course and based on an Italian studies final project, the website brings historical context and close visual analysis together in an accessible editorial format. It also develops foundational skills in responsive web design.

## Getting started

1. Download or clone the project and keep its files and folders together.
2. Open `index.html` in a modern browser. The current homepage requires no build step or server.
3. An internet connection is needed to load jQuery from its external CDN. The current homepage content works without JavaScript.

### Current features

- Centered site title and navigation links to Home and Exhibition, with the current page marked active.
- Photographic introduction, three historical sections, and an invitation to explore the exhibition.
- Four original images on the homepage and all 15 original images in the exhibition, with captions and descriptive alternative text.
- Responsive editorial layouts using CSS Grid and Flexbox.
- Historical source links, a skip link, keyboard focus styling, and reduced-motion support.
- Four exhibition themes with jQuery filtering and a click-to-enlarge lightbox. The lightbox closes with its close button, an outside click, or Escape.

The exhibition is ready for review. Theme filtering and the lightbox require an internet connection to load jQuery; all works remain visible without it.

## Technologies used

- **HTML5** for structure and content.
- **CSS3**, including **CSS Grid** and **Flexbox**, for layout and responsive styling.
- **jQuery** 3.7.1, loaded from the jQuery CDN, with a separate local script for the exhibition interactions.

## Website structure

- **Home (`index.html`):** Introduces the exhibition and presents historical context through three image-and-text sections.
- **Exhibition (`exhibition.html`):** Presents the 15 images across four themes, with available analysis, image credits, theme filtering, a lightbox, and a discussion question.

## Project file structure

```text
dear-italy/
├── index.html
├── exhibition.html
├── README.md
├── FEATURES.md
├── PROMPT_LOG.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    └── images/          # 15 original images in document order
```

## Responsive design

The homepage adapts its navigation, typography, and editorial layout for desktop, tablet, and mobile widths. Images retain their original aspect ratios. The exhibition also adapts its image layouts and theme controls to smaller screens.

## Image credits and sources

The images were extracted from the supplied Italian studies project, **Italy final project(1).docx**. The document attributes images 1–4 to Franco Pinna, images 5–6 and 10 to Arturo Zavattini, images 7–9 to Vittorio De Seta's *I dimenticati* (1959), and image 11 to *Morire di classe* (1969). The document does not provide captions or credits for images 12–15. Exact titles, dates, locations, rights, and incomplete credits should be verified before publication.

Historical references on the homepage include the [Bank of Italy's economic history research](https://www.bancaditalia.it/pubblicazioni/quaderni-storia/2011-0022/Quaderno_storia_economica_n_22.pdf), [ODI's study of public narratives in Italy](https://cdn.odi.org/media/documents/ODI-Public_narratives_Italy_country_study-revMay23.pdf), and [a historical review of Italian psychiatry and Law 180](https://pubmed.ncbi.nlm.nih.gov/24886946/).

## Deployment

The site is intended to be compatible with GitHub Pages. A repository and published site have not yet been provided or configured.

- **GitHub repository:** Pending.
- **Published website:** Pending.

## Author

Jiarui Zhang

### GitHub Pages preparation

Place the contents of `dear-italy/` (including `index.html`, `exhibition.html`, and `assets/`) at the repository's publishing root. In the repository settings, enable Pages and select the branch and directory containing those files. Once deployed, replace the pending repository and website entries above with their actual links. The site uses relative paths and requires no build step. Deployment has not yet been performed.

### Review and publication checklist

- Supply credits and written analyses for images 12–15, and verify all image titles, dates, locations, and attribution.
- Establish the rights holder and permission or other appropriate basis for publishing each photograph and film still online. Inclusion in the source document does not establish publication permission.
- Complete browser testing at 320, 375, 600, 768, 1024, and 1440 pixels, including visual inspection of both pages and testing the filters and lightbox by mouse and keyboard.
- The Bank of Italy and ODI references and the jQuery CDN were reachable during the review. PubMed returned a browser-check page to the review tool; check it in a normal browser.
- The supplied document was named `Italy final project(1).docx`. The original prompt in `PROMPT_LOG.md` refers to `(2)`; that quotation is retained verbatim as a historical record. The actual supplied file was not available for a fresh comparison during this review.
