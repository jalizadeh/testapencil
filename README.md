# How to test a pencil

An easy way to learn simple software testing techniques using an ordinary object, _a pencil_.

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