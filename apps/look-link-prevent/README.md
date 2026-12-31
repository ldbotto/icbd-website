# Look, Link, Prevent

Interactive case studies in birth defects surveillance, adapted by the International Center on Birth Defects (ICBD) from *Birth defects surveillance training: facilitator's guide, second edition* (WHO, 2024). A companion to "Spot, Describe, Code" and "Plan, Count, Act".

Open `index.html` in a browser. There is no build step, no server and no account. Progress stays in the browser. Fonts come from Google Fonts, with system fonts as a fallback.

## Contents

- Four long cases, 51 steps: baby Adaeze, baby Esther, baby Matias, and the data of the country of Loa
- A presentation mode for facilitators: one question at a time, with the answer revealed after the discussion
- Mystery of the day, 100 questions with spaced review, 29 study cards, 25 terms
- 15 drills: clue by clue, coding desk, what is missing, and 12 sorts
- Group quiz for teams

## Files

| File | What it holds |
|---|---|
| `content-cases.js` | The four cases, step by step, with the final records. The format is explained at the top. |
| `content-cards.js` | Units, study cards, terms |
| `content-questions.js` | Question bank. The correct options come first; the app shuffles them. |
| `content-drills.js` | Sorts, clue games, coding desk, incomplete reports |
| `app.js` | Pages, drawings (SVG) and the way each type of step works |
| `core.js` | Shared engine: progress, review, questions, group quiz. The same file as in "Plan, Count, Act". |
| `style.css`, `img/` | Appearance |
| `logo/` | Logo in all versions, and the script that draws it |

Page numbers are those printed in the guide. The PDF page is the printed page plus 10. Keep question ids unchanged when you edit, because saved progress depends on them.

## For the content reviewer

Details added for the exercise, not found in the guide:

- Measurements and normal findings in the exams (for example a head circumference of 38 cm), Esther's low calcium, the negative test for Fanconi anaemia, and the answer to Adaeze's mother.
- The neighbouring country's prevalence of 9 per 10 000, and the result of the record review in Loa (88 omphalocele, 83 gastroschisis).
- Several distractors, and advice such as "do not stop your medicine on your own".

Places where the guide does not agree with itself, and what the app uses:

- Matias has five of the six VACTERL components. Page 187 says four. The app uses five.
- Omphalocele in Loa: 154 of 245 070 births is 6.3 per 10 000. One table prints 6.8. The app uses 6.3.
- The years of the Loa data are given as 2021 to 2024 and as 2016 to 2020. The app uses 2021 to 2024.
- Double outlet right ventricle appears with two different codes. The app does not ask for its code.
- VACTERL is coded Q87.2 on page 133 and Q87.26 on page 188. The app follows the page of each case.
- Case 25 (page 132) gives Q35.6 for the cleft palate. It is not used as a coding exercise.

No photographs of patients are used. The drawings are schematic. The content should be reviewed by a clinical expert before it is used for teaching.

## Licence

CC BY-NC-SA 3.0 IGO, the licence of the original work. This is an adaptation of an original work by the World Health Organization (WHO). Views and opinions expressed in the adaptation are the sole responsibility of its authors and are not endorsed by WHO.
