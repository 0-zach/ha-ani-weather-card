// The seasons' drawings (the seasons bundle): fairy lights along the card's top edge, the sleigh crossing a
// December night, and the new year's fireworks. A card fetches this bundle only while `seasonal` is on and a
// season is running (seasons.ts), and reaches it through SeasonsHost alone.
//
// Everything sits in the card's decorative animation layer, behind the words, and keeps inside the card. The lights
// hang in the card's own padding, above the first line of text. The sleigh and the fireworks need a night sky that
// could show them; the still sky (reduced motion, animate: false) keeps the lights, lit and still, and nothing else.

import { christmasNight, pastMidnight, seasonalOf, type Season, type SeasonsHost, type SeasonsOverlay } from './seasons';
import type { GSAPTimeline } from './types';

/** A swag of the lights' wire is about this wide, and hangs this far */
export const SWAG_PX = 64;
export const SAG_PX = 5;
/** A bulb's size, and how far the lights reach down from the card's edge: inside the card's least padding (16 px) */
const BULB_W = 4;
const BULB_H = 6;
export const LIGHTS_REACH_PX = SAG_PX + 1 + BULB_H;
const BULBS_PER_SWAG = 3;
/** Red, amber, green and blue, as a string of them comes */
export const BULB_COLORS = ['#ff6a5c', '#ffc65a', '#62d98c', '#6cb6ff'] as const;

/** While snow really falls, it settles on the lights' wire and in a drift along the card's foot, no taller than this */
export const DRIFT_PX = 6;
/** Seconds for it to gather, and to melt once the snow stops */
const GATHER_SEC = 180;
const MELT_SEC = 90;
/** The conditions that snow */
const SNOW_SKIES = ['snowy', 'snowy-rainy', 'snowy-stormy'];

/** Christmas Eve's star: how far across and down the card it sits, clear of the moon's corner, and its rays' reach */
const STAR_AT = { x: 0.62, y: 0.26 };
const STAR_RAY_PX = 15;

/** The sleigh's drawing is this wide for its height, and takes this share of the card's width, within these px */
const SLEIGH_VIEW = { w: 120, h: 24 };
const SLEIGH_SHARE = 0.3;
const SLEIGH_MIN_PX = 76;
const SLEIGH_MAX_PX = 170;
const SLEIGH_SEC = 17;
const SLEIGH_FADE_SEC = 1.6;
/** Behind the hero text it steps back, as a plane does */
const BEHIND_TEXT_OPACITY = 0.35;
const TEXT_CLEARANCE_PX = 16;
/** Past the card's edge at each end, so it enters and leaves out of sight */
const OFFSCREEN_PX = 24;
/** Seconds between passes: on its own night (or when the season is set by name), through December, and before the first */
const PASS_EVE: [number, number] = [240, 480];
const PASS_SEASON: [number, number] = [1200, 2400];
const FIRST_EVE: [number, number] = [8, 24];
const FIRST_SEASON: [number, number] = [60, 1200];
/** A pass that came due while the card was paused waits this long after it's seen again */
const RESUME_WAIT_MS = 2000;

/** Skies the sleigh and the fireworks could be seen in: not fog, a storm or heavy rain */
const OPEN_SKIES = ['clear-night', 'sunny', 'partly-cloudy', 'cloudy', 'windy', 'snowy', 'light-rain'];
/** Under these the fireworks are dimmer */
const VEILED_SKIES = ['cloudy', 'snowy', 'light-rain'];

const FIREWORK_COLORS = ['#ffd27a', '#ff8fa3', '#bfe3ff', '#9af0b0', '#fff4dc'] as const;
/** Seconds between bursts: after midnight, and the early few before it */
const BURST_AFTER: [number, number] = [0.7, 2.4];
const BURST_BEFORE: [number, number] = [3, 7];
const MAX_BURSTS = 4;

const between = ([lo, hi]: [number, number]) => lo + Math.random() * (hi - lo);

