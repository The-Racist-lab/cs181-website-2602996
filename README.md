# Rewise

**Muhammad Mobeen Bajwa** · 2602996 · BSCS (Evening) - 1 - A

Air University, Islamabad · CS-181 Application of ICT · Assignment 3

[Open Rewise](https://the-racist-lab.github.io/cs181-website-2602996/) · [Practice library](https://the-racist-lab.github.io/cs181-website-2602996/gallery.html)

Rewise helps first-semester computer science students practise programming, applied physics and ICT before a quiz.

Try a question from memory, reveal the answer and save difficult questions for a second round.

## Try a five-minute session

1. Open **Practice library** and choose a subject.
2. Start the timer. Explain your answer before selecting **Check answer**.
3. Save any question you missed. Switch on **Saved only** and shuffle for another attempt.

The **Study methods** page compares three revision techniques. **Suggest a topic** checks the form and previews the suggestion in the current tab. It does not send email or store submissions.

## Course features

| Week | Features | Where to look |
| --- | --- | --- |
| 9 | Four semantic HTML pages, shared navigation, skip links, an ordered list, a comparison table, a labelled form and GitHub Pages hosting | [Home](index.html), [Study methods](about.html), [Practice](gallery.html), [Form](contact.html) |
| 10 | External CSS, custom properties, link states, attribute selectors, card borders and spacing, DM Sans | [Styles](css/style.css) |
| 11 | Sticky Flexbox navigation, a responsive Grid, scalable photography and mobile-first breakpoints at 600 and 900 px | [Layout](css/style.css) |
| 12 | Event listeners, keyboard menu controls, required fields, email checks, inline feedback and a countdown using setInterval | [JavaScript](js/app.js) |
| 13 | Fetch with async/await and error handling, DOM-created cards, live search, subject filters and shuffled practice | [12 questions](data/items.json) and [card rendering](js/app.js) |
| 13 | Theme and bookmarks in localStorage, optional nickname in a 30-day cookie with a Forget me button | [Browser storage](js/app.js) |

The contact page was developed on a separate branch and merged through [pull request #5](https://github.com/The-Racist-lab/cs181-website-2602996/pull/5). [Closed issues](https://github.com/The-Racist-lab/cs181-website-2602996/issues?q=is%3Aissue+is%3Aclosed) track the form, search, mobile menu and theme.

## Running locally

Open the project folder in VS Code and open index.html with Live Server. The practice library needs HTTP to load its JSON file. No build step or account is required.

## Credits

- [Fountain pen photograph on Unsplash](https://images.unsplash.com/photo-1455390582262-044cdead277a) · [Unsplash licence](https://unsplash.com/license)
- [DM Sans from Google Fonts](https://fonts.google.com/specimen/DM+Sans)
- OpenAI ChatGPT assisted with drafting HTML, CSS, JavaScript, practice questions, patches, tests and documentation. The screenshots come from browser runs of the project and the local Nu HTML Checker.

## Browser testing

Automated local tests ran in Chromium 131 and Firefox 153 at 360, 390, 600, 768, 900 and 1366 px. All four pages fit without horizontal scrolling. The tests used cached copies of the Google Fonts resources and recorded no JavaScript exceptions or console errors.

Checks covered the mobile menu and Escape key, answer library loading, saved questions after reload, subject filters, search, shuffle, dark mode, timer pause and reset, nickname removal and form validation.

### Desktop home page

![Rewise home page at 1366 pixels with three quick questions](images/desktop.png)

### Mobile practice library

<img src="images/mobile.png" width="320" alt="Practice library in dark mode at 390 pixels with a timer and stacked search controls">

## HTML validation

The local Nu HTML Checker (vnu 26.12.17) reported zero errors and zero warnings for all four files. Each screenshot shows the result for the uploaded HTML file. The links in the last column run a new check against GitHub Pages.

| Page | Local result | Online check |
| --- | --- | --- |
| index.html | [View screenshot](images/check-index.png) | [Check live HTML](https://validator.w3.org/nu/?doc=https%3A%2F%2Fthe-racist-lab.github.io%2Fcs181-website-2602996%2Findex.html) |
| about.html | [View screenshot](images/check-about.png) | [Check live HTML](https://validator.w3.org/nu/?doc=https%3A%2F%2Fthe-racist-lab.github.io%2Fcs181-website-2602996%2Fabout.html) |
| gallery.html | [View screenshot](images/check-gallery.png) | [Check live HTML](https://validator.w3.org/nu/?doc=https%3A%2F%2Fthe-racist-lab.github.io%2Fcs181-website-2602996%2Fgallery.html) |
| contact.html | [View screenshot](images/check-contact.png) | [Check live HTML](https://validator.w3.org/nu/?doc=https%3A%2F%2Fthe-racist-lab.github.io%2Fcs181-website-2602996%2Fcontact.html) |

![Nu HTML Checker result for index.html showing no errors or warnings](images/check-index.png)
