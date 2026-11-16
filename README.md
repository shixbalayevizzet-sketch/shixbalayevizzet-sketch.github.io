# Izzat Shikhbalayev — Personal Portfolio

A responsive, multi-page portfolio created for the SITE 1101: Principles of Information Systems individual project at ADA University. The site uses semantic HTML5, CSS3, and vanilla JavaScript; it has no build step or external framework dependencies.

## Pages

- **Home** (`index.html`): introduction, confirmed education details, profile-photo placeholder, and featured project.
- **About** (`about.html`): “The Journey of Izzat: Beyond the Code,” a playable top-down adventure that reveals confirmed education, interests, and project details through exploration.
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
│   ├── interactions.js
│   └── game/
│       ├── levels.js
│       ├── player.js
│       ├── audio.js
│       ├── ui.js
│       └── game.js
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
- The About page game uses a Canvas world, WASD/arrow movement, wall collision, proximity interaction, collectible letters, a word puzzle, an AND-gate puzzle, gated portals, and a final discovered-information summary.
- Pause, restart, procedural sound effects with a mute toggle, and touch movement/interact controls are built in. Game badges reward the visitor’s playthrough, not Izzat’s real-world achievements.
- Personal details appear only after the visitor reaches and interacts with their in-world discoveries. EAPP appears after solving the language challenge; interests appear at their tech stations; project details appear in the lab.
- No skill ratings, work history, or unconfirmed project details are invented. The Hour of Code and Robotics stations identify themselves as awaiting details.
- Keyboard skip link, semantic landmarks, focusable controls, and accessible names for icon-only buttons.

The logic-gate visual is an illustration, not a screenshot of the project. The Hour of Code and Robotics Project cards are placeholders and do not claim details that have not been provided.

## Commit sequence

Use separate commits to keep the project history understandable:

1. `feat: add portfolio home page and shared visual system` — shared layout, responsive styling, theme/navigation controls, and home page.
2. `feat: add interactive about page and learning quest` — the initial About-page content and gamified resume.
3. `feat: add project gallery and project placeholders` — confirmed hardware project and clearly marked future-project cards.
4. `docs: document local setup and GitHub Pages deployment` — run instructions, deployment steps, and personalization notes.
5. `feat: turn About page into playable adventure game` — replace the initial gamified resume with the Canvas adventure and its level, puzzle, audio, touch, and discovery systems.

Do not include personal data or assets you have not chosen to publish.