/** One reindeer at a gallop, facing right, in an 18 × 14 box */
const REINDEER = '<g id="awc-deer"><ellipse cx="8" cy="8" rx="5.6" ry="2.4"/><path d="M11.4 7.6 14.4 3.2l3.2.4.2 1.2-2.2.4-1.8 3.5z"/>'
    + '<path fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" d="M12 9.2l4.4 3.2M10.8 9.6l2.4 3.8M4 9.2.8 12.6M5.2 9.6 3.4 13.4M2.8 7 1.6 5.8"/>'
    + '<path fill="none" stroke="currentColor" stroke-width=".7" stroke-linecap="round" d="M14.8 3.2 14 .7M14.4 1.9l1.2-.9M15.9 3.3l-.2-2.2M15.8 2l1-.8"/></g>';

/** The sleigh, its driver and four reindeer on the reins, facing right */
function sleighSvg(): string {
    const deer = [[44, 7.5], [62, 5.5], [80, 6.5], [98, 4.5]].map(([x, y]) => `<use href="#awc-deer" x="${x}" y="${y}"/>`).join('');
    return `<svg class="awc-sleigh-svg" viewBox="0 0 ${SLEIGH_VIEW.w} ${SLEIGH_VIEW.h}" fill="currentColor" aria-hidden="true"><defs>${REINDEER}</defs>`
        // The sack, the driver and his hat
        + '<circle cx="9" cy="9.6" r="4.2"/><path d="M13.2 14.5c0-3.6 1.6-6 4.2-6s4 2.2 4 6z"/><circle cx="18" cy="6.6" r="1.9"/><path d="M16.3 5.6c.6-1.9 2.4-2.6 4.6-1.6l-.6 1.2c-1-.4-1.8-.1-2.2.8z"/>'
        // The sleigh's body and its runner
        + '<path d="M3 12.5h22c2.6 0 4.4-1.4 5-3.8h1.6c-.2 5-3 8.1-7.6 8.1H9.4C5.6 16.8 3.4 15.4 3 12.5z"/>'
        + '<path fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" d="M2.5 20.5h24c2.8 0 4.4-1.3 5-3.4M9 17v3.5M22 17v3.5"/>'
        // The reins, to the lead reindeer
        + '<path fill="none" stroke="currentColor" stroke-width=".5" opacity=".7" d="M30.5 10.6C52 14.2 82 13.4 104 12.6"/>'
        + deer + '</svg>';
}

/** Where the lead reindeer's nose is on the drawing, as shares of it */
const NOSE = { left: (98 + 17.7) / SLEIGH_VIEW.w, top: (4.5 + 4.3) / SLEIGH_VIEW.h };

