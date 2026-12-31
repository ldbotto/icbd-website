/* "Your programme": a five-year simulation. The province and its people are fictional.
   Each stage has funds and decisions. o = [label, cost, effects, consequence, page].
   Effects: c completeness, a accuracy, t timeliness, r trust. flag = something the ending refers to.
   The numbers are a teaching device, not estimates from the manual. */
const PROG = {
  place: 'Marelu Province',
  intro: 'Marelu Province has 100 000 births a year, twelve maternity hospitals and no birth defects surveillance. The ministry has made you programme manager. You have five years and a small budget.',
  start: { c: 25, a: 30, t: 42, r: 40 },
  keys: [['c', 'Completeness', 'Share of cases you find'], ['a', 'Accuracy', 'Are the records right?'], ['t', 'Timeliness', 'Are data ready when needed?'], ['r', 'Trust', 'Families, hospitals, ministry']],
  truth: [14, 14, 14, 14, 9], // neural tube defects per 10 000 births, years 1 to 5, if prevention happens in year 4
  flat: 14,
  stages: [
  { y: 0, n: 'Planning', funds: 19, s: 'You have a desk, a telephone and a box of old reports.', d: [
    { q: 'What do you do in your first month?', o: [
      ['Agree on goals with the ministry, hospitals and a family association', 4, { r: 12, c: 4, t: 3 }, 'The task force takes three meetings. Afterwards everyone knows what the programme is for, and who does what.', '6'],
      ['Order tablets and commission a database', 9, { t: 6, r: -4 }, 'The tablets are excellent. Nobody has agreed on what to record with them.', '175'],
      ['Ask all hospitals to send everything they have', 0, { c: 5, a: -8, r: -3 }, 'Forty boxes arrive, with forty different forms. Most of it will never be used.', '176'],
    ] },
    { q: 'Whom will the programme cover?', o: [
      ['All births to mothers who live in the province', 10, { c: 18, r: 4 }, 'You need birth registers, home births and hospitals in the next province. In return, your denominator is a true population.', '12'],
      ['Births in eight of the twelve hospitals', 5, { c: 10 }, 'A manageable start. You write down its limits, and a plan to add the other four hospitals.', '14'],
      ['Births in the largest referral hospital', 1, { c: -4, a: 5 }, 'The records are detailed, but the hospital sees the most difficult pregnancies. Your prevalence is ten times too high.', '32', 'refhosp'],
    ] },
    { q: 'Which anomalies will you register?', o: [
      ['A short list of major external anomalies', 2, { a: 10, c: 5, t: 4 }, 'Midwives can recognise every condition on the list. Each has a one-page case definition.', '33'],
      ['All major anomalies, external and internal', 7, { c: -3, a: -10 }, 'Few hospitals have imaging. Internal anomalies are missed in some places and guessed in others.', '5'],
      ['Whatever each hospital considers important', 0, { c: -5, a: -10 }, 'One hospital reports only hearts, another only birthmarks. Nothing can be compared.', '34'],
    ] },
    { q: 'What do you do about privacy before the first case?', o: [
      ['Write a protocol, assign unique identifiers and have all staff sign', 3, { r: 14 }, 'The legal office approves. Two hospitals that were hesitating agree to join.', '9'],
      ['Start now, and have staff sign once things have settled', 1, { r: -8 }, 'In the third week a nurse talks about a case at the market. The agreement was still in a drawer.', '9'],
      ['Keep full names on a shared list, so that cases are easy to match', 0, { r: -14, t: 3 }, 'Matching is easy. So is recognising your neighbour’s baby.', '10'],
    ] },
  ] },
  { y: 1, n: 'The pilot', funds: 13, s: 'The first forms are printed. Champions are ready in the first hospitals.', d: [
    { q: 'Who will find the cases?', o: [
      ['Trained abstractors visit every hospital and read the logs', 12, { c: 18, a: 12 }, 'They find babies nobody had reported, some of them in the surgical ward. It takes most of your budget.', '15'],
      ['Hospitals report. Abstractors follow up neural tube defects and re-check a sample', 6, { c: 12, a: 8, t: 6 }, 'A hybrid. The most important conditions are complete, and the sample shows you where hospitals need help.', '16'],
      ['Hospitals report what they see', 1, { c: 2, a: -4 }, 'In the maternity wards everyone is busy. Some months no form arrives.', '16'],
    ] },
    { q: 'Which pregnancy outcomes will you include?', o: [
      ['Live births and stillbirths at 28 weeks or more', 2, { c: 12, a: 2 }, 'The delivery logs already list both. You now see babies with anencephaly who were invisible before.', '21'],
      ['Live births only', 0, { c: -10 }, 'It is simple, and it hides most cases of anencephaly.', '21'],
      ['Every loss, however early', 6, { c: 3, a: -5 }, 'Early losses rarely reach a hospital and are rarely examined. You spend a lot and learn little.', '21'],
    ] },
    { q: 'What does the form look like?', o: [
      ['A field for a full description, plus tick boxes and photographs', 3, { a: 13 }, '“Left cleft lip, palate intact.” The reviewer can code it without a phone call.', '18'],
      ['Tick boxes only', 1, { a: -8, t: 3 }, 'It is quick to complete. “Cleft lip”, but which side? “Other”, but what?', '17'],
      ['A blank page. Staff write what they want', 0, { a: 2, t: -7 }, 'Some descriptions are beautiful. Reading and coding them takes months.', '177'],
    ] },
  ] },
  { y: 2, n: 'Real life', funds: 9, s: 'The pilot works, and the everyday problems begin.', d: [
    { q: 'The champion in your best hospital moves abroad. Reports from there stop.', o: [
      ['Visit the hospital, thank the team, and train two new champions', 4, { c: 9, a: 3, r: 3 }, 'Two people can cover for each other. Reports are back within a month.', '17'],
      ['Write a letter reminding the hospital of its duties', 0, { c: -5, r: -3 }, 'The letter is filed. Two forms arrive, both incomplete.', '17'],
      ['Leave the hospital out for now', 0, { c: -12 }, 'Your prevalence drops. Next year somebody will ask whether it is good news.', '173'],
    ] },
    { q: 'One form in five comes back with missing birth weight or description.', o: [
      ['Return forms every week with a friendly note, and share the numbers with each hospital', 3, { c: 5, a: 8, r: 2, t: 4 }, 'After three months it is one form in twenty. Hospitals ask to see their numbers.', '29'],
      ['Fill in likely values in the office', 0, { a: -15 }, 'The table is complete, and part of it is fiction.', '30'],
      ['Delete incomplete forms', 0, { c: -11 }, 'What is left looks tidy. A fifth of your babies are gone.', '29'],
    ] },
    { q: 'A tablet with 60 case records is stolen from a car.', o: [
      ['Follow the reporting law, block the device, and encrypt all the others', 4, { r: 8, t: 2 }, 'You tell the ministry the same day. It is uncomfortable, and it earns respect.', '27'],
      ['Go back to paper in all hospitals', 1, { t: -10, a: -4, r: 1 }, 'Nobody can steal a tablet now. Copying from paper brings back delays and mistakes.', '27'],
      ['Say nothing and hope that nobody notices', 0, { r: -18 }, 'Six weeks later a newspaper notices.', '10'],
    ] },
  ] },
  { y: 3, n: 'The signal', funds: 8, s: 'The chart shows neural tube defects climbing for four months.', d: [
    { q: 'What do you do first?', o: [
      ['Check the programme, then the population', 3, { a: 6, r: 6 }, 'In your log you find that a pathology department started to report stillbirths four months ago. The cases are real. The increase is not.', '173'],
      ['Announce an outbreak and look for a toxic cause', 6, { r: -14 }, 'Wells are tested and a factory is accused. In the end the increase comes from a new source of reports.', '174'],
      ['Wait. It will probably go away', 0, { t: -8, r: -5 }, 'You were lucky this time. Nobody knew that, including you.', '174'],
    ] },
    { q: 'A journalist wants to meet “the family from the north with two affected babies”.', o: [
      ['Offer figures for the province and an interview with you', 1, { r: 8 }, 'The article is accurate. No family can be recognised.', '10'],
      ['Give the village and the mother’s age, but not her name', 0, { r: -16 }, 'In a village of 300 people, that is a name.', '10'],
      ['Refuse to say anything', 0, { r: -4 }, 'The article appears anyway, with old figures and a wrong explanation.', '10'],
    ] },
    { q: 'The ministry likes your work and asks you to grow.', o: [
      ['Add three heart defects in the two hospitals that have a cardiologist', 5, { c: 6, a: 3, r: 3 }, 'Step by step, where the diagnosis can be confirmed. The core list stays as it is.', '34'],
      ['Stay with the core list and strengthen it', 0, { a: 5, c: 2 }, 'Modest and sound. You write an expansion plan for later.', '177'],
      ['Add all remaining anomalies in all hospitals', 7, { a: -13, t: -6 }, 'The form now has nine pages. Staff begin to skip parts of the core list.', '34'],
    ] },
  ] },
  { y: 4, n: 'Quality and action', funds: 12, s: 'You have three years of data. People are beginning to rely on them.', d: [
    { q: 'You have money for one quality project.', o: [
      ['Map the process with front-line staff, then introduce checklists and indicators', 5, { a: 12, c: 6, t: 14 }, 'The map shows forms waiting six weeks for one signature. That step disappears. Checklists do the rest.', '179'],
      ['Hire an inspector for the final dataset', 5, { a: 4 }, 'The inspector finds errors from two years ago. Most can no longer be corrected.', '183'],
      ['Buy better software', 6, { t: 5 }, 'Errors now travel faster.', '179'],
    ] },
    { q: 'How do your findings reach people?', o: [
      ['One page for policy-makers, feedback for each hospital, a yearly report on a fixed date', 4, { r: 10, t: 11 }, 'The minister quotes your number. A midwife pins her hospital’s chart to the wall.', '11'],
      ['One large report every three years', 1, { t: -8, r: -4 }, 'It has 214 pages. The most recent data in it are two years old.', '11'],
      ['Nothing until a journal accepts the article', 0, { t: -11, r: -8 }, 'The reviewers ask for changes. The hospitals ask why they still send forms.', '10'],
    ] },
    { q: 'Neural tube defects are frequent in the province, and many could be prevented.', o: [
      ['Bring the data to the nutrition programme and ask for fortification with folic acid', 4, { r: 8 }, 'Your figures decide the debate. Fortified flour reaches the shops within the year.', '8', 'prevent'],
      ['Improve referral, so that every affected baby sees a specialist early', 3, { r: 7, t: 2 }, 'Families get help weeks earlier. The number of affected babies stays the same.', '2', 'refer'],
      ['Our task is to count, not to act', 0, { r: -6 }, 'The number is correct. It is the same every year.', '2'],
    ] },
  ] },
  ],
};
