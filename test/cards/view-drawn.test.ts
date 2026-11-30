import { describe, it, expect, afterEach, beforeAll, afterAll } from 'vitest';
import '../../src/animated-weather-card';
import '../../src/animated-weather-card-forecast';

// Home Assistant's ha-card is a Lit element: its shadow root is there at once, its slot a microtask later. Until the
// slot is there, nothing inside the card is drawn, so every width reads 0. The view that opens on tap is built inside
// such a card, and a compact card's is built on the tap itself: it has to wait for the card before it measures

type Card = HTMLElement & { setConfig(c: object): void; hass: unknown; openForecast(): void };
type HaCard = HTMLElement & { drawn?: boolean; updateComplete?: Promise<boolean> };

const mounted: HTMLElement[] = [];
const proto = HTMLElement.prototype;
const cw = Object.getOwnPropertyDescriptor(proto, 'clientWidth');

beforeAll(() => {
    customElements.define('ha-card', class extends HTMLElement {
        drawn = false;
        updateComplete?: Promise<boolean>;
        connectedCallback() {
            this.updateComplete ??= Promise.resolve().then(() => (this.drawn = true));
        }
    });
    // A tablet's panel, once its ha-card has drawn: 1120 px wide, its hours' column 540
    Object.defineProperty(proto, 'clientWidth', {
        configurable: true,
        get(this: HTMLElement) {
            if (!(this.closest('ha-card') as HaCard | null)?.drawn) return 0;
            return this.classList.contains('animated-weather-card') ? 1120 : this.classList.contains('fv-fc') ? 540 : 0;
        },
    });
});
afterAll(() => {
    if (cw) Object.defineProperty(proto, 'clientWidth', cw); else delete (proto as { clientWidth?: number }).clientWidth;
});
afterEach(() => {
    for (const c of mounted.splice(0)) c.remove();
    document.querySelectorAll('.awc-view-host').forEach(e => e.remove());
});

const until = async (done: () => boolean, ms = 10_000) => {
    const end = Date.now() + ms;
    while (!done() && Date.now() < end) await new Promise(r => setTimeout(r, 20));
};

const HOUR = 3600_000;
function hourly() {
    const start = new Date(); start.setMinutes(0, 0, 0);
    return Array.from({ length: 24 }, (_, i) => ({ datetime: new Date(start.getTime() + i * HOUR).toISOString(), condition: 'sunny', temperature: 20 }));
}
function daily() {
    const start = new Date(); start.setHours(0, 0, 0, 0);
    return Array.from({ length: 10 }, (_, i) => ({ datetime: new Date(start.getTime() + i * 24 * HOUR).toISOString(), condition: 'sunny', temperature: 24, templow: 12 }));
}
const hass = {
    states: { 'weather.home': { entity_id: 'weather.home', state: 'sunny', attributes: { temperature: 20, friendly_name: 'Home', supported_features: 3 } } },
    config: { time_zone: 'UTC', unit_system: { temperature: '°C' } },
    language: 'en', locale: { language: 'en', time_format: '24' },
    localize: () => '',
    formatEntityState: (s: { state: string }) => s.state,
    connection: { subscribeMessage: async (listener: (m: unknown) => void, message: { forecast_type: string }) => { listener({ type: message.forecast_type, forecast: message.forecast_type === 'hourly' ? hourly() : daily() }); return () => {}; } },
};

const dialog = () => document.querySelector('.awc-view-host')?.shadowRoot?.querySelector('dialog') as HTMLDialogElement | null;
const grown = () => document.querySelector('.awc-view-host')!.shadowRoot!.querySelector('.fv-sheet > animated-weather-card') as HTMLElement;

describe('the view inside a card that draws a moment later', () => {
    it('opened from a compact card, spaces its hours by the width it has once the card has drawn', async () => {
        Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1280 });
        Object.defineProperty(window, 'innerHeight', { configurable: true, value: 860 });
        const card = document.createElement('animated-weather-card') as Card;
        card.setConfig({ entity: 'weather.home', compact: true, show_forecast: true });
        document.body.append(card);
        card.hass = hass;
        mounted.push(card);
        await new Promise(r => setTimeout(r, 30));
        // The compact strip has no hourly row of its own, so its view has no spacing to take from it
        expect(card.querySelector('.fc-hourly')).toBeNull();
        card.openForecast();
        await until(() => !!dialog()?.hasAttribute('open'));
        expect(dialog()?.hasAttribute('open')).toBe(true);
        const row = grown().querySelector('.fc-hourly') as HTMLElement;
        // A tablet's view: ten hours across its column, and eight days
        expect(row.style.getPropertyValue('--fc-pitch')).toBe('54px');
        expect(grown().querySelectorAll('.fc-day')).toHaveLength(8);
    });
});