const CSS = `
.awc-seasons, .awc-season-sky, .awc-season-lights { position: absolute; inset: 0; pointer-events: none; }
.awc-seasons { overflow: hidden; overflow: clip; border-radius: var(--ha-card-border-radius, 12px); }
.awc-season-sky { z-index: 6; }
.awc-season-lights { z-index: 30; }
/* A bedside clock's night shows the time and nothing else */
[data-qn-night] .awc-seasons { display: none; }

.awc-wire { position: absolute; top: 0; left: 0; overflow: visible; }
.awc-wire path { fill: none; stroke: rgba(14, 18, 28, 0.55); stroke-width: 1; }
.animated-weather-card.theme-colors .awc-wire path:not(.awc-settled) { stroke: var(--secondary-text-color, rgba(120, 120, 120, 0.7)); }
.awc-bulb {
  position: absolute; width: ${BULB_W}px; height: ${BULB_H}px; margin-left: ${-BULB_W / 2}px;
  transform-origin: 50% -1px;
  animation: awc-sway var(--awc-sway-sec, 3s) ease-in-out infinite alternate;
  animation-delay: var(--awc-delay, 0s);
}
/* The glass, and above it the cap it screws into */
.awc-bulb i { position: absolute; inset: 0; border-radius: 50% 50% 50% 50% / 38% 38% 62% 62%; background: var(--awc-bulb); }
.awc-bulb i::before { content: ''; position: absolute; left: 50%; top: -1.5px; width: 2px; height: 2px; margin-left: -1px; background: rgba(14, 18, 28, 0.7); }
/* Its light, which is what twinkles */
.awc-bulb::before {
  content: ''; position: absolute; left: 50%; top: 50%; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%;
  background: radial-gradient(circle, var(--awc-bulb) 0%, transparent 68%);
  opacity: 0.55;
  animation: awc-twinkle var(--awc-twinkle-sec, 4s) ease-in-out infinite alternate;
  animation-delay: var(--awc-delay, 0s);
}
/* By day the string is there, unlit */
.animated-weather-card[data-phase="day"] .awc-bulb::before { display: none; }
.animated-weather-card[data-phase="day"] .awc-bulb i { filter: saturate(0.5) brightness(0.82); }
.awc-seasons[data-still] .awc-bulb, .awc-seasons[data-still] .awc-bulb::before { animation: none; }
@keyframes awc-twinkle { from { opacity: 0.2; } to { opacity: 0.62; } }
@keyframes awc-sway { from { transform: rotate(calc(var(--awc-sway, 2deg) * -1)); } to { transform: rotate(var(--awc-sway, 2deg)); } }

/* Settled snow: on the wire, and a drift along the card's foot. It gathers while it snows and melts after */
.awc-settled { opacity: 0; transition: opacity ${MELT_SEC}s linear, transform ${MELT_SEC}s linear; }
.awc-seasons[data-snowing] .awc-settled { opacity: 0.94; transition-duration: ${GATHER_SEC}s; }
.awc-seasons[data-still] .awc-settled { transition: none; }
.awc-wire path.awc-settled { stroke: #fff; stroke-width: 2.2; stroke-linecap: round; stroke-dasharray: 9 5 15 4 6 7 12 3; }
.awc-drift { position: absolute; left: 0; bottom: 0; display: block; fill: #fff; transform-origin: 50% 100%; transform: scaleY(0.2); }
.awc-seasons[data-snowing] .awc-drift { transform: none; }

/* Christmas Eve's star: a bright point with four soft rays, brighter than any star around it */
.awc-star { position: absolute; width: 0; height: 0; opacity: 0; transition: opacity 2.4s ease; }
.awc-star[data-on] { opacity: 1; }
.awc-star-light { position: absolute; left: 0; top: 0; animation: awc-shimmer 3.2s ease-in-out infinite alternate; }
.awc-seasons[data-still] .awc-star-light { animation: none; }
.awc-star-light b { position: absolute; left: -1.5px; top: -1.5px; width: 3px; height: 3px; border-radius: 50%; background: #fff; box-shadow: 0 0 6px 2px rgba(255, 246, 214, 0.75); }
.awc-star-light i { position: absolute; background: linear-gradient(var(--awc-ray), transparent, rgba(255, 248, 224, 0.9), transparent); }
.awc-star-light i:first-of-type { --awc-ray: 90deg; left: ${-STAR_RAY_PX * 0.7}px; top: -0.5px; width: ${STAR_RAY_PX * 1.4}px; height: 1px; }
.awc-star-light i:last-of-type { --awc-ray: 180deg; left: -0.5px; top: ${-STAR_RAY_PX}px; width: 1px; height: ${STAR_RAY_PX * 2}px; }
@keyframes awc-shimmer { from { opacity: 0.72; } to { opacity: 1; } }

.awc-sleigh { position: absolute; top: 0; left: 0; color: var(--weather-text-color, #fff); will-change: transform, opacity; }
.awc-sleigh-body { position: relative; line-height: 0; opacity: 0.6; }
.awc-sleigh-svg { display: block; width: 100%; height: auto; }
.animated-weather-card.theme-colors .awc-sleigh { color: var(--primary-text-color, currentColor); }
/* The lead reindeer's nose, lit as a plane's beacon is */
.awc-moon-clip { position: absolute; inset: 0; }
.awc-sleigh-shade { color: #1b2338; }
.awc-sleigh-shade .awc-sleigh-body { opacity: 1; }
.awc-nose { position: absolute; width: 3px; height: 3px; margin: -1.5px 0 0 -1.5px; border-radius: 50%; background: #ff4d40; box-shadow: 0 0 4px 1px rgba(255, 77, 64, 0.75); }

.awc-spark { position: absolute; top: 0; left: 0; width: 2px; height: 2px; margin: -1px 0 0 -1px; border-radius: 50%; background: var(--awc-spark); will-change: transform, opacity; }
.awc-flash { position: absolute; top: 0; left: 0; border-radius: 50%; background: radial-gradient(circle, var(--awc-spark) 0%, transparent 65%); will-change: opacity; }
`;

