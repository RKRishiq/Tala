# VITREE Management Mock Test

Unofficial practice exam for **VITREE Ph.D. Business Administration in Management** (paper code **MGT**).

This is **not** an official VIT question paper. VIT does not publicly release past VITREE papers. All items here are original practice questions written to match VIT’s published exam pattern and MGT syllabus.

## Exam pattern

| Section | Questions | Marks |
|---|---|---|
| Management (10 MGT units × 7) | 70 | 70 |
| English Communication | 15 | 15 |
| Statistics & Probability | 15 | 15 |
| **Total** | **100** | **100** |

- Duration: **2 hours**
- Marking: **+1** for correct, **0** for wrong (no negative marking)
- Each **Start test** draws a **new** paper (fresh questions / numbers, shuffled options)

Syllabus sources:

- [VITREE syllabus (MGT)](https://vit.ac.in/files/prospectus/VITREE_Syllabus.pdf)
- [VIT Ph.D. admissions / exam pattern](https://vit.ac.in/admissions/research)

## Run locally

1. Open `index.html` in a modern browser  
   (or serve the folder: `npx --yes serve .`)
2. Click **Start test**
3. After submit (or when time ends), view section scores and the answer key

## Files

- `index.html` — start, exam, and result screens
- `styles.css` — layout
- `app.js` — paper draw, timer, scoring
- `questions.js` — question bank + numeric templates
- `build-questions.js` — regenerates `questions.js` (`node build-questions.js`)

## Live site

- App: https://kadhar-claritiq.github.io/vitree-mgt-mock/
- Repo: https://github.com/kadhar-claritiq/vitree-mgt-mock

## Deploy free on GitHub Pages

Already enabled for this repo from the `main` branch root. To host a fork:

1. Create a public GitHub repository
2. Push these files to the `main` branch
3. Repo **Settings → Pages → Build and deployment**
4. Source: **Deploy from a branch** → Branch **main** → Folder **/ (root)** → Save
5. Site URL: `https://<your-username>.github.io/<repo-name>/`

## Note

Refresh during an in-progress attempt restores the same paper and remaining time (saved in the browser). **Start new paper** on the results screen draws a different set.
