# PicPick

A browser-based experiment on subjective ideas of religious concepts. For each of 22 concepts
(e.g. _angel_, _god_, _hell_), participants see twelve AI-generated images and pick the one that
best matches their own idea of the concept. Every image is scored on 14 dimensions, so the picks
add up to a profile that the participant sees as a radar chart at the end.

The app was developed for the study _AI Vizionáři: výzkum subjektivních představ_ at the
Olomouc cognitive laboratory CO-LAB, Faculty of Arts, Palacký University Olomouc. The user
interface is in Czech. It is a static [SvelteKit](https://kit.svelte.dev) site; data are stored in
a [Firebase Realtime Database](https://firebase.google.com/docs/database).

## Procedure

1. **Informed consent** – the experiment starts only after the participant agrees. It is meant
   for adults and requires a screen at least 720 px wide.
2. **Compositions** – 22 compositions in random order. Each starts with an instruction ("pick the
   image that best captures your idea of the concept …"), then shows twelve images in a 4 × 3 grid
   in random order. One click picks an image and moves on. Compositions 02 and 03 share the
   concept _authority_: 02 shows male and 03 female figures.
3. **Questionnaire** – gender, age, eight questions on religiosity (Q1–Q8), an optional e-mail
   address and an optional comment.
4. **Results** – the 14 dimension scores, normalised to 0–1, as a radar chart with descriptions,
   and a link to share them.

## Scoring

Each image has a score from 0 to 6 on each of 14 dimensions:

| Key                | Dimension       | Key                | Dimension        |
| ------------------ | --------------- | ------------------ | ---------------- |
| `Posvátno`         | the sacred      | `Kultura`          | culture          |
| `Náboženské texty` | religious texts | `Realismus`        | realism          |
| `Altruismus`       | altruism        | `Egoismus`         | egoism           |
| `Cykličnost`       | cyclicality     | `Linearita`        | linearity        |
| `Východní`         | Eastern         | `Západní`          | Western          |
| `Holismus`         | holism          | `Antropomorfismus` | anthropomorphism |
| `Alternativní`     | alternative     | `Starověké`        | ancient          |

A participant's raw score on a dimension is the sum of that dimension's scores over the 22 picked
images. For the results page it is min–max normalised: `min` and `max` are the lowest and highest
sum a participant can reach, i.e. the sum over all compositions of the lowest (highest) image
score in each composition. Only the raw sums are stored.

### Correction in version 1.0.0

In earlier versions the maximum sums of `Altruismus` and `Egoismus` were swapped (21 and 29
instead of 29 and 21), both in the app and in `transformations/normalizations.xlsx`. Stored data
are raw sums and are not affected. Affected were:

- the results page: altruism could exceed 1, egoism could not reach 1;
- normalised scores from `transformations/statistics-from-firebase.ipynb` for these two
  dimensions. Recompute them with the corrected file.

A unit test now checks every `min` and `max` against the image scores.

## Data

Participants are signed in with Firebase anonymous authentication. Records are only ever appended.

| Path     | Written                          | Fields                                                                                                                                                                                    |
| -------- | -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `events` | one record per event, at the end | `type`, `composition`, `timestamp`, `participant`, `session`; picks (`type: clickedItem`) also have `item` (picked image), `positions` (order in which the images were shown) and `place` |
| `scores` | once, at the end                 | raw sum per dimension, questionnaire answers keyed by question ID, `participant`, `session`, `timestamp`                                                                                  |

`type` is `compositionStart` (images of a composition shown) or `clickedItem` (image picked).
`participant` is the Firebase user ID; `session` is `<unix time ms>-<4 random digits>`.
Timestamps are Unix time in milliseconds. Nothing is stored until the participant submits the
questionnaire.

### Database rules

[`database.rules.json`](database.rules.json) contains the security rules. Signed-in participants
can only add records to `events` and `scores`; nobody can read anything outside the Firebase
console. Publish them in the Firebase console (Realtime Database → Rules) or with the
[Firebase CLI](https://firebase.google.com/docs/cli): `firebase deploy --only database`.

## Running the experiment

Requirements: Node.js 20 or later and a Firebase project.

1. In the Firebase console, create a Realtime Database, enable **Anonymous** sign-in under
   Authentication, and publish the rules from `database.rules.json`.
2. Copy `.env.example` to `.env` and fill in the web app configuration of your project.
3. Install and start:

   ```bash
   npm install
   npm run dev
   ```

| Command           | Description                                    |
| ----------------- | ---------------------------------------------- |
| `npm run build`   | build the static site into `build/`            |
| `npm run preview` | serve the production build locally             |
| `npm test`        | run the unit tests (configuration and scoring) |
| `npm run check`   | type-check                                     |
| `npm run lint`    | check formatting                               |

### Deployment

The workflow in [`.github/workflows/build.yml`](.github/workflows/build.yml) tests, builds and
deploys the site to GitHub Pages on every push to `main`. Add each variable from `.env.example` as
a repository secret and set **Settings → Pages → Source** to _GitHub Actions_. The site is built
for `https://<user>.github.io/<repository>/`; set `BASE_PATH` in the workflow for a custom domain.

## Adapting the experiment

The study content is defined in Excel files in [`transformations/`](transformations):

| File                  | Content                                          |
| --------------------- | ------------------------------------------------ |
| `instructions.xlsx`   | composition IDs and their instructions           |
| `metas.xlsx`          | scores of every image on every dimension         |
| `normalizations.xlsx` | lowest and highest possible sum per dimension    |
| `descriptions.xlsx`   | dimension descriptions shown on the results page |
| `questions.xlsx`      | questionnaire                                    |

After editing them, run `transformation.ipynb` (requires `pandas` and `openpyxl`) to regenerate
`src/lib/config/*.ts`, set the number of compositions and images in the notebook, and run
`npm test` to check that the normalisation matches the image scores.

Images go to `static/compositions/<composition ID>/<composition ID>-<letter>.jpg`, e.g.
`static/compositions/07/07-C.jpg`. Texts of the consent page, footer and results page are in
`src/lib/components` and `src/routes`.

`transformations/statistics-from-firebase.ipynb` produces descriptive statistics and plots from
a JSON export of the database (`firebase-data.json`, not included).

## Project structure

```
src/
  routes/
    (b)/             consent page, compositions, questionnaire (desktop only)
    (a)/result/      results page
  lib/
    components/      Svelte components
    config/          study configuration generated from transformations/*.xlsx
    services/        composition order, scoring, sending data
    stores/          the participant's run
    firebase.ts      Firebase access
static/compositions/ images
transformations/     Excel sources, generator and statistics notebooks
```

## License

The source code is released under the [MIT License](LICENSE) © Michaela Vojtechovska and Markéta Muczková. The images
and logo are not covered by this license; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
