// The forecast and the clock on the weather card: the time leading the
// location line, today's high and low beside the condition, the turning
// line under it, the hourly row and its chips at the card's foot, under the
// readings (now above, the hours ahead below), and the slide through the
// hours, with the row (or, where it has given way, the divider's rail) as
// its ruler.
//
// Without show_forecast, a card still follows another card's needle on its
// weather once one moves (host.following): the hours are read, nothing of
// the forecast is drawn, and a slide that only follows takes the card's sky,
// weather and words to that hour, naming it on the location line.
//
// With show_days, the days come under the row and its chips (in the hero's
// column on a wide card), and follow the needle and the chips as the
// forecast card's do.
//
// The fit gives way in this order, before the temperature ever shrinks:
// the days, one at a time from the end down to three and then all of them,
// the chips, then the icons, then the row (it folds back to the turning
// line and the rail), then the turning line's own line. A level is kept
// only while the card stays at its regular or compact step and the row's
// first line sits low enough in the card for the light (0.43 of a narrow
// card's height).

import { forecastScale } from './text-size';
import type { ForecastExtras, ForecastHost } from './forecast-host';
import { SKY_GLOW, SKY_GLOW_WIDE, sampleSkyAt, relativeLuminance, type SkyCondition, type SkyPhase } from './sky';
import { HOUR, Slot, Timeline, classOf, clamp, esc, num, ownControl, sunModel, wetNoun, phaseWeights } from './fc-core';
import { HourRow, METRICS, Metric, TurningLine, available, conditionNoun, dateText, highLow, hours, relative, timeHtml, timeParts, timeText, turningLine, dayName, week } from './fc-data';
import { FcWords, fcWords, fill } from './fc-words';
import { Chips, Daily, Hourly, Noun, Units, createChips, createDaily, createHourly, hourCols, graphOf } from './fc-row';
import { Tints, litTints } from './fc-glyphs';
import { Slide, attachSlide } from './fc-slide';
import { TimeText, fitHeroTime, layoutLeft, minuteTicker } from './fc-clock';
import { dropView, openView, prepareView } from './fc-view';
import { cloudFloor } from './cloud-band';
import { shortDate } from './localize';
import { precipitationUnit } from './units';
import { cardNow, cardDate } from './clock';

/** The share of a narrow card's height above which the row's first line can't sit (the light law) */
const ROW_TOP_MIN = 0.43;
const LEVELS = ['full', 'glyphs', 'row', 'none', 'bare'];
/** The levels where the row shows; 'days' is full with the days under it */
const ROW_LEVELS = ['days', 'full', 'glyphs', 'row'];
/** The fewest days that are still a week's look: under that, the days go whole */
const MIN_DAYS = 3;

/** What the forecast says, worked out once per forecast and hour */
export interface Model {
    W: FcWords;
    lang: string;
    tl: Timeline | null;
    entries: Slot[];
    hours: HourRow[];
    has: Record<Metric, boolean>;
    metrics: Metric[];
    noun: Noun;
    fahrenheit: boolean;
    unit: string;
    /** The wind's and the pressure's units, the weather entity's */
    units: Units;
    lineAt(k: number): TurningLine | null;
    hl: [number, number] | null;
    current?: number;
}

export function buildModel(host: ForecastHost, current?: number): Model {
    const hass = host.hass();
    const f = host.forecast();
    const W = fcWords(hass);
    const lang = (hass?.locale?.language || hass?.language || 'en');
    const entity = hass?.states[host.config().entity ?? ''];
    const now = cardNow();
    const fine = f.hourly?.length ? f.hourly : f.daily?.length ? f.daily : null;
    const type = f.hourly?.length ? 'hourly' : f.dailyType ?? 'daily';
    const tl = fine ? new Timeline(fine, type, now) : null;
    const hrs = tl && tl.unit === 'hour' ? hours(tl.slots, hass, 48) : [];
    const has = available(tl && tl.unit === 'hour' ? tl.slots : null);
    const metrics = METRICS.filter(m => has[m]);
    const cache = new Map<number, TurningLine | null>();
    const lineAt = (k: number) => {
        if (!tl || !fine) return null;
        if (!cache.has(k)) cache.set(k, turningLine(k === 0 ? tl : new Timeline(fine, type, tl.slots[k].at.getTime() + 1000), hass));
        return cache.get(k)!;
    };
    const unitT = String(entity?.attributes?.temperature_unit ?? hass?.config?.unit_system?.temperature ?? '°C');
    return {
        W, lang, tl, entries: tl?.slots ?? [], hours: hrs, has, metrics, noun: wetNoun(fine),
        fahrenheit: /F/.test(unitT), unit: precipitationUnit(entity?.attributes, hass?.config?.unit_system),
        units: { wind: String(entity?.attributes?.wind_speed_unit ?? 'km/h'), pressure: String(entity?.attributes?.pressure_unit ?? 'hPa') },
        lineAt, hl: tl ? highLow(f.daily, f.dailyType === 'twice_daily' ? 'twice_daily' : f.dailyType ? 'daily' : null, tl.slots, now, current, hass) : null,
        current,
    };
}

/** The reading's feels like now, for today's span when the days show feels like */
export function feelsNow(host: ForecastHost): number | undefined {
    const v = host.hass()?.states[host.config().entity ?? '']?.attributes?.apparent_temperature;
    return typeof v === 'number' && isFinite(v) ? v : undefined;
}