class Overlay implements SeasonsOverlay {
    private seasons: readonly Season[] = [];
    private root?: HTMLElement;
    private sky?: HTMLElement;
    private lights?: HTMLElement;
    /** What the lights and the drift were made for: the width, and which of them */
    private strung = '';
    private observer?: ResizeObserver;
    /** Watches the card's condition, so snow starts to settle as it starts to fall */
    private watcher?: MutationObserver;
    private star?: HTMLElement;
    private flyTimer?: number;
    private burstTimer?: number;
    private flown = false;
    private timelines = new Set<GSAPTimeline>();
    /** When the next sleigh is due (performance.now), kept across a pause so a card that's often hidden still gets its pass */
    private sleighDue?: number;

    constructor(private readonly host: SeasonsHost) {}

    update(seasons: readonly Season[]): void {
        this.seasons = [...seasons];
        if (!this.seasons.length) { this.clear(); return; }
        if (!this.mount()) return;
        this.root!.toggleAttribute('data-still', this.host.still());
        this.syncLights();
        this.syncSky();
        this.syncSleigh();
        this.syncFireworks();
    }

    /** The card pauses its own tweens; what waits here is the next pass and the next burst */
    pause(): void {
        this.stopTimers();
    }

    resume(): void {
        if (this.seasons.length) this.update(this.seasons);
    }

    destroy(): void {
        this.seasons = [];
        this.clear();
    }

    /** The card's own element, which carries its condition and layout */
    private card(): HTMLElement | null {
        return this.host.element.querySelector('.animated-weather-card');
    }

    /** The layers, in the card's animation layer: made again when the card has drawn itself anew */
    private mount(): boolean {
        const layer = this.host.element.querySelector('.animation-layer');
        if (!layer) return false;
        if (this.root?.isConnected && this.root.parentElement === layer) return true;
        this.clear();
        const root = document.createElement('div');
        root.className = 'awc-seasons';
        const style = document.createElement('style');
        style.textContent = CSS;
        const sky = document.createElement('div');
        sky.className = 'awc-season-sky';
        const lights = document.createElement('div');
        lights.className = 'awc-season-lights';
        root.append(style, sky, lights);
        layer.appendChild(root);
        this.root = root;
        this.sky = sky;
        this.lights = lights;
        this.strung = '';
        if (typeof ResizeObserver !== 'undefined') {
            this.observer = new ResizeObserver(() => { this.syncLights(); this.syncSky(); });
            this.observer.observe(root);
        }
        const card = this.card();
        if (card && typeof MutationObserver !== 'undefined') {
            this.watcher = new MutationObserver(() => { this.syncLights(); this.syncSky(); });
            this.watcher.observe(card, { attributes: true, attributeFilter: ['class'] });
        }
        return true;
    }

    private clear(): void {
        this.stopTimers();
        this.observer?.disconnect();
        this.observer = undefined;
        this.watcher?.disconnect();
        this.watcher = undefined;
        this.star = undefined;
        this.timelines.forEach(tl => tl.kill());
        this.timelines.clear();
        this.root?.remove();
        this.root = this.sky = this.lights = undefined;
        this.strung = '';
        this.flown = false;
        this.sleighDue = undefined;
    }

    private stopTimers(): void {
        clearTimeout(this.flyTimer);
        clearTimeout(this.burstTimer);
        this.flyTimer = this.burstTimer = undefined;
    }

    private compact(): boolean {
        return !!this.host.config()?.compact;
    }

    /** A bedside clock at night, where nothing may move or shine */
    private quiet(): boolean {
        return this.host.element.matches('[data-qn-night]') || !!this.host.element.querySelector('[data-qn-night]');
    }

    /** A night sky that could show something up in it */
    private openNight(): boolean {
        const card = this.card();
        return !!card && this.host.night() && !this.quiet() && OPEN_SKIES.some(c => card.classList.contains(c));
    }

    // The lights

