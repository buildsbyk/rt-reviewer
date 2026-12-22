# RT Board Review

Static site, no build step. Deploys on Vercel as-is.

```
index.html              page shell
css/styles.css          all styling
js/config.js            pass mark, levels, constants
js/state.js             saved progress (localStorage)
js/topics/abg/engine.js ABG question engine
js/ui/landing.js        topic landing page
js/ui/abg-home.js       ABG levels screen
js/ui/quiz.js           quiz flow and results
js/main.js              entry point
```

Add a new topic: create `js/topics/<topic>/`, add its screen under `js/ui/`, add the script tags in `index.html` (before `main.js`) and mark it available in `TOPICS` in `js/ui/landing.js`.
