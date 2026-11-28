import { describe, it, expect, afterEach, vi } from 'vitest';
import { attachSeasons, stringLights, LIGHTS_REACH_PX, SWAG_PX, BULB_COLORS } from '../../src/seasons-overlay';
import type { SeasonsHost, SeasonsOverlay } from '../../src/seasons';

let paused = false;
function host(config: object = {}, { night = true, still = false, sky = 'clear-night' } = {}) {
    paused = false;
    const element = document.createElement('div');
    element.innerHTML = `<div class="animated-weather-card ${sky}"><div class="animation-layer"></div><div class="main-weather-info"><div>Home</div></div></div>`;
    Object.defineProperty(element, 'clientWidth', { value: 353 });
    document.body.appendChild(element);
    const h: SeasonsHost = {
        element, config: () => config as never, date: () => ({ month: 12, day: 10, hour: 21, minute: 0 }),
        night: () => night, still: () => still, paused: () => paused, wind: () => 12,
    };
    return h;
}

describe('the seasons\' drawings', () => {
    let overlay: SeasonsOverlay | undefined;
    let el: HTMLElement | undefined;
    const start = (config: object, seasons: ('christmas' | 'new_year')[], options = {}) => {
        const h = host(config, options);
        el = h.element;
        overlay = attachSeasons(h);
        overlay.update(seasons);
        return h.element;
    };

    afterEach(() => {
        overlay?.destroy();
        el?.remove();
        overlay = el = undefined;
        vi.useRealTimers();
    });

    it('strings the lights in swags across the card, three bulbs to a swag, inside the card\'s padding', () => {
        const html = stringLights(353);
        const swags = Math.round(353 / SWAG_PX);
        expect(html.match(/class="awc-bulb"/g)).toHaveLength(swags * 3);
        for (const color of BULB_COLORS) expect(html).toContain(color);
        // The card's least padding is 16 px, where its first line of text starts
        expect(LIGHTS_REACH_PX).toBeLessThan(16);
        for (const m of html.matchAll(/top:([\d.]+)px/g)) expect(Number(m[1]) + 6).toBeLessThanOrEqual(LIGHTS_REACH_PX);
        // The same string each time it's strung, so a resize doesn't reshuffle it
        expect(stringLights(353)).toBe(html);
    });

    it('hangs them in the card\'s decorative layer at Christmas, and takes them down when the season ends', () => {
        const element = start({ seasonal: 'auto' }, ['christmas']);
        const root = element.querySelector('.animation-layer > .awc-seasons')!;
        expect(root).not.toBeNull();
        expect(root.querySelectorAll('.awc-bulb').length).toBeGreaterThan(0);
        overlay!.update([]);
        expect(element.querySelector('.awc-seasons')).toBeNull();
    });

    it('has no lights with seasonal_lights off, on the compact strip, or for the new year alone', () => {
        expect(start({ seasonal_lights: false }, ['christmas']).querySelectorAll('.awc-bulb')).toHaveLength(0);
        overlay!.destroy();
        expect(start({ compact: true }, ['christmas']).querySelectorAll('.awc-bulb')).toHaveLength(0);
        overlay!.destroy();
        expect(start({}, ['new_year']).querySelectorAll('.awc-bulb')).toHaveLength(0);
    });

    it('keeps the lights still on a still card, and flies nothing over it', () => {
        vi.useFakeTimers();
        const element = start({ seasonal: 'christmas' }, ['christmas', 'new_year'], { still: true });
        expect(element.querySelector('.awc-seasons')!.hasAttribute('data-still')).toBe(true);
        expect(element.querySelectorAll('.awc-bulb').length).toBeGreaterThan(0);
        vi.advanceTimersByTime(60 * 60_000);
        expect(element.querySelector('.awc-sleigh')).toBeNull();
        expect(element.querySelector('.awc-spark')).toBeNull();
    });

    it('flies the sleigh over a night sky soon after a season set by name starts, one at a time', () => {
        vi.useFakeTimers();
        const element = start({ seasonal: 'christmas' }, ['christmas']);
        vi.advanceTimersByTime(25_000);
        expect(element.querySelectorAll('.awc-sleigh')).toHaveLength(1);
        expect(element.querySelector('.awc-sleigh .awc-nose')).not.toBeNull();
        // The drawing is the bundle's own markup, with no text from anywhere else
        expect(element.querySelector('.awc-sleigh svg')!.getAttribute('aria-hidden')).toBe('true');
    });

    it('keeps the sleigh and the fireworks to a night sky that could show them', () => {
        vi.useFakeTimers();
        const cases: [object, object][] = [
            [{}, { night: false }], [{}, { sky: 'foggy' }], [{}, { sky: 'stormy' }], [{}, { sky: 'pouring' }],
            [{ seasonal_flyovers: false, seasonal_sky: false }, {}],
        ];
        for (const [config, options] of cases) {
            const element = start({ seasonal: 'christmas', ...config }, ['christmas', 'new_year'], options);
            vi.advanceTimersByTime(30_000);
            expect(element.querySelector('.awc-sleigh'), JSON.stringify(options)).toBeNull();
            expect(element.querySelector('.awc-spark'), JSON.stringify(options)).toBeNull();
            overlay!.destroy();
            element.remove();
        }
    });

    it('bursts fireworks in the new year\'s night sky, but not on a theme\'s background or the strip', () => {
        vi.useFakeTimers();
        const element = start({ seasonal: 'new_year' }, ['new_year']);
        vi.advanceTimersByTime(8_000);
        expect(element.querySelectorAll('.awc-spark').length).toBeGreaterThan(10);
        // Never more than a few bursts at once
        vi.advanceTimersByTime(60_000);
        expect(element.querySelectorAll('.awc-flash').length).toBeLessThanOrEqual(4);
        overlay!.destroy();
        for (const config of [{ color_palette: 'theme' }, { compact: true }]) {
            const other = start({ seasonal: 'new_year', ...config }, ['new_year']);
            vi.advanceTimersByTime(8_000);
            expect(other.querySelector('.awc-spark')).toBeNull();
            overlay!.destroy();
            other.remove();
        }
    });

    it('shows nothing on a bedside clock at night', () => {
        vi.useFakeTimers();
        const h = host({ seasonal: 'christmas' });
        el = h.element;
        h.element.querySelector('.animated-weather-card')!.setAttribute('data-qn-night', '');
        overlay = attachSeasons(h);
        overlay.update(['christmas', 'new_year']);
        vi.advanceTimersByTime(30_000);
        expect(h.element.querySelector('.awc-sleigh')).toBeNull();
        expect(h.element.querySelector('.awc-spark')).toBeNull();
        expect(h.element.querySelector('style')!.textContent).toContain('[data-qn-night] .awc-seasons { display: none; }');
    });

    it('holds its timers while the card is paused, and picks up again after', () => {
        vi.useFakeTimers();
        const element = start({ seasonal: 'christmas' }, ['christmas']);
        paused = true;
        overlay!.pause();
        vi.advanceTimersByTime(60_000);
        expect(element.querySelector('.awc-sleigh')).toBeNull();
        // The card draws itself again while paused and hands the same seasons over: still nothing
        overlay!.update(['christmas']);
        vi.advanceTimersByTime(60_000);
        expect(element.querySelector('.awc-sleigh')).toBeNull();
        // Seen again, with no resume() (the card's restart path): the pass that came due flies a moment later
        paused = false;
        overlay!.update(['christmas']);
        vi.advanceTimersByTime(2_500);
        expect(element.querySelector('.awc-sleigh')).not.toBeNull();
    });
});
