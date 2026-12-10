# How to test a pencil

[Open Pencil Lab](https://jalizadeh.github.io/testapencil/)

## The idea

How would you tell if a pencil is any good? You might check whether it writes, whether it still works after a drop, or how short it can get before it's hard to hold. Those are the same kinds of questions you'd ask about software: Does it do its job? What happens at the limit? How does it handle surprises?

Pencil Lab is a visual, hands-on introduction to that mindset. Decide what you expect, try or imagine a check, and compare what happens with what you expected. The goal is to take that habit into software testing, not to get a perfect score. No testing experience or physical pencil is needed.

## How to use it

1. Read the welcome when you first open the lab. Use the **ⓘ About the lab** button in the header to read it again at any time.
2. Explore the pencil. Drag to rotate or scroll to zoom in the 3D viewer. Use the pencil-part buttons or **All tests** to jump to a topic. Some checks have a demo you can play.
3. Record **Yes** or **No** for each check. **No** means something didn't work as expected, not that you got the answer wrong. Answer all three checks to unlock **Next test**.
4. Read **In software** to see how the check applies to an app. For example, testing the shortest pencil you can still hold is like trying 29, 30, and 31 characters in a field with a 30-character limit.
5. Open **View summary** to review your observations and revisit a test. **Start over** clears your answers. Answers last while the page is open; your browser remembers only that you dismissed the welcome.

To put it into practice, pick a feature you use, like saving a note. Write down what should happen, then try a normal note, an empty one, and saving while offline. What would you report if the app behaved differently than you expected?

## Run locally

With Node.js 22.12 or later:

```sh
npm ci
npm run dev
```

Run `npm test` to check the lab's behavior.

## Static build

With Node.js 22.12 or later:

```sh
npm ci
npm run build:pages
```

`dist/client/` contains the prerendered `index.html` and its assets. Publish **only** this directory; `dist/server/` is used to render the HTML during the build and isn't needed to serve the site. The local export uses the path from `homepage` in `package.json` (`/testapencil/`).

## Deploy to GitHub Pages

1. In the GitHub repository, open **Settings → Pages** and select **GitHub Actions** as the source under **Build and deployment**.
2. Push the changes to `main`. The **Deploy to GitHub Pages** workflow builds and publishes the static site; it can also be run manually from the **Actions** tab.
3. After the deployment succeeds, open [the site](https://jalizadeh.github.io/testapencil/).