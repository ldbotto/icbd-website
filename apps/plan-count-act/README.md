# Plan, Count, Act: a birth defects surveillance lab

A skills lab for managers of birth defects surveillance programmes. Adapted by the International Center on Birth Defects (ICBD), 2027, from *Birth defects surveillance: a manual for programme managers, second edition* (WHO, 2020, CC BY-NC-SA 3.0 IGO).

ICBD is the Study Center of the International Clearinghouse for Birth Defects Surveillance and Research (ICBDSR). This app is a companion to [Spot, Describe, Code](https://spot.icbdcenter.org/).

To run it, open `index.html` in a browser. It needs no installation, and works offline (with a system font instead of the web font). Keep the folder together when you copy it.

## What is in it

- **Your programme**: a five-year simulation with a budget, 16 decisions and a review
- **Map of the day** and **Catchment maps**: who belongs in a population-based or hospital-based register
- **Prevalence desk**, **In or out?**, **Data desk**, **Signal room**, **Indicator lab**, **Put it in order**, and 14 sorting drills
- 122 questions with spaced review, 35 study cards, a glossary, a progress page and a group quiz for workshops

## Changing the content

| File | Holds |
| --- | --- |
| `content-cards.js` | Units, study cards, glossary |
| `content-questions.js` | Question bank |
| `content-drills.js` | Sorts, case triage, data desk, signal room, sequences |
| `content-programme.js` | The simulation: decisions, costs, effects and consequences |
| `core.js` | Shared engine: progress, spaced review, questions, cards, sorts, group quiz. It holds no subject content |
| `app.js` | Maps, prevalence desk, indicator lab, simulation screens, icons |

- In questions, the correct option (or options) come first. The app shuffles them.
- `p` is the printed page. The PDF page is the printed page plus 10.
- Keep each question's id when you edit it, because learners' progress is stored by id.
- Costs and effects in the simulation are a teaching device. They are not estimates from the manual.

## Known points in the source

- Total prevalence: the text on p. 31 leaves terminations out of the denominator because they are few. The formula on the same page includes them. The app accepts both and says so.
- Zika: the manual codes P35.8 with Q02. Later ICD-10 versions have P35.4, congenital Zika virus disease.

## Licence

The original work and this adaptation are shared under [CC BY-NC-SA 3.0 IGO](https://creativecommons.org/licenses/by-nc-sa/3.0/igo). This is an adaptation of an original work by the World Health Organization (WHO). Views and opinions expressed in the adaptation are the sole responsibility of its authors and are not endorsed by WHO or CDC. Places, people, records and figures in the exercises are fictional.