    /** The lights, and the snow that settles on them and along the card's foot while it really snows */
    private syncLights(): void {
        const lights = this.lights;
        const card = this.card();
        if (!lights || !card) return;
        const config = this.host.config();
        const christmas = this.seasons.includes('christmas') && !this.compact();
        const strung = christmas && config?.seasonal_lights !== false;
        const snow = christmas && config?.seasonal_snow !== false;
        const width = strung || snow ? Math.round(lights.clientWidth || this.host.element.clientWidth) : 0;
        // The wind sways them: barely on a still evening, a few degrees in a gale
        lights.style.setProperty('--awc-sway', `${Math.min(7, Math.max(1, this.host.wind() / 6)).toFixed(1)}deg`);
        this.root?.toggleAttribute('data-snowing', snow && SNOW_SKIES.some(c => card.classList.contains(c)));
        const made = `${width}|${strung}|${snow}`;
        if (made === this.strung) return;
        this.strung = made;
        lights.textContent = '';
        if (!width) return;
        lights.innerHTML = (strung ? stringLights(width, snow) : '') + (snow ? snowDrift(width) : '');
    }

    // Christmas Eve's star

    /** One bright star in a clear sky on Christmas Eve's night, in open sky between the words and the moon */
    private syncSky(): void {
        const sky = this.sky;
        const card = this.card();
        if (!sky || !card) return;
        const config = this.host.config();
        const eve = christmasNight(this.host.date()) || seasonalOf(config?.seasonal) === 'christmas';
        const on = this.seasons.includes('christmas') && eve && config?.seasonal_sky !== false && !this.compact()
            // A theme's plain background has no night sky, and only a clear one shows its stars
            && config?.color_palette !== 'theme' && this.host.night() && !this.quiet() && card.classList.contains('clear-night');
        if (!on) {
            this.star?.removeAttribute('data-on');
            return;
        }
        if (!this.star?.isConnected) {
            const star = document.createElement('div');
            star.className = 'awc-star';
            star.innerHTML = '<span class="awc-star-light"><i></i><i></i><b></b></span>';
            sky.appendChild(star);
            this.star = star;
        }
        const w = sky.offsetWidth || this.host.element.offsetWidth || 400;
        const h = sky.offsetHeight || this.host.element.offsetHeight || 200;
        const y = Math.max(LIGHTS_REACH_PX + STAR_RAY_PX + 4, Math.min(h * STAR_AT.y, 90));
        // Clear of the hero's lines at its height, and of the moon's corner: with no room between them, no star
        const textEnd = this.textEndX(sky, y - STAR_RAY_PX, y + STAR_RAY_PX);
        const moon = this.moonDisc(sky);
        const x = Math.max(w * STAR_AT.x, textEnd + STAR_RAY_PX);
        const room = moon ? x < moon.x - moon.r - STAR_RAY_PX * 1.5 : x < w - STAR_RAY_PX * 2;
        this.star.style.left = `${x.toFixed(1)}px`;
        this.star.style.top = `${y.toFixed(1)}px`;
        // Shown a frame after it's placed, so it fades in
        const star = this.star;
        if (!room) star.removeAttribute('data-on');
        else if (!star.hasAttribute('data-on')) requestAnimationFrame(() => { if (star.isConnected) star.setAttribute('data-on', ''); });
    }

    // The sleigh

    private syncSleigh(): void {
        const want = this.seasons.includes('christmas') && this.host.config()?.seasonal_flyovers !== false && !this.host.still();
        if (!want || this.host.paused()) {
            clearTimeout(this.flyTimer);
            this.flyTimer = undefined;
            if (!want) this.sleighDue = undefined;
            return;
        }
        if (this.flyTimer !== undefined) return;
        if (this.sleighDue === undefined) {
            // Its own night, or the season set by name, which is also how it's tried out
            const often = christmasNight(this.host.date()) || seasonalOf(this.host.config()?.seasonal) === 'christmas';
            const wait = this.flown ? (often ? PASS_EVE : PASS_SEASON) : (often ? FIRST_EVE : FIRST_SEASON);
            this.sleighDue = performance.now() + between(wait) * 1000;
        }
        // One that came due while the card was paused flies a moment after it's seen again
        this.flyTimer = window.setTimeout(() => {
            this.flyTimer = undefined;
            this.sleighDue = undefined;
            this.flown = true;
            this.flySleigh();
            this.syncSleigh();
        }, Math.max(RESUME_WAIT_MS, this.sleighDue - performance.now()));
    }

