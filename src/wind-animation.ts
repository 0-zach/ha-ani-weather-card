// WindAnimation - Modular wind animation with leaves and swooshes

import { BaseAnimation, BaseAnimationConfig, AnimationLifecycleState } from './base-animation';
import { AnimatedWeatherCardConfig } from './types';
import { createGSAPLeaf, createGSAPPetal, createGSAPSwoosh } from './gsap-effects';
import { getWeatherSettings, devLog, pauseCardGSAPAnimations, resumeCardGSAPAnimations } from './utils';
import { between } from './particle-pool';

export interface WindAnimationConfig extends BaseAnimationConfig {
    leafCount: number;
    swooshEnabled: boolean;
}

/** Leaves alive at once at the default leaf amount. */
export const MAX_LEAVES = 3;
/**
 * Spring's blossom comes in flurries, as wind does: a few petals close together every few seconds, a straggler
 * between. Petals up at once at the most, a flurry's size, the ms it arrives over and between flurries and stragglers,
 * the band of the card's height a flurry starts in, and the seconds of the gust the petals share
 */
export const MAX_PETALS = 9;
export const FLURRY: [number, number] = [3, 5];
export const FLURRY_OVER_SEC = 0.6;
export const FLURRY_GAP_MS: [number, number] = [2500, 5000];
export const STRAGGLER_GAP_MS: [number, number] = [1000, 2000];
export const FLURRY_BAND_PX = 70;
export const GUST_SEC: [number, number] = [2.4, 3.6];
/** Swooshes alive at once. */
export const MAX_SWOOSHES = 2;
/** Gap between leaves in ms at the default leaf amount. */
export const LEAF_GAP_MS: [number, number] = [900, 1400];
/** Gap between swooshes in ms. */
export const SWOOSH_GAP_MS: [number, number] = [1800, 2600];
/** The share of swooshes that are strong (thicker), with no gusts */
export const STRONG_SWOOSHES = 0.2;

export class WindAnimation extends BaseAnimation {
    public readonly animationType = 'wind';
    public readonly layerSelector = '.wind-layer';
    public readonly containerSelector = '.wind-container';

    protected windConfig: WindAnimationConfig;
    private leafTimer?: ReturnType<typeof setTimeout>;
    private swooshTimer?: ReturnType<typeof setTimeout>;
    private leaves = new Set<HTMLElement>();
    private swooshes = new Set<HTMLElement>();

    constructor(
        element: HTMLElement,
        config: BaseAnimationConfig & Partial<WindAnimationConfig>,
        cardConfig: AnimatedWeatherCardConfig,
        realWindSpeed?: number
    ) {
        super(element, config, cardConfig);
        this.realWindSpeed = realWindSpeed;
        this.windConfig = {
            leafCount: 3,
            swooshEnabled: true,
            ...config
        };
        devLog(this.config.devMode, 'WindAnimation created with config:', this.windConfig);
    }

    protected async onStart(): Promise<void> {
        if (!window.AnimatedWeatherCardGsap) {
            throw new Error('GSAP not loaded - cannot start wind animation');
        }
        if (!this.element.querySelector(this.layerSelector)) {
            throw new Error(`Wind layer not found: ${this.layerSelector}`);
        }

        this.scheduleLeaf(between(150, 500));
        if (this.windConfig.swooshEnabled) {
            this.scheduleSwoosh(between(300, 900));
        }

        devLog(this.config.devMode, 'Wind animation started successfully');
    }

    /**
     * Leaves come one at a time, a second or so apart, with at most a few
     * crossing at once ("Leaf amount" scales both, and in auto mode the
     * wind: amounts.leaves). Both are read at each leaf, so new amounts
     * reach the next one.
     */
    private scheduleLeaf(delayMs: number): void {
        this.leafTimer = setTimeout(() => {
            if (this.state !== AnimationLifecycleState.ACTIVE) return;
            const settings = getWeatherSettings(this.cardConfig, this.realWindSpeed);
            const amount = settings.leafCount * (this.amounts?.leaves ?? 1);
            if (this.card().dataset.leaves === 'spring') {
                this.scheduleLeaf(this.blossom(amount));
                return;
            }
            const cap = Math.max(1, Math.round(MAX_LEAVES * amount));
            if (this.leaves.size < cap) {
                const leaf = createGSAPLeaf(this.layer(), settings, 1, this.card(),
                    el => this.forget(el, this.leaves), this.cardConfig.spill_particles !== false);
                this.leaves.add(leaf);
                this.addParticle(leaf);
            }
            this.scheduleLeaf(between(LEAF_GAP_MS[0], LEAF_GAP_MS[1]) / Math.max(0.5, amount));
        }, delayMs);
    }

