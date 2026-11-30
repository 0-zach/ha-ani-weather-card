import { describe, it, expect, afterEach } from 'vitest';
import '../../src/animated-weather-card';
import '../../src/animated-weather-card-forecast';
import { resetForecastHub } from '../../src/forecast-data';

// A daily forecast can come again with the same figures on other dates: the days it had are past, and the new ones
// read the same, entry for entry. The cards have to draw them again, or they keep a list of days that are over

type Card = HTMLElement & { setConfig(c: object): void; hass: unknown };
const mounted: HTMLElement[] = [];
afterEach(() => {
    for (const c of mounted.splice(0)) c.remove();
    document.querySelectorAll('.awc-view-host').forEach(e => e.remove());
    resetForecastHub();
});

const HOUR = 3600_000, DAY = 24 * HOUR;
function hourly() {
    const start = new Date(); start.setMinutes(0, 0, 0);
    return Array.from({ length: 24 }, (_, i) => ({ datetime: new Date(start.getTime() + i * HOUR).toISOString(), condition: 'sunny', temperature: 20 }));
}
/** Ten days of the same figures, from a day that many days from today */
function daily(from: number) {
    const start = new Date(); start.setHours(0, 0, 0, 0);
    return Array.from({ length: 10 }, (_, i) => ({ datetime: new Date(start.getTime() + (from + i) * DAY).toISOString(), condition: 'sunny', temperature: 20 + i, templow: 10 + i }));
}

function world() {
    const listeners: Record<string, (m: unknown) => void> = {};
    const first: Record<string, unknown[]> = { hourly: hourly(), daily: daily(-20) };
    const hass = {
        states: { 'weather.home': { entity_id: 'weather.home', state: 'sunny', attributes: { temperature: 20, friendly_name: 'Home', supported_features: 3 } } },
        config: { time_zone: 'UTC', unit_system: { temperature: '°C' } },
        language: 'en', locale: { language: 'en', time_format: '24' },
        localize: () => '',
        formatEntityState: (s: { state: string }) => s.state,
        connection: {
            subscribeMessage: async (listener: (m: unknown) => void, message: { forecast_type: string }) => {
                listeners[message.forecast_type] = listener;
                listener({ type: message.forecast_type, forecast: first[message.forecast_type] });
                return () => {};
            },
        },
    };
    return { hass, send: (type: string, forecast: unknown[]) => listeners[type]({ type, forecast }) };
}
const settle = () => new Promise(r => setTimeout(r, 30));
const days = (card: HTMLElement) => [...card.querySelectorAll<HTMLElement>('.fc-day')].filter(d => !d.hidden).length;

async function mount(type: string, config: object, hass: unknown): Promise<Card> {
    const card = document.createElement(type) as Card;
    card.setConfig({ entity: 'weather.home', ...config });
    document.body.append(card);
    card.hass = hass;
    mounted.push(card);
    await settle();
    return card;
}

describe('a daily forecast that comes again on other dates', () => {
    it('is drawn again on the forecast card, though its figures are the same', async () => {
        const w = world();
        const card = await mount('animated-forecast-card', {}, w.hass);
        // Every day it has is over
        expect(days(card)).toBe(0);
        w.send('daily', daily(0));
        await settle();
        expect(days(card)).toBe(7);
    });

    it('is drawn again under the weather card\'s hours', async () => {
        const w = world();
        const card = await mount('animated-weather-card', { show_forecast: true, show_days: true }, w.hass);
        expect(card.querySelectorAll('.fc-day')).toHaveLength(0);
        w.send('daily', daily(0));
        await settle();
        expect(card.querySelectorAll('.fc-day')).toHaveLength(7);
    });
});