    /** One pass, on a shallow arc: up from one side, over, and down the other */
    private flySleigh(): boolean {
        const gsap = window.AnimatedWeatherCardGsap;
        const sky = this.sky;
        if (!gsap || !sky || this.host.paused() || this.host.still() || !this.openNight()) return false;
        if (sky.querySelector('.awc-sleigh')) return false;

        const w = sky.offsetWidth || this.host.element.offsetWidth || 400;
        const h = sky.offsetHeight || this.host.element.offsetHeight || 200;
        const width = Math.min(SLEIGH_MAX_PX, Math.max(SLEIGH_MIN_PX, w * SLEIGH_SHARE)) * (this.compact() ? 0.7 : 1);
        const height = width * SLEIGH_VIEW.h / SLEIGH_VIEW.w;
        const direction = Math.random() < 0.5 ? 1 : -1;

        const draw = (shade: boolean) => {
            const el = document.createElement('div');
            el.className = shade ? 'awc-sleigh awc-sleigh-shade' : 'awc-sleigh';
            el.style.width = `${width}px`;
            const inner = document.createElement('div');
            inner.className = 'awc-sleigh-body';
            inner.innerHTML = sleighSvg() + (shade ? '' : `<span class="awc-nose" style="left:${(NOSE.left * 100).toFixed(1)}%;top:${(NOSE.top * 100).toFixed(1)}%"></span>`);
            el.appendChild(inner);
            return { el, inner };
        };
        const { el: sleigh, inner: body } = draw(false);
        // Across the moon it's a dark shape on the bright disc: a second sleigh, dark, shown only inside the moon
        const disc = this.moonDisc(sky);
        const shade = disc ? draw(true) : undefined;
        let clip: HTMLElement | undefined;
        if (disc && shade) {
            clip = document.createElement('div');
            clip.className = 'awc-moon-clip';
            clip.style.clipPath = `circle(${disc.r.toFixed(1)}px at ${disc.x.toFixed(1)}px ${disc.y.toFixed(1)}px)`;
            clip.appendChild(shade.el);
        }
        const both = shade ? [sleigh, shade.el] : [sleigh];
        const bodies = shade ? [body, shade.inner] : [body];

        // The compact strip is all one band; a taller card keeps the sleigh in its upper sky
        const band = this.compact() ? [0.5, 0.12, 0.4] : [0.3 + Math.random() * 0.08, 0.08 + Math.random() * 0.06, 0.2 + Math.random() * 0.08];
        const [y0, y1, y2] = band.map(f => Math.max(0, f * h - height / 2));
        const leftX = -width - OFFSCREEN_PX;
        const rightX = w + OFFSCREEN_PX;
        const startX = direction === 1 ? leftX : rightX;
        const endX = direction === 1 ? rightX : leftX;
        gsap.set(bodies, { scaleX: direction, rotation: -7 * direction });
        gsap.set(both, { x: startX, y: y0, opacity: 0 });
        sky.appendChild(sleigh);
        if (clip) sky.appendChild(clip);

        const rise = SLEIGH_SEC * 0.55;
        const tl = gsap.timeline({
            onComplete: () => {
                this.timelines.delete(tl);
                sleigh.remove();
                clip?.remove();
            },
        });
        tl.to(both, { x: endX, duration: SLEIGH_SEC, ease: 'none' }, 0)
          .to(both, { y: y1, duration: rise, ease: 'sine.out' }, 0)
          .to(both, { y: y2, duration: SLEIGH_SEC - rise, ease: 'sine.in' }, rise)
          .to(bodies, { rotation: 5 * direction, duration: SLEIGH_SEC, ease: 'sine.inOut' }, 0)
          .to(both, { opacity: 1, duration: SLEIGH_FADE_SEC, ease: 'power1.out' }, 0)
          .to(both, { opacity: 0, duration: SLEIGH_FADE_SEC, ease: 'power1.in' }, SLEIGH_SEC - SLEIGH_FADE_SEC);

        // Behind the hero text it steps back, and comes forward in open sky
        const textEnd = this.textEndX(sky, Math.min(y0, y1, y2), Math.max(y0, y1, y2) + height);
        if (textEnd > 0) {
            const clearAt = Math.min(SLEIGH_SEC, Math.max(0, ((textEnd - startX) / (endX - startX)) * SLEIGH_SEC));
            if (direction === 1) {
                gsap.set(body, { opacity: BEHIND_TEXT_OPACITY * 0.6 });
                tl.to(body, { opacity: 0.6, duration: 0.5, ease: 'sine.inOut' }, Math.max(0, clearAt - 0.25));
            } else {
                tl.to(body, { opacity: BEHIND_TEXT_OPACITY * 0.6, duration: 0.5, ease: 'sine.inOut' }, Math.max(0, clearAt - 0.25));
            }
        }
        this.timelines.add(tl);
        return true;
    }

