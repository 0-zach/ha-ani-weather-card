import { describe, it, expect } from 'vitest';
import '../../src/animated-weather-card';
import { BIG_SIZES, TEXT_SIZES, TEXT_SIZE_OPTIONS, customPx, forecastScale, isCustomSize, isOwnSize, sizeChoice, stepScale, textSizeVars } from '../../src/text-size';
import { hourCols } from '../../src/fc-row';
import { getMainCardStyles } from '../../src/styles/card';

type Card = HTMLElement & { setConfig(config: object): void };

describe('the text\'s sizes', () => {
    it('are a named step, relative to the card\'s own size, or a size of its own in px', () => {
        expect(Object.keys(TEXT_SIZES)).toEqual(['xsmall', 'small', 'medium', 'large', 'xlarge']);
        expect(stepScale('medium')).toBe(1);
        expect(stepScale('xsmall')).toBeLessThan(stepScale('small'));
        expect(stepScale('xlarge')).toBeGreaterThan(stepScale('large'));
        // The big value's steps reach further down: three quarters of 80 px is still large
        expect(stepScale('xsmall', true)).toBe(0.5);
        expect(stepScale('small', true)).toBe(0.75);
        expect(stepScale('medium', true)).toBe(1);
        expect(stepScale('xlarge', true)).toBe(BIG_SIZES.xlarge);
        // A number is a size in px, kept to its range, however it's written
        expect(customPx(24)).toBe(24);
        expect(customPx('24')).toBe(24);
        expect(customPx('24px')).toBe(24);
        expect(customPx(2)).toBe(6);
        expect(customPx(900)).toBe(300);
        for (const v of [undefined, null, '', 'huge', 'large', NaN, {}, 'constructor', '1; color: red', '24pt', '-5']) expect(customPx(v), String(v)).toBeNull();
        for (const v of [undefined, null, '', 'huge', 24, '24px', {}, 'constructor']) expect(stepScale(v), String(v)).toBe(1);
        expect(isOwnSize(undefined)).toBe(true);
        expect(isOwnSize('medium')).toBe(true);
        expect(isOwnSize('large')).toBe(false);
        expect(isOwnSize(16)).toBe(false);
        expect(isCustomSize(20)).toBe(true);
        expect(isCustomSize('large')).toBe(false);
        expect(isCustomSize(undefined)).toBe(false);
        expect(sizeChoice(undefined)).toBe('medium');
        expect(sizeChoice('small')).toBe('small');
        expect(sizeChoice(40)).toBe('custom');
        expect(sizeChoice('nonsense')).toBe('medium');
        // The forecast's is a share of its figures' own 15 px, since its hours and days grow with them
        expect(forecastScale('large')).toBe(1.25);
        expect(forecastScale(30)).toBe(2);
        expect(forecastScale(undefined)).toBe(1);
    });

    it('write nothing for a card left as it is, a step as a scale on the card\'s own size, and a size in px as itself', () => {
        for (const value of Object.values(textSizeVars({}, false))) expect(value).toBeNull();
        const steps = textSizeVars({ temperature_size: 'xsmall', clock_size: 'small', condition_size: 'xsmall', readings_size: 'xlarge', forecast_size: 'xlarge' }, false);
        expect(steps['--awc-ts-hero']).toBe('0.5');
        expect(steps['--awc-px-hero']).toBeNull();
        expect(steps['--awc-ts-clock']).toBe('0.875');
        expect(steps['--awc-ts-cond']).toBe('0.75');
        expect(steps['--awc-ts-read']).toBe('1.5');
        expect(steps['--fc-label']).toBe('16.5px');
        expect(steps['--fc-value']).toBe('22.5px');
        const exact = textSizeVars({ temperature_size: 48, clock_size: 20, condition_size: 22, readings_size: 14, forecast_size: 18 }, false);
        expect(exact['--awc-px-hero']).toBe('48px');
        expect(exact['--awc-ts-hero']).toBeNull();
        expect(exact['--awc-px-clock']).toBe('20px');
        expect(exact['--awc-px-cond']).toBe('22px');
        expect(exact['--awc-lh-cond']).toBe('28.6px');
        expect(exact['--awc-px-read']).toBe('14px');
        expect(exact['--fc-value']).toBe('18px');
        expect(exact['--fc-label']).toBe('13.2px');
        // With the time as the big value, the big value is the clock's and the temperature's is beside the condition
        const clock = textSizeVars({ temperature_size: 'large', clock_size: 'xsmall' }, true);
        expect(clock['--awc-ts-hero']).toBe('0.5');
        expect(clock['--awc-ts-lead']).toBe('1.25');
        const clockPx = textSizeVars({ temperature_size: 24, clock_size: 64 }, true);
        expect(clockPx['--awc-px-hero']).toBe('64px');
        expect(clockPx['--awc-px-lead']).toBe('24px');
        expect(clockPx['--awc-px-clock']).toBeNull();
        // Only numbers and px lengths ever reach the card's style
        for (const value of Object.values(textSizeVars({ temperature_size: '1; color: red' as never, forecast_size: '</style>' as never }, false))) expect(value).toBeNull();
    });

    it('reach the weather card and the forecast card as variables on the element, and come off again', () => {
        const card = document.createElement('animated-weather-card') as Card;
        card.setConfig({ entity: 'weather.home', temperature_size: 'xlarge', forecast_size: 'small' });
        expect(card.style.getPropertyValue('--awc-ts-hero')).toBe('1.5');
        expect(card.style.getPropertyValue('--awc-px-hero')).toBe('');
        // A size in px takes the step's place
        card.setConfig({ entity: 'weather.home', temperature_size: 40 });
        expect(card.style.getPropertyValue('--awc-px-hero')).toBe('40px');
        expect(card.style.getPropertyValue('--awc-ts-hero')).toBe('');
        card.setConfig({ entity: 'weather.home', temperature_size: 'xlarge', forecast_size: 'small' });
        expect(card.style.getPropertyValue('--fc-label')).toBe('9.63px');
        card.setConfig({ entity: 'weather.home' });
        for (const name of ['--awc-ts-hero', '--awc-px-hero', '--awc-ts-lead', '--fc-label', '--fc-value']) expect(card.style.getPropertyValue(name), name).toBe('');
        // The nightstand sizes its text by its frame
        card.setConfig({ entity: 'weather.home', layout: 'nightstand', temperature_size: 'xlarge' });
        expect(card.style.getPropertyValue('--awc-ts-hero')).toBe('');
        // The forecast card takes the forecast's size alone
        const forecast = document.createElement('animated-forecast-card') as Card;
        forecast.setConfig({ entity: 'weather.home', forecast_size: 'large', temperature_size: 'xlarge' });
        expect(forecast.style.getPropertyValue('--fc-value')).toBe('18.75px');
        expect(forecast.style.getPropertyValue('--awc-ts-hero')).toBe('');
        // Its strip is two rows tall: no larger than it has room for
        forecast.setConfig({ entity: 'weather.home', compact: true, forecast_size: 40 });
        expect(forecast.style.getPropertyValue('--fc-value')).toBe('22.5px');
        forecast.setConfig({ entity: 'weather.home', compact: true, forecast_size: 'small' });
        expect(forecast.style.getPropertyValue('--fc-value')).toBe('13.13px');
    });

    it('scale every size the card gives the temperature, the condition and the readings, at every step of the fit', () => {
        const css = getMainCardStyles();
        const sizes = (selector: RegExp) => [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
            .filter(m => selector.test(m[1].trim().split(',').pop()!.trim()) && /font-size:/.test(m[2]))
            .map(m => /font-size:\s*([^;]+);/.exec(m[2])![1]);
        const temperature = sizes(/\.temperature$/);
        expect(temperature.length).toBeGreaterThan(10);
        // A size in px where one is set, else the card's own times the step's scale
        for (const size of temperature) expect(size).toMatch(/^var\(--awc-px-hero, calc\(\d+px \* var\(--awc-ts-hero, 1\)\)\)$/);
        const readings = sizes(/\.attribute-value$/);
        expect(readings.length).toBeGreaterThan(3);
        for (const size of readings) expect(size).toMatch(/^var\(--awc-px-read, calc\(\d+px \* var\(--awc-ts-read, 1\)\)\)$/);
        for (const size of sizes(/\.weather-desc$/)) expect(size).toMatch(/var\(--awc-ts-cond, 1\)/);
        expect(TEXT_SIZE_OPTIONS).toHaveLength(5);
    });

    it('stand larger hours further apart, and leave the row as it is at its own size', () => {
        expect(hourCols(321, 6)).toBe(6);
        expect(hourCols(321, 6, 1)).toBe(6);
        expect(hourCols(321, 6, 0.75)).toBe(6);
        expect(hourCols(321, 6, 1.5)).toBe(4);
        expect(hourCols(700, 8)).toBe(13);
        expect(hourCols(700, 8, 1.25)).toBe(10);
    });
});
