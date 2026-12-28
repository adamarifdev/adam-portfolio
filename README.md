# Adam Arif

[Portfolio](https://adamarif.vercel.app) · Next.js, React and TypeScript

I wanted people to try my work on a phone without signing into a private product. The four case studies are static pages with local, interactive examples. Each has its own URL so a link from my CV leads straight to the project.

## Design decisions

- [JamesAlgo](https://adamarif.vercel.app/work/jamesalgo) plots invented ticks against a delivery delay. The replay is isolated from trading services.
- [James Admin AI](https://adamarif.vercel.app/work/james-admin-ai) compares the newest unanswered messages in a fictional inbox. There is no send operation.
- [TRIO+](https://adamarif.vercel.app/work/trio) includes a three-player sample round. A neutral handoff hides the previous answer. The gallery shows original v7 screens.
- [Linux](https://adamarif.vercel.app/work/bspwm) demonstrates directional focus with H, J, K and L. The key handler stays inside the demo to avoid capturing shortcuts elsewhere.
- The workstation uses an orthographic projection and a depth buffer in a 224 × 166 canvas. Rendering on interaction keeps the scene idle between movements and occasional blinks. A small PNG covers first paint and browsers without canvas.
- The 2.2-second intro assembles the same 3D model over a pixel skyline of Doha, then moves it into the homepage using the live canvas bounds. It plays on the first homepage visit per tab and on refresh. Deep links, history navigation and reduced motion bypass it. Visitors can skip, replay, jump to Projects or download the CV.
- DM Sans is locally hosted under the SIL Open Font License in public/fonts/OFL.txt.

## Development

Use Node.js 22 or newer. Run `npm install`, then `npm run dev`. Run `npm run typecheck` and `npm run build` before deploying.

## Manual checks

1. Check the header, project links and CV download at 320px and 390px, landscape at 568×320 and 844×390, and tablet and desktop widths.
2. Drag the computer, use the arrow keys, press Home to center it, then replay and skip with Escape. Check both palettes and reduced motion.
3. Test the delay slider, match and reset the inbox, complete a round, and switch terminals using keyboard and touch.
4. Swipe both screenshot galleries, scroll vertically over an image and open the full-size version. Check project links from the public CV.