/** The brightest sky an hour's icon can be seen over: its own hour's and the hours before it in view */
export function iconTints(host: ForecastHost, m: Model, opts: { y0: number; y1: number; glow: typeof SKY_GLOW; reach: number }): (i: number) => Tints | null {
    if (host.config().color_palette === 'theme') return () => null;
    const sun = sunModel(host.hass(), host.config().sun_entity || 'sun.sun');
    const lums: number[] = [];
    const light = m.hours.map(h => sun(new Date(h.date.getTime() + HOUR / 2)));
    const lumOf = (i: number) => {
        if (lums[i] !== undefined) return lums[i];
        const h = m.hours[i];
        const { elevation, rising } = light[i];
        const pw = phaseWeights(elevation, rising);
        const phase = (Object.entries(pw).sort((a, b) => b[1] - a[1])[0][0]) as SkyPhase;
        let cls = classOf(h.condition);
        if (cls === 'clear-night' && phase !== 'night') cls = 'sunny';
        if (cls === 'sunny' && phase === 'night') cls = 'clear-night';
        let max = 0;
        for (const x of [0.12, 0.5, 0.88]) for (const y of [opts.y0, (opts.y0 + opts.y1) / 2, opts.y1]) {
            max = Math.max(max, relativeLuminance(sampleSkyAt(cls as SkyCondition, phase, x, y, opts.glow)));
        }
        return (lums[i] = max);
    };
    const cache: Array<Tints> = [];
    return (i: number) => {
        if (cache[i]) return cache[i];
        let lum = 0;
        for (let j = Math.max(0, i - opts.reach); j <= i; j++) lum = Math.max(lum, lumOf(j));
        // The sky now, too: the row is first seen over it
        lum = Math.max(lum, lumOf(0));
        return (cache[i] = litTints(light[i].elevation, light[i].rising, lum));
    };
}

/** The value text a screen reader hears on the slider */
export function valueText(m: Model, host: ForecastHost, slot: Slot | null): string {
    const hass = host.hass();
    const W = m.W;
    const name = (c?: string) => conditionNoun(c ?? '', hass, s => host.conditionName(s));
    if (!slot || !m.tl) {
        const st = hass?.states[host.config().entity ?? '']?.state ?? '';
        return `${W.now}: ${name(st)}${m.current !== undefined ? `, ${host.temperature(m.current)}°` : ''}`;
    }
    const when = m.tl.unit === 'hour' ? timeText(slot.at, hass) : dayName(slot.at, hass, 'long');
    const chance = slot.precipitation_probability;
    return `${when}, ${relative(slot.at.getTime() - cardNow(), hass, m.tl.unit === 'hour' ? 'hour' : 'day')}: ${name(slot.condition)}`
        + `${typeof slot.temperature === 'number' ? `, ${host.temperature(slot.temperature)}°` : ''}${typeof chance === 'number' && chance >= 20 ? `, ${fill(W.chance_of, { v: String(Math.round(chance)) })}` : ''}`;
}

/**
 * The time and the date, wherever the card has them: the clock on the location line, the compact strip's quiet
 * line or the hero (hero: clock), and the date on the same line (show_date). The date changes at midnight.
 */
export function cardClock(host: ForecastHost, root: HTMLElement) {
    const clockEl = root.querySelector('.main-weather-info .awc-clock') as HTMLElement | null;
    const dateEl = root.querySelector('.main-weather-info .awc-date') as HTMLElement | null;
    const big = !!clockEl?.closest('.awc-hero-clock');
    const clock = clockEl ? new TimeText(clockEl) : null;
    let day = '';
    /** The time at a moment (now, or the hour under the needle on a hero clock) */
    const show = (at: Date, animate: boolean) => {
        if (!clock || !clockEl) return;
        const p = timeParts(at, host.hass());
        clock.set({ text: `${p.hour}:${p.minute}`, period: p.period }, { animate });
        clockEl.setAttribute('aria-label', timeText(at, host.hass()));
    };
    /** The date in the form that fits: with the month, else without; the place steps out whole before the date does */
    const fitDate = () => {
        const loc = dateEl?.parentElement;
        if (!dateEl || !loc?.classList.contains('location') || !loc.getClientRects().length) return;
        const place = loc.querySelector('.awc-place') as HTMLElement | null;
        const right = layoutLeft(loc) + loc.clientWidth + 1;
        const fits = (e: HTMLElement | null) => !e || e.hidden || layoutLeft(e) + e.offsetWidth <= right;
        const forms = [shortDate(cardDate(), host.hass(), true), shortDate(cardDate(), host.hass())];
        if (place) place.hidden = false;
        for (const withPlace of [true, false]) {
            if (place) place.hidden = !withPlace;
            for (const f of forms) {
                if (dateEl.textContent !== f) dateEl.textContent = f;
                if (fits(dateEl) && fits(place)) return;
            }
        }
    };
    /** A hero clock stops where the condition's line does, short of the sun's light (the wide card's has no limit) */
    const fitBig = () => {
        const box = clockEl?.closest('.awc-hero-clock') as HTMLElement | null;
        if (!clockEl || !box) return;
        const row = root.querySelector('.awc-lead-row') as HTMLElement | null;
        const mw = row ? parseFloat(getComputedStyle(row).maxWidth) : NaN;
        const limit = row && isFinite(mw) ? layoutLeft(row) + mw : Infinity;
        fitHeroTime(clockEl, limit, dayPeriods(host), size => (size === null ? box.style.removeProperty('font-size') : box.style.setProperty('font-size', `${size}px`, 'important')));
    };
    const date = () => {
        if (!dateEl) return;
        const d = cardDate().toDateString();
        if (d === day && dateEl.textContent) return;
        day = d;
        dateEl.textContent = shortDate(cardDate(), host.hass(), true);
        dateEl.setAttribute('aria-label', dateText(cardDate(), host.hass(), { weekday: 'long', day: 'numeric', month: 'long' }));
        fitDate();
    };
    return { el: clockEl, big, show, date, fit: () => { fitDate(); fitBig(); }, finish: () => clock?.finish() };
}

