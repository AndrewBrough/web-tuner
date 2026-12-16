# Web Tuner

A mobile-first guitar tuner prototype built with Next.js, TypeScript, Tailwind CSS, and CSS Modules. It includes a pitch readout, a logarithmic note scale, selectable strings, and four six-string tunings.

See `AGENTS.md` for project conventions and `docs/plan.md` for the build plan.

The current pitch source is a demo slider from 70 to 400 Hz. Microphone pitch detection and deployment are planned next steps.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```