    /** The gust spring's petals share, in seconds, and when the next flurry is due */
    private gust = between(GUST_SEC[0], GUST_SEC[1]);
    private flurryAt = 0;

    /**
     * Spring's petals, in place of leaves: a flurry when one is due (larger in more wind, its petals a moment
     * apart, starting in one band of the card), else a straggler. Returns the ms to the next look
     */
    private blossom(amount: number): number {
        const kmh = this.realWindSpeed ?? 32;
        const room = Math.round(MAX_PETALS * Math.min(1.5, Math.max(0.5, amount))) - this.leaves.size;
        const due = performance.now() >= this.flurryAt;
        const count = Math.min(room, due ? Math.round(between(FLURRY[0], FLURRY[1]) * Math.min(1.5, Math.max(0.6, kmh / 32)) * Math.max(0.5, amount)) : 1);
        // A flurry sets out as the gust picks up, not into a lull: it waits for the gust's pace to pass its middle on the way up
        const beat = (performance.now() / 1000 / this.gust) % 1;
        const rise = due ? ((0.75 - beat + 1) % 1) * this.gust : 0;
        const height = this.card().offsetHeight;
        const band = 20 + Math.random() * Math.max(40, height - 60 - FLURRY_BAND_PX);
        for (let i = 0; i < count; i++) {
            const petal = createGSAPPetal(this.layer(), kmh, this.card(), this.gust, el => this.forget(el, this.leaves),
                this.cardConfig.spill_particles !== false, due ? band + Math.random() * FLURRY_BAND_PX : undefined, due ? rise + Math.random() * FLURRY_OVER_SEC : 0, due && i === 0);
            this.leaves.add(petal);
            this.addParticle(petal);
        }
        if (due) this.flurryAt = performance.now() + rise * 1000 + between(FLURRY_GAP_MS[0], FLURRY_GAP_MS[1]);
        return between(STRAGGLER_GAP_MS[0], STRAGGLER_GAP_MS[1]) / Math.max(0.5, amount);
    }

    /**
     * Swooshes: gusts (auto mode's amounts.gusts, 0 to 1, how far they
     * reach past the wind) bring more of them, sooner, and more strong ones.
     */
    private scheduleSwoosh(delayMs: number): void {
        this.swooshTimer = setTimeout(() => {
            if (this.state !== AnimationLifecycleState.ACTIVE) return;
            const settings = getWeatherSettings(this.cardConfig, this.realWindSpeed);
            const gusts = this.amounts?.gusts ?? 0;
            if (this.swooshes.size < MAX_SWOOSHES + Math.round(2 * gusts)) {
                const swoosh = createGSAPSwoosh(this.layer(), settings, 1, this.card(), this.cardConfig,
                    el => this.forget(el, this.swooshes), STRONG_SWOOSHES + 0.3 * gusts);
                this.swooshes.add(swoosh);
                this.addParticle(swoosh);
            }
            this.scheduleSwoosh(between(SWOOSH_GAP_MS[0], SWOOSH_GAP_MS[1]) / (1 + gusts));
        }, delayMs);
    }

    private forget(el: HTMLElement, set: Set<HTMLElement>): void {
        set.delete(el);
        this.removeParticle(el);
    }

    private layer(): Element {
        return this.element.querySelector(this.layerSelector) as Element;
    }

    private card(): HTMLElement {
        return this.element.querySelector('.animated-weather-card') as HTMLElement;
    }

    private clearTimers(): void {
        if (this.leafTimer) clearTimeout(this.leafTimer);
        if (this.swooshTimer) clearTimeout(this.swooshTimer);
        this.leafTimer = undefined;
        this.swooshTimer = undefined;
    }

    protected async onStop(): Promise<void> {
        this.clearTimers();

        const windLayer = this.element.querySelector(this.layerSelector);
        windLayer?.querySelectorAll('.leaf-gsap, .wind-swoosh-gsap').forEach(p => {
            if (window.AnimatedWeatherCardGsap) window.AnimatedWeatherCardGsap.killTweensOf(p);
            p.remove();
        });
        this.leaves.clear();
        this.swooshes.clear();

        devLog(this.config.devMode, 'Wind animation stopped');
    }

    protected async onPause(): Promise<void> {
        this.clearTimers();
        pauseCardGSAPAnimations(this.layer());
        devLog(this.config.devMode, 'Wind animation paused');
    }

    protected async onResume(): Promise<void> {
        resumeCardGSAPAnimations(this.layer());
        this.clearTimers();
        this.scheduleLeaf(between(300, 900));
        if (this.windConfig.swooshEnabled) {
            this.scheduleSwoosh(between(600, 1500));
        }
        devLog(this.config.devMode, 'Wind animation resumed');
    }
}