/** The day periods a 12-hour clock shows ("AM", "PM"); none on a 24-hour one */
export function dayPeriods(host: ForecastHost): string[] {
    const t = Date.UTC(2020, 0, 1);
    const a = timeParts(new Date(t), host.hass()).period, b = timeParts(new Date(t + 12 * HOUR), host.hass()).period;
    return a ? [a, b] : [];
}

/** The hour as the away line says it: "17:00", "Thu 2:00 AM", "Thursday" */
function whenHtml(m: Model, host: ForecastHost, slot: Slot): string {
    const hass = host.hass();
    if (!m.tl || m.tl.unit !== 'hour') return esc(dayName(slot.at, hass, 'long'));
    const t = timeHtml(slot.at, hass);
    const today = cardDate();
    return slot.at.getDate() === today.getDate() && slot.at.getTime() - today.getTime() < 24 * HOUR ? t : `${esc(dayName(slot.at, hass))} ${t}`;
}

export function attachWeather(host: ForecastHost): ForecastExtras {
    const el = host.element;
    const root = el.querySelector('.animated-weather-card') as HTMLElement;
    const cfg = () => host.config();
    const info = root.querySelector('.weather-info') as HTMLElement;
    const hero = root.querySelector('.main-weather-info') as HTMLElement;
    const compact = root.dataset.variant === 'compact';
    const forecastOn = () => !!cfg().show_forecast;
    /** show_days: the days under the row, as many as forecast_days (7 by default); not on the compact strip */
    const dayCount = () => Math.max(0, Math.min(10, Math.round(Number(cfg().forecast_days ?? 7)) || 0));
    const daysOn = () => forecastOn() && !compact && !!cfg().show_days && dayCount() > 0;
    /** The hours are read: the forecast is drawn, or the card follows another card's needle */
    const hoursOn = () => forecastOn() || !!host.following?.();
    const theme = () => cfg().color_palette === 'theme';
    let W = fcWords(host.hass());

    // ── The clock: the location line leads with the time, or the time is the hero; the date follows it ──
    // (on the compact strip, the quiet line under the condition is where the hour is named while the card is away)
    const loc = (hero.querySelector('.location') ?? (compact ? hero.querySelector('.compact-meta') : null)) as HTMLElement | null;
    const clock = cardClock(host, root);
    let readAt = 0;
    function tickClock(animate: boolean) {
        clock.date();
        // A hero clock shows the hour under the needle while the card is away; it comes back to now with the card
        if (clock.big && root.dataset.awcAway) return;
        // A reading after the card was away just appears: nobody saw that minute change
        const seen = Date.now() - readAt < 70_000;
        readAt = Date.now();
        clock.show(cardDate(), animate && seen && !host.still());
    }
    tickClock(false);

    // ── The forecast's own parts ──
    let model: Model | null = null;
    let dataKey = '';
    let sec: HTMLElement | null = null, hourly: Hourly | null = null, chips: Chips | null = null, daily: Daily | null = null;
    let arrived = false;
    let descRow: HTMLElement | null = null, companion: HTMLElement | null = null, lineEl: HTMLElement | null = null;
    let away: HTMLElement | null = null;
    let slide: Slide | null = null, rulerKind = '';
    // forecast_metric picks the chip the row starts on; one the integration doesn't report falls back
    let metric: Metric = (METRICS as readonly string[]).includes(String(host.config().forecast_metric)) ? host.config().forecast_metric as Metric : 'temp';
    let level = 'none';
    let tintsFor: ((i: number) => Tints | null) | null = null;
    let pendingRebuild = false;
    const wide = () => !compact && root.clientWidth >= 640;
    /** The row's width: the text's on a narrow card, the hero's column (to 448 px) on a wide one */
    const rowWidth = () => (wide()
        ? Math.min(hero.clientWidth || 448, 448)
        : (root.clientWidth || 353) - 2 * (parseFloat(getComputedStyle(info).paddingLeft) || 20));
    /** Where the row was built and for what width: a card laid out narrow and then wide (or the other way) builds it again */
    let builtFor: { wide: boolean; w: number } | null = null;
    let resized = 0;
    const desc = root.querySelector('.weather-desc') as HTMLElement | null;
    const current = () => host.current();

    /** The condition's noun at rest, as under the needle */
    function restDesc() {
        if (!desc || !forecastOn() || slide?.away()) return;
        const st = host.hass()?.states[cfg().entity ?? '']?.state;
        if (!st) return;
        const t = conditionNoun(st, host.hass(), s => host.conditionName(s));
        if (desc.textContent !== t) desc.textContent = t;
    }

    function companionHtml(): { hl: string; label: string } {
        const m = model;
        if (!m?.hl) return { hl: '', label: '' };
        const [h, l] = m.hl;
        return {
            hl: `<span class="awc-hl-pair"><b>${esc(m.W.h)}</b> ${esc(host.temperature(h))}°</span><span class="awc-hl-pair"><b>${esc(m.W.l)}</b> ${esc(host.temperature(l))}°</span>`,
            label: fill(m.W.high_low, { h: `${host.temperature(h)}°`, l: `${host.temperature(l)}°` }),
        };
    }

    function build() {
        teardownForecast();
        W = fcWords(host.hass());
        if (!hoursOn()) return;
        model = buildModel(host, current());
        const m = model;
        if (!m.tl) return;
        if (forecastOn()) drawForecast(m);
        // The away line: the Now control and the hour, in the location line's place. A card that only follows has no
        // Now control: the card it follows brings it home
        away = document.createElement('span');
        away.className = 'awc-away';
        away.innerHTML = `${forecastOn() ? `<button type="button" class="awc-now awc-noclaim" aria-label="${esc(W.back)}"><i aria-hidden="true"></i>${esc(W.now)}</button>` : ''}<span class="awc-at"></span><span class="awc-rel"></span>`;
        const now = away.querySelector('.awc-now') as HTMLElement | null;
        if (now) ownControl(now, () => slide?.home());
    }

    /** The forecast's own parts: today's high and low, the turning line, the hourly row and its chips */
    function drawForecast(m: Model) {
        // The condition's line: the condition, and today's high and low (or the turning line, or the hour's chance)
        if (!compact && desc) {
            // With the time as the hero, the temperature already leads the condition in its row
            descRow = desc.parentElement?.classList.contains('awc-lead-row') ? desc.parentElement : document.createElement('div');
            if (!descRow.parentElement) {
                descRow.className = 'awc-desc-row';
                desc.before(descRow);
                descRow.append(desc);
            }
            companion = document.createElement('span');
            companion.className = 'awc-companion';
            descRow.append(companion);
            writeCompanion();
        }
        // The turning line, on the line under the condition
        const meta = root.querySelector('.hero-meta') as HTMLElement | null;
        if (!compact && meta) {
            lineEl = document.createElement('span');
            lineEl.className = 'awc-line';
            meta.prepend(lineEl);
            writeLine(0);
        }
        // The section: the hourly row and its chips, and with show_days the days. Narrow: at the card's foot, under the
        // readings; wide: in the hero's column.
        metric = m.metrics.includes(metric) ? metric : (m.metrics[0] ?? 'temp');
        const f = host.forecast();
        const wk = daysOn() ? week(f.daily, f.dailyType === 'twice_daily' ? 'twice_daily' : 'daily', cardNow(), host.hass(), { count: dayCount(), current: current() }) : null;
        if ((m.hours.length || wk?.days.length) && !compact) {
            sec = document.createElement('div');
            sec.className = 'fc-section';
            if (wide()) hero.append(sec); else info.append(sec);
            const w = rowWidth();
            builtFor = { wide: wide(), w };
            if (wide()) sec.style.width = `${w}px`;
        }
        if (sec && m.hours.length) {
            const w = rowWidth();
            const size = forecastScale(host.config().forecast_size);
            const cols = hourCols(w, wide() ? 8 : 6, size);
            tintsFor = iconTints(host, m, { y0: 0.5, y1: 0.66, glow: wide() ? SKY_GLOW_WIDE : SKY_GLOW, reach: cols });
            hourly = createHourly({
                hass: host.hass(), W, lang: m.lang, hours: m.hours, current: current(), metric, has: m.has, noun: m.noun,
                pitch: w / cols, plot: 44 * Math.max(1, size), valueHeight: 20 * size, glyphSize: 22, tints: i => tintsFor?.(i) ?? null, unit: m.unit, units: m.units, fahrenheit: m.fahrenheit,
                graph: graphOf(host.config().forecast_graph),
                conditionName: c => conditionNoun(c, host.hass(), s => host.conditionName(s)),
            });
            sec.append(hourly.el);
            // show_chips: false leaves the row on forecast_metric, with nothing to change it by
            if (host.config().show_chips !== false) {
                chips = createChips({ W, metrics: m.metrics, value: metric, noun: m.noun, onChange: (k, { keys }) => { metric = k; hourly?.setMetric(k, { animate: !keys }); daily?.setMetric(k, { animate: !keys }); writeCompanionAway(); } });
                sec.append(chips.el);
            }
        }
        // The days, as the forecast card draws them, lit by the sky where they sit: low in a narrow card, the hero's column on a wide one
        if (sec && wk?.days.length) {
            const theme = cfg().color_palette === 'theme';
            const st = host.hass()?.states[cfg().entity ?? '']?.state ?? 'sunny';
            let lum = 0;
            for (const x of wide() ? [0.05, 0.3, 0.55] : [0.12, 0.5, 0.88]) for (const y of [0.6, 0.8, 0.98]) lum = Math.max(lum, relativeLuminance(sampleSkyAt(classOf(st) as SkyCondition, host.phase(), x, y, wide() ? SKY_GLOW_WIDE : SKY_GLOW)));
            daily = createDaily({ hass: host.hass(), W, week: wk, current: current(), theme, fahrenheit: m.fahrenheit, tints: theme ? null : litTints(45, false, lum), hours: m.hours, currentFeels: feelsNow(host), noun: m.noun, unit: m.unit, units: m.units, lang: m.lang, conditionName: c => conditionNoun(c, host.hass(), s => host.conditionName(s)) });
            sec.append(daily.el);
            if (metric !== 'temp') daily.setMetric(metric, { animate: false });
            daily.draw();
            if (!arrived && host.seen() && !host.still()) daily.arrive();
            arrived = true;
        }
        restDesc();
        measureCondition();
    }

    function teardownForecast() {
        slide?.destroy(); slide = null; rulerKind = '';
        hourly?.destroy(); hourly = null;
        chips?.destroy(); chips = null;
        daily?.destroy(); daily = null;
        sec?.remove(); sec = null; builtFor = null;
        away?.remove(); away = null;
        lineEl?.remove(); lineEl = null;
        if (descRow && desc && !descRow.classList.contains('awc-lead-row')) { descRow.before(desc); descRow.remove(); }
        companion?.remove();
        descRow = null; companion = null; madeRow = false;
        tintsFor = null;
        model = null;
        delete root.dataset.fc;
        delete root.dataset.awcAway;
    }

    function writeCompanion() {
        if (!companion) return;
        const c = companionHtml();
        const line = model?.lineAt(0);
        // Four rows: the line takes the H and L's place when it fits whole; a line starting with the condition's own noun drops it
        const st = host.hass()?.states[cfg().entity ?? '']?.state ?? '';
        const kindNow = ({ rainy: 'rain', pouring: 'rain', 'lightning-rainy': 'storms', lightning: 'storms', snowy: 'snow', 'snowy-rainy': 'sleet', hail: 'sleet' } as Record<string, string>)[st];
        const lineHtml = line ? (line.bareHtml && line.kind === kindNow ? line.bareHtml : line.shortHtml) : '';
        companion.innerHTML = `<span data-v="hl">${c.hl}</span>${lineHtml ? `<span data-v="line">${lineHtml}</span>` : ''}<span data-v="chance"></span>`;
        companion.setAttribute('aria-label', c.label);
        companion.setAttribute('role', 'text');
    }
    function writeLine(k: number) {
        if (!lineEl || !model) return;
        const l = model.lineAt(k);
        const html = l?.html ?? '';
        if (lineEl.innerHTML !== html) lineEl.innerHTML = html;
    }
    /** The chance while pulled, in the H and L grammar ("RAIN 70%"); the row carries it when its chip is on */
    function chanceHtml(s: Slot): string {
        const p = s.precipitation_probability;
        if (typeof p !== 'number' || (p < 20 && !s.condition?.match(/rain|pour|snow|hail|lightning/))) return '';
        if (sec && ROW_LEVELS.includes(level) && metric === 'chance') return '';
        return `<span class="awc-hl-pair"><b>${esc(model!.W[model!.noun])}</b> ${esc(num(Math.round(p), model!.lang))}%</span>`;
    }
    let awaySlot: Slot | null = null;
    function writeCompanionAway() {
        const c = companion?.querySelector('[data-v="chance"]') as HTMLElement | null;
        if (c) c.innerHTML = awaySlot ? chanceHtml(awaySlot) : '';
    }
    /** The widest condition word the hours hold: the chance after it never moves sideways */
    function measureCondition() {
        if (!desc || !model) return;
        const cs = getComputedStyle(desc);
        const ctx = document.createElement('canvas').getContext('2d');
        if (!ctx || !ctx.measureText) return;
        ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        const words = [...new Set(model.entries.slice(0, 48).map(s => conditionNoun(s.condition ?? '', host.hass(), x => host.conditionName(x))))];
        const w = Math.max(0, ...words.map(t => ctx.measureText(t).width || 0));
        if (w) root.style.setProperty('--awc-cond-w', `${Math.ceil(w + 1)}px`);
    }

    // ── The readout: the hour under the needle, in the card's own places ──
    /** The readings the hour reports, each by the forecast's own field: every row of those types, in order */
    const HOUR_FIELD: Record<string, string> = {
        humidity: 'humidity', wind: 'wind_speed', pressure: 'pressure', uv: 'uv_index', feels_like: 'apparent_temperature',
        dew_point: 'dew_point', cloud_cover: 'cloud_coverage', gust: 'wind_gust_speed',
    };
    const rowEls = (): Array<{ kind: string; el: HTMLElement }> =>
        [...root.querySelectorAll<HTMLElement>('.weather-attributes .attribute[data-kind]')]
            .filter(a => Object.prototype.hasOwnProperty.call(HOUR_FIELD, a.dataset.kind ?? ''))
            .map(a => ({ kind: a.dataset.kind!, el: a.querySelector('.attribute-text') as HTMLElement }))
            .filter(x => !!x.el);
    const metricEls = (): HTMLElement[] => rowEls().map(x => x.el);
    let saved: Map<HTMLElement, string> | null = null;
    let savedArrow: string | null = null;
    function save() {
        saved = new Map();
        const temp = root.querySelector('.temperature-value') as HTMLElement | null;
        for (const e of [temp, desc, ...metricEls()]) if (e) saved.set(e, e.innerHTML);
        const arrow = root.querySelector('.wind-bearing-arrow') as HTMLElement | null;
        savedArrow = arrow ? arrow.style.transform : null;
    }
    function restore() {
        if (saved) for (const [e, html] of saved) if (e.innerHTML !== html) e.innerHTML = html;
        const arrow = root.querySelector('.wind-bearing-arrow') as HTMLElement | null;
        if (arrow && savedArrow !== null) arrow.style.transform = savedArrow;
        saved = null; savedArrow = null;
    }
    const nf = (v: number) => num(Math.round(v), model?.lang ?? 'en');
    /**
     * The condition's line, where the away line goes when the location line isn't shown: today's row, the time's lead
     * row (hero: clock), or on a card that only follows, a row made while it's away and taken down at home. A row
     * measures as the condition's own line does, so nothing below it moves.
     */
    let madeRow = false;
    function awayRow(): HTMLElement | null {
        if (descRow || compact || !desc) return descRow;
        const lead = desc.parentElement;
        if (lead?.classList.contains('awc-lead-row')) return (descRow = lead);
        descRow = document.createElement('div');
        descRow.className = 'awc-desc-row';
        desc.before(descRow);
        descRow.append(desc);
        madeRow = true;
        return descRow;
    }
    function readout(slot: Slot | null, k: number) {
        const m = model;
        if (!m) return;
        awaySlot = slot;
        if (!slot) {
            restore();
            if (madeRow && descRow && desc) { descRow.before(desc); descRow.remove(); descRow = null; madeRow = false; }
            delete root.dataset.awcAway;
            if (clock.big) clock.show(cardDate(), false);
            away?.remove();
            writeLine(0);
            writeCompanionAway();
            host.refresh();
            restDesc();
            return;
        }
        if (!saved) save();
        // The away line: in the location line's place, else at the start of the condition's line
        const locShown = !!loc && getComputedStyle(loc).display !== 'none';
        root.dataset.awcAway = locShown ? 'location' : 'desc';
        // A hero clock goes to the hour; the away line then names only its day, when it's another
        const bigHour = clock.big && m.tl?.unit === 'hour';
        if (bigHour) clock.show(slot.at, false);
        if (away) {
            const at = away.querySelector('.awc-at') as HTMLElement, rel = away.querySelector('.awc-rel') as HTMLElement;
            at.innerHTML = !bigHour ? whenHtml(m, host, slot) : slot.at.toDateString() === cardDate().toDateString() ? '' : esc(dayName(slot.at, host.hass()));
            rel.textContent = relative(slot.at.getTime() - cardNow(), host.hass(), m.tl?.unit === 'hour' ? 'hour' : 'day');
            if (locShown && loc && away.parentElement !== loc) loc.append(away);
            // How far ahead is said only if it fits whole inside the line's tint limit
            rel.hidden = false;
            if (locShown && loc && away.getBoundingClientRect().right > loc.getBoundingClientRect().left + loc.clientWidth + 0.5) rel.hidden = true;
            else if (!locShown) { const row = awayRow(); if (row && away.parentElement !== row) row.prepend(away); else if (!row) hero.prepend(away); }
        }
        const temp = root.querySelector('.temperature-value') as HTMLElement | null;
        if (temp && typeof slot.temperature === 'number') temp.textContent = host.temperature(slot.temperature);
        if (desc) desc.innerHTML = `<span class="awc-cond">${esc(conditionNoun(slot.condition ?? '', host.hass(), s => host.conditionName(s)))}</span>`;
        // On the condition's line, the condition stays: how far ahead steps out if it would push the condition off the line
        if (!locShown && away && desc && away.parentElement === descRow) {
            const rel = away.querySelector('.awc-rel') as HTMLElement;
            if (desc.offsetTop > away.offsetTop + 4) rel.hidden = true;
        }
        writeCompanionAway();
        writeLine(k);
        // The readings read the hour too: the card stays whole when pulled. Each is the hour's value whole, in the
        // weather entity's units, whatever sensor it shows at now
        const a = host.hass()?.states[cfg().entity ?? '']?.attributes ?? {};
        const wu = String(a.wind_speed_unit ?? 'km/h'), pu = String(a.pressure_unit ?? 'hPa');
        const hour = slot as unknown as Record<string, unknown>;
        for (const { kind, el: e } of rowEls()) {
            const v = hour[HOUR_FIELD[kind]];
            if (typeof v !== 'number' || saved?.get(e) === undefined) continue;
            // The UV's level goes with its number: the card words both, and colours the icon by the hour's level
            if (kind === 'uv') {
                const r = host.reading?.('uv', v);
                const box = e.closest('.attribute') as HTMLElement | null;
                if (!r || !box) continue;
                const t = `${r.value} ${r.word ?? ''}`.trim();
                if (e.textContent !== t) e.textContent = t;
                if (r.level) box.dataset.level = r.level;
                continue;
            }
            const t = kind === 'humidity' || kind === 'cloud_cover' ? `${nf(v)}%`
                : kind === 'wind' || kind === 'gust' ? `${nf(v)} ${wu}`
                : kind === 'pressure' ? `${num(v, model?.lang ?? 'en', pu.toLowerCase() === 'inhg' ? 2 : 0)} ${pu}`
                : `${host.temperature(v)}°`;
            if (e.textContent !== t) e.textContent = t;
        }
        const arrow = root.querySelector('.wind-bearing-arrow') as HTMLElement | null;
        if (arrow && typeof slot.wind_bearing === 'number') arrow.style.transform = `rotate(${slot.wind_bearing + 180}deg)`;
    }

    function attach() {
        if (!model?.tl || !hoursOn()) return;
        // Without the forecast, a slide that only follows: no ruler or rail, since the card takes no drag of its own
        const follower = !forecastOn();
        const useRow = !!hourly && !hourly.empty && ROW_LEVELS.includes(level);
        const kind = follower ? 'follow' : useRow ? 'row' : compact ? 'strip' : wide() ? 'info' : 'divider';
        if (slide && kind === rulerKind) return;
        if (slide?.active()) return;
        slide?.destroy();
        rulerKind = kind;
        const m = model;
        const railHost = useRow ? null : kind === 'divider' ? root.querySelector('.weather-attributes') as HTMLElement | null : info;
        slide = attachSlide({
            host, root, tl: m.tl!, followOnly: follower,
            ruler: useRow ? hourly : null,
            railHost: follower ? null : railHost ?? info, railClass: `in-${railHost ? kind : 'info'}`,
            sliderHost: useRow ? hourly!.el : railHost ?? info,
            sliderLabel: W.hours,
            valueText: s => valueText(m, host, s),
            onSlot: readout,
            onAway: a => { hourly?.el.classList.toggle('fc-away', a); },
            onNeedle: (at, t) => daily?.follow(at === null ? null : { at, temperature: t }),
            onHome: () => { if (pendingRebuild) { pendingRebuild = false; setTimeout(() => { dataKey = keyOf(); rebuild(); }, 0); } },
            group: () => [loc, root.querySelector('.temperature'), descRow ?? desc, lineEl, ...metricEls()].filter((e): e is HTMLElement => !!e),
            mirror: () => (chips?.sel ? [chips.sel] : []),
        });
    }

    // ── The fit's levels ──
    /** "days:5" shows the row with five days under it; any other level, no days */
    function setLevel(l: string) {
        const n = l.startsWith('days:') ? Number(l.slice(5)) : 0;
        level = n ? 'days' : l;
        root.dataset.fc = level;
        daily?.el.querySelectorAll<HTMLElement>('.fc-day').forEach((r, i) => { r.hidden = i >= n; });
        sec?.style.setProperty('--fc-sec-top', '0px');
    }
    function levelOk(overflows: () => boolean): boolean {
        if (!sec || wide() || !ROW_LEVELS.includes(level) || !hourly) return true;
        const r = root.getBoundingClientRect(), s = sec.getBoundingClientRect();
        if (!r.height) return true;
        const need = r.height * ROW_TOP_MIN - (s.top - r.top);
        if (need <= 0.5) return true;
        sec.style.setProperty('--fc-sec-top', `${Math.ceil(need)}px`);
        if (overflows()) { sec.style.setProperty('--fc-sec-top', '0px'); return false; }
        return true;
    }
    /** Whole or not at all: the companion shows the line only if it fits, else H and L, else nothing */
    /** A note is shown: it tells what's coming, so the turning line steps aside */
    const noted = () => root.dataset.note === 'long' || root.dataset.note === 'line';
    function fitCompanion() {
        if (!companion || !descRow || root.dataset.awcAway) return;
        const tight = ['tight', 'minimal'].includes(root.dataset.height ?? '') || level === 'bare';
        // The row's own limit (it stops before the light), not its width now: it grows with what it shows
        const mw = parseFloat(getComputedStyle(descRow).maxWidth);
        const limit = descRow.getBoundingClientRect().left + (isFinite(mw) ? mw : hero.clientWidth);
        const fits = (v: string) => { companion!.dataset.show = v; return !!desc && companion!.offsetTop <= desc.offsetTop + 4 && companion!.getBoundingClientRect().right <= limit - 4; };
        if (tight && !noted() && companion.querySelector('[data-v="line"]') && fits('line')) return;
        if (fits('hl')) return;
        companion.dataset.show = 'none';
    }
    /**
     * No cloud and no star behind the data: they roam the whole sky above it, behind the hero's text as on today's
     * card. Narrow, the row sits under the readings, so the floor is the readings' top; wide, the readings stand
     * beside the hero and the floor is the row's top. With no row, today's sky
     */
    function floor() {
        if (compact || !forecastOn() || !sec || !ROW_LEVELS.includes(level) || !sec.getClientRects().length) { cloudFloor(root, null); return; }
        const readings = wide() ? null : root.querySelector('.weather-attributes') as HTMLElement | null;
        const top = readings?.getClientRects().length
            ? readings.getBoundingClientRect().top
            : sec.getBoundingClientRect().top + (parseFloat(getComputedStyle(sec).paddingTop) || 0);
        cloudFloor(root, top - root.getBoundingClientRect().top - 6);
    }
    /** The turning line, whole or not at all, and only as far as the light allows: the long form, the short, or none; then what follows it */
    function fitLine() {
        if (!lineEl || !model || root.dataset.awcAway || !descRow) return;
        const l = model.lineAt(0);
        const meta = lineEl.parentElement as HTMLElement | null;
        if (!l || !meta) return;
        // With a note shown, the turning line steps aside (CSS, on data-note) and the line under the condition is today's
        if (noted()) { for (const e of [...meta.children] as HTMLElement[]) e.style.display = ''; return; }
        if (!meta.getClientRects().length) return;
        const mw = parseFloat(getComputedStyle(descRow).maxWidth);
        const limit = meta.getBoundingClientRect().left + (isFinite(mw) ? mw : meta.clientWidth) - 4;
        lineEl.style.display = '';
        if (lineEl.innerHTML !== l.html) lineEl.innerHTML = l.html;
        if (lineEl.getBoundingClientRect().right > limit) lineEl.innerHTML = l.shortHtml;
        if (lineEl.getBoundingClientRect().right > limit) lineEl.style.display = 'none';
        for (const e of [...meta.children] as HTMLElement[]) {
            if (e === lineEl) continue;
            e.style.display = '';
            if (e.getBoundingClientRect().right > limit || e.offsetTop > lineEl.offsetTop + 4) e.style.display = 'none';
        }
    }
    /**
     * The row is placed for one layout: a card built narrow and then made wide (or the other way) kept it where the
     * other layout has it, and the wide layout made it a third column at the top. Crossing 640 px builds it again,
     * once the card is home. Narrow, the row runs to the card's edge and a new width shows more or fewer hours; wide,
     * it has the hero column's width, so a column that changes by more than the gap before the readings has room for
     * builds it again too (the readings' own values move it by less)
     */
    function stale(): boolean {
        if (!sec || !builtFor) return false;
        return builtFor.wide !== wide() || (builtFor.wide && Math.abs(builtFor.w - rowWidth()) > 16);
    }
    function fitted() {
        if (stale()) {
            if (slide?.active()) pendingRebuild = true;
            else if (!resized) resized = requestAnimationFrame(() => { resized = 0; if (stale() && !slide?.active()) rebuild(); });
        }
        clock.fit();
        fitCompanion();
        fitLine();
        floor();
        hourly?.remeasure();
        chips?.fit();
        attach();
    }

    // ── The view that opens on tap is built on the first press, so the first open moves on the next frame ──
    const prepare = () => {
        if (!model?.tl || !forecastOn() || compact) return;
        const a = host.config().tap_action?.action;
        if (a && a !== 'forecast') return;
        prepareView(host, { metric, slots: 0, chipsLevel: chips?.level() ?? 0, small: root });
    };
    info.addEventListener('pointerdown', prepare, { passive: true });
    info.addEventListener('focusin', prepare);
    // ...or sooner: once the card has been on screen a moment, when the page is idle
    let prepTimer = 0;
    const schedulePrepare = () => {
        clearTimeout(prepTimer);
        prepTimer = window.setTimeout(() => {
            const run = () => { if (host.seen()) prepare(); };
            const idle = (window as unknown as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
            if (idle) idle(run, { timeout: 2000 }); else run();
        }, 1200);
    };

    // ── The hour passing, and the clock ──
    let hour = Math.floor(cardNow() / HOUR);
    const ticker = minuteTicker(() => {
        tickClock(true);
        const h = Math.floor(cardNow() / HOUR);
        if (h !== hour) {
            hour = h;
            if (slide?.active()) { pendingRebuild = true; slide.home(); return; }
            if (hourly && !hourly.empty && host.seen() && !host.still()) hourly.step(() => rebuild());
            else rebuild();
        }
    });
    function rebuild() {
        build();
        host.fit();
        schedulePrepare();
    }

    function keyOf(): string {
        const f = host.forecast();
        return `${forecastOn()}|${hoursOn()}|${f.settled}|${f.hourly?.length}|${f.hourly?.[0]?.datetime}|${f.hourly?.map(e => `${e.temperature}${e.condition}${e.precipitation_probability}`).join()}|${f.daily?.[0]?.datetime}|${f.daily?.map(e => `${e.temperature}${e.templow}${e.condition}`).join()}|${current()}`;
    }

    return {
        levels: () => {
            if (!forecastOn() || compact) return [];
            // The days first: all of them, then one fewer at a time to three, then none
            const n = daily && !daily.empty ? daily.el.querySelectorAll('.fc-day').length : 0;
            const days = Array.from({ length: n ? Math.max(1, n - Math.min(n, MIN_DAYS) + 1) : 0 }, (_, i) => `days:${n - i}`);
            if (model?.tl && hourly && !hourly.empty) return [...days, ...LEVELS];
            return model?.tl ? [...days, 'none', 'bare'] : [];
        },
        setLevel,
        levelOk,
        fitted,
        update() {
            W = fcWords(host.hass());
            const key = keyOf();
            if (key === dataKey) { restDesc(); return; }
            // A new forecast while the card shows another hour: it comes home first, then the hours are read again
            if (slide?.active()) { pendingRebuild = true; slide.home(); return; }
            dataKey = key;
            rebuild();
        },
        seen(visible) {
            if (visible) { tickClock(false); ticker.rearm(); schedulePrepare(); }
            else if (slide?.active()) slide.home(true);
            if (visible && pendingRebuild && !slide?.active()) { pendingRebuild = false; rebuild(); }
        },
        // Its words show another hour. Once they've crossed back to now on the way home, Home Assistant's own text is
        // written again: the refresh that comes with them reads what arrived while the card was away
        away: () => !!slide?.active() && root.hasAttribute('data-awc-away'),
        conditionText: (state: string) => (forecastOn() ? conditionNoun(state, host.hass(), s => host.conditionName(s)) : null),
        open() {
            if (!model?.tl || !forecastOn()) { host.moreInfo(); return; }
            openView(host, { model, metric, slots: slide?.slots() ?? 0, chipsLevel: chips?.level() ?? 0, chipsScroll: chips?.scroll() ?? 0, small: root });
        },
        destroy() {
            info.removeEventListener('pointerdown', prepare);
            info.removeEventListener('focusin', prepare);
            dropView(el);
            clearTimeout(prepTimer);
            cancelAnimationFrame(resized);
            ticker.stop();
            clock.finish();
            teardownForecast();
            cloudFloor(root, null);
        },
    };
}

void clamp;
