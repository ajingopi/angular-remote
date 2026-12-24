# AngularRemote

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.2.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Serving the federated remote locally

The React host loads the federated module from port 4201. Build the Angular app
and its AOT-compiled mount bridge. The federation build runs Angular's linker
on partially compiled Angular packages before bundling, then serves the
generated browser output:

```bash
npm run build
npm run serve:remote
```

Verify `http://localhost:4201/remoteEntry.js` and
`http://localhost:4201/projects-mount.mjs` are reachable. `ng serve` alone only
serves the standalone Angular app; it does not generate the federation entry.
The `-C` option enables CORS for the host at `http://localhost:5173`.

## Shared design system

For future style changes, use the host's `--ds-*` custom properties for
typography, colors, surfaces, borders, chips, focus, shadows, radii, and
interaction timing. Use `--ds-font-sans` for normal text and `--ds-font-mono`
for code. Do not introduce remote-specific fonts, colors, or theme overrides.

The projects panel uses Shadow DOM, so its styles must read the inherited
design tokens directly. Do not redeclare token properties on the Angular app
root, use `all: initial`, or set a separate light/dark palette. If a standalone
preview needs defaults, put matching light/dark values only in `var()` fallbacks
so host values take precedence. Keep card borders stable on hover, use the
shared hover shadow and interaction timing, and show the shared focus ring on
keyboard focus.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
