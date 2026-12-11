# LearnLoop

A small e-learning demo built with plain HTML, CSS and JavaScript. Browse sample courses, complete lessons, take quizzes and track progress. No backend, no accounts, no build step.

All courses, instructors and quiz questions are original sample content. Instructors are fictional demo personas.

## Features

- Home page with featured courses and learning categories
- Six sample courses (programming, business, design, productivity)
- Course detail pages with syllabus and lesson list
- Lesson viewer with text and optional embedded public videos
- Mark lessons complete, with per-course progress
- Multiple-choice quizzes with instant feedback and saved best scores
- My Learning page with enrolled courses and summary stats
- Search, category and level filters
- Progress saved in `localStorage` (key: `learnloop.v1`)
- Responsive layout and empty states

## Project structure

```
index.html   page shell
styles.css   styling
data.js      sample course content
app.js       routing, views, progress and quiz logic
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy

### GitHub Pages

1. Create a new GitHub repository and push these files to the `main` branch (files at the repository root).
2. In the repository, open **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

### Netlify

- **Drag and drop:** open https://app.netlify.com/drop and drop the project folder.
- **From GitHub:** choose **Add new site > Import an existing project**, select the repository, leave the build command empty and set the publish directory to `.`, then deploy.

Navigation uses URL hashes (`#/course/...`), so no redirect rules are needed on either host.

## Edit the content

Courses live in `data.js`. Each course has `lessons` (with `html` content) and `quiz` questions (`a` is the index of the correct option).

To embed a public video in a lesson, add its YouTube video ID:

```js
{ id: "l1", title: "Intro", min: 6, video: "VIDEO_ID", html: "<p>...</p>" }
```

Only embed videos you have the right to share. To reset progress, use **Reset all progress** on My Learning, or clear the site's local storage.
