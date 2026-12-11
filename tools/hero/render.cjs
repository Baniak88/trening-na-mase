// Hero images for the Volt theme: the 3D figure with the group's muscles in lime, transparent background.
// Run from the repo root with a static server on :8080 (npm start), then: node tools/hero/render.cjs
// Writes img/hero/<group>.png; tools/hero/webp.py turns them into small WebP files.
const {chromium} = require('playwright');
const HEROES = [ // [file, pose, muscles, phase, yaw, figure only]
  ['chestsh', 'bench', {chest: 1, delts: 1, triceps: 0.5}, 0.85, -10],
  ['back', 'pullup', {back: 1, biceps: 0.5, delts: 0.5}, 0.9, 0],
  ['arms', 'curl', {biceps: 1, triceps: 1, forearms: 0.5}, 0.8, -15],
  ['legs', 'squat', {quads: 1, hams: 1, calves: 1, glutes: 0.5}, 0.9, -8],
  ['glutes', 'hipthrust', {glutes: 1, hams: 0.5}, 1, 0],
  ['abs', 'cablecrunch', {abs: 1}, 0.15, -40, true],
  ['forearms', 'hammer', {forearms: 1, biceps: 0.5}, 0.8, -15],
  ['shoulders', 'ohp', {delts: 1, triceps: 0.5}, 0.95, -10],
  ['full', 'deadlift', {back: 1, glutes: 1, hams: 1, quads: 1, forearms: 0.5}, 0.45, -12],
];
(async () => {
  const b = await chromium.launch({args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']});
  const p = await b.newPage({viewport: {width: 1200, height: 900}, deviceScaleFactor: 1});
  p.on('pageerror', e => console.error(e));
  await p.goto('http://localhost:8080/tools/hero/hero.html');
  await p.waitForFunction(() => window.ready, null, {timeout: 60000});
  for (const [f, id, m, k, yaw, d] of HEROES) {
    await p.evaluate(([id, m, k, yaw, d]) => show(id, m, k, yaw, d), [id, m, k, yaw, d]);
    await p.waitForTimeout(400);
    await p.locator('#v').screenshot({path: `img/hero/${f}.png`, omitBackground: true});
    console.log(f);
  }
  await b.close();
})();
