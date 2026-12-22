import { isDark, reduceMotion } from './utils.js';

let bg, run = 0;

// Vanta + three (~600 KB) dimuat belakangan agar tampilan pertama tidak tertahan.
export async function initBg() {
  bg?.destroy();
  bg = null;
  if (reduceMotion) return;
  const id = ++run;
  const [mod, THREE] = await Promise.all([import('vanta/dist/vanta.net.min'), import('three')]);
  if (id !== run) return; // tema berganti lagi saat modul dimuat
  window.THREE = THREE;
  const NET = mod.default?.default ?? mod.default;
  bg = NET({ el: '#bg', THREE, mouseControls: true, touchControls: true, gyroControls: false, minHeight: 200, minWidth: 200,
    scale: 1, scaleMobile: 1, color: isDark() ? 0x1a202b : 0xeceef2, backgroundColor: isDark() ? 0x0d1015 : 0xfafafa,
    points: 7, maxDistance: 20, spacing: 18, showDots: false });
}