    /** The moon's disc in the layer's px, where a night shows one */
    private moonDisc(layer: HTMLElement): { x: number; y: number; r: number } | undefined {
        const moon = this.host.element.querySelector('.moon-gsap');
        const r = moon?.getBoundingClientRect();
        if (!moon || !r || !r.width || getComputedStyle(moon).opacity === '0') return undefined;
        const origin = layer.getBoundingClientRect();
        return { x: r.left - origin.left + r.width / 2, y: r.top - origin.top + r.height / 2, r: r.width / 2 };
    }

    /** Where open sky starts between two heights of the layer: past the furthest line of the hero text there (the wall's too) */
    private textEndX(layer: HTMLElement, top: number, bottom: number): number {
        const origin = layer.getBoundingClientRect();
        let end = 0;
        this.host.element.querySelectorAll('.main-weather-info > *, .fw-hero > *').forEach(line => {
            const r = line.getBoundingClientRect();
            if (!r.width || !r.height || r.bottom - origin.top < top || r.top - origin.top > bottom) return;
            end = Math.max(end, r.right - origin.left + TEXT_CLEARANCE_PX);
        });
        return end;
    }

    // The fireworks

    private syncFireworks(): void {
        const config = this.host.config();
        const want = this.seasons.includes('new_year') && config?.seasonal_sky !== false && !this.host.still()
            // A theme's plain background has no night sky to light, and the strip no room
            && config?.color_palette !== 'theme' && !this.compact();
        if (!want || this.host.paused()) {
            clearTimeout(this.burstTimer);
            this.burstTimer = undefined;
            return;
        }
        if (this.burstTimer !== undefined) return;
        const after = pastMidnight(this.host.date()) || seasonalOf(config?.seasonal) === 'new_year';
        this.burstTimer = window.setTimeout(() => {
            this.burstTimer = undefined;
            this.burst();
            this.syncFireworks();
        }, between(after ? BURST_AFTER : BURST_BEFORE) * 1000);
    }

    /** One far-off burst in the open sky to the right of the words */
    private burst(): boolean {
        const gsap = window.AnimatedWeatherCardGsap;
        const sky = this.sky;
        const card = this.card();
        if (!gsap || !sky || !card || this.host.paused() || !this.openNight()) return false;
        if (sky.querySelectorAll('.awc-flash').length >= MAX_BURSTS) return false;
        const w = sky.offsetWidth || this.host.element.offsetWidth || 400;
        const h = sky.offsetHeight || this.host.element.offsetHeight || 200;
        const cx0 = w * (0.46 + Math.random() * 0.46);
        const cy = h * (0.16 + Math.random() * 0.32);
        const radius = Math.min(46, Math.max(20, Math.min(w, h) * 0.17)) * (0.7 + Math.random() * 0.45);
        // Its flash never sits behind a word: a long place name or a wide clock pushes the burst out, or cancels it
        const flashR = radius * 1.2;
        const textEnd = this.textEndX(sky, cy - flashR, cy + flashR);
        const cx = Math.max(cx0, textEnd + flashR);
        if (cx > w - radius * 0.5) return false;
        const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
        const light = VEILED_SKIES.some(c => card.classList.contains(c)) ? 0.45 : 0.9;
        const count = 14 + Math.floor(Math.random() * 8);
        const sec = 1 + Math.random() * 0.4;

        const flash = document.createElement('div');
        flash.className = 'awc-flash';
        flash.style.setProperty('--awc-spark', color);
        flash.style.width = flash.style.height = `${radius * 2.4}px`;
        gsap.set(flash, { x: cx - radius * 1.2, y: cy - radius * 1.2, opacity: 0 });
        sky.appendChild(flash);
        const made: HTMLElement[] = [flash];
        const tl = gsap.timeline({
            onComplete: () => {
                this.timelines.delete(tl);
                made.forEach(el => el.remove());
            },
        });
        tl.to(flash, { opacity: 0.3 * light, duration: 0.12, ease: 'power1.out' }, 0)
          .to(flash, { opacity: 0, duration: 0.7, ease: 'power1.in' }, 0.12);
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
            const reach = radius * (0.72 + Math.random() * 0.28);
            const spark = document.createElement('div');
            spark.className = 'awc-spark';
            spark.style.setProperty('--awc-spark', color);
            gsap.set(spark, { x: cx, y: cy, opacity: light });
            sky.appendChild(spark);
            made.push(spark);
            // Out fast, then slowing, and falling a little as it fades
            tl.to(spark, { x: cx + Math.cos(angle) * reach, duration: sec, ease: 'power3.out' }, 0)
              .to(spark, { y: cy + Math.sin(angle) * reach + radius * 0.22, duration: sec, ease: 'power2.out' }, 0)
              .to(spark, { opacity: 0, duration: sec * 0.55, ease: 'power1.in' }, sec * 0.45);
        }
        this.timelines.add(tl);
        return true;
    }
}

