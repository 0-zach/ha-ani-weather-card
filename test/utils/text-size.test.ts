import { describe, it, expect } from 'vitest';
import '../../src/animated-weather-card';
import { TEXT_SIZES, TEXT_SIZE_OPTIONS, isCustomSize, isOwnSize, sizeChoice, textScale, textSizeVars } from '../../src/text-size';
import { hourCols } from '../../src/fc-row';
import { getMainCardStyles } from '../../src/styles/card';

type Card = HTMLElement & { setConfig(config: object): void };

describe('the text\'s sizes', () => {
    it('are a named step or a percentage of the card\'s own, and the card\'s own for anything else', () => {
        expect(Object.keys(TEXT_SIZES)).toEqual(['xsmall', 'small', 'medium', 'large', 'xlarge']);
        expect(textScale('medium')).toBe(1);
        expect(textScale('xsmall')).toBeLessThan(textScale('small'));
        expect(textScale('xlarge')).toBeGreaterThan(textScale('large'));
        expect(textScale(130)).toBe(1.3);
        expect(textScale('130')).toBe(1.3);
        // Kept to its range
        expect(textScale(10)).toBe(0.5);
        expect(textScale(900)).toBe(2.5);
        for (const v of [undefined, null, '', 'huge', NaN, {}, 'constructor', '1; color: red']) expect(textScale(v), String(v)).toBe(1);
        expect(isOwnSize(undefined)).toBe(true);
        expect(isOwnSize(100)).toBe(true);
        expect(isOwnSize('large')).toBe(false);
        expect(isCustomSize(120)).toBe(true);
        expect(isCustomSize('120')).toBe(true);
        expect(isCustomSize('large')).toBe(false);
        expect(isCustomSize(undefined)).toBe(false);
        expect(sizeChoice(undefined)).toBe('medium');
        expect(sizeChoice('small')).toBe('small');
        expect(sizeChoice(140)).toBe('custom');
        expect(sizeChoice('nonsense')).toBe('medium');
    });

    it('write nothing for a card left as it is, and each size as a scale on the card\'s own', () => {
        for (const value of Object.values(textSizeVars({}, false))) expect(value).toBeNull();
        const vars = textSizeVars({ temperature_size: 'large', clock_size: 80, condition_size: 'xsmall', readings_size: 150, forecast_size: 'xlarge' }, false);
        expect(vars['--awc-ts-hero']).toBe('1.25');
        expect(vars['--awc-ts-clock']).toBe('0.8');
        expect(vars['--awc-ts-cond']).toBe('0.75');
        expect(vars['--awc-ts-read']).toBe('1.5');
        expect(vars['--fc-label']).toBe('16.5px');
        expect(vars['--fc-value']).toBe('22.5px');
        // With the time as the big value, the big value is the clock's and the temperature's is beside the condition
        const clock = textSizeVars({ temperature_size: 'large', clock_size: 80 }, true);
        expect(clock['--awc-ts-hero']).toBe('0.8');
        expect(clock['--awc-ts-lead']).toBe('1.25');
        // Only numbers and px lengths ever reach the card's style
        for (const value of Object.values(textSizeVars({ temperature_size: '1; color: red' as never, forecast_size: '</style>' as never }, false))) expect(value).toBeNull();
    });

    it('reach the weather card and the forecast card as variables on the element, and come off again', () => {
        const card = document.createElement('animated-weather-card') as Card;
        card.setConfig({ entity: 'weather.home', temperature_size: 'xlarge', forecast_size: 'small' });
        expect(card.style.getPropertyValue('--awc-ts-hero')).toBe('1.5');
        expect(card.style.getPropertyValue('--fc-label')).toBe('9.63px');
        card.setConfig({ entity: 'weather.home' });
        for (const name of ['--awc-ts-hero', '--awc-ts-lead', '--fc-label', '--fc-value']) expect(card.style.getPropertyValue(name), name).toBe('');
        // The nightstand sizes its text by its frame
        card.setConfig({ entity: 'weather.home', layout: 'nightstand', temperature_size: 'xlarge' });
        expect(card.style.getPropertyValue('--awc-ts-hero')).toBe('');
        // The forecast card takes the forecast's size alone
        const forecast = document.createElement('animated-forecast-card') as Card;
        forecast.setConfig({ entity: 'weather.home', forecast_size: 'large', temperature_size: 'xlarge' });
        expect(forecast.style.getPropertyValue('--fc-value')).toBe('18.75px');
        expect(forecast.style.getPropertyValue('--awc-ts-hero')).toBe('');
        // Its strip is two rows tall: no larger than it has room for
        forecast.setConfig({ entity: 'weather.home', compact: true, forecast_size: 250 });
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
        for (const size of temperature) expect(size).toMatch(/^calc\(\d+px \* var\(--awc-ts-hero, 1\)\)$/);
        const readings = sizes(/\.attribute-value$/);
        expect(readings.length).toBeGreaterThan(3);
        for (const size of readings) expect(size).toMatch(/var\(--awc-ts-read, 1\)/);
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
