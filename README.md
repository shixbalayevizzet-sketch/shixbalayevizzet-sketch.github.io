# Izzat Shikhbalayev — Personal Portfolio

A responsive, multi-page portfolio created for the SITE 1101: Principles of Information Systems individual project at ADA University. The site uses semantic HTML5, CSS3, and vanilla JavaScript; it has no build step or external framework dependencies.

## Pages

- **Home** (`index.html`): introduction, confirmed education details, Izzat's supplied profile photo, and a Selected Work feature using the real breadboard image.
- **About** (`about.html`): “Metro Runner,” a three-track endless runner with trains, barriers, jumping, five collectible coins, and five profile information cards, plus the education timeline, technical skill cards, and personal-interest cards.
- **Projects** (`projects.html`): detailed cards for the hardware logic-gates project, Hour of Code, LEGO Mindstorms EV3 line-following robot, and INOP.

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
│       ├── data.js
│       ├── input.js
│       ├── logic.js
│       ├── drawing.js
│       └── game.js
├── images/
│   ├── favicon.svg
│   ├── izzat.jpeg
│   ├── inop-logo.jpeg
│   ├── Logic gate.jpeg
│   ├── hour-of-code/
│   │   ├── team.jpeg
│   │   └── cover.svg
│   └── robotics/
│       ├── robot.jpeg
│       └── cover.svg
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

- The GitHub and LinkedIn icons in the navigation and footer link to the supplied profiles. The INOP project card links separately to its project repository.
- Add any further skills or qualifications only after confirming the details.

## Interactions and accessibility

- Responsive page navigation with an accessible mobile menu and current-page indicator.
- Shared dark/light theme toggle (the choice is saved locally when browser storage is available).
- Scroll-reveal effects, reduced-motion support, smooth in-page scrolling, and a back-to-top control.
- The About page uses Metro Runner, a three-track Canvas endless runner with trains, barriers, jumping, swipe and keyboard controls, and five collectible coins.
- Coins display their original Metro Runner information in individual popups. Project coins include the existing Logic Gates, Hour of Code, or Robotics image above that text.
- Collecting the fifth coin stops the runner and opens a text-only final card containing all five original coin titles and descriptions in order.
- Continue resumes individual coin popups. Restart resets the fifth-coin final card and all game progress; a crash restarts progress from zero.
- Mobile controls provide left, right, and jump buttons, while “Skip and show all” opens all five profile cards together.
- The Projects page contains four descriptions based on the provided project information. The INOP card sticks to the confirmed team/project description; no additional technical features are asserted.
- INOP's description was checked against its repository README and source routes. It covers recruitment/applicant-tracking and internal-audit workflows; its repository documents a React/TypeScript frontend and a Node.js/Express/MongoDB backend. The site does not claim a particular individual contribution.
- The Home portrait, breadboard image, and INOP logo are the supplied original JPEG files. The breadboard image keeps its supplied filename, `Logic gate.jpeg`. The Projects page uses `team.jpeg` for Hour of Code and `robot.jpeg` for Robotics; the About game retains its local illustrated SVG covers.
- Technical skills list only the five confirmed technologies; Java is explicitly marked as Basics and no proficiency scores are shown. Personal interests are presented separately from skills.
- Keyboard skip link, semantic landmarks, focusable controls, and accessible names for icon-only buttons.

The Home Selected Work feature and Hardware project card use the supplied breadboard photo. The Hour of Code and Robotics cards use the supplied team and robot photos, while the About game uses locally stored illustrated covers in both the world and discovery windows. The INOP card uses the supplied official project logo.

## Commit sequence

Use separate commits to keep the project history understandable:

1. `feat: add portfolio home page and shared visual system` — shared layout, responsive styling, theme/navigation controls, and home page.
2. `feat: add interactive about page and learning quest` — the initial About-page content and gamified resume.
3. `feat: add project gallery and project placeholders` — confirmed hardware project and clearly marked future-project cards.
4. `docs: document local setup and GitHub Pages deployment` — run instructions, deployment steps, and personalization notes.
5. `feat: turn About page into playable adventure game` — build the first multi-level Canvas adventure.
6. `feat: replace About game with Metro Runner` — replace the campus map with a three-track runner, coin-paused profile cards, collision logic, and modular data/input/drawing/logic files.
7. `feat: add supplied portfolio assets and project videos` — use the supplied portrait and INOP logo, link all project videos, and add the education timeline.
8. `feat: expand project gallery and add skills and interests` — add the real logic-gates photo, detailed project descriptions, and About-page skills and interests.

Do not include personal data or assets you have not chosen to publish.