/**
 * A string of lights across a width: the wire in swags from the card's top edge, three bulbs to a swag, each with
 * its colour and its own slow twinkle; with `snow`, the snow that settles along the wire
 */
export function stringLights(width: number, snow = false): string {
    const swags = Math.max(2, Math.round(width / SWAG_PX));
    const span = width / swags;
    let wire = 'M0 0';
    let bulbs = '';
    let n = 0;
    for (let s = 0; s < swags; s++) {
        const x0 = s * span;
        // A quadratic through the swag's lowest point: its control hangs twice as far
        wire += `Q${(x0 + span / 2).toFixed(1)} ${SAG_PX * 2} ${(x0 + span).toFixed(1)} 0`;
        for (let b = 0; b < BULBS_PER_SWAG; b++) {
            const t = (b + 1) / (BULBS_PER_SWAG + 1);
            const x = x0 + t * span;
            const y = 4 * SAG_PX * t * (1 - t) + 1;
            // Pseudo-random from the bulb's place, so a string is the same each time it's strung
            const r = (Math.sin((n + 1) * 12.9898) * 43758.5453) % 1;
            const f = Math.abs(r);
            bulbs += `<span class="awc-bulb" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;--awc-bulb:${BULB_COLORS[n % BULB_COLORS.length]};`
                + `--awc-twinkle-sec:${(2.6 + f * 3).toFixed(2)}s;--awc-sway-sec:${(2.4 + ((f * 7) % 1) * 1.6).toFixed(2)}s;--awc-delay:${(-f * 5).toFixed(2)}s"><i></i></span>`;
            n++;
        }
    }
    return `<svg class="awc-wire" width="${width}" height="${SAG_PX + 2}" viewBox="0 0 ${width} ${SAG_PX + 2}" aria-hidden="true"><path d="${wire}"/>${snow ? `<path class="awc-settled" transform="translate(0 -0.6)" d="${wire}"/>` : ''}</svg>${bulbs}`;
}

/**
 * A drift along the card's foot: low uneven mounds, never taller than DRIFT_PX, which is inside the card's padding
 * under its last line of text
 */
export function snowDrift(width: number): string {
    const mounds = Math.max(3, Math.round(width / 46));
    const span = width / mounds;
    // How far below the drift's top each rise and dip sits: the same drift each time, from each one's place
    const top = (m: number) => (DRIFT_PX - 1.5) * Math.abs((Math.sin((m + 1) * 78.233) * 43758.5453) % 1);
    // One unbroken line over the rises and dips, smoothed through the points halfway between them
    let d = `M0 ${DRIFT_PX}V${top(0).toFixed(1)}`;
    for (let m = 1; m <= mounds; m++) {
        const x = m * span;
        d += `Q${(x - span / 2).toFixed(1)} ${top(m).toFixed(1)} ${x.toFixed(1)} ${((top(m) + top(m + 1)) / 2).toFixed(1)}`;
    }
    return `<svg class="awc-drift awc-settled" width="${width}" height="${DRIFT_PX}" viewBox="0 0 ${width} ${DRIFT_PX}" aria-hidden="true"><path d="${d}V${DRIFT_PX}z"/></svg>`;
}

export function attachSeasons(host: SeasonsHost): SeasonsOverlay {
    return new Overlay(host);
}
