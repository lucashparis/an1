# AngularJS Contacts CRUD

A small contact list built while I was starting to learn AngularJS (1.x), in 2021.

> [!WARNING]
> **Deprecated, kept for reference only.** AngularJS reached end of life in January 2022, and this
> toolchain (Gulp, Bower, Karma, PhantomJS, node-sass) has known vulnerabilities. Do not use it in
> production or as a starting point for new projects.

## Features

- Create, list, edit and delete contacts (name, telephone, email).
- Data lives in memory only: reloading the page clears the list.

## Stack

AngularJS 1.8 · UI-Router 1.0.0-beta.3 · Sass · Gulp · Bower · BrowserSync · Karma + Jasmine

## How it works

The `app` component renders the form and the table. It talks to `ContactFactory`, which holds the
add/edit/remove logic and stores the list in `ContactService`. UI-Router maps `/` to the component.
Gulp compiles the styles, injects scripts into `index.html` and serves the app with BrowserSync.

```
src/app/            components, factory, service, templates and test
src/routes.js       UI-Router setup
gulp_tasks/         build, serve and test tasks
conf/               Gulp, BrowserSync and Karma settings
bower_components/   front-end libraries (committed)
```

## Running locally

Requires **Node 14** (`node-sass@4` has no binaries for current Node versions). On npm 10.9 or newer,
installing with another Node version stops right away with `EBADDEVENGINES`.

```bash
nvm install 14.21.3
nvm use 14.21.3
npm ci
npm run serve
```

## Checks

| Command         | Result                                              |
|-----------------|-----------------------------------------------------|
| `npm run build` | Passes; the linter prints style errors              |
| `npm test`      | Fails: the only test still expects an old heading   |

## Known limitations

- **Edit** and **Delete** act on the last contact in the list, not on the one you clicked.

## License

[MIT](LICENSE). Third-party libraries in `bower_components/` keep their own licenses.
