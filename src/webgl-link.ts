import { loadSiblingBundle } from './bundles';

type WebGLBundle = NonNullable<Window['AnimatedWeatherCardWebGL']>;
let warned = false;

/** Draw the standard effect while the optional renderer loads. Don't upgrade an effect that has stopped. */
export function startPrecipitation(
    enabled: boolean, startDom: () => void, mount: (bundle: WebGLBundle) => boolean, stopDom: () => void,
): (() => void) | undefined {
    const bundle = window.AnimatedWeatherCardWebGL;
    if (enabled && bundle && mount(bundle)) return;
    startDom();
    if (!enabled || bundle) return;

    let active = true;
    void loadSiblingBundle('animated-weather-card-webgl', () => !!window.AnimatedWeatherCardWebGL).then(() => {
        const loaded = window.AnimatedWeatherCardWebGL;
        if (active && loaded && mount(loaded)) stopDom();
    }, (error: unknown) => {
        if (warned) return;
        warned = true;
        console.warn('Animated Weather Card: could not load WebGL; using standard precipitation.', error);
    });
    return () => { active = false; };
}
