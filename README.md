# Izzat Shikhbalayev — Personal Portfolio

A responsive, multi-page portfolio created for the SITE 1101: Principles of Information Systems individual project at ADA University. The site uses semantic HTML5, CSS3, and vanilla JavaScript; it has no build step or external framework dependencies.

## Pages

- **Home** (`index.html`): introduction, confirmed education details, profile-photo placeholder, and featured project.
- **About** (`about.html`): education timeline, interests, an interactive learning map, and the gamified “Learning Quest.”
- **Projects** (`projects.html`): the hardware-gates project and clearly identified placeholders for Hour of Code and Robotics Project.

## Project structure

```text
.
├── index.html
├── about.html
├── projects.html
├── css/
│   ├── style.css
│   ├── about.css
│   └── projects.css
├── js/
│   ├── main.js
│   ├── animations.js
│   └── interactions.js
├── images/
│   ├── favicon.svg
│   └── profile-placeholder.svg
├── .gitignore
└── README.md
```

## Run locally

No dependencies need to be installed. From the project folder, start a local static server:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000> in a browser. Alternatively, open `index.html` directly or use a static-server extension in your editor. The local server is recommended for checking page navigation and relative asset paths.

## GitHub Pages deployment

1. Create a GitHub repository and add its URL to the local repository when ready.
2. Push the project files to the repository's default branch. Keep `index.html` at the repository root.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select the default branch and the `/ (root)` folder, then save.
5. Once the Pages deployment finishes, open the URL shown in the Pages settings.

All page, stylesheet, script, and image references are relative, so the site can be hosted at a GitHub Pages project URL without a framework-specific base-path setting.

## Personalization checklist

- Replace `images/profile-placeholder.svg` with a photo you choose and update the image in `index.html` if its filename changes.
- Replace the GitHub icon's `https://github.com/` destination and the visible GitHub placeholder text with your own profile or repository URL. No username or repository has been assumed.
- Add confirmed Hour of Code and Robotics Project descriptions, screenshots, and links in `projects.html` when available. Technologies are intentionally marked unspecified until confirmed.
- Add any further skills or qualifications only after confirming the details.

## Interactions and accessibility

- Responsive page navigation with an accessible mobile menu and current-page indicator.
- Shared dark/light theme toggle (the choice is saved locally when browser storage is available).
- Scroll-reveal effects, reduced-motion support, smooth in-page scrolling, and a back-to-top control.
- Selectable interest cards and an interest map. These show areas of interest, not proficiency ratings.
- The Learning Quest counts when a visitor explores four confirmed profile checkpoints. It is visitor interaction progress, not a personal achievement or skill score.
- Keyboard skip link, semantic landmarks, focusable controls, and accessible names for icon-only buttons.

The logic-gate visual is an illustration, not a screenshot of the project. The Hour of Code and Robotics Project cards are placeholders and do not claim details that have not been provided.

## Suggested commit sequence

Use separate commits to keep the project history understandable:

1. `feat: add portfolio home page and shared visual system` — shared layout, responsive styling, theme/navigation controls, and home page.
2. `feat: add interactive about page and learning quest` — education and interests content, learning map, and quest interactions.
3. `feat: add project gallery and project placeholders` — confirmed hardware project and clearly marked future-project cards.
4. `docs: document local setup and GitHub Pages deployment` — run instructions, deployment steps, and personalization notes.

Do not include personal data or assets you have not chosen to publish.
