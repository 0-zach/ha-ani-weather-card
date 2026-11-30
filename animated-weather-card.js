"use strict";(()=>{var is={xsmall:.75,small:.875,medium:1,large:1.25,xlarge:1.5},xd={xsmall:.5,small:.75,medium:1,large:1.25,xlarge:1.5},ns=[6,300];var la={temperature_size:80,clock_size:15,condition_size:17,readings_size:16,forecast_size:15},as=1.5,Sd=a=>typeof a=="string"&&Object.prototype.hasOwnProperty.call(is,a);function da(a){let e=typeof a=="number"?a:typeof a=="string"&&/^\s*\d+(\.\d+)?\s*(px)?\s*$/i.test(a)?parseFloat(a):NaN;return isFinite(e)?Math.min(ns[1],Math.max(ns[0],e)):null}function rs(a,e=!1){return Sd(a)?(e?xd:is)[a]:1}function Cd(a){return da(a)!==null}function ca(a){let e=da(a);return e===null?rs(a):e/la.forecast_size}function ss(a,e){let t=(o,l=!1)=>{let d=Cd(o)?1:rs(o,l);return d===1?null:String(d)},n=(o,l=1)=>{let d=da(o);return d===null?null:`${+(d*l).toFixed(2)}px`},i=e?a.clock_size:a.temperature_size,r=ca(a.forecast_size),s=o=>r===1?null:`${+(o*r).toFixed(2)}px`;return{"--awc-ts-hero":t(i,!0),"--awc-px-hero":n(i),"--awc-ts-lead":t(a.temperature_size),"--awc-px-lead":n(a.temperature_size),"--awc-lh-lead":n(a.temperature_size,1.3),"--awc-ts-clock":t(a.clock_size),"--awc-px-clock":e?null:n(a.clock_size),"--awc-lh-clock":e?null:n(a.clock_size,1.34),"--awc-ts-cond":t(a.condition_size),"--awc-px-cond":n(a.condition_size),"--awc-lh-cond":n(a.condition_size,1.3),"--awc-ts-read":t(a.readings_size),"--awc-px-read":n(a.readings_size),"--awc-lh-read":n(a.readings_size,1.32),"--fc-label":s(11),"--fc-label-lh":s(14),"--fc-value":s(15),"--fc-value-lh":s(20),"--fc-d-size":s(15),"--fc-d-lh":s(20),"--fc-d-day":s(40),"--fc-d-lo":s(34),"--fc-d-hi":s(34),"--fc-d-row":r>1?`${+(32*r).toFixed(2)}px`:null}}var os=a=>`
        ${a} ha-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          width: var(--mdc-icon-size, 24px);
          height: var(--mdc-icon-size, 24px);
          vertical-align: middle;
        }
`;var Ad=["dawn","day","dusk","night"],ma=["sunny","partly-cloudy","windy","cloudy","foggy","light-rain","rainy","pouring","stormy","snowy","snowy-rainy","sleety","snowy-stormy","sleety-stormy","clear-night"],Td={sunny:{top:[.445,.13,256],mid:[.495,.125,250],bottom:[.575,.11,238],glow:[.88,.08,218],glowAlpha:.45,overcast:0},"partly-cloudy":{top:[.445,.1,254],mid:[.495,.092,248],bottom:[.565,.08,240],glow:[.88,.07,220],glowAlpha:.36,overcast:.25},windy:{top:[.445,.115,244],mid:[.495,.105,236],bottom:[.565,.09,222],glow:[.95,.05,200],glowAlpha:.3,overcast:.1},cloudy:{top:[.43,.026,250],mid:[.475,.025,248],bottom:[.53,.024,244],glow:[.86,.016,250],glowAlpha:.28,overcast:.8},foggy:{top:[.44,.014,212],mid:[.48,.013,214],bottom:[.53,.012,218],glow:[.88,.01,210],glowAlpha:.3,overcast:.9},"light-rain":{top:[.42,.034,246],mid:[.48,.032,243],bottom:[.53,.03,238],glow:[.82,.02,246],glowAlpha:.22,overcast:.85},rainy:{top:[.37,.032,248],mid:[.43,.032,244],bottom:[.48,.03,240],glow:[.78,.02,246],glowAlpha:.18,overcast:.9},pouring:{top:[.3,.03,250],mid:[.36,.031,246],bottom:[.41,.03,242],glow:[.72,.02,248],glowAlpha:.14,overcast:1},stormy:{top:[.26,.032,280],mid:[.31,.034,272],bottom:[.36,.034,262],glow:[.7,.03,280],glowAlpha:.14,overcast:1},snowy:{top:[.45,.04,238],mid:[.495,.036,234],bottom:[.55,.03,228],glow:[.93,.02,230],glowAlpha:.32,overcast:.7},"snowy-rainy":{top:[.44,.036,240],mid:[.49,.033,236],bottom:[.54,.03,232],glow:[.86,.02,236],glowAlpha:.24,overcast:.85},sleety:{top:[.42,.042,258],mid:[.47,.04,252],bottom:[.52,.036,246],glow:[.84,.024,252],glowAlpha:.22,overcast:.85},"snowy-stormy":{top:[.3,.04,266],mid:[.35,.04,260],bottom:[.4,.038,252],glow:[.74,.026,260],glowAlpha:.14,overcast:1},"sleety-stormy":{top:[.28,.042,284],mid:[.33,.042,276],bottom:[.38,.04,266],glow:[.72,.03,280],glowAlpha:.14,overcast:1},"clear-night":{top:[.2,.045,272],mid:[.25,.052,266],bottom:[.31,.055,256],glow:[.86,.03,250],glowAlpha:.16,overcast:0}},cs=(a,e,t)=>Math.min(e,Math.max(a,t)),Xt=(a,e,t)=>a+(e-a)*t;function kd(a,e,t){let n=(e-a+540)%360-180;return(a+n*t+360)%360}function qt(a,e,t){let n=([m,p,y])=>[m,p*Math.cos(y*Math.PI/180),p*Math.sin(y*Math.PI/180)],[i,r,s]=n(a),[o,l,d]=n(e),c=Xt(i,o,t),h=Xt(r,l,t),u=Xt(s,d,t),f=Math.hypot(h,u),g=f<1e-6?a[2]:(Math.atan2(u,h)*180/Math.PI+360)%360;return[c,f,g]}function ua([a,e,t]){let n=t*Math.PI/180,i=e*Math.cos(n),r=e*Math.sin(n),s=(a+.3963377774*i+.2158037573*r)**3,o=(a-.1055613458*i-.0638541728*r)**3,l=(a-.0894841775*i-1.291485548*r)**3;return[4.0767416621*s-3.3077115913*o+.2309699292*l,-1.2684380046*s+2.6097574011*o-.3413193965*l,-.0041960863*s-.7034186147*o+1.707614701*l]}var Ed=a=>a<=.0031308?12.92*a:1.055*Math.pow(a,1/2.4)-.055;function Dt(a){let e=n=>n.every(i=>i>=-1e-4&&i<=1.0001),t=ua(a);if(!e(t)){let n=0,i=a[1];for(let r=0;r<24;r++){let s=(n+i)/2;e(ua([a[0],s,a[2]]))?n=s:i=s}t=ua([a[0],n,a[2]])}return t.map(n=>Ed(cs(0,1,n)))}var us=a=>Math.round(cs(0,1,a)*255);function Gt(a){return"#"+a.map(e=>us(e).toString(16).padStart(2,"0")).join("")}function ls(a,e){return`rgba(${a.map(us).join(", ")}, ${Number(e.toFixed(3))})`}function ha(a,e){return[.15+(a[0]-.15)*.42,a[1]*Xt(.75,.5,e),kd(a[2],262,.45)]}function Md(a,e){let t=Td[a],n=1-t.overcast*.7,i={top:t.top,mid:t.mid,bottom:t.bottom,glow:t.glow,glowAlpha:t.glowAlpha,scrimAlpha:Xt(.46,.28,t.overcast)};if(a==="clear-night"){if(e==="dawn"||e==="dusk"){let r=e==="dawn"?[.4,.09,20]:[.38,.1,40];return{...i,bottom:qt(t.bottom,r,.45),glowAlpha:.2,scrimAlpha:.22}}return{...i,scrimAlpha:.2}}switch(e){case"night":return{top:ha(t.top,t.overcast),mid:ha(t.mid,t.overcast),bottom:ha(t.bottom,t.overcast),glow:[.86,.03,250],glowAlpha:Xt(.14,.06,t.overcast),scrimAlpha:.2};case"dusk":return{top:qt(t.top,[t.top[0]*.8,.075,292],.5*n),mid:qt(t.mid,[t.mid[0]*.88,.065,350],.42*n),bottom:qt(t.bottom,[t.bottom[0]*.92,.115,52],.72*n),glow:qt(t.glow,[.82,.13,58],n),glowAlpha:Xt(t.glowAlpha,.6,n*.6),scrimAlpha:i.scrimAlpha+.04};case"dawn":return{top:qt(t.top,[t.top[0]*.95,t.top[1]*.85,262],.4*n),mid:qt(t.mid,[t.mid[0]*.95,.05,330],.3*n),bottom:qt(t.bottom,[t.bottom[0]*.95,.085,32],.62*n),glow:qt(t.glow,[.88,.09,40],n),glowAlpha:Xt(t.glowAlpha,.5,n*.5),scrimAlpha:i.scrimAlpha+.04};default:return i}}function Pd(a){return[.16,Math.min(.04,a[1]*.6),a[2]]}function Te(a,e){let t=Md(a,e);return{top:Gt(Dt(t.top)),mid:Gt(Dt(t.mid)),bottom:Gt(Dt(t.bottom)),glow:ls(Dt(t.glow),t.glowAlpha),scrim:ls(Dt(Pd(t.top)),t.scrimAlpha)}}var ke=[.985,.006,250],jn=.8,hs=.55,ms=.4,Xn={rx:.52,ry:.76,cx:.86,cy:.14,fade:.64},fs={rx:.4,ry:.64,cx:.86,cy:.1,fade:.64},ps={rx:.24,ry:.95,cx:.86,cy:.5,fade:.64},Zn=312,gs=a=>a.clientWidth>=640&&a.clientHeight>=540;function Ee(a,e){let t=n=>`${Math.round(n*100)}%`;return`radial-gradient(${t(a.rx)} ${t(a.ry)} at ${t(a.cx)} ${t(a.cy)}, ${e}, transparent ${t(a.fade)})`}function ys(){let a=[];for(let e of ma)for(let t of Ad){let n=Te(e,t),i=t==="day"?`.animated-weather-card.${e}`:`.animated-weather-card.${e}[data-phase="${t}"]`;a.push(`${i} { --awc-sky-top: ${n.top}; --awc-sky-mid: ${n.mid}; --awc-sky-bottom: ${n.bottom}; --awc-sky-glow: ${n.glow}; --awc-sky-scrim: ${n.scrim}; }`)}return a.join(`
`)}function Qn(a,e,t){return a==null||!Number.isFinite(a)?t?"day":"night":a<-6?"night":a<6?e?"dawn":"dusk":"day"}var Mt=3.2,Me="cubic-bezier(0.37, 0, 0.63, 1)",ws={"--awc-sky-top":"#3b5f8c","--awc-sky-mid":"#4a6d99","--awc-sky-bottom":"#5a7ba3","--awc-sky-glow":"rgba(0, 0, 0, 0)","--awc-sky-scrim":"rgba(0, 0, 0, 0)","--weather-sun-primary":"#ffd67a","--weather-sun-secondary":"#ffb547","--weather-sun-glow":"rgba(255, 214, 140, 0.55)","--weather-sun-halo":"rgba(255, 214, 140, 0.24)","--awc-cloud-far":"rgba(214, 226, 242, 0.85)","--awc-cloud-mid":"rgba(232, 239, 248, 0.92)","--awc-cloud-near":"rgba(248, 250, 253, 0.96)"},_s=Object.keys(ws),fa=_s.filter(a=>a.startsWith("--awc-sky-"));function vs(){return _s.map(a=>`${a} ${Mt}s ${Me}`).join(`,
            `)}var ds=!1;function Jn(){if(ds)return;ds=!0;let a=globalThis.CSS;if(a?.registerProperty)for(let[e,t]of Object.entries(ws))try{a.registerProperty({name:e,syntax:"<color>",inherits:!0,initialValue:t})}catch{}}var an={text:"#f4f6fa",fill:"rgba(12, 16, 24, 0.62)",alpha:.62,ink:[12,16,24]},Ld=ys(),Od=Gt(Dt(ke)),Pe=a=>`${Math.round(a*100)}%`,Dd=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,Rd=48,nn=.2,bs=.66,Hd={low:"#84ef8a",moderate:"#f2db49",high:"#ffd1a9",very_high:"#ffcdc8",extreme:"#e5d0ff"},Fd={good:"#84ef8a",moderate:"#f2db49",sensitive:"#ffd1a9",unhealthy:"#ffcdc8",very_unhealthy:"#e5d0ff",hazardous:"#fcd5e3"},xs=()=>`
${os("animated-weather-card")}
        /* The card's own icons (icons.ts): inline SVG, sized like ha-icon and in the text's colour */
        .awc-icon {
          display: inline-block;
          flex-shrink: 0;
          width: var(--mdc-icon-size, 24px);
          height: var(--mdc-icon-size, 24px);
          fill: currentColor;
          vertical-align: middle;
        }
        /* \u2500\u2500 Reduced motion (WCAG 2.3.3): static sky, no weather motion \u2500\u2500\u2500\u2500\u2500 */
        @media (prefers-reduced-motion: reduce) {
          .animated-weather-card *,
          .animated-weather-card *::before,
          .animated-weather-card *::after {
            animation-duration: 0.001ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001ms !important;
          }
          /* Weather motion goes; the sun stays, still */
          .animated-weather-card .animation-container {
            display: none !important;
          }
        }

        /* \u2500\u2500 Frame \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
        /* The sky is the card: in the colorized palette ha-card's own fill and
           border step aside so the sky reaches the rounded edge. Theme mode
           keeps ha-card's frame and blends with the dashboard. */
        ha-card:has(> .animated-weather-card) {
          height: 100%;
          overflow: hidden;
          isolation: isolate;
        }
        /* spill_particles (default on): rain, snow, sleet and leaves fall out
           of the card onto the dashboard, and clouds can rise a little above
           its top edge. The sky, sun, planes and text stay inside the rounded
           frame either way. */
        ha-card:has(> .animated-weather-card[data-spill]) { overflow: visible; }
        ha-card:has(> .animated-weather-card:not(.theme-colors)) {
          background: none;
          border-color: transparent;
        }

        .animated-weather-card {
          --awc-font: -apple-system, BlinkMacSystemFont, "SF Pro Text", var(--ha-font-family-body, Roboto), "Segoe UI", system-ui, sans-serif;
          --awc-font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", var(--ha-font-family-body, Roboto), "Segoe UI", system-ui, sans-serif;
          --awc-ease: cubic-bezier(0.25, 1, 0.5, 1);
          --awc-pad: 20px;
          --awc-secondary: ${jn};

          /* Public color hooks (also set by custom_colors) */
          --weather-text-color: ${Od};
          --weather-text-shadow: var(--weather-text-shadow-color, rgba(6, 12, 28, 0.22));
          --weather-sun-primary: var(--weather-sun-color-primary, #ffd67a);
          --weather-sun-secondary: var(--weather-sun-color-secondary, #ffb547);
          --weather-sun-glow: var(--weather-sun-glow-color, rgba(255, 214, 140, 0.55));
          --weather-sun-halo: var(--weather-sun-halo-color, rgba(255, 214, 140, 0.24));
          --weather-rain-color: var(--weather-rain-particle-color, rgba(222, 234, 255, 0.62));
          --weather-storm-rain-color: var(--weather-storm-rain-particle-color, rgba(206, 214, 236, 0.5));
          --weather-snow-color: var(--weather-snow-particle-color, #f7fbff);
          --weather-wind-color: var(--weather-wind-particle-color, rgba(255, 255, 255, 0.4));
          --awc-cloud-far: rgba(214, 226, 242, 0.85);
          --awc-cloud-mid: rgba(232, 239, 248, 0.92);
          --awc-cloud-near: rgba(248, 250, 253, 0.96);

          position: relative;
          display: flex;
          flex-direction: column;
          box-sizing: border-box;
          width: 100%;
          height: 100%;
          min-height: 168px;
          border-radius: var(--ha-card-border-radius, 12px);
          overflow: hidden;
          isolation: isolate;
          container: awc / inline-size;
          color: var(--weather-text-color);
          font-family: var(--awc-font);
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
          /* Day \u2192 dusk \u2192 night and condition changes cross-fade through the
             registered sky, sun and cloud colors, all on one curve */
          transition:
            ${vs()};
        }

        /* clip-path only hides what lies past the card: a fog bank or a cloud
           track still widens the page and brings up its scrollbars. Layout
           containment leaves spilled weather painted but never scrolled to. */
        .animated-weather-card[data-spill] { overflow: visible; contain: layout; }

        .animated-weather-card.no-transitions,
        .animated-weather-card.no-transitions * {
          transition: none !important;
        }

        /* \u2500\u2500 Sky \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
        ${Ld}

        .sky {
          position: absolute;
          inset: 0;
          z-index: 0;
          border-radius: inherit;
          overflow: hidden;
          pointer-events: none;
          --awc-sky-glow-layer: ${Ee(Xn,"var(--awc-sky-glow)")};
          --awc-sky-layers:
            var(--awc-sky-glow-layer) 0 0 / var(--awc-sky-glow-box, 100% 100%) no-repeat,
            linear-gradient(180deg, transparent ${Pe(ms)}, var(--awc-sky-scrim) 100%),
            linear-gradient(180deg, var(--awc-sky-top) 0%, var(--awc-sky-mid) ${Pe(hs)}, var(--awc-sky-bottom) 100%);
          background: var(--awc-sky-override, var(--awc-sky-layers));
        }
        /* Wide cards put the metrics in the right column: keep the glow above them */
        @container awc (min-width: 640px) {
          .sky { --awc-sky-glow-layer: ${Ee(fs,"var(--awc-sky-glow)")}; }
        }
        /* A card taller than five rows keeps a five-row card's glow, around the
           sun beside the temperature, rather than a long streak down its side:
           the light is painted in a box no taller than that card, from the top
           (it fades out well inside it). Behind @supports, since a browser that
           can't read min() there would drop the whole sky. The compact strip,
           the wall, the view and the forecast card light the whole card. */
        @supports (background-size: 100% min(100%, 1px)) {
          .sky { --awc-sky-glow-box: 100% min(100%, ${Zn}px); }
        }
        .animated-weather-card[data-variant="compact"] .sky,
        .animated-weather-card[data-wall-frame] .sky,
        .animated-weather-card[data-fw] .sky,
        .animated-weather-card[data-fc-view] .sky,
        .animated-weather-card[data-fc-card] .sky { --awc-sky-glow-box: 100% 100%; }

        /* Edge falloff: the frame darkens slightly, like a lens */
        .sky::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(150% 120% at 40% 30%, transparent 58%, rgba(4, 8, 20, 0.2) 100%);
        }

        .sky::after {
          content: '';
          position: absolute;
          inset: 0;
          background-image: ${Dd};
          background-size: 160px 160px;
          opacity: 0.07;
          mix-blend-mode: overlay;
        }

        /* Theme overrides: --weather-<condition>-background replaces the whole sky */
        .animated-weather-card.sunny { --awc-sky-override: var(--weather-sunny-background); }
        .animated-weather-card.partly-cloudy { --awc-sky-override: var(--weather-partly-cloudy-background); }
        .animated-weather-card.windy { --awc-sky-override: var(--weather-windy-background); }
        .animated-weather-card.cloudy { --awc-sky-override: var(--weather-cloudy-background); }
        .animated-weather-card.foggy { --awc-sky-override: var(--weather-foggy-background); }
        .animated-weather-card.light-rain { --awc-sky-override: var(--weather-light-rain-background); }
        .animated-weather-card.rainy { --awc-sky-override: var(--weather-rainy-background); }
        .animated-weather-card.pouring { --awc-sky-override: var(--weather-pouring-background); }
        .animated-weather-card.stormy { --awc-sky-override: var(--weather-stormy-background); }
        .animated-weather-card.snowy { --awc-sky-override: var(--weather-snowy-background); }
        .animated-weather-card.snowy-rainy { --awc-sky-override: var(--weather-snowy-rainy-background); }
        .animated-weather-card.sleety { --awc-sky-override: var(--weather-sleety-background); }
        .animated-weather-card.snowy-stormy { --awc-sky-override: var(--weather-snowy-stormy-background); }
        .animated-weather-card.sleety-stormy { --awc-sky-override: var(--weather-sleety-stormy-background); }
        .animated-weather-card.clear-night { --awc-sky-override: var(--weather-clear-night-background); }

        /* Overcast and night skies get greyer, dimmer clouds */
        .animated-weather-card.cloudy,
        .animated-weather-card.foggy {
          --awc-cloud-far: rgba(170, 182, 198, 0.8);
          --awc-cloud-mid: rgba(196, 206, 220, 0.88);
          --awc-cloud-near: rgba(222, 229, 238, 0.94);
        }
        .animated-weather-card[data-phase="night"] {
          --awc-cloud-far: rgba(96, 108, 132, 0.7);
          --awc-cloud-mid: rgba(122, 134, 158, 0.78);
          --awc-cloud-near: rgba(150, 162, 186, 0.85);
          --weather-rain-color: var(--weather-rain-particle-color, rgba(180, 198, 230, 0.48));
        }
        .animated-weather-card[data-phase="dusk"] {
          --awc-cloud-near: rgba(255, 226, 214, 0.94);
          --awc-cloud-mid: rgba(236, 210, 214, 0.9);
          --weather-sun-primary: var(--weather-sun-color-primary, #ffc58a);
          --weather-sun-secondary: var(--weather-sun-color-secondary, #ff9a5c);
          --weather-sun-glow: var(--weather-sun-glow-color, rgba(255, 170, 110, 0.55));
          --weather-sun-halo: var(--weather-sun-halo-color, rgba(255, 170, 110, 0.24));
        }
        .animated-weather-card[data-phase="dawn"] {
          --awc-cloud-near: rgba(255, 234, 228, 0.94);
          --weather-sun-primary: var(--weather-sun-color-primary, #ffe0b0);
          --weather-sun-secondary: var(--weather-sun-color-secondary, #ffb98a);
        }

        /* \u2500\u2500 Theme palette: blend with the dashboard \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
        .animated-weather-card.theme-colors {
          --weather-text-color: var(--primary-text-color);
          --weather-text-shadow: transparent;
          --awc-secondary: 1;
          --weather-rain-color: var(--weather-rain-particle-color, var(--primary-color, #03a9f4));
          --weather-storm-rain-color: var(--weather-storm-rain-particle-color, var(--secondary-text-color, #8a8a8a));
          --weather-snow-color: var(--weather-snow-particle-color, var(--secondary-text-color, #9a9a9a));
          --weather-wind-color: var(--secondary-text-color, rgba(0, 0, 0, 0.3));
          --weather-sun-primary: var(--weather-sun-color-primary, var(--state-sun-above_horizon-color, #ffc107));
          --weather-sun-secondary: var(--weather-sun-color-secondary, var(--state-sun-above_horizon-color, #ff9800));
          --weather-sun-glow: transparent;
          --awc-cloud-far: var(--secondary-text-color, #888);
          --awc-cloud-mid: var(--secondary-text-color, #888);
          --awc-cloud-near: var(--secondary-text-color, #888);
          /* Icons take the theme's icon colour, as Home Assistant's own
             cards do for sensors (the tile card's default) */
          --awc-icon-color: var(--state-icon-color, var(--primary-color));
          /* The hero temperature carries the theme's primary colour */
          --awc-hero-color: var(--primary-color, var(--primary-text-color));
          border-radius: 0;
        }
        .animated-weather-card.theme-colors .sky { display: none; }
        /* Without a sky behind them, blurred translucent clouds read as
           smudges; draw them as faint, crisp shapes instead (their masks
           are crisp; the filter is for clouds without a canvas) */
        .animated-weather-card.theme-colors .cloud-gsap {
          opacity: 0.16 !important;
          filter: none !important;
        }
        /* Seen at 16%, the sun showed through them, as if in front. Under each
           cloud rides a twin in the card's own fill (.cloud-occluder, read into
           --awc-card-bg by the clouds animation), in a layer clipped to the
           card: unseen against the card, it hides the sun behind the cloud,
           while the cloud itself, above the card and where clouds overlap,
           is drawn as it always was. Only over an opaque fill (data-occlude):
           over a see-through one or an image the twin would show. */
        .clouds-occluders { position: absolute; left: 0; right: 0; bottom: 0; top: var(--awc-cloud-overhang); clip-path: inset(0 round calc(var(--ha-card-border-radius, 12px) - var(--ha-card-border-width, 1px))); }
        .animated-weather-card:not([data-occlude]) .clouds-occluders { display: none; }
        .animated-weather-card.theme-colors .secondary,
        .animated-weather-card.theme-colors .attribute-label,
        .animated-weather-card.theme-colors .hero-meta {
          color: var(--secondary-text-color);
        }
        .animated-weather-card.theme-colors .weather-info { text-shadow: none; }
        .animated-weather-card.theme-colors .attribute-icon,
        .animated-weather-card.theme-colors .indoor-icon {
          color: var(--awc-icon-color);
        }
        .animated-weather-card.theme-colors .temperature {
          color: var(--awc-hero-color);
        }

        /* dev_mode with no dev card on the page: a marker says the weather is simulated, on any sky or theme */
        animated-weather-card[data-awc-dev] .animated-weather-card::after,
        animated-forecast-card[data-awc-dev] .animated-weather-card::after {
          content: 'Simulated';
          position: absolute;
          top: 8px;
          right: 8px;
          z-index: 40;
          padding: 0 8px;
          border-radius: 9px;
          font: 600 11px/18px var(--awc-font);
          letter-spacing: 0.01em;
          color: ${an.text};
          background: ${an.fill};
          pointer-events: none;
        }

        /* \u2500\u2500 Loading \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
        .weather-skeleton {
          position: absolute;
          inset: 0;
          z-index: 30;
          display: none;
          flex-direction: column;
          padding: var(--awc-pad);
          gap: 10px;
        }
        .animated-weather-card.loading .weather-skeleton { display: flex; }
        .animated-weather-card.loading .weather-content { opacity: 0; }
        .animated-weather-card.loading .animation-layer,
        .animated-weather-card.loading .animation-container { display: none !important; }

        .skeleton-line {
          height: 12px;
          width: 34%;
          border-radius: 6px;
          background: currentColor;
          opacity: 0.12;
          animation: awcSkeleton 1.6s ease-in-out infinite;
        }
        .skeleton-line.large { height: 56px; width: 38%; border-radius: 12px; }
        .skeleton-line.medium { width: 26%; }
        .skeleton-line.small { width: 100%; height: 30px; margin-top: auto; border-radius: 8px; }
        @keyframes awcSkeleton {
          0%, 100% { opacity: 0.08; }
          50% { opacity: 0.16; }
        }

        /* \u2500\u2500 Content \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
        /* Clips the sky-borne layer (sun, moon, clouds, planes, lightning) to
           the frame even when precipitation is allowed to spill. */
        .weather-content {
          position: relative;
          flex: 1;
          display: flex;
          flex-direction: column;
          min-height: 0;
          border-radius: inherit;
          overflow: hidden;
          transition: opacity 0.5s var(--awc-ease);
        }

        .weather-info {
          position: relative;
          z-index: 30;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding: var(--awc-pad);
          min-height: 0;
          text-shadow: 0 1px 12px var(--weather-text-shadow);
        }

        .main-weather-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          min-width: 0;
          /* Safety net for frames shorter than the content: the hero gives
             way at its bottom edge and the metric row is never cut. The
             card normally steps down first (see applySizeState). */
          flex: 0 1 auto;
          min-height: 0;
          clip-path: inset(-60px -60px 0 -60px);
        }
        /* Never squash a line to fit: let it overflow so the card can
           measure it and step down to a compact layout instead. */
        .main-weather-info > *,
        .weather-attributes { flex-shrink: 0; }

        .location {
          font-size: 15px;
          font-weight: 500;
          line-height: 20px;
          letter-spacing: -0.01em;
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          opacity: 0.94;
        }

        .temperature {
          /* custom_colors.temperature_color, else the text's (the theme palette sets its accent below) */
          color: var(--awc-hero-color, inherit);
          font-family: var(--awc-font-display);
          font-size: var(--awc-px-hero, calc(80px * var(--awc-ts-hero, 1)));
          font-weight: 200;
          line-height: 0.9;
          letter-spacing: -0.045em;
          font-variant-numeric: tabular-nums;
          font-feature-settings: "tnum";
          /* Optical alignment: big numerals carry extra left side-bearing */
          margin: 4px 0 0 -0.055em;
          white-space: nowrap;
        }
        /* inline-block so a new value can rise into place (fadeThrough) */
        .temperature-value { display: inline-block; }
        .temperature .degree {
          font-weight: 200;
          letter-spacing: 0;
          margin-left: 0.02em;
        }
        /* temperature_unit: the unit's letter, small at the degree sign's shoulder */
        .temperature .awc-unit { font-family: var(--awc-font); font-size: max(13px, 0.26em); font-weight: 500; letter-spacing: 0.02em; vertical-align: top; position: relative; top: 0.5em; margin-left: 0.06em; }
        .awc-temp-lead .awc-unit { font-size: 0.82em; font-weight: 600; }
        /* temperature_unit: both. The other unit's figure after the big one, as large as the condition, full strength:
           it can sit in the sun's light. Dragged through the hours, the big value is another hour's, so it steps out */
        .temperature .awc-other { font-family: var(--awc-font); font-size: max(15px, 0.24em); font-weight: 500; letter-spacing: -0.006em; margin-left: 0.5em; font-variant-numeric: tabular-nums; }
        .awc-temp-lead .awc-other { font-size: 0.82em; font-weight: 500; margin-left: 0.35em; opacity: var(--awc-secondary); }
        .animated-weather-card[data-awc-away] .awc-other, .temperature :is(.awc-unit, .awc-other)[data-out] { visibility: hidden; }
        .animated-weather-card:is([data-height="tight"], [data-height="minimal"]) .temperature .awc-other { display: none; }

        .weather-desc, .awc-temp-lead {
          margin-top: 8px;
          font-size: var(--awc-px-cond, calc(17px * var(--awc-ts-cond, 1)));
          font-weight: 600;
          line-height: var(--awc-lh-cond, calc(22px * var(--awc-ts-cond, 1)));
          letter-spacing: -0.012em;
        }
        /* The text's sizes (text-size.ts) are scales on the card's own, 1 unless set. Beside the condition, the
           temperature takes temperature_size, not the condition's */
        .awc-temp-lead { --awc-ts-cond: var(--awc-ts-lead, 1); --awc-px-cond: var(--awc-px-lead); --awc-lh-cond: var(--awc-lh-lead); }
        /* hero: clock: the time in the temperature's place, "21\xB0 Partly cloudy" */
        .awc-hero-clock { font-variant-numeric: proportional-nums; font-feature-settings: "case" 1; letter-spacing: -0.02em; }
        .awc-hero-clock .awc-ampm { font-family: var(--awc-font); font-size: max(13px, 0.22em); font-weight: 500; letter-spacing: 0.04em; vertical-align: top; margin-left: 0.1em; position: relative; top: 0.16em; }
        .awc-lead-row { display: flex; align-items: baseline; column-gap: 12px; margin-top: 8px; min-width: 0; white-space: nowrap; }
        /* One line: the condition never wraps out of sight */
        .awc-lead-row.awc-desc-row { flex-wrap: nowrap; }
        .awc-lead-row > * { margin-top: 0 !important; align-self: baseline !important; }
        .awc-lead-row > .awc-temp-lead { flex-shrink: 0; margin-right: -6px; }
        /* Conditions come in the user's language and casing ("Partly cloudy",
           "Teilweise bew\xF6lkt"); only make sure they start with a capital */
        .weather-desc::first-letter { text-transform: uppercase; }

        .hero-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 2px 14px;
          margin-top: 2px;
          font-size: 15px;
          line-height: 20px;
          letter-spacing: -0.006em;
          font-variant-numeric: tabular-nums;
          opacity: var(--awc-secondary);
        }
        .hero-meta:empty { display: none; }
        .indoor-climate-inline { white-space: nowrap; }
        .indoor-label { font-weight: 400; margin-right: 4px; }
        .indoor-icon {
          --mdc-icon-size: 14px;
          margin-right: 4px;
          /* Sits on the line like a letter: centred on the digits beside it */
          vertical-align: -1.5px;
        }
        .awc-visually-hidden {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip-path: inset(50%);
          white-space: nowrap;
        }
        /* "6:32" + a smaller "PM", matching the sun tracker */
        .awc-ampm {
          font-size: 0.7em;
          font-weight: 500;
          letter-spacing: 0.02em;
          margin-left: 0.24em;
        }
        .indoor-sep { margin: 0 4px; opacity: 0.6; }

        /* \u2500\u2500 Note \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
        /* A sentence about the weather, last under the hero. It comes in two
           lengths, both in the markup: the height step shows the one that
           fits (see the adaptive height rules below). Full-strength text at
           the quiet tier's size, not its tint: on a narrow card the second
           half of a line runs into the sun's glow, where the tint falls
           below 4.5:1 (sky.test.ts samples it). A sentence is read, not
           glanced at. */
        .weather-note {
          margin: 10px 0 0;
          max-width: 46ch;
          font-size: 15px;
          font-weight: 400;
          line-height: 20px;
          letter-spacing: -0.006em;
          text-wrap: pretty;
          /* Whole or not at all: the fit shows a length only if all of it
             fits, and treats a clamped one as not fitting (applySizeState).
             The clamp only stops runaway text from growing the card. */
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 4;
          line-clamp: 4;
          overflow: hidden;
        }
        .weather-note[hidden],
        .weather-note .note-short { display: none; }
        /* Which length, or none: the fit decides (NOTE_FIT_STEPS) */
        .animated-weather-card[data-note="line"] .weather-note { -webkit-line-clamp: 2; line-clamp: 2; }
        .animated-weather-card[data-note="line"] .note-long { display: none; }
        .animated-weather-card[data-note="line"] .note-short { display: inline; }
        .animated-weather-card[data-note="none"] .weather-note { display: none; }
        /* While a new note is written: a status in its place, typing dots
           and what's happening, the size of the note it stands for (two
           lines, or one), so nothing moves when the note arrives. A plain
           block, unclamped: a clamp would read the status as text cut
           short, and the fit would turn it away. */
        .note-status { display: none; }
        .weather-note[data-writing] {
          display: block;
          box-sizing: border-box;
          /* The hero column sizes its lines to their text: take the note's
             full measure (max-width: 46ch) instead */
          width: 100%;
          height: 40px;
        }
        .animated-weather-card .weather-note[data-writing] { -webkit-line-clamp: none; line-clamp: none; }
        /* Outranks the length rules above, which show one span or the other */
        .animated-weather-card .weather-note[data-writing] > .note-long,
        .animated-weather-card .weather-note[data-writing] > .note-short { display: none; }
        /* The secondary tint, short and at the left: well inside the part
           of the card the glow leaves at AA (x up to 0.55 on narrow cards,
           see sky.test.ts). A much longer status would need checking. */
        .weather-note[data-writing] > .note-status {
          display: flex;
          align-items: center;
          gap: 8px;
          height: 20px;
          opacity: var(--awc-secondary);
          white-space: nowrap;
          overflow: hidden;
        }
        .note-dots { display: inline-flex; gap: 3px; flex: none; }
        .note-dots i {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: currentColor;
          animation: awcNoteDot 1.2s ease-in-out infinite;
        }
        .note-dots i:nth-child(2) { animation-delay: 0.15s; }
        .note-dots i:nth-child(3) { animation-delay: 0.3s; }
        @keyframes awcNoteDot {
          0%, 70%, 100% { opacity: 0.3; transform: none; }
          35% { opacity: 1; transform: translateY(-2px); }
        }
        .note-phrase { overflow: hidden; text-overflow: ellipsis; }
        .animated-weather-card[data-note="line"] .weather-note[data-writing] { height: 20px; }
        /* Typing in: the rest of the note is laid out but not yet shown, so
           its lines already break where they'll end up. No caret: even one
           with no width can change where a line breaks. */
        .note-untyped { color: transparent; text-shadow: none; }

        /* \u2500\u2500 Metrics \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
        .weather-attributes {
          position: relative;
          display: grid;
          grid-auto-flow: column;
          /* Columns hug their content and share the leftover space, so the
             longest label (PRESSURE) never truncates */
          grid-auto-columns: max-content;
          justify-content: space-between;
          column-gap: 24px;
          row-gap: 14px;
          margin-top: auto;
          padding-top: 14px;
        }
        .weather-attributes::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: currentColor;
          opacity: 0.2;
        }
        .animated-weather-card.theme-colors .weather-attributes::before {
          background: var(--divider-color, rgba(0, 0, 0, 0.12));
          opacity: 1;
        }

        .attribute {
          display: flex;
          flex-direction: column;
          gap: 4px;
          min-width: 0;
        }

        .attribute-label {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 11px;
          font-weight: 600;
          line-height: 14px;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          white-space: nowrap;
          overflow: hidden;
          opacity: var(--awc-secondary);
        }
        .attribute-label > span {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .attribute-icon {
          --mdc-icon-size: 13px;
          flex-shrink: 0;
          /* Optical: centred on the capitals of the uppercase label */
          margin-top: -0.5px;
        }

        .attribute-value {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: var(--awc-px-read, calc(16px * var(--awc-ts-read, 1)));
          font-weight: 500;
          line-height: var(--awc-lh-read, calc(21px * var(--awc-ts-read, 1)));
          letter-spacing: -0.012em;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
          min-width: 0;
        }
        .attribute-text {
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .wind-bearing-arrow,
        .pressure-trend {
          --mdc-icon-size: 14px;
          flex-shrink: 0;
          opacity: var(--awc-secondary);
        }

        /* One row when the (localized) labels fit, else a 2\xD72 grid. Measured
           in applySizeState, since label length depends on the language. */
        .animated-weather-card[data-metrics="grid"] .weather-attributes {
          grid-auto-flow: row;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          justify-content: stretch;
        }

        /* Values only (labels hidden): give the numbers a touch more presence */
        .weather-attributes.values-only .attribute-value { font-size: var(--awc-px-read, calc(18px * var(--awc-ts-read, 1))); }
        .weather-attributes.values-only .attribute { flex-direction: row; align-items: center; gap: 6px; }
        .weather-attributes.values-only .attribute-icon { --mdc-icon-size: 16px; opacity: var(--awc-secondary); }
        ${Object.entries(Hd).map(([a,e])=>`.animated-weather-card:not(.theme-colors) .attribute[data-kind="uv"][data-level="${a}"] .attribute-icon { color: ${e}; }`).join(`
        `)}
        ${Object.entries(Fd).map(([a,e])=>`.animated-weather-card:not(.theme-colors) .attribute[data-kind="aqi"][data-level="${a}"] .attribute-icon { color: ${e}; }`).join(`
        `)}

        /* \u2500\u2500 Adaptive layout: width \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
        @container awc (max-width: 319px) {
          .weather-info, .weather-skeleton { --awc-pad: 16px; }
          .temperature { font-size: var(--awc-px-hero, calc(64px * var(--awc-ts-hero, 1))); font-weight: 250; }
          .weather-desc, .awc-temp-lead { font-size: var(--awc-px-cond, calc(16px * var(--awc-ts-cond, 1))); line-height: var(--awc-lh-cond, calc(21px * var(--awc-ts-cond, 1))); margin-top: 6px; }
          .hero-meta, .weather-note { font-size: 14px; }
          .attribute-value { font-size: var(--awc-px-read, calc(16px * var(--awc-ts-read, 1))); }
        }
        @container awc (max-width: 259px) {
          .temperature { font-size: var(--awc-px-hero, calc(56px * var(--awc-ts-hero, 1))); font-weight: 300; }
          .location { font-size: 14px; }
          .hero-meta, .weather-note { display: none; }
        }
        @container awc (min-width: 460px) {
          .weather-info, .weather-skeleton { --awc-pad: 24px; }
          .location { font-size: 16px; }
          .temperature { font-size: var(--awc-px-hero, calc(96px * var(--awc-ts-hero, 1))); letter-spacing: -0.05em; }
          .weather-desc, .awc-temp-lead { font-size: var(--awc-px-cond, calc(18px * var(--awc-ts-cond, 1))); line-height: var(--awc-lh-cond, calc(24px * var(--awc-ts-cond, 1))); }
          .attribute-value { font-size: var(--awc-px-read, calc(18px * var(--awc-ts-read, 1))); line-height: var(--awc-lh-read, calc(24px * var(--awc-ts-read, 1))); }
        }
        /* Wide frames (wall tablets, full-width rows): hero left, metrics right */
        @container awc (min-width: 640px) {
          .weather-info, .weather-skeleton { --awc-pad: 28px; }
          .weather-info {
            flex-direction: row;
            align-items: flex-end;
            gap: 40px;
          }
          .main-weather-info { flex: 1; align-self: stretch; justify-content: flex-end; }
          .temperature { font-size: var(--awc-px-hero, calc(120px * var(--awc-ts-hero, 1))); }
          /* [data-metrics] beats the measured row/grid rules: wide cards
             always use this two-column block */
          .weather-attributes,
          .animated-weather-card[data-metrics] .weather-attributes {
            flex: 0 0 auto;
            width: auto;
            margin-top: 0;
            padding: 0 0 4px 24px;
            grid-auto-flow: row;
            grid-template-columns: repeat(2, max-content);
            column-gap: 56px;
            justify-content: end;
            row-gap: 18px;
          }
          .weather-attributes::before {
            top: 0;
            bottom: 4px;
            left: 0;
            right: auto;
            width: 1px;
            height: auto;
          }
        }

        /* \u2500\u2500 Adaptive layout: height (stepped down until nothing overflows) \u2500
           Each step keeps the one before it and gives up a little more:
           compact drops the line under the condition, short shrinks the
           temperature, tight drops the location, minimal drops the metric
           labels and shrinks the temperature again. A phone's sections row
           (353 \xD7 248) lands on tight, with the labels. */
        .animated-weather-card[data-height="compact"] .hero-meta,
        .animated-weather-card[data-height="short"] .hero-meta,
        .animated-weather-card[data-height="tight"] .hero-meta,
        .animated-weather-card[data-height="minimal"] .hero-meta { display: none; }
        .animated-weather-card[data-height="short"] .weather-info,
        .animated-weather-card[data-height="tight"] .weather-info,
        .animated-weather-card[data-height="minimal"] .weather-info { gap: 12px; }
        .animated-weather-card[data-height="short"] .temperature,
        .animated-weather-card[data-height="tight"] .temperature { font-size: var(--awc-px-hero, calc(60px * var(--awc-ts-hero, 1))); font-weight: 250; }
        .animated-weather-card[data-height="short"] .weather-desc,
        .animated-weather-card[data-height="tight"] .weather-desc { margin-top: 4px; }
        .animated-weather-card[data-height="short"] .weather-attributes,
        .animated-weather-card[data-height="tight"] .weather-attributes { padding-top: 10px; }
        .animated-weather-card[data-height="tight"] .location,
        .animated-weather-card[data-height="minimal"] .location,
        .animated-weather-card[data-height="minimal"] .attribute-label > span { display: none; }
        /* Minimal: icon beside value, so the numbers keep their meaning */
        .animated-weather-card[data-height="minimal"] .attribute { flex-direction: row; align-items: center; gap: 6px; }
        .animated-weather-card[data-height="minimal"] .attribute-icon { --mdc-icon-size: 15px; }
        .animated-weather-card[data-height="minimal"] .temperature { font-size: var(--awc-px-hero, calc(52px * var(--awc-ts-hero, 1))); font-weight: 300; }
        .animated-weather-card[data-height="minimal"] .weather-desc { margin-top: 2px; }
        .animated-weather-card[data-height="minimal"] .weather-attributes { padding-top: 8px; }

        /* Close, with a note only: everything at its regular size, with
           short's gaps, so a longer note's third line fits where there's
           a line's room less one gap: 12 px back before the note shortens */
        .animated-weather-card[data-height="close"] .weather-info { gap: 12px; }
        .animated-weather-card[data-height="close"] .weather-desc { margin-top: 4px; }
        .animated-weather-card[data-height="close"] .weather-attributes { padding-top: 10px; }
        .animated-weather-card[data-height="close"] .weather-note { margin-top: 6px; }

        /* Snug, with a note only: short's sizes, keeping the location and
           the line under the condition, so the note's one-line version fits
           without either giving way. A phone's five-row section (353 \xD7 312,
           metrics in a labelled grid) has 155 px for the hero; snug needs
           152 with the note 6 px below the line above it. At 10 px it no
           longer fits. */
        .animated-weather-card[data-height="snug"] .weather-info { gap: 12px; }
        .animated-weather-card[data-height="snug"] .temperature { font-size: var(--awc-px-hero, calc(60px * var(--awc-ts-hero, 1))); font-weight: 250; }
        .animated-weather-card[data-height="snug"] .weather-desc { margin-top: 4px; }
        .animated-weather-card[data-height="snug"] .weather-attributes { padding-top: 10px; }
        .animated-weather-card[data-height="snug"] .weather-note { margin-top: 6px; }

        /* \u2500\u2500 Compact: the hero on one line, the sky still moving behind \u2500\u2500 */
        /* The temperature leads on the left; the condition, then where and
           what it feels like, sit beside it; the sun keeps its corner of the
           sky on the right, at mid-height. Built to share a column with the
           compact sun tracker. */
        .animated-weather-card[data-variant="compact"] { min-height: 0; }
        .animated-weather-card[data-variant="compact"] .weather-info {
          flex-direction: row;
          align-items: center;
          gap: 0;
          padding-block: 16px;
        }
        .animated-weather-card[data-variant="compact"] .main-weather-info {
          display: grid;
          grid-template-columns: auto minmax(0, 1fr);
          grid-template-areas: "temp desc" "temp meta";
          column-gap: 14px;
          align-items: center;
          align-content: center;
          justify-content: start;
          flex: 1 1 auto;
          align-self: center;
          /* Text stops short of the sun */
          margin-right: calc(14% + 22px);
          clip-path: none;
        }
        .animated-weather-card[data-variant="compact"] .temperature {
          grid-area: temp;
          font-size: var(--awc-px-hero, calc(56px * var(--awc-ts-hero, 1)));
          /* 1, not the hero's 0.9: the numerals must fit their box here, or
             the fit check reads them as overflowing the strip */
          line-height: 1;
          font-weight: 200;
          letter-spacing: -0.045em;
          margin: 0 0 0 -0.055em;
        }
        .animated-weather-card[data-variant="compact"] .weather-desc,
        .animated-weather-card[data-variant="compact"] .compact-meta,
        .animated-weather-card[data-variant="compact"] .awc-lead-row {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .animated-weather-card[data-variant="compact"] .weather-desc,
        .animated-weather-card[data-variant="compact"] .awc-lead-row {
          grid-area: desc;
          align-self: end;
          margin: 0;
          font-size: var(--awc-px-cond, calc(16px * var(--awc-ts-cond, 1)));
          line-height: var(--awc-lh-cond, calc(21px * var(--awc-ts-cond, 1)));
        }
        .animated-weather-card[data-variant="compact"] .awc-temp-lead { font-size: inherit; line-height: inherit; }
        .animated-weather-card[data-variant="compact"] .awc-lead-row > .awc-temp-lead { font-size: var(--awc-px-lead, calc(16px * var(--awc-ts-lead, 1))); }
        .animated-weather-card[data-variant="compact"] .awc-lead-row { margin: 0 !important; height: auto; max-width: none; }
        .compact-meta {
          grid-area: meta;
          align-self: start;
          margin-top: 2px;
          font-size: 13px;
          line-height: 18px;
          letter-spacing: -0.004em;
          font-variant-numeric: tabular-nums;
          opacity: var(--awc-secondary);
        }
        .compact-meta:empty { display: none; }
        .animated-weather-card[data-variant="compact"] .sun {
          top: 50%;
          left: 86%;
          width: 30px;
          height: 30px;
        }
        .animated-weather-card[data-variant="compact"].theme-colors .sun { width: 26px; height: 26px; }
        .animated-weather-card[data-variant="compact"] .moon-gsap {
          top: 50%;
          left: 86%;
          width: 26px;
          height: 26px;
        }
        /* The light sits around the sun at mid-height */
        .animated-weather-card[data-variant="compact"] .sky {
          --awc-sky-glow-layer: ${Ee(ps,"var(--awc-sky-glow)")};
        }
        /* Loading: the temperature and condition placeholders, side by side */
        .animated-weather-card[data-variant="compact"] .weather-skeleton {
          flex-direction: row;
          align-items: center;
          gap: 14px;
        }
        .animated-weather-card[data-variant="compact"] .skeleton-line:not(.large):not(.medium) { display: none; }
        .animated-weather-card[data-variant="compact"] .skeleton-line.large { width: 72px; height: 44px; }
        .animated-weather-card[data-variant="compact"] .skeleton-line.medium { width: 30%; }
        /* Short frames (a one-row section): smaller numerals, then one line.
           The strip has no step past tight: minimal looks the same. */
        .animated-weather-card[data-variant="compact"][data-height="short"] .temperature { font-size: var(--awc-px-hero, calc(44px * var(--awc-ts-hero, 1))); font-weight: 250; }
        .animated-weather-card[data-variant="compact"][data-height="tight"] .weather-info,
        .animated-weather-card[data-variant="compact"][data-height="minimal"] .weather-info { padding-block: 8px; }
        .animated-weather-card[data-variant="compact"][data-height="tight"] .temperature,
        .animated-weather-card[data-variant="compact"][data-height="minimal"] .temperature { font-size: var(--awc-px-hero, calc(36px * var(--awc-ts-hero, 1))); font-weight: 300; }
        .animated-weather-card[data-variant="compact"][data-height="tight"] .main-weather-info,
        .animated-weather-card[data-variant="compact"][data-height="minimal"] .main-weather-info { grid-template-areas: "temp desc"; }
        .animated-weather-card[data-variant="compact"][data-height="tight"] :is(.weather-desc, .awc-lead-row),
        .animated-weather-card[data-variant="compact"][data-height="minimal"] :is(.weather-desc, .awc-lead-row) { align-self: center; font-size: var(--awc-px-cond, calc(15px * var(--awc-ts-cond, 1))); }
        .animated-weather-card[data-variant="compact"][data-height="tight"] .compact-meta,
        .animated-weather-card[data-variant="compact"][data-height="minimal"] .compact-meta { display: none; }

        /* \u2500\u2500 Animation layers \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
        .animation-layer {
          position: absolute;
          inset: 0;
          z-index: 20;
          pointer-events: none;
          contain: style;
        }

        .animation-container {
          position: absolute;
          inset: 0;
          z-index: 10;
          pointer-events: none;
          transition: opacity 0.6s var(--awc-ease);
        }

        /* Condition change: the old weather fades out (0.4s, see
           CONDITION_FADE_OUT_MS) before the new one starts, while the sky
           cross-fades through its registered colors. !important beats the
           inline opacity GSAP keeps writing to clouds and stars. */
        .animated-weather-card.condition-out .animation-container,
        .animated-weather-card.condition-out .cloud-gsap,
        .animated-weather-card.condition-out .cloud-occluder,
        .animated-weather-card.condition-out .star-gsap,
        .animated-weather-card.condition-out .moon-gsap,
        .animated-weather-card.condition-out .snow-accumulation,
        .animated-weather-card.condition-out .sleet-accumulation {
          opacity: 0 !important;
          transition: opacity 0.4s cubic-bezier(0.5, 0, 0.75, 0) !important;
        }
        /* Fog always stays in the frame, corners included; overflow keeps it
           out of the page's size in Firefox (#16) */
        .animation-container.fog-container {
          clip-path: inset(0 round var(--ha-card-border-radius, 12px));
          overflow: hidden;
          overflow: clip;
        }
        /* How thick the fog is (auto mode's amounts), apart from the container's fades */
        .fog-amount { position: absolute; inset: 0; pointer-events: none; }
        /* Spill: precipitation escapes the sides and bottom, never the top;
           wind carries leaves out to the right */
        .animated-weather-card[data-spill] .rain-container,
        .animated-weather-card[data-spill] .snow-container,
        .animated-weather-card[data-spill] .sleet-container,
        .animated-weather-card[data-spill] .lightning-container {
          clip-path: inset(0 -200px -200px -200px);
        }
        .animated-weather-card[data-spill] .wind-container {
          clip-path: inset(0 -500px -200px 0);
        }
        /* Firefox would count spilled leaves in the page's size (#16) */
        @supports (-moz-appearance: none) {
          .animated-weather-card[data-spill] .wind-container { overflow: clip; }
        }

        /* Clouds drift in front of the sun, stars and planes, in their own
           layer. In the frame by default; with spill they can rise past the
           top edge, fading out over the top half of CLOUD_OVERHANG_PX. The sides and
           bottom stay closed: clouds cross the card, not the dashboard. */
        .clouds-container {
          --awc-cloud-overhang: 0px;
          z-index: 25;
          clip-path: inset(0 round var(--ha-card-border-radius, 12px));
          overflow: hidden;
          overflow: clip;
        }
        .clouds-layer {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          top: var(--awc-cloud-overhang);
        }
        .animated-weather-card[data-spill] .clouds-container {
          --awc-cloud-overhang: ${Rd}px;
          top: calc(-1 * var(--awc-cloud-overhang));
          clip-path: inset(0 round 0 0 var(--ha-card-border-radius, 12px) var(--ha-card-border-radius, 12px));
          -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 calc(var(--awc-cloud-overhang) / 2));
          mask-image: linear-gradient(to bottom, transparent 0, #000 calc(var(--awc-cloud-overhang) / 2));
        }

        .rain-layer, .snow-layer, .sleet-layer, .wind-layer {
          position: absolute;
          inset: 0;
          z-index: 10;
          opacity: 0;
          transition: opacity 0.3s var(--awc-ease);
        }

        .animated-weather-card.rainy .rain-layer,
        .animated-weather-card.stormy .rain-layer,
        .animated-weather-card.pouring .rain-layer,
        .animated-weather-card.snowy-rainy .rain-layer,
        .animated-weather-card.light-rain .rain-layer { opacity: 1; }
        .animated-weather-card.snowy .snow-layer,
        .animated-weather-card.snowy-rainy .snow-layer,
        .animated-weather-card.snowy-stormy .snow-layer { opacity: 1; }
        .animated-weather-card.sleety .sleet-layer,
        .animated-weather-card.sleety-stormy .sleet-layer { opacity: 1; }
        .animated-weather-card.windy .wind-layer { opacity: 1; }

        .animated-weather-card.individual-rain-active .rain-layer { opacity: 1; }
        .animated-weather-card.individual-snow-active .snow-layer { opacity: 1; }
        .animated-weather-card.individual-sleet-active .sleet-layer { opacity: 1; }
        .animated-weather-card.individual-wind-active .wind-layer { opacity: 1; }
        .animated-weather-card.individual-clouds-active .cloud-gsap { opacity: 1; }
        .animated-weather-card.individual-fog-active .fog-layer { opacity: 1; }
        .animated-weather-card.individual-stars-active .star-gsap,
        .animated-weather-card.individual-stars-active .moon-gsap { opacity: 1; }
        .animated-weather-card.individual-sun-active .sun { opacity: 1; }

        /* \u2500\u2500 Sun: a light source, not a disc \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
        .sun {
          position: absolute;
          top: ${Pe(nn)};
          left: 84%;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          background: radial-gradient(circle at 50% 50%, #fffaf0 0%, #fff3d6 34%, var(--weather-sun-primary) 70%, var(--weather-sun-secondary) 100%);
          box-shadow:
            0 0 18px 4px var(--weather-sun-glow),
            0 0 64px 18px var(--weather-sun-halo);
          opacity: 0;
          transition: opacity ${Mt/2}s ${Me};
          animation: awcSunBreathe 9s ease-in-out infinite;
        }
        .sun::before {
          content: '';
          position: absolute;
          inset: -90%;
          border-radius: 50%;
          background: radial-gradient(circle, var(--weather-sun-glow) 0%, transparent 62%);
          opacity: 0.55;
          animation: awcSunCorona 7s ease-in-out infinite alternate;
        }
        /* The sun's height follows the time of day on a track as tall as the
           card, up to a five-row card's height (a transform, so .sun keeps its
           breathing): low at dawn and dusk and below the horizon at night, so
           it sets downward and rises upward. A taller card keeps the sun and
           its setting where a five-row card has them; the slide's drop is a
           share of the same track. The compact strip, the wall (from the first
           paint: data-wall-frame) and the view place the sun on the whole card. */
        .sun-track {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 100%;
          max-height: ${Zn}px;
          pointer-events: none;
          transition: transform ${Mt}s ${Me};
        }
        .animated-weather-card[data-variant="compact"] .sun-track,
        .animated-weather-card[data-wall-frame] .sun-track,
        .animated-weather-card[data-fw] .sun-track,
        .animated-weather-card[data-fc-view] .sun-track { max-height: none; }
        .animated-weather-card[data-phase="dusk"] .sun-track,
        .animated-weather-card[data-phase="dawn"] .sun-track { transform: translateY(14%); }
        .animated-weather-card[data-phase="night"] .sun-track { transform: translateY(26%); }

        .animated-weather-card.sunny .sun { opacity: 1; }
        .animated-weather-card.partly-cloudy .sun { opacity: 0.85; }
        .animated-weather-card.rainy .sun,
        .animated-weather-card.snowy .sun,
        .animated-weather-card.stormy .sun,
        .animated-weather-card.windy .sun,
        .animated-weather-card.cloudy .sun,
        .animated-weather-card.foggy .sun,
        .animated-weather-card.snowy-rainy .sun,
        .animated-weather-card.clear-night .sun,
        .animated-weather-card[data-phase="night"] .sun {
          opacity: 0 !important;
        }
        /* animate: false is fully still: the light stays, the breathing stops */
        .animated-weather-card.static .sun,
        .animated-weather-card.static .sun::before,
        .animated-weather-card.static .moon-gsap::before { animation: none; }
        .animated-weather-card.theme-colors .sun { box-shadow: none !important; }
        .animated-weather-card.theme-colors .moon-gsap::before { display: none; }
        .animated-weather-card.theme-colors .sun {
          width: 32px;
          height: 32px;
          background: radial-gradient(circle, var(--weather-sun-primary) 0 62%, var(--weather-sun-secondary) 100%);
        }
        .animated-weather-card.theme-colors .sun::before { display: none; }

        @keyframes awcSunBreathe {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.04); }
        }
        @keyframes awcSunCorona {
          0% { transform: scale(0.96); opacity: 0.45; }
          100% { transform: scale(1.08); opacity: 0.65; }
        }

        /* \u2500\u2500 Lightning: the sky lights up from inside the cloud deck \u2500\u2500\u2500\u2500\u2500\u2500 */
        .lightning {
          position: absolute;
          inset: 0;
          opacity: 0;
          pointer-events: none;
          background:
            radial-gradient(110% 80% at 50% 0%, rgba(232, 238, 255, 0.62) 0%, rgba(214, 224, 255, 0.16) 55%, transparent 85%);
        }
        .lightning svg path {
          filter: drop-shadow(0 0 4px rgba(214, 228, 255, 0.95)) drop-shadow(0 0 14px rgba(170, 196, 255, 0.6));
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .animated-weather-card.theme-colors .lightning {
          background: radial-gradient(110% 80% at 50% 0%, rgba(128, 128, 140, 0.2), transparent 80%);
        }

        /* \u2500\u2500 Stars and moon \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
        .stars-field, .stars-band { position: absolute; inset: 0; pointer-events: none; }
        .star-gsap {
          position: absolute;
          border-radius: 50%;
          background: white;
          pointer-events: none;
        }
        .star-gsap.twinkle { animation: awcTwinkle 5s ease-in-out infinite alternate; }
        /* A star on a word would read as part of it; it steps out of sight until the word moves away */
        .star-gsap.awc-veiled { visibility: hidden; }
        @keyframes awcTwinkle {
          from { opacity: var(--star-o); }
          to { opacity: var(--star-dim); }
        }
        /* The moon takes the sun's place in the top-right, clear of the
           temperature: soft maria, a steady disc and a slowly breathing halo,
           in its real phase (moon.ts). Like the sun, no lower than on a
           five-row card; the wall places it on the whole card. */
        .moon-gsap {
          position: absolute;
          left: 84%;
          top: ${Pe(nn)};
          top: min(${Pe(nn)}, ${+(nn*Zn).toFixed(1)}px);
          width: 34px;
          height: 34px;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          background:
            radial-gradient(circle at 38% 40%, rgba(120, 132, 160, 0.08) 0 12%, transparent 13%),
            radial-gradient(circle at 34% 30%, rgba(196, 206, 230, 0.15) 0%, rgba(170, 182, 210, 0.09) 100%);
          opacity: 0;
          pointer-events: none;
        }
        .animated-weather-card[data-wall-frame] .moon-gsap,
        .animated-weather-card[data-fw] .moon-gsap { top: ${Pe(nn)}; }
        .moon-gsap::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background:
            radial-gradient(circle at 38% 40%, rgba(160, 166, 180, 0.28) 0 12%, transparent 13%),
            radial-gradient(circle at 62% 62%, rgba(160, 166, 180, 0.22) 0 9%, transparent 10%),
            radial-gradient(circle at 58% 32%, rgba(160, 166, 180, 0.16) 0 6%, transparent 7%),
            radial-gradient(circle at 34% 30%, #fbfaf4 0%, #ece8dc 55%, #cfcabc 100%);
          -webkit-mask: var(--awc-moon-mask, none) center / 100% 100% no-repeat;
          mask: var(--awc-moon-mask, none) center / 100% 100% no-repeat;
        }
        .moon-gsap::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          box-shadow: var(--awc-moon-halo, 0 0 16px 2px rgba(226, 232, 255, 0.28), 0 0 56px 12px rgba(190, 206, 255, 0.12));
          animation: awcMoonHalo 6s ease-in-out infinite alternate;
        }
        @keyframes awcMoonHalo {
          from { opacity: 0.7; }
          to { opacity: 1; }
        }
        .stars-field.paused .star-gsap,
        .moon-gsap.paused::before { animation-play-state: paused; }
        /* While the card is paused (hidden or off-screen) its CSS loops rest too */
        animated-weather-card[data-paused] .animated-weather-card *,
        animated-weather-card[data-paused] .animated-weather-card *::before {
          animation-play-state: paused !important;
        }

        /* \u2500\u2500 Particles \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
        .wind-swoosh-gsap { position: absolute; transform-origin: left center; }
        .leaf-gsap { position: absolute; border-radius: 0 100% 0 100%; transform-origin: center; }
        /* A full-width track carries each cloud; the track is what moves */
        .cloud-track { position: absolute; top: 0; left: 0; width: 100%; height: 0; will-change: transform; }
        .raindrop { position: absolute; pointer-events: none; }
        .rain-rebound {
          position: absolute;
          top: 0;
          left: 0;
          width: 1px;
          height: 1px;
          overflow: visible;
          opacity: 0;
          pointer-events: none;
        }
        .rain-rebound path { stroke-linecap: round; }
        .rain-splash {
          position: absolute;
          top: 0;
          left: 0;
          width: 2px;
          height: 2px;
          border-radius: 50%;
          opacity: 0;
          pointer-events: none;
        }
        .snowflake { position: absolute; border-radius: 50%; pointer-events: none; }

        /* \u2500\u2500 Planes (Flightradar24) \u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500 */
        /* Inside .animation-layer at z-index 5: in front of the sun, stars and
           moon, behind the clouds (their own layer above) and the text. */
        .planes-layer {
          position: absolute;
          inset: 0;
          z-index: 5;
          pointer-events: none;
          transition: opacity 0.3s var(--awc-ease);
        }
        .plane-gsap {
          position: absolute;
          top: 0;
          left: 0;
          color: var(--weather-plane-color, var(--weather-text-color, #fff));
          will-change: transform, opacity;
        }
        .plane-body { position: relative; line-height: 0; }
        .plane-svg {
          display: block;
          width: 100%;
          height: auto;
          opacity: 0.9;
          filter: drop-shadow(0 1px 2px rgba(6, 12, 28, 0.25));
        }
        /* At night a plane is its lights: the outline only faintly there.
           At dusk and dawn, with the sun just below the horizon, a plane up
           high is still in sunlight: it keeps its outline, lights on. */
        .animated-weather-card[data-phase="night"] .plane-gsap.night .plane-svg { opacity: 0.22; filter: none; }
        /* Its lights, where they are on the aircraft (aircraft.ts), in a
           fixed size whatever the plane's: steady red or green at the near
           wingtip, white strobes that flash twice, the red beacon on the
           belly, and white at the tail. A plane flying right shows its
           right side, whose wingtip is green; flying left, its red left. */
        .plane-light {
          position: absolute;
          width: 2px;
          height: 2px;
          margin: -1px 0 0 -1px;
          border-radius: 50%;
        }
        .plane-light.nav { background: #3ee07a; box-shadow: 0 0 3px 1px rgba(62, 224, 122, 0.7); }
        .plane-gsap.westbound .plane-light.nav { background: #ff4d40; box-shadow: 0 0 3px 1px rgba(255, 77, 64, 0.7); }
        .plane-light.tail { background: #f6f3ea; box-shadow: 0 0 2px rgba(246, 243, 234, 0.6); }
        .plane-light.strobe,
        .plane-light.beacon {
          width: 3px;
          height: 3px;
          margin: -1.5px 0 0 -1.5px;
          opacity: 0;
        }
        .plane-light.strobe {
          background: #fbfbff;
          box-shadow: 0 0 6px 2px rgba(251, 251, 255, 0.8);
          animation: planeStrobe 1.2s steps(1, end) infinite;
        }
        .plane-light.beacon {
          background: #ff3b30;
          box-shadow: 0 0 5px 1px rgba(255, 59, 48, 0.85);
          animation: planeBeacon 1s steps(1, end) infinite 0.35s;
        }
        @keyframes planeStrobe {
          0% { opacity: 1; }
          5% { opacity: 0; }
          13% { opacity: 1; }
          18%, 100% { opacity: 0; }
        }
        @keyframes planeBeacon {
          0% { opacity: 1; }
          12%, 100% { opacity: 0; }
        }
        /* A flight tracker's tag: beside the plane at fuselage height, on
           the open-sky side (right), so it adds no height to the plane */
        .plane-label {
          position: absolute;
          top: 50%;
          left: calc(100% + 6px);
          transform: translateY(-50%);
          font-size: 10px;
          font-weight: 600;
          line-height: 12px;
          letter-spacing: 0.04em;
          white-space: nowrap;
          color: var(--weather-text-color, #fff);
          opacity: 0.72;
          text-shadow: 0 1px 4px var(--weather-text-shadow);
          font-variant-numeric: tabular-nums;
        }
        /* With both, the flight sits under the route, quieter */
        .plane-label > span { display: block; }
        .plane-flight { font-weight: 500; opacity: 0.72; }

`;function Bt(a){if(a===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return a}function Ls(a,e){a.prototype=Object.create(e.prototype),a.prototype.constructor=a,a.__proto__=e}var vt={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},cn={duration:.5,overwrite:!1,delay:0},Oa,rt,V,Lt=1e8,B=1/Lt,xa=Math.PI*2,Wd=xa/4,zd=0,Os=Math.sqrt,Nd=Math.cos,Id=Math.sin,at=function(e){return typeof e=="string"},Z=function(e){return typeof e=="function"},Vt=function(e){return typeof e=="number"},di=function(e){return typeof e>"u"},Nt=function(e){return typeof e=="object"},_t=function(e){return e!==!1},Da=function(){return typeof window<"u"},ti=function(e){return Z(e)||at(e)},Ds=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ut=Array.isArray,$d=/random\([^)]+\)/g,qd=/,\s*/g,Ss=/(?:-?\.?\d|\.)+/gi,Ra=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,fe=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,pa=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Ha=/[+-]=-?[.\d]+/,Gd=/[^,'"\[\]\s]+/gi,Bd=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,K,Wt,Sa,Fa,Tt={},ai={},Rs,Hs=function(e){return(ai=Oe(e,Tt))&&ht},ci=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},un=function(e,t){return!t&&console.warn(e)},Fs=function(e,t){return e&&(Tt[e]=t)&&ai&&(ai[e]=t)||Tt},hn=function(){return 0},Ud={suppressEvents:!0,isStart:!0,kill:!1},ei={suppressEvents:!0,kill:!1},Vd={suppressEvents:!0},Wa={},Qt=[],Ca={},Ws,yt={},ga={},Cs=30,ni=[],za="",Na=function(e){var t=e[0],n,i;if(Nt(t)||Z(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=ni.length;i--&&!ni[i].targetTest(t););n=ni[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Ga(e[i],n)))||e.splice(i,1);return e},Jt=function(e){return e._gsap||Na(Ot(e))[0]._gsap},Ia=function(e,t,n){return(n=e[t])&&Z(n)?e[t]():di(n)&&e.getAttribute&&e.getAttribute(t)||n},pt=function(e,t){return(e=e.split(",")).forEach(t)||e},Q=function(e){return Math.round(e*1e5)/1e5||0},Y=function(e){return Math.round(e*1e7)/1e7||0},pe=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Yd=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},ri=function(){var e=Qt.length,t=Qt.slice(0),n,i;for(Ca={},Qt.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},$a=function(e){return!!(e._initted||e._startAt||e.add)},zs=function(e,t,n,i){Qt.length&&!rt&&ri(),e.render(t,n,i||!!(rt&&t<0&&$a(e))),Qt.length&&!rt&&ri()},Ns=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Gd).length<2?t:at(e)?e.trim():e},Is=function(e){return e},kt=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Kd=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Oe=function(e,t){for(var n in t)e[n]=t[n];return e},As=function a(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Nt(t[n])?a(e[n]||(e[n]={}),t[n]):t[n]);return e},si=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},on=function(e){var t=e.parent||K,n=e.keyframes?Kd(ut(e.keyframes)):kt;if(_t(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},jd=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},$s=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e[i],o;if(r)for(o=t[r];s&&s[r]>o;)s=s._prev;return s?(t._next=s._next,s._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=s,t.parent=t._dp=e,t},ui=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,s=t._next;r?r._next=s:e[n]===t&&(e[n]=s),s?s._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},te=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},ue=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Xd=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Aa=function(e,t,n,i){return e._startAt&&(rt?e._startAt.revert(ei):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},Zd=function a(e){return!e||e._ts&&a(e.parent)},Ts=function(e){return e._repeat?De(e._tTime,e=e.duration()+e._rDelay)*e:0},De=function(e,t){var n=Math.floor(e=Y(e/t));return e&&n===e?n-1:n},oi=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},hi=function(e){return e._end=Y(e._start+(e._tDur/Math.abs(e._ts||e._rts||B)||0))},mi=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=Y(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),hi(e),n._dirty||ue(n,e)),e},qs=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=oi(e.rawTime(),t),(!t._dur||pn(0,t.totalDuration(),n)-t._tTime>B)&&t.render(n,!0)),ue(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-B}},zt=function(e,t,n,i){return t.parent&&te(t),t._start=Y((Vt(n)?n:n||e!==K?Pt(e,n,t):e._time)+t._delay),t._end=Y(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),$s(e,t,"_first","_last",e._sort?"_start":0),Ta(t)||(e._recent=t),i||qs(e,t),e._ts<0&&mi(e,e._tTime),e},Gs=function(e,t){return(Tt.ScrollTrigger||ci("scrollTrigger",t))&&Tt.ScrollTrigger.create(t,e)},Bs=function(e,t,n,i,r){if(Va(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!rt&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Ws!==wt.frame)return Qt.push(e),e._lazy=[r,i],1},Qd=function a(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||a(t))},Ta=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Jd=function(e,t,n,i){var r=e.ratio,s=t<0||!t&&(!e._start&&Qd(e)&&!(!e._initted&&Ta(e))||(e._ts<0||e._dp._ts<0)&&!Ta(e))?0:1,o=e._rDelay,l=0,d,c,h;if(o&&e._repeat&&(l=pn(0,e._tDur,t),c=De(l,o),e._yoyo&&c&1&&(s=1-s),c!==De(e._tTime,o)&&(r=1-s,e.vars.repeatRefresh&&e._initted&&e.invalidate())),s!==r||rt||i||e._zTime===B||!t&&e._zTime){if(!e._initted&&Bs(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?B:0),n||(n=t&&!h),e.ratio=s,e._from&&(s=1-s),e._time=0,e._tTime=l,d=e._pt;d;)d.r(s,d.d),d=d._next;t<0&&Aa(e,t,n,!0),e._onUpdate&&!n&&At(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&At(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===s&&(s&&te(e,1),!n&&!rt&&(At(e,s?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},tc=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Re=function(e,t,n,i){var r=e._repeat,s=Y(t)||0,o=e._tTime/e._tDur;return o&&!i&&(e._time*=s/e._dur),e._dur=s,e._tDur=r?r<0?1e10:Y(s*(r+1)+e._rDelay*r):s,o>0&&!i&&mi(e,e._tTime=e._tDur*o),e.parent&&hi(e),n||ue(e.parent,e),e},ks=function(e){return e instanceof ct?ue(e):Re(e,e._dur)},ec={_start:0,endTime:hn,totalDuration:hn},Pt=function a(e,t,n){var i=e.labels,r=e._recent||ec,s=e.duration()>=Lt?r.endTime(!1):e._dur,o,l,d;return at(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),d=t.substr(-1)==="%",o=t.indexOf("="),l==="<"||l===">"?(o>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(d?(o<0?r:n).totalDuration()/100:1)):o<0?(t in i||(i[t]=s),i[t]):(l=parseFloat(t.charAt(o-1)+t.substr(o+1)),d&&n&&(l=l/100*(ut(n)?n[0]:n).totalDuration()),o>1?a(e,t.substr(0,o-1),n)+l:s+l)):t==null?s:+t},ln=function(e,t,n){var i=Vt(t[1]),r=(i?2:1)+(e<2?0:1),s=t[r],o,l;if(i&&(s.duration=t[1]),s.parent=n,e){for(o=s,l=n;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=_t(l.vars.inherit)&&l.parent;s.immediateRender=_t(o.immediateRender),e<2?s.runBackwards=1:s.startAt=t[r-1]}return new tt(t[0],s,t[r+1])},ee=function(e,t){return e||e===0?t(e):t},pn=function(e,t,n){return n<e?e:n>t?t:n},st=function(e,t){return!at(e)||!(t=Bd.exec(e))?"":t[1]},nc=function(e,t,n){return ee(n,function(i){return pn(e,t,i)})},ka=[].slice,Us=function(e,t){return e&&Nt(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Nt(e[0]))&&!e.nodeType&&e!==Wt},ic=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return at(i)&&!t||Us(i,1)?(r=n).push.apply(r,Ot(i)):n.push(i)})||n},Ot=function(e,t,n){return V&&!t&&V.selector?V.selector(e):at(e)&&!n&&(Sa||!He())?ka.call((t||Fa).querySelectorAll(e),0):ut(e)?ic(e,n):Us(e)?ka.call(e,0):e?[e]:[]},Ea=function(e){return e=Ot(e)[0]||un("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ot(t,n.querySelectorAll?n:n===e?un("Invalid scope")||Fa.createElement("div"):e)}},Vs=function(e){return e.sort(function(){return .5-Math.random()})},Ys=function(e){if(Z(e))return e;var t=Nt(e)?e:{each:e},n=he(t.ease),i=t.from||0,r=parseFloat(t.base)||0,s={},o=i>0&&i<1,l=isNaN(i)||o,d=t.axis,c=i,h=i;return at(i)?c=h={center:.5,edges:.5,end:1}[i]||0:!o&&l&&(c=i[0],h=i[1]),function(u,f,g){var m=(g||t).length,p=s[m],y,_,w,v,b,S,C,A,T;if(!p){if(T=t.grid==="auto"?0:(t.grid||[1,Lt])[1],!T){for(C=-Lt;C<(C=g[T++].getBoundingClientRect().left)&&T<m;);T<m&&T--}for(p=s[m]=[],y=l?Math.min(T,m)*c-.5:i%T,_=T===Lt?0:l?m*h/T-.5:i/T|0,C=0,A=Lt,S=0;S<m;S++)w=S%T-y,v=_-(S/T|0),p[S]=b=d?Math.abs(d==="y"?v:w):Os(w*w+v*v),b>C&&(C=b),b<A&&(A=b);i==="random"&&Vs(p),p.max=C-A,p.min=A,p.v=m=(parseFloat(t.amount)||parseFloat(t.each)*(T>m?m-1:d?d==="y"?m/T:T:Math.max(T,m/T))||0)*(i==="edges"?-1:1),p.b=m<0?r-m:r,p.u=st(t.amount||t.each)||0,n=n&&m<0?gc(n):n}return m=(p[u]-p.min)/p.max||0,Y(p.b+(n?n(m):m)*p.v)+p.u}},Ma=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=Y(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Vt(n)?0:st(n))}},Ks=function(e,t){var n=ut(e),i,r;return!n&&Nt(e)&&(i=n=e.radius||Lt,e.values?(e=Ot(e.values),(r=!Vt(e[0]))&&(i*=i)):e=Ma(e.increment)),ee(t,n?Z(e)?function(s){return r=e(s),Math.abs(r-s)<=i?r:s}:function(s){for(var o=parseFloat(r?s.x:s),l=parseFloat(r?s.y:0),d=Lt,c=0,h=e.length,u,f;h--;)r?(u=e[h].x-o,f=e[h].y-l,u=u*u+f*f):u=Math.abs(e[h]-o),u<d&&(d=u,c=h);return c=!i||d<=i?e[c]:s,r||c===s||Vt(s)?c:c+st(s)}:Ma(e))},js=function(e,t,n,i){return ee(ut(e)?!t:n===!0?!!(n=0):!i,function(){return ut(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},ac=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,s){return s(r)},i)}},rc=function(e,t){return function(n){return e(parseFloat(n))+(t||st(n))}},sc=function(e,t,n){return Zs(e,t,0,1,n)},Xs=function(e,t,n){return ee(n,function(i){return e[~~t(i)]})},oc=function a(e,t,n){var i=t-e;return ut(e)?Xs(e,a(0,e.length),t):ee(n,function(r){return(i+(r-e)%i)%i+e})},lc=function a(e,t,n){var i=t-e,r=i*2;return ut(e)?Xs(e,a(0,e.length-1),t):ee(n,function(s){return s=(r+(s-e)%r)%r||0,e+(s>i?r-s:s)})},Fe=function(e){return e.replace($d,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(qd);return js(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Zs=function(e,t,n,i,r){var s=t-e,o=i-n;return ee(r,function(l){return n+((l-e)/s*o||0)})},dc=function a(e,t,n,i){var r=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!r){var s=at(e),o={},l,d,c,h,u;if(n===!0&&(i=1)&&(n=null),s)e={p:e},t={p:t};else if(ut(e)&&!ut(t)){for(c=[],h=e.length,u=h-2,d=1;d<h;d++)c.push(a(e[d-1],e[d]));h--,r=function(g){g*=h;var m=Math.min(u,~~g);return c[m](g-m)},n=t}else i||(e=Oe(ut(e)?[]:{},e));if(!c){for(l in t)Ba.call(o,e,l,"get",t[l]);r=function(g){return ja(g,o)||(s?e.p:e)}}}return ee(n,r)},Es=function(e,t,n){var i=e.labels,r=Lt,s,o,l;for(s in i)o=i[s]-t,o<0==!!n&&o&&r>(o=Math.abs(o))&&(l=s,r=o);return l},At=function(e,t,n){var i=e.vars,r=i[t],s=V,o=e._ctx,l,d,c;if(r)return l=i[t+"Params"],d=i.callbackScope||e,n&&Qt.length&&ri(),o&&(V=o),c=l?r.apply(d,l):r.call(d),V=s,c},rn=function(e){return te(e),e.scrollTrigger&&e.scrollTrigger.kill(!!rt),e.progress()<1&&At(e,"onInterrupt"),e},Le,Qs=[],Js=function(e){if(e)if(e=!e.name&&e.default||e,Da()||e.headless){var t=e.name,n=Z(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:hn,render:ja,add:Ba,kill:Tc,modifier:Ac,rawVars:0},s={targetTest:0,get:0,getSetter:fi,aliases:{},register:0};if(He(),e!==i){if(yt[t])return;kt(i,kt(si(e,r),s)),Oe(i.prototype,Oe(r,si(e,s))),yt[i.prop=t]=i,e.targetTest&&(ni.push(i),Wa[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Fs(t,i),e.register&&e.register(ht,i,gt)}else Qs.push(e)},G=255,sn={aqua:[0,G,G],lime:[0,G,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,G],navy:[0,0,128],white:[G,G,G],olive:[128,128,0],yellow:[G,G,0],orange:[G,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[G,0,0],pink:[G,192,203],cyan:[0,G,G],transparent:[G,G,G,0]},ya=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*G+.5|0},to=function(e,t,n){var i=e?Vt(e)?[e>>16,e>>8&G,e&G]:0:sn.black,r,s,o,l,d,c,h,u,f,g;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),sn[e])i=sn[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),s=e.charAt(2),o=e.charAt(3),e="#"+r+r+s+s+o+o+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&G,i&G,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&G,e&G]}else if(e.substr(0,3)==="hsl"){if(i=g=e.match(Ss),!t)l=+i[0]%360/360,d=+i[1]/100,c=+i[2]/100,s=c<=.5?c*(d+1):c+d-c*d,r=c*2-s,i.length>3&&(i[3]*=1),i[0]=ya(l+1/3,r,s),i[1]=ya(l,r,s),i[2]=ya(l-1/3,r,s);else if(~e.indexOf("="))return i=e.match(Ra),n&&i.length<4&&(i[3]=1),i}else i=e.match(Ss)||sn.transparent;i=i.map(Number)}return t&&!g&&(r=i[0]/G,s=i[1]/G,o=i[2]/G,h=Math.max(r,s,o),u=Math.min(r,s,o),c=(h+u)/2,h===u?l=d=0:(f=h-u,d=c>.5?f/(2-h-u):f/(h+u),l=h===r?(s-o)/f+(s<o?6:0):h===s?(o-r)/f+2:(r-s)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(d*100+.5),i[2]=~~(c*100+.5)),n&&i.length<4&&(i[3]=1),i},eo=function(e){var t=[],n=[],i=-1;return e.split(Ut).forEach(function(r){var s=r.match(fe)||[];t.push.apply(t,s),n.push(i+=s.length+1)}),t.c=n,t},Ms=function(e,t,n){var i="",r=(e+i).match(Ut),s=t?"hsla(":"rgba(",o=0,l,d,c,h;if(!r)return e;if(r=r.map(function(u){return(u=to(u,t,1))&&s+(t?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),n&&(c=eo(e),l=n.c,l.join(i)!==c.c.join(i)))for(d=e.replace(Ut,"1").split(fe),h=d.length-1;o<h;o++)i+=d[o]+(~l.indexOf(o)?r.shift()||s+"0,0,0,0)":(c.length?c:r.length?r:n).shift());if(!d)for(d=e.split(Ut),h=d.length-1;o<h;o++)i+=d[o]+r[o];return i+d[h]},Ut=(function(){var a="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in sn)a+="|"+e+"\\b";return new RegExp(a+")","gi")})(),cc=/hsl[a]?\(/,qa=function(e){var t=e.join(" "),n;if(Ut.lastIndex=0,Ut.test(t))return n=cc.test(t),e[1]=Ms(e[1],n),e[0]=Ms(e[0],n,eo(e[1])),!0},mn,wt=(function(){var a=Date.now,e=500,t=33,n=a(),i=n,r=1e3/240,s=r,o=[],l,d,c,h,u,f,g=function m(p){var y=a()-i,_=p===!0,w,v,b,S;if((y>e||y<0)&&(n+=y-t),i+=y,b=i-n,w=b-s,(w>0||_)&&(S=++h.frame,u=b-h.time*1e3,h.time=b=b/1e3,s+=w+(w>=r?4:r-w),v=1),_||(l=d(m)),v)for(f=0;f<o.length;f++)o[f](b,u,S,p)};return h={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return u/(1e3/(p||60))},wake:function(){Rs&&(!Sa&&Da()&&(Wt=Sa=window,Fa=Wt.document||{},Tt.gsap=ht,(Wt.gsapVersions||(Wt.gsapVersions=[])).push(ht.version),Hs(ai||Wt.GreenSockGlobals||!Wt.gsap&&Wt||{}),Qs.forEach(Js)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),d=c||function(p){return setTimeout(p,s-h.time*1e3+1|0)},mn=1,g(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(l),mn=0,d=hn},lagSmoothing:function(p,y){e=p||1/0,t=Math.min(y||33,e)},fps:function(p){r=1e3/(p||240),s=h.time*1e3+r},add:function(p,y,_){var w=y?function(v,b,S,C){p(v,b,S,C),h.remove(w)}:p;return h.remove(p),o[_?"unshift":"push"](w),He(),w},remove:function(p,y){~(y=o.indexOf(p))&&o.splice(y,1)&&f>=y&&f--},_listeners:o},h})(),He=function(){return!mn&&wt.wake()},R={},uc=/^[\d.\-M][\d.\-,\s]/,hc=/["']/g,mc=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,s=n.length,o,l,d;r<s;r++)l=n[r],o=r!==s-1?l.lastIndexOf(","):l.length,d=l.substr(0,o),t[i]=isNaN(d)?d.replace(hc,"").trim():+d,i=l.substr(o+1).trim();return t},fc=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},pc=function(e){var t=(e+"").split("("),n=R[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[mc(t[1])]:fc(e).split(",").map(Ns)):R._CE&&uc.test(e)?R._CE("",e):n},gc=function(e){return function(t){return 1-e(1-t)}},he=function(e,t){return e&&(Z(e)?e:R[e]||pc(e))||t},ge=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},s;return pt(e,function(o){R[o]=Tt[o]=r,R[s=o.toLowerCase()]=n;for(var l in r)R[s+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=R[o+"."+l]=r[l]}),r},no=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},wa=function a(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),s=r/xa*(Math.asin(1/i)||0),o=function(c){return c===1?1:i*Math.pow(2,-10*c)*Id((c-s)*r)+1},l=e==="out"?o:e==="in"?function(d){return 1-o(1-d)}:no(o);return r=xa/r,l.config=function(d,c){return a(e,d,c)},l},_a=function a(e,t){t===void 0&&(t=1.70158);var n=function(s){return s?--s*s*((t+1)*s+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:no(n);return i.config=function(r){return a(e,r)},i};pt("Linear,Quad,Cubic,Quart,Quint,Strong",function(a,e){var t=e<5?e+1:e;ge(a+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});R.Linear.easeNone=R.none=R.Linear.easeIn;ge("Elastic",wa("in"),wa("out"),wa());(function(a,e){var t=1/e,n=2*t,i=2.5*t,r=function(o){return o<t?a*o*o:o<n?a*Math.pow(o-1.5/e,2)+.75:o<i?a*(o-=2.25/e)*o+.9375:a*Math.pow(o-2.625/e,2)+.984375};ge("Bounce",function(s){return 1-r(1-s)},r)})(7.5625,2.75);ge("Expo",function(a){return Math.pow(2,10*(a-1))*a+a*a*a*a*a*a*(1-a)});ge("Circ",function(a){return-(Os(1-a*a)-1)});ge("Sine",function(a){return a===1?1:-Nd(a*Wd)+1});ge("Back",_a("in"),_a("out"),_a());R.SteppedEase=R.steps=Tt.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,s=1-B;return function(o){return((i*pn(0,s,o)|0)+r)*n}}};cn.ease=R["quad.out"];pt("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(a){return za+=a+","+a+"Params,"});var Ga=function(e,t){this.id=zd++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Ia,this.set=t?t.getSetter:fi},fn=(function(){function a(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Re(this,+t.duration,1,1),this.data=t.data,V&&(this._ctx=V,V.data.push(this)),mn||wt.wake()}var e=a.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Re(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(He(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(mi(this,n),!r._dp||r.parent||qs(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&zt(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===B||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),zs(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Ts(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Ts(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?De(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-B?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?oi(this.parent._time,this):this._tTime;return this._rts=+n||0,this._ts=this._ps||n===-B?0:this._rts,this.totalTime(pn(-Math.abs(this._delay),this.totalDuration(),r),i!==!1),hi(this),Xd(this)},e.paused=function(n){return arguments.length?(this._ps!==n&&(this._ps=n,n?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(He(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==B&&(this._tTime-=B)))),this):this._ps},e.startTime=function(n){if(arguments.length){this._start=Y(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&zt(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(_t(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?oi(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Vd);var i=rt;return rt=n,$a(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),rt=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,ks(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,ks(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(Pt(this,n),_t(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,_t(i)),this._dur||(this._zTime=-B),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-B:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-B,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-B)},e.eventCallback=function(n,i,r){var s=this.vars;return arguments.length>1?(i?(s[n]=i,r&&(s[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete s[n],this):s[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(s){var o=Z(n)?n:Is,l=function(){var c=i.then;i.then=null,r&&r(),Z(o)&&(o=o(i))&&(o.then||o===i)&&(i.then=c),s(o),i.then=c};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){rn(this)},a})();kt(fn.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-B,_prom:0,_ps:!1,_rts:1});var ct=(function(a){Ls(e,a);function e(n,i){var r;return n===void 0&&(n={}),r=a.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=_t(n.sortChildren),K&&zt(n.parent||K,Bt(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Gs(Bt(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,s){return ln(0,arguments,this),this},t.from=function(i,r,s){return ln(1,arguments,this),this},t.fromTo=function(i,r,s,o){return ln(2,arguments,this),this},t.set=function(i,r,s){return r.duration=0,r.parent=this,on(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new tt(i,r,Pt(this,s),1),this},t.call=function(i,r,s){return zt(this,tt.delayedCall(0,i,r),s)},t.staggerTo=function(i,r,s,o,l,d,c){return s.duration=r,s.stagger=s.stagger||o,s.onComplete=d,s.onCompleteParams=c,s.parent=this,new tt(i,s,Pt(this,l)),this},t.staggerFrom=function(i,r,s,o,l,d,c){return s.runBackwards=1,on(s).immediateRender=_t(s.immediateRender),this.staggerTo(i,r,s,o,l,d,c)},t.staggerFromTo=function(i,r,s,o,l,d,c,h){return o.startAt=s,on(o).immediateRender=_t(o.immediateRender),this.staggerTo(i,r,o,l,d,c,h)},t.render=function(i,r,s){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,d=this._dur,c=i<=0?0:Y(i),h=this._zTime<0!=i<0&&(this._initted||!d),u,f,g,m,p,y,_,w,v,b,S,C;if(this!==K&&c>l&&i>=0&&(c=l),c!==this._tTime||s||h){if(o!==this._time&&d&&(c+=this._time-o,i+=this._time-o),u=c,v=this._start,w=this._ts,y=!w,h&&(d||(o=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(S=this._yoyo,p=d+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,r,s);if(u=Y(c%p),c===l?(m=this._repeat,u=d):(b=Y(c/p),m=~~b,m&&m===b&&(u=d,m--),u>d&&(u=d)),b=De(this._tTime,p),!o&&this._tTime&&b!==m&&this._tTime-b*p-this._dur<=0&&(b=m),S&&m&1&&(u=d-u,C=1),m!==b&&!this._lock){var A=S&&b&1,T=A===(S&&m&1);if(m<b&&(A=!A),o=A?0:c%d?d:c,this._lock=1,this.render(o||(C?0:Y(m*p)),r,!d)._lock=0,this._tTime=c,!r&&this.parent&&At(this,"onRepeat"),this.vars.repeatRefresh&&!C&&(this.invalidate()._lock=1,b=m),o&&o!==this._time||y!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(d=this._dur,l=this._tDur,T&&(this._lock=2,o=A?d:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!C&&this.invalidate()),this._lock=0,!this._ts&&!y)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(_=tc(this,Y(o),Y(u)),_&&(c-=u-(u=_._start))),this._tTime=c,this._time=u,this._act=!!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,o=0),!o&&c&&d&&!r&&!b&&(At(this,"onStart"),this._tTime!==c))return this;if(u>=o&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||u>=f._start)&&f._ts&&_!==f){if(f.parent!==this)return this.render(i,r,s);if(f.render(f._ts>0?(u-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(u-f._start)*f._ts,r,s),u!==this._time||!this._ts&&!y){_=0,g&&(c+=this._zTime=-B);break}}f=g}else{f=this._last;for(var x=i<0?i:u;f;){if(g=f._prev,(f._act||x<=f._end)&&f._ts&&_!==f){if(f.parent!==this)return this.render(i,r,s);if(f.render(f._ts>0?(x-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(x-f._start)*f._ts,r,s||rt&&$a(f)),u!==this._time||!this._ts&&!y){_=0,g&&(c+=this._zTime=x?-B:B);break}}f=g}}if(_&&!r&&(this.pause(),_.render(u>=o?0:-B)._zTime=u>=o?1:-1,this._ts))return this._start=v,hi(this),this.render(i,r,s);this._onUpdate&&!r&&At(this,"onUpdate",!0),(c===l&&this._tTime>=this.totalDuration()||!c&&o)&&(v===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((i||!d)&&(c===l&&this._ts>0||!c&&this._ts<0)&&te(this,1),!r&&!(i<0&&!o)&&(c||o||!l)&&(At(this,c===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var s=this;if(Vt(r)||(r=Pt(this,r,i)),!(i instanceof fn)){if(ut(i))return i.forEach(function(o){return s.add(o,r)}),this;if(at(i))return this.addLabel(i,r);if(Z(i))i=tt.delayedCall(0,i);else return this}return this!==i?zt(this,i,r):this},t.getChildren=function(i,r,s,o){i===void 0&&(i=!0),r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=-Lt);for(var l=[],d=this._first;d;)d._start>=o&&(d instanceof tt?r&&l.push(d):(s&&l.push(d),i&&l.push.apply(l,d.getChildren(!0,r,s)))),d=d._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),s=r.length;s--;)if(r[s].vars.id===i)return r[s]},t.remove=function(i){return at(i)?this.removeLabel(i):Z(i)?this.killTweensOf(i):(i.parent===this&&ui(this,i),i===this._recent&&(this._recent=this._last),ue(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Y(wt.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),a.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=Pt(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,s){var o=tt.delayedCall(0,r||hn,s);return o.data="isPause",this._hasPause=1,zt(this,o,Pt(this,i))},t.removePause=function(i){var r=this._first;for(i=Pt(this,i);r;)r._start===i&&r.data==="isPause"&&te(r),r=r._next},t.killTweensOf=function(i,r,s){for(var o=this.getTweensOf(i,s),l=o.length;l--;)Zt!==o[l]&&o[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var s=[],o=Ot(i),l=this._first,d=Vt(r),c;l;)l instanceof tt?Yd(l._targets,o)&&(d?(!Zt||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&s.push(l):(c=l.getTweensOf(o,r)).length&&s.push.apply(s,c),l=l._next;return s},t.tweenTo=function(i,r){r=r||{};var s=this,o=Pt(s,i),l=r,d=l.startAt,c=l.onStart,h=l.onStartParams,u=l.immediateRender,f,g=tt.to(s,kt({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(d&&"time"in d?d.time:s._time))/s.timeScale())||B,onStart:function(){if(s.pause(),!f){var p=r.duration||Math.abs((o-(d&&"time"in d?d.time:s._time))/s.timeScale());g._dur!==p&&Re(g,p,0,1).render(g._time,!0,!0),f=1}c&&c.apply(g,h||[])}},r));return u?g.render(0):g},t.tweenFromTo=function(i,r,s){return this.tweenTo(r,kt({startAt:{time:Pt(this,i)}},s))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Es(this,Pt(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Es(this,Pt(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+B)},t.shiftChildren=function(i,r,s){s===void 0&&(s=0);var o=this._first,l=this.labels,d;for(i=Y(i);o;)o._start>=s&&(o._start+=i,o._end+=i),o=o._next;if(r)for(d in l)l[d]>=s&&(l[d]+=i);return ue(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return a.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,s;r;)s=r._next,this.remove(r),r=s;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ue(this)},t.totalDuration=function(i){var r=0,s=this,o=s._last,l=Lt,d,c,h;if(arguments.length)return s.timeScale((s._repeat<0?s.duration():s.totalDuration())/(s.reversed()?-i:i));if(s._dirty){for(h=s.parent;o;)d=o._prev,o._dirty&&o.totalDuration(),c=o._start,c>l&&s._sort&&o._ts&&!s._lock?(s._lock=1,zt(s,o,c-o._delay,1)._lock=0):l=c,c<0&&o._ts&&(r-=c,(!h&&!s._dp||h&&h.smoothChildTiming)&&(s._start+=Y(c/s._ts),s._time-=c,s._tTime-=c),s.shiftChildren(-c,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=d;Re(s,s===K&&s._time>r?s._time:r,1,1),s._dirty=0}return s._tDur},e.updateRoot=function(i){if(K._ts&&(zs(K,oi(i,K)),Ws=wt.frame),wt.frame>=Cs){Cs+=vt.autoSleep||120;var r=K._first;if((!r||!r._ts)&&vt.autoSleep&&wt._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||wt.sleep()}}},e})(fn);kt(ct.prototype,{_lock:0,_hasPause:0,_forcing:0});var yc=function(e,t,n,i,r,s,o){var l=new gt(this._pt,e,t,0,1,Ka,null,r),d=0,c=0,h,u,f,g,m,p,y,_;for(l.b=n,l.e=i,n+="",i+="",(y=~i.indexOf("random("))&&(i=Fe(i)),s&&(_=[n,i],s(_,e,t),n=_[0],i=_[1]),u=n.match(pa)||[];h=pa.exec(i);)g=h[0],m=i.substring(d,h.index),f?f=(f+1)%5:m.substr(-5)==="rgba("&&(f=1),g!==u[c++]&&(p=parseFloat(u[c-1])||0,l._pt={_next:l._pt,p:m||c===1?m:",",s:p,c:g.charAt(1)==="="?pe(p,g)-p:parseFloat(g)-p,m:f&&f<4?Math.round:0},d=pa.lastIndex);return l.c=d<i.length?i.substring(d,i.length):"",l.fp=o,(Ha.test(i)||y)&&(l.e=0),this._pt=l,l},Ba=function(e,t,n,i,r,s,o,l,d,c){Z(i)&&(i=i(r||0,e,s));var h=e[t],u=n!=="get"?n:Z(h)?d?e[t.indexOf("set")||!Z(e["get"+t.substr(3)])?t:"get"+t.substr(3)](d):e[t]():h,f=Z(h)?d?xc:ro:Ya,g;if(at(i)&&(~i.indexOf("random(")&&(i=Fe(i)),i.charAt(1)==="="&&(g=pe(u,i)+(st(u)||0),(g||g===0)&&(i=g))),!c||u!==i||Pa)return!isNaN(u*i)&&i!==""?(g=new gt(this._pt,e,t,+u||0,i-(u||0),typeof h=="boolean"?Cc:so,0,f),d&&(g.fp=d),o&&g.modifier(o,this,e),this._pt=g):(!h&&!(t in e)&&ci(t,i),yc.call(this,e,t,u,i,f,l||vt.stringFilter,d))},wc=function(e,t,n,i,r){if(Z(e)&&(e=dn(e,r,t,n,i)),!Nt(e)||e.style&&e.nodeType||ut(e)||Ds(e))return at(e)?dn(e,r,t,n,i):e;var s={},o;for(o in e)s[o]=dn(e[o],r,t,n,i);return s},Ua=function(e,t,n,i,r,s){var o,l,d,c;if(yt[e]&&(o=new yt[e]).init(r,o.rawVars?t[e]:wc(t[e],i,r,s,n),n,i,s)!==!1&&(n._pt=l=new gt(n._pt,r,e,0,1,o.render,o,0,o.priority),n!==Le))for(d=n._ptLookup[n._targets.indexOf(r)],c=o._props.length;c--;)d[o._props[c]]=l;return o},Zt,Pa,Va=function a(e,t,n){var i=e.vars,r=i.ease,s=i.startAt,o=i.immediateRender,l=i.lazy,d=i.onUpdate,c=i.runBackwards,h=i.yoyoEase,u=i.keyframes,f=i.autoRevert,g=e._dur,m=e._startAt,p=e._targets,y=e.parent,_=y&&y.data==="nested"?y.vars.targets:p,w=e._overwrite==="auto"&&!Oa,v=e.timeline,b=i.easeReverse||h,S,C,A,T,x,E,L,O,I,$,q,H,W;if(v&&(!u||!r)&&(r="none"),e._ease=he(r,cn.ease),e._rEase=b&&(he(b)||e._ease),e._from=!v&&!!i.runBackwards,e._from&&(e.ratio=1),!v||u&&!i.stagger){if(O=p[0]?Jt(p[0]).harness:0,H=O&&i[O.prop],S=si(i,Wa),m&&(m._zTime<0&&m.progress(1),t<0&&c&&o&&!f?m.render(-1,!0):m.revert(c&&g?ei:Ud),m._lazy=0),s){if(te(e._startAt=tt.set(p,kt({data:"isStart",overwrite:!1,parent:y,immediateRender:!0,lazy:!m&&_t(l),startAt:null,delay:0,onUpdate:d&&function(){return At(e,"onUpdate")},stagger:0},s))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(rt||!o&&!f)&&e._startAt.revert(ei),o&&g&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(c&&g&&!m){if(t&&(o=!1),A=kt({overwrite:!1,data:"isFromStart",lazy:o&&!m&&_t(l),immediateRender:o,stagger:0,parent:y},S),H&&(A[O.prop]=H),te(e._startAt=tt.set(p,A)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(rt?e._startAt.revert(ei):e._startAt.render(-1,!0)),e._zTime=t,!o)a(e._startAt,B,B);else if(!t)return}for(e._pt=e._ptCache=0,l=g&&_t(l)||l&&!g,C=0;C<p.length;C++){if(x=p[C],L=x._gsap||Na(p)[C]._gsap,e._ptLookup[C]=$={},Ca[L.id]&&Qt.length&&ri(),q=_===p?C:_.indexOf(x),O&&(I=new O).init(x,H||S,e,q,_)!==!1&&(e._pt=T=new gt(e._pt,x,I.name,0,1,I.render,I,0,I.priority),I._props.forEach(function(lt){$[lt]=T}),I.priority&&(E=1)),!O||H)for(A in S)yt[A]&&(I=Ua(A,S,e,q,x,_))?I.priority&&(E=1):$[A]=T=Ba.call(e,x,A,"get",S[A],q,_,0,i.stringFilter);e._op&&e._op[C]&&e.kill(x,e._op[C]),w&&e._pt&&(Zt=e,K.killTweensOf(x,$,e.globalTime(t)),W=!e.parent,Zt=0),e._pt&&l&&(Ca[L.id]=1)}E&&Xa(e),e._onInit&&e._onInit(e)}e._onUpdate=d,e._initted=(!e._op||e._pt)&&!W,u&&t<=0&&v.render(Lt,!0,!0)},_c=function(e,t,n,i,r,s,o,l){var d=(e._pt&&e._ptCache||(e._ptCache={}))[t],c,h,u,f;if(!d)for(d=e._ptCache[t]=[],u=e._ptLookup,f=e._targets.length;f--;){if(c=u[f][t],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==t&&c.fp!==t;)c=c._next;if(!c)return Pa=1,e.vars[t]="+=0",Va(e,o),Pa=0,l?un(t+" not eligible for reset. Try splitting into individual properties"):1;d.push(c)}for(f=d.length;f--;)h=d[f],c=h._pt||h,c.s=(i||i===0)&&!r?i:c.s+(i||0)+s*c.c,c.c=n-c.s,h.e&&(h.e=Q(n)+st(h.e)),h.b&&(h.b=c.s+st(h.b))},vc=function(e,t){var n=e[0]?Jt(e[0]).harness:0,i=n&&n.aliases,r,s,o,l;if(!i)return t;r=Oe({},t);for(s in i)if(s in r)for(l=i[s].split(","),o=l.length;o--;)r[l[o]]=r[s];return r},bc=function(e,t,n,i){var r=t.ease||i||"power1.inOut",s,o;if(ut(t))o=n[e]||(n[e]=[]),t.forEach(function(l,d){return o.push({t:d/(t.length-1)*100,v:l,e:r})});else for(s in t)o=n[s]||(n[s]=[]),s==="ease"||o.push({t:parseFloat(e),v:t[s],e:r})},dn=function(e,t,n,i,r){return Z(e)?e.call(t,n,i,r):at(e)&&~e.indexOf("random(")?Fe(e):e},io=za+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",ao={};pt(io+",id,stagger,delay,duration,paused,scrollTrigger",function(a){return ao[a]=1});var tt=(function(a){Ls(e,a);function e(n,i,r,s){var o;typeof i=="number"&&(r.duration=i,i=r,r=null),o=a.call(this,s?i:on(i))||this;var l=o.vars,d=l.duration,c=l.delay,h=l.immediateRender,u=l.stagger,f=l.overwrite,g=l.keyframes,m=l.defaults,p=l.scrollTrigger,y=i.parent||K,_=(ut(n)||Ds(n)?Vt(n[0]):"length"in i)?[n]:Ot(n),w,v,b,S,C,A,T,x;if(o._targets=_.length?Na(_):un("GSAP target "+n+" not found. https://gsap.com",!vt.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,g||u||ti(d)||ti(c)){i=o.vars;var E=i.easeReverse||i.yoyoEase;if(w=o.timeline=new ct({data:"nested",defaults:m||{},targets:y&&y.data==="nested"?y.vars.targets:_}),w.kill(),w.parent=w._dp=Bt(o),w._start=0,u||ti(d)||ti(c)){if(S=_.length,T=u&&Ys(u),Nt(u))for(C in u)~io.indexOf(C)&&(x||(x={}),x[C]=u[C]);for(v=0;v<S;v++)b=si(i,ao),b.stagger=0,E&&(b.easeReverse=E),x&&Oe(b,x),A=_[v],b.duration=+dn(d,Bt(o),v,A,_),b.delay=(+dn(c,Bt(o),v,A,_)||0)-o._delay,!u&&S===1&&b.delay&&(o._delay=c=b.delay,o._start+=c,b.delay=0),w.to(A,b,T?T(v,A,_):0),w._ease=R.none;w.duration()?d=c=0:o.timeline=0}else if(g){on(kt(w.vars.defaults,{ease:"none"})),w._ease=he(g.ease||i.ease||"none");var L=0,O,I,$;if(ut(g))g.forEach(function(q){return w.to(_,q,">")}),w.duration();else{b={};for(C in g)C==="ease"||C==="easeEach"||bc(C,g[C],b,g.easeEach);for(C in b)for(O=b[C].sort(function(q,H){return q.t-H.t}),L=0,v=0;v<O.length;v++)I=O[v],$={ease:I.e,duration:(I.t-(v?O[v-1].t:0))/100*d},$[C]=I.v,w.to(_,$,L),L+=$.duration;w.duration()<d&&w.to({},{duration:d-w.duration()})}}d||o.duration(d=w.duration())}else o.timeline=0;return f===!0&&!Oa&&(Zt=Bt(o),K.killTweensOf(_),Zt=0),zt(y,Bt(o),r),i.reversed&&o.reverse(),i.paused&&o.paused(!0),(h||!d&&!g&&o._start===Y(y._time)&&_t(h)&&Zd(Bt(o))&&y.data!=="nested")&&(o._tTime=-B,o.render(Math.max(0,-c)||0)),p&&Gs(Bt(o),p),o}var t=e.prototype;return t.render=function(i,r,s){var o=this._time,l=this._tDur,d=this._dur,c=i<0,h=i>l-B&&!c?l:i<B?0:i,u,f,g,m,p,y,_,w;if(!d)Jd(this,i,r,s);else if(h!==this._tTime||!i||s||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(u=h,w=this.timeline,this._repeat){if(m=d+this._rDelay,this._repeat<-1&&c)return this.totalTime(m*100+i,r,s);if(u=Y(h%m),h===l?(g=this._repeat,u=d):(p=Y(h/m),g=~~p,g&&g===p?(u=d,g--):u>d&&(u=d)),y=this._yoyo&&g&1,y&&(u=d-u),p=De(this._tTime,m),u===o&&!s&&this._initted&&g===p)return this._tTime=h,this;g!==p&&this.vars.repeatRefresh&&!y&&!this._lock&&u!==m&&this._initted&&(this._lock=s=1,this.render(Y(m*g),!0).invalidate()._lock=0)}if(!this._initted){if(Bs(this,c?i:u,s,r,h))return this._tTime=0,this;if(o!==this._time&&!(s&&this.vars.repeatRefresh&&g!==p))return this;if(d!==this._dur)return this.render(i,r,s)}if(this._rEase){var v=u<o;if(v!==this._inv){var b=v?o:d-o;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=b?(v?-1:1)/b:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=_=this._invRatio+this._invScale*this._invEase((u-this._invTime)*this._invRecip)}else this.ratio=_=this._ease(u/d);if(this._from&&(this.ratio=_=1-_),this._tTime=h,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&h&&!r&&!p&&(At(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(_,f.d),f=f._next;w&&w.render(i<0?i:w._dur*w._ease(u/this._dur),r,s)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(c&&Aa(this,i,r,s),At(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!r&&this.parent&&At(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(c&&!this._onUpdate&&Aa(this,i,!0,!0),(i||!d)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&te(this,1),!r&&!(c&&!o)&&(h||o||y)&&(At(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),a.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,s,o,l){mn||wt.wake(),this._ts||this.play();var d=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||Va(this,d),c=this._ease(d/this._dur),_c(this,i,r,s,o,c,d,l)?this.resetTo(i,r,s,o,1):(mi(this,0),this.parent||$s(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?rn(this):this.scrollTrigger&&this.scrollTrigger.kill(!!rt),this;if(this.timeline){var s=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Zt&&Zt.vars.overwrite!==!0)._first||rn(this),this.parent&&s!==this.timeline.totalDuration()&&Re(this,this._dur*this.timeline._tDur/s,0,1),this}var o=this._targets,l=i?Ot(i):o,d=this._ptLookup,c=this._pt,h,u,f,g,m,p,y;if((!r||r==="all")&&jd(o,l))return r==="all"&&(this._pt=0),rn(this);for(h=this._op=this._op||[],r!=="all"&&(at(r)&&(m={},pt(r,function(_){return m[_]=1}),r=m),r=vc(o,r)),y=o.length;y--;)if(~l.indexOf(o[y])){u=d[y],r==="all"?(h[y]=r,g=u,f={}):(f=h[y]=h[y]||{},g=r);for(m in g)p=u&&u[m],p&&((!("kill"in p.d)||p.d.kill(m)===!0)&&ui(this,p,"_pt"),delete u[m]),f!=="all"&&(f[m]=1)}return this._initted&&!this._pt&&c&&rn(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return ln(1,arguments)},e.delayedCall=function(i,r,s,o){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:s,onReverseCompleteParams:s,callbackScope:o})},e.fromTo=function(i,r,s){return ln(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,s){return K.killTweensOf(i,r,s)},e})(fn);kt(tt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});pt("staggerTo,staggerFrom,staggerFromTo",function(a){tt[a]=function(){var e=new ct,t=ka.call(arguments,0);return t.splice(a==="staggerFromTo"?5:4,0,0),e[a].apply(e,t)}});var Ya=function(e,t,n){return e[t]=n},ro=function(e,t,n){return e[t](n)},xc=function(e,t,n,i){return e[t](i.fp,n)},Sc=function(e,t,n){return e.setAttribute(t,n)},fi=function(e,t){return Z(e[t])?ro:di(e[t])&&e.setAttribute?Sc:Ya},so=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},Cc=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Ka=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},ja=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Ac=function(e,t,n,i){for(var r=this._pt,s;r;)s=r._next,r.p===i&&r.modifier(e,t,n),r=s},Tc=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?ui(this,t,"_pt"):t.dep||(n=1),t=i;return!n},kc=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Xa=function(e){for(var t=e._pt,n,i,r,s;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:s)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:s=t,t=n}e._pt=r},gt=(function(){function a(t,n,i,r,s,o,l,d,c){this.t=n,this.s=r,this.c=s,this.p=i,this.r=o||so,this.d=l||this,this.set=d||Ya,this.pr=c||0,this._next=t,t&&(t._prev=this)}var e=a.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=kc,this.m=n,this.mt=r,this.tween=i},a})();pt(za+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(a){return Wa[a]=1});Tt.TweenMax=Tt.TweenLite=tt;Tt.TimelineLite=Tt.TimelineMax=ct;K=new ct({sortChildren:!1,defaults:cn,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});vt.stringFilter=qa;var me=[],ii={},Ec=[],Ps=0,Mc=0,va=function(e){return(ii[e]||Ec).map(function(t){return t()})},La=function(){var e=Date.now(),t=[];e-Ps>2&&(va("matchMediaInit"),me.forEach(function(n){var i=n.queries,r=n.conditions,s,o,l,d;for(o in i)s=Wt.matchMedia(i[o]).matches,s&&(l=1),s!==r[o]&&(r[o]=s,d=1);d&&(n.revert(),l&&t.push(n))}),va("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Ps=e,va("matchMedia"))},oo=(function(){function a(t,n){this.selector=n&&Ea(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Mc++,t&&this.add(t)}var e=a.prototype;return e.add=function(n,i,r){Z(n)&&(r=i,i=n,n=Z);var s=this,o=function(){var d=V,c=s.selector,h;return d&&d!==s&&d.data.push(s),r&&(s.selector=Ea(r)),V=s,h=i.apply(s,arguments),Z(h)&&s._r.push(h),V=d,s.selector=c,s.isReverted=!1,h};return s.last=o,n===Z?o(s,function(l){return s.add(null,l)}):n?s[n]=o:o},e.ignore=function(n){var i=V;V=null,n(this),V=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof a?n.push.apply(n,i.getTweens()):i instanceof tt&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var o=r.getTweens(),l=r.data.length,d;l--;)d=r.data[l],d.data==="isFlip"&&(d.revert(),d.getChildren(!0,!0,!1).forEach(function(c){return o.splice(o.indexOf(c),1)}));for(o.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,h){return h.g-c.g||-1/0}).forEach(function(c){return c.t.revert(n)}),l=r.data.length;l--;)d=r.data[l],d instanceof ct?d.data!=="nested"&&(d.scrollTrigger&&d.scrollTrigger.revert(),d.kill()):!(d instanceof tt)&&d.revert&&d.revert(n);r._r.forEach(function(c){return c(n,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),i)for(var s=me.length;s--;)me[s].id===this.id&&me.splice(s,1)},e.revert=function(n){this.kill(n||{})},a})(),Pc=(function(){function a(t){this.contexts=[],this.scope=t,V&&V.data.push(this)}var e=a.prototype;return e.add=function(n,i,r){Nt(n)||(n={matches:n});var s=new oo(0,r||this.scope),o=s.conditions={},l,d,c;V&&!s.selector&&(s.selector=V.selector),this.contexts.push(s),i=s.add("onMatch",i),s.queries=n;for(d in n)d==="all"?c=1:(l=Wt.matchMedia(n[d]),l&&(me.indexOf(s)<0&&me.push(s),(o[d]=l.matches)&&(c=1),l.addListener?l.addListener(La):l.addEventListener("change",La)));return c&&i(s,function(h){return s.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},a})(),li={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return Js(i)})},timeline:function(e){return new ct(e)},getTweensOf:function(e,t){return K.getTweensOf(e,t)},getProperty:function(e,t,n,i){at(e)&&(e=Ot(e)[0]);var r=Jt(e||{}).get,s=n?Is:Ns;return n==="native"&&(n=""),e&&(t?s((yt[t]&&yt[t].get||r)(e,t,n,i)):function(o,l,d){return s((yt[o]&&yt[o].get||r)(e,o,l,d))})},quickSetter:function(e,t,n){if(e=Ot(e),e.length>1){var i=e.map(function(c){return ht.quickSetter(c,t,n)}),r=i.length;return function(c){for(var h=r;h--;)i[h](c)}}e=e[0]||{};var s=yt[t],o=Jt(e),l=o.harness&&(o.harness.aliases||{})[t]||t,d=s?function(c){var h=new s;Le._pt=0,h.init(e,n?c+n:c,Le,0,[e]),h.render(1,h),Le._pt&&ja(1,Le)}:o.set(e,l);return s?d:function(c){return d(e,l,n?c+n:c,o,1)}},quickTo:function(e,t,n){var i,r=ht.to(e,kt((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),s=function(l,d,c){return r.resetTo(t,l,d,c)};return s.tween=r,s},isTweening:function(e){return K.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=he(e.ease,cn.ease)),As(cn,e||{})},config:function(e){return As(vt,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,s=e.extendTimeline;(i||"").split(",").forEach(function(o){return o&&!yt[o]&&!Tt[o]&&un(t+" effect requires "+o+" plugin.")}),ga[t]=function(o,l,d){return n(Ot(o),kt(l||{},r),d)},s&&(ct.prototype[t]=function(o,l,d){return this.add(ga[t](o,Nt(l)?l:(d=l)&&{},this),d)})},registerEase:function(e,t){R[e]=he(t)},parseEase:function(e,t){return arguments.length?he(e,t):R},getById:function(e){return K.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ct(e),i,r;for(n.smoothChildTiming=_t(e.smoothChildTiming),K.remove(n),n._dp=0,n._time=n._tTime=K._time,i=K._first;i;)r=i._next,(t||!(!i._dur&&i instanceof tt&&i.vars.onComplete===i._targets[0]))&&zt(n,i,i._start-i._delay),i=r;return zt(K,n,0),n},context:function(e,t){return e?new oo(e,t):V},matchMedia:function(e){return new Pc(e)},matchMediaRefresh:function(){return me.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||La()},addEventListener:function(e,t){var n=ii[e]||(ii[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=ii[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:oc,wrapYoyo:lc,distribute:Ys,random:js,snap:Ks,normalize:sc,getUnit:st,clamp:nc,splitColor:to,toArray:Ot,selector:Ea,mapRange:Zs,pipe:ac,unitize:rc,interpolate:dc,shuffle:Vs},install:Hs,effects:ga,ticker:wt,updateRoot:ct.updateRoot,plugins:yt,globalTimeline:K,core:{PropTween:gt,globals:Fs,Tween:tt,Timeline:ct,Animation:fn,getCache:Jt,_removeLinkedListItem:ui,reverting:function(){return rt},context:function(e){return e&&V&&(V.data.push(e),e._ctx=V),V},suppressOverwrites:function(e){return Oa=e}}};pt("to,from,fromTo,delayedCall,set,killTweensOf",function(a){return li[a]=tt[a]});wt.add(ct.updateRoot);Le=li.to({},{duration:0});var Lc=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},Oc=function(e,t){var n=e._targets,i,r,s;for(i in t)for(r=n.length;r--;)s=e._ptLookup[r][i],s&&(s=s.d)&&(s._pt&&(s=Lc(s,i)),s&&s.modifier&&s.modifier(t[i],e,n[r],i))},ba=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,s){s._onInit=function(o){var l,d;if(at(r)&&(l={},pt(r,function(c){return l[c]=1}),r=l),t){l={};for(d in r)l[d]=t(r[d]);r=l}Oc(o,r)}}}},ht=li.registerPlugin({name:"attr",init:function(e,t,n,i,r){var s,o,l;this.tween=n;for(s in t)l=e.getAttribute(s)||"",o=this.add(e,"setAttribute",(l||0)+"",t[s],i,r,0,0,s),o.op=s,o.b=l,this._props.push(s)},render:function(e,t){for(var n=t._pt;n;)rt?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},ba("roundProps",Ma),ba("modifiers"),ba("snap",Ks))||li;tt.version=ct.version=ht.version="3.15.0";Rs=1;Da()&&He();var Dc=R.Power0,Rc=R.Power1,Hc=R.Power2,Fc=R.Power3,Wc=R.Power4,zc=R.Linear,Nc=R.Quad,Ic=R.Cubic,$c=R.Quart,qc=R.Quint,Gc=R.Strong,Bc=R.Elastic,Uc=R.Back,Vc=R.SteppedEase,Yc=R.Bounce,Kc=R.Sine,jc=R.Expo,Xc=R.Circ;var lo,ne,ze,nr,ve,Zc,co,ir,Qc=function(){return typeof window<"u"},Kt={},_e=180/Math.PI,Ne=Math.PI/180,We=Math.atan2,uo=1e8,ar=/([A-Z])/g,Jc=/(left|right|width|margin|padding|x)/i,tu=/[\s,\(]\S/,It={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Qa=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},eu=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},nu=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},iu=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},au=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},_o=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},vo=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},ru=function(e,t,n){return e.style[t]=n},su=function(e,t,n){return e.style.setProperty(t,n)},ou=function(e,t,n){return e._gsap[t]=n},lu=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},du=function(e,t,n,i,r){var s=e._gsap;s.scaleX=s.scaleY=n,s.renderTransform(r,s)},cu=function(e,t,n,i,r){var s=e._gsap;s[t]=n,s.renderTransform(r,s)},j="transform",bt=j+"Origin",uu=function a(e,t){var n=this,i=this.target,r=i.style,s=i._gsap;if(e in Kt&&r){if(this.tfm=this.tfm||{},e!=="transform")e=It[e]||e,~e.indexOf(",")?e.split(",").forEach(function(o){return n.tfm[o]=Yt(i,o)}):this.tfm[e]=s.x?s[e]:Yt(i,e),e===bt&&(this.tfm.zOrigin=s.zOrigin);else return It.transform.split(",").forEach(function(o){return a.call(n,o,t)});if(this.props.indexOf(j)>=0)return;s.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(bt,t,"")),e=j}(r||t)&&this.props.push(e,t,r[e])},bo=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},hu=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,s;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(ar,"-$1").toLowerCase());if(this.tfm){for(s in this.tfm)i[s]=this.tfm[s];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=ir(),(!r||!r.isStart)&&!n[j]&&(bo(n),i.zOrigin&&n[bt]&&(n[bt]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},xo=function(e,t){var n={target:e,props:[],revert:hu,save:uu};return e._gsap||ht.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},So,Ja=function(e,t){var n=ne.createElementNS?ne.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ne.createElement(e);return n&&n.style?n:ne.createElement(e)},Et=function a(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(ar,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&a(e,Ie(t)||t,1)||""},ho="O,Moz,ms,Ms,Webkit".split(","),Ie=function(e,t,n){var i=t||ve,r=i.style,s=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);s--&&!(ho[s]+e in r););return s<0?null:(s===3?"ms":s>=0?ho[s]:"")+e},tr=function(){Qc()&&window.document&&(lo=window,ne=lo.document,ze=ne.documentElement,ve=Ja("div")||{style:{}},Zc=Ja("div"),j=Ie(j),bt=j+"Origin",ve.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",So=!!Ie("perspective"),ir=ht.core.reverting,nr=1)},mo=function(e){var t=e.ownerSVGElement,n=Ja("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),ze.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),ze.removeChild(n),r},fo=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Co=function(e){var t,n;try{t=e.getBBox()}catch{t=mo(e),n=1}return t&&(t.width||t.height)||n||(t=mo(e)),t&&!t.width&&!t.x&&!t.y?{x:+fo(e,["x","cx","x1"])||0,y:+fo(e,["y","cy","y1"])||0,width:0,height:0}:t},Ao=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Co(e))},ae=function(e,t){if(t){var n=e.style,i;t in Kt&&t!==bt&&(t=j),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(ar,"-$1").toLowerCase())):n.removeAttribute(t)}},ie=function(e,t,n,i,r,s){var o=new gt(e._pt,t,n,0,1,s?vo:_o);return e._pt=o,o.b=i,o.e=r,e._props.push(n),o},po={deg:1,rad:1,turn:1},mu={grid:1,flex:1},re=function a(e,t,n,i){var r=parseFloat(n)||0,s=(n+"").trim().substr((r+"").length)||"px",o=ve.style,l=Jc.test(t),d=e.tagName.toLowerCase()==="svg",c=(d?"client":"offset")+(l?"Width":"Height"),h=100,u=i==="px",f=i==="%",g,m,p,y;if(i===s||!r||po[i]||po[s])return r;if(s!=="px"&&!u&&(r=a(e,t,n,"px")),y=e.getCTM&&Ao(e),(f||s==="%")&&(Kt[t]||~t.indexOf("adius")))return g=y?e.getBBox()[l?"width":"height"]:e[c],Q(f?r/g*h:r/100*g);if(o[l?"width":"height"]=h+(u?s:i),m=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!d?e:e.parentNode,y&&(m=(e.ownerSVGElement||{}).parentNode),(!m||m===ne||!m.appendChild)&&(m=ne.body),p=m._gsap,p&&f&&p.width&&l&&p.time===wt.time&&!p.uncache)return Q(r/p.width*h);if(f&&(t==="height"||t==="width")){var _=e.style[t];e.style[t]=h+i,g=e[c],_?e.style[t]=_:ae(e,t)}else(f||s==="%")&&!mu[Et(m,"display")]&&(o.position=Et(e,"position")),m===e&&(o.position="static"),m.appendChild(ve),g=ve[c],m.removeChild(ve),o.position="absolute";return l&&f&&(p=Jt(m),p.time=wt.time,p.width=m[c]),Q(u?g*r/h:g&&r?h/g*r:0)},Yt=function(e,t,n,i){var r;return nr||tr(),t in It&&t!=="transform"&&(t=It[t],~t.indexOf(",")&&(t=t.split(",")[0])),Kt[t]&&t!=="transform"?(r=wn(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:gi(Et(e,bt))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=pi[t]&&pi[t](e,t,n)||Et(e,t)||Ia(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?re(e,t,r,n)+n:r},fu=function(e,t,n,i){if(!n||n==="none"){var r=Ie(t,e,1),s=r&&Et(e,r,1);s&&s!==n?(t=r,n=s):t==="borderColor"&&(n=Et(e,"borderTopColor"))}var o=new gt(this._pt,e.style,t,0,1,Ka),l=0,d=0,c,h,u,f,g,m,p,y,_,w,v,b;if(o.b=n,o.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Et(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(m=e.style[t],e.style[t]=i,i=Et(e,t)||i,m?e.style[t]=m:ae(e,t)),c=[n,i],qa(c),n=c[0],i=c[1],u=n.match(fe)||[],b=i.match(fe)||[],b.length){for(;h=fe.exec(i);)p=h[0],_=i.substring(l,h.index),g?g=(g+1)%5:(_.substr(-5)==="rgba("||_.substr(-5)==="hsla(")&&(g=1),p!==(m=u[d++]||"")&&(f=parseFloat(m)||0,v=m.substr((f+"").length),p.charAt(1)==="="&&(p=pe(f,p)+v),y=parseFloat(p),w=p.substr((y+"").length),l=fe.lastIndex-w.length,w||(w=w||vt.units[t]||v,l===i.length&&(i+=w,o.e+=w)),v!==w&&(f=re(e,t,m,w)||0),o._pt={_next:o._pt,p:_||d===1?_:",",s:f,c:y-f,m:g&&g<4||t==="zIndex"?Math.round:0});o.c=l<i.length?i.substring(l,i.length):""}else o.r=t==="display"&&i==="none"?vo:_o;return Ha.test(i)&&(o.e=0),this._pt=o,o},go={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},pu=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=go[n]||n,t[1]=go[i]||i,t.join(" ")},gu=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,s=n._gsap,o,l,d;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),d=r.length;--d>-1;)o=r[d],Kt[o]&&(l=1,o=o==="transformOrigin"?bt:j),ae(n,o);l&&(ae(n,j),s&&(s.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",wn(n,1),s.uncache=1,bo(i)))}},pi={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var s=e._pt=new gt(e._pt,t,n,0,0,gu);return s.u=i,s.pr=-10,s.tween=r,e._props.push(n),1}}},yn=[1,0,0,1,0,0],To={},ko=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},yo=function(e){var t=Et(e,j);return ko(t)?yn:t.substr(7).match(Ra).map(Q)},rr=function(e,t){var n=e._gsap||Jt(e),i=e.style,r=yo(e),s,o,l,d;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?yn:r):(r===yn&&!e.offsetParent&&e!==ze&&!n.svg&&(l=i.display,i.display="block",s=e.parentNode,(!s||!e.offsetParent&&!e.getBoundingClientRect().width)&&(d=1,o=e.nextElementSibling,ze.appendChild(e)),r=yo(e),l?i.display=l:ae(e,"display"),d&&(o?s.insertBefore(e,o):s?s.appendChild(e):ze.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},er=function(e,t,n,i,r,s){var o=e._gsap,l=r||rr(e,!0),d=o.xOrigin||0,c=o.yOrigin||0,h=o.xOffset||0,u=o.yOffset||0,f=l[0],g=l[1],m=l[2],p=l[3],y=l[4],_=l[5],w=t.split(" "),v=parseFloat(w[0])||0,b=parseFloat(w[1])||0,S,C,A,T;n?l!==yn&&(C=f*p-g*m)&&(A=v*(p/C)+b*(-m/C)+(m*_-p*y)/C,T=v*(-g/C)+b*(f/C)-(f*_-g*y)/C,v=A,b=T):(S=Co(e),v=S.x+(~w[0].indexOf("%")?v/100*S.width:v),b=S.y+(~(w[1]||w[0]).indexOf("%")?b/100*S.height:b)),i||i!==!1&&o.smooth?(y=v-d,_=b-c,o.xOffset=h+(y*f+_*m)-y,o.yOffset=u+(y*g+_*p)-_):o.xOffset=o.yOffset=0,o.xOrigin=v,o.yOrigin=b,o.smooth=!!i,o.origin=t,o.originIsAbsolute=!!n,e.style[bt]="0px 0px",s&&(ie(s,o,"xOrigin",d,v),ie(s,o,"yOrigin",c,b),ie(s,o,"xOffset",h,o.xOffset),ie(s,o,"yOffset",u,o.yOffset)),e.setAttribute("data-svg-origin",v+" "+b)},wn=function(e,t){var n=e._gsap||new Ga(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,s="px",o="deg",l=getComputedStyle(e),d=Et(e,bt)||"0",c,h,u,f,g,m,p,y,_,w,v,b,S,C,A,T,x,E,L,O,I,$,q,H,W,lt,et,z,P,N,F,dt;return c=h=u=m=p=y=_=w=v=0,f=g=1,n.svg=!!(e.getCTM&&Ao(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[j]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[j]!=="none"?l[j]:"")),i.scale=i.rotate=i.translate="none"),C=rr(e,n.svg),n.svg&&(n.uncache?(W=e.getBBox(),d=n.xOrigin-W.x+"px "+(n.yOrigin-W.y)+"px",H=""):H=!t&&e.getAttribute("data-svg-origin"),er(e,H||d,!!H||n.originIsAbsolute,n.smooth!==!1,C)),b=n.xOrigin||0,S=n.yOrigin||0,C!==yn&&(E=C[0],L=C[1],O=C[2],I=C[3],c=$=C[4],h=q=C[5],C.length===6?(f=Math.sqrt(E*E+L*L),g=Math.sqrt(I*I+O*O),m=E||L?We(L,E)*_e:0,_=O||I?We(O,I)*_e+m:0,_&&(g*=Math.abs(Math.cos(_*Ne))),n.svg&&(c-=b-(b*E+S*O),h-=S-(b*L+S*I))):(dt=C[6],N=C[7],et=C[8],z=C[9],P=C[10],F=C[11],c=C[12],h=C[13],u=C[14],A=We(dt,P),p=A*_e,A&&(T=Math.cos(-A),x=Math.sin(-A),H=$*T+et*x,W=q*T+z*x,lt=dt*T+P*x,et=$*-x+et*T,z=q*-x+z*T,P=dt*-x+P*T,F=N*-x+F*T,$=H,q=W,dt=lt),A=We(-O,P),y=A*_e,A&&(T=Math.cos(-A),x=Math.sin(-A),H=E*T-et*x,W=L*T-z*x,lt=O*T-P*x,F=I*x+F*T,E=H,L=W,O=lt),A=We(L,E),m=A*_e,A&&(T=Math.cos(A),x=Math.sin(A),H=E*T+L*x,W=$*T+q*x,L=L*T-E*x,q=q*T-$*x,E=H,$=W),p&&Math.abs(p)+Math.abs(m)>359.9&&(p=m=0,y=180-y),f=Q(Math.sqrt(E*E+L*L+O*O)),g=Q(Math.sqrt(q*q+dt*dt)),A=We($,q),_=Math.abs(A)>2e-4?A*_e:0,v=F?1/(F<0?-F:F):0),n.svg&&(H=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!ko(Et(e,j)),H&&e.setAttribute("transform",H))),Math.abs(_)>90&&Math.abs(_)<270&&(r?(f*=-1,_+=m<=0?180:-180,m+=m<=0?180:-180):(g*=-1,_+=_<=0?180:-180)),t=t||n.uncache,n.x=c-((n.xPercent=c&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-c)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+s,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+s,n.z=u+s,n.scaleX=Q(f),n.scaleY=Q(g),n.rotation=Q(m)+o,n.rotationX=Q(p)+o,n.rotationY=Q(y)+o,n.skewX=_+o,n.skewY=w+o,n.transformPerspective=v+s,(n.zOrigin=parseFloat(d.split(" ")[2])||!t&&n.zOrigin||0)&&(i[bt]=gi(d)),n.xOffset=n.yOffset=0,n.force3D=vt.force3D,n.renderTransform=n.svg?wu:So?Eo:yu,n.uncache=0,n},gi=function(e){return(e=e.split(" "))[0]+" "+e[1]},Za=function(e,t,n){var i=st(t);return Q(parseFloat(t)+parseFloat(re(e,"x",n+"px",i)))+i},yu=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Eo(e,t)},ye="0deg",gn="0px",we=") ",Eo=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,s=n.x,o=n.y,l=n.z,d=n.rotation,c=n.rotationY,h=n.rotationX,u=n.skewX,f=n.skewY,g=n.scaleX,m=n.scaleY,p=n.transformPerspective,y=n.force3D,_=n.target,w=n.zOrigin,v="",b=y==="auto"&&e&&e!==1||y===!0;if(w&&(h!==ye||c!==ye)){var S=parseFloat(c)*Ne,C=Math.sin(S),A=Math.cos(S),T;S=parseFloat(h)*Ne,T=Math.cos(S),s=Za(_,s,C*T*-w),o=Za(_,o,-Math.sin(S)*-w),l=Za(_,l,A*T*-w+w)}p!==gn&&(v+="perspective("+p+we),(i||r)&&(v+="translate("+i+"%, "+r+"%) "),(b||s!==gn||o!==gn||l!==gn)&&(v+=l!==gn||b?"translate3d("+s+", "+o+", "+l+") ":"translate("+s+", "+o+we),d!==ye&&(v+="rotate("+d+we),c!==ye&&(v+="rotateY("+c+we),h!==ye&&(v+="rotateX("+h+we),(u!==ye||f!==ye)&&(v+="skew("+u+", "+f+we),(g!==1||m!==1)&&(v+="scale("+g+", "+m+we),_.style[j]=v||"translate(0, 0)"},wu=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,s=n.x,o=n.y,l=n.rotation,d=n.skewX,c=n.skewY,h=n.scaleX,u=n.scaleY,f=n.target,g=n.xOrigin,m=n.yOrigin,p=n.xOffset,y=n.yOffset,_=n.forceCSS,w=parseFloat(s),v=parseFloat(o),b,S,C,A,T;l=parseFloat(l),d=parseFloat(d),c=parseFloat(c),c&&(c=parseFloat(c),d+=c,l+=c),l||d?(l*=Ne,d*=Ne,b=Math.cos(l)*h,S=Math.sin(l)*h,C=Math.sin(l-d)*-u,A=Math.cos(l-d)*u,d&&(c*=Ne,T=Math.tan(d-c),T=Math.sqrt(1+T*T),C*=T,A*=T,c&&(T=Math.tan(c),T=Math.sqrt(1+T*T),b*=T,S*=T)),b=Q(b),S=Q(S),C=Q(C),A=Q(A)):(b=h,A=u,S=C=0),(w&&!~(s+"").indexOf("px")||v&&!~(o+"").indexOf("px"))&&(w=re(f,"x",s,"px"),v=re(f,"y",o,"px")),(g||m||p||y)&&(w=Q(w+g-(g*b+m*C)+p),v=Q(v+m-(g*S+m*A)+y)),(i||r)&&(T=f.getBBox(),w=Q(w+i/100*T.width),v=Q(v+r/100*T.height)),T="matrix("+b+","+S+","+C+","+A+","+w+","+v+")",f.setAttribute("transform",T),_&&(f.style[j]=T)},_u=function(e,t,n,i,r){var s=360,o=at(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?_e:1),d=l-i,c=i+d+"deg",h,u;return o&&(h=r.split("_")[1],h==="short"&&(d%=s,d!==d%(s/2)&&(d+=d<0?s:-s)),h==="cw"&&d<0?d=(d+s*uo)%s-~~(d/s)*s:h==="ccw"&&d>0&&(d=(d-s*uo)%s-~~(d/s)*s)),e._pt=u=new gt(e._pt,t,n,i,d,eu),u.e=c,u.u="deg",e._props.push(n),u},wo=function(e,t){for(var n in t)e[n]=t[n];return e},vu=function(e,t,n){var i=wo({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",s=n.style,o,l,d,c,h,u,f,g;i.svg?(d=n.getAttribute("transform"),n.setAttribute("transform",""),s[j]=t,o=wn(n,1),ae(n,j),n.setAttribute("transform",d)):(d=getComputedStyle(n)[j],s[j]=t,o=wn(n,1),s[j]=d);for(l in Kt)d=i[l],c=o[l],d!==c&&r.indexOf(l)<0&&(f=st(d),g=st(c),h=f!==g?re(n,l,d,g):parseFloat(d),u=parseFloat(c),e._pt=new gt(e._pt,o,l,h,u-h,Qa),e._pt.u=g||0,e._props.push(l));wo(o,i)};pt("padding,margin,Width,Radius",function(a,e){var t="Top",n="Right",i="Bottom",r="Left",s=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(o){return e<2?a+o:"border"+o+a});pi[e>1?"border"+a:a]=function(o,l,d,c,h){var u,f;if(arguments.length<4)return u=s.map(function(g){return Yt(o,g,d)}),f=u.join(" "),f.split(u[0]).length===5?u[0]:f;u=(c+"").split(" "),f={},s.forEach(function(g,m){return f[g]=u[m]=u[m]||u[(m-1)/2|0]}),o.init(l,f,h)}});var sr={name:"css",register:tr,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var s=this._props,o=e.style,l=n.vars.startAt,d,c,h,u,f,g,m,p,y,_,w,v,b,S,C,A,T;nr||tr(),this.styles=this.styles||xo(e),A=this.styles.props,this.tween=n;for(m in t)if(m!=="autoRound"&&(c=t[m],!(yt[m]&&Ua(m,t,n,i,e,r)))){if(f=typeof c,g=pi[m],f==="function"&&(c=c.call(n,i,e,r),f=typeof c),f==="string"&&~c.indexOf("random(")&&(c=Fe(c)),g)g(this,e,m,c,n)&&(C=1);else if(m.substr(0,2)==="--")d=(getComputedStyle(e).getPropertyValue(m)+"").trim(),c+="",Ut.lastIndex=0,Ut.test(d)||(p=st(d),y=st(c),y?p!==y&&(d=re(e,m,d,y)+y):p&&(c+=p)),this.add(o,"setProperty",d,c,i,r,0,0,m),s.push(m),A.push(m,0,o[m]);else if(f!=="undefined"){if(l&&m in l?(d=typeof l[m]=="function"?l[m].call(n,i,e,r):l[m],at(d)&&~d.indexOf("random(")&&(d=Fe(d)),st(d+"")||d==="auto"||(d+=vt.units[m]||st(Yt(e,m))||""),(d+"").charAt(1)==="="&&(d=Yt(e,m))):d=Yt(e,m),u=parseFloat(d),_=f==="string"&&c.charAt(1)==="="&&c.substr(0,2),_&&(c=c.substr(2)),h=parseFloat(c),m in It&&(m==="autoAlpha"&&(u===1&&Yt(e,"visibility")==="hidden"&&h&&(u=0),A.push("visibility",0,o.visibility),ie(this,o,"visibility",u?"inherit":"hidden",h?"inherit":"hidden",!h)),m!=="scale"&&m!=="transform"&&(m=It[m],~m.indexOf(",")&&(m=m.split(",")[0]))),w=m in Kt,w){if(this.styles.save(m),T=c,f==="string"&&c.substring(0,6)==="var(--"){if(c=Et(e,c.substring(4,c.indexOf(")"))),c.substring(0,5)==="calc("){var x=e.style.perspective;e.style.perspective=c,c=Et(e,"perspective"),x?e.style.perspective=x:ae(e,"perspective")}h=parseFloat(c)}if(v||(b=e._gsap,b.renderTransform&&!t.parseTransform||wn(e,t.parseTransform),S=t.smoothOrigin!==!1&&b.smooth,v=this._pt=new gt(this._pt,o,j,0,1,b.renderTransform,b,0,-1),v.dep=1),m==="scale")this._pt=new gt(this._pt,b,"scaleY",b.scaleY,(_?pe(b.scaleY,_+h):h)-b.scaleY||0,Qa),this._pt.u=0,s.push("scaleY",m),m+="X";else if(m==="transformOrigin"){A.push(bt,0,o[bt]),c=pu(c),b.svg?er(e,c,0,S,0,this):(y=parseFloat(c.split(" ")[2])||0,y!==b.zOrigin&&ie(this,b,"zOrigin",b.zOrigin,y),ie(this,o,m,gi(d),gi(c)));continue}else if(m==="svgOrigin"){er(e,c,1,S,0,this);continue}else if(m in To){_u(this,b,m,u,_?pe(u,_+c):c);continue}else if(m==="smoothOrigin"){ie(this,b,"smooth",b.smooth,c);continue}else if(m==="force3D"){b[m]=c;continue}else if(m==="transform"){vu(this,c,e);continue}}else m in o||(m=Ie(m)||m);if(w||(h||h===0)&&(u||u===0)&&!tu.test(c)&&m in o)p=(d+"").substr((u+"").length),h||(h=0),y=st(c)||(m in vt.units?vt.units[m]:p),p!==y&&(u=re(e,m,d,y)),this._pt=new gt(this._pt,w?b:o,m,u,(_?pe(u,_+h):h)-u,!w&&(y==="px"||m==="zIndex")&&t.autoRound!==!1?au:Qa),this._pt.u=y||0,w&&T!==c?(this._pt.b=d,this._pt.e=T,this._pt.r=iu):p!==y&&y!=="%"&&(this._pt.b=d,this._pt.r=nu);else if(m in o)fu.call(this,e,m,d,_?_+c:c);else if(m in e)this.add(e,m,d||e[m],_?_+c:c,i,r);else if(m!=="parseTransform"){ci(m,c);continue}w||(m in o?A.push(m,0,o[m]):typeof e[m]=="function"?A.push(m,2,e[m]()):A.push(m,1,d||e[m])),s.push(m)}}C&&Xa(this)},render:function(e,t){if(t.tween._time||!ir())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Yt,aliases:It,getSetter:function(e,t,n){var i=It[t];return i&&i.indexOf(",")<0&&(t=i),t in Kt&&t!==bt&&(e._gsap.x||Yt(e,"x"))?n&&co===n?t==="scale"?lu:ou:(co=n||{})&&(t==="scale"?du:cu):e.style&&!di(e.style[t])?ru:~t.indexOf("-")?su:fi(e,t)},core:{_removeProperty:ae,_getMatrix:rr}};ht.utils.checkPrefix=Ie;ht.core.getStyleSaver=xo;(function(a,e,t,n){var i=pt(a+","+e+","+t,function(r){Kt[r]=1});pt(e,function(r){vt.units[r]="deg",To[r]=1}),It[i[13]]=a+","+e,pt(n,function(r){var s=r.split(":");It[s[1]]=i[s[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");pt("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(a){vt.units[a]="px"});ht.registerPlugin(sr);var or=ht.registerPlugin(sr)||ht,nf=or.core.Tween;var lr={entity:"weather.forecast_home",name:"Weather",outdoor_sensor_entity:"",humidity_sensor_entity:"",pressure_sensor_entity:"",show_attributes:!0,show_location:!0,animate:!0,auto_pause:!1,dev_mode:!1,disable_lightning_shake:!1,color_palette:"default",enable_day_night_cycle:!1,sunrise_hour:6,sunset_hour:20},mt={windSpeed:2,rainCount:1,leafCount:1,snowCount:1,cloudBaseSize:1,cloudCount:3,splashBounce:80},Mo={windSpeed:[.1,15],rainCount:[.1,10],leafCount:[.1,10],snowCount:[.1,10],cloudBaseSize:[.3,2.5],cloudCount:[1,20],splashBounce:[40,120]},Po={DAWN_START:5,DAY_START:7,DUSK_START:19,NIGHT_START:21,UPDATE_INTERVAL:3e5},Lo="1.4.1",Oo={rain:{day:"rgba(222, 234, 255, 0.62)",night:"rgba(180, 198, 230, 0.48)",dawn:"rgba(255, 232, 226, 0.58)",dusk:"rgba(255, 220, 200, 0.55)"},snow:{day:"#FFFFFF",night:"#B8D4F0",dawn:"#E6F3FF",dusk:"#D1E7FF"},lightning:{day:"rgba(236, 242, 255, 0.6)",night:"rgba(170, 200, 255, 0.55)",dawn:"rgba(240, 246, 255, 0.58)",dusk:"rgba(214, 230, 255, 0.56)"},wind:{day:"#8FBC8F",night:"#4A5D4A",dawn:"#A8CCA8",dusk:"#6B8F6B"},clouds:{day:"#FFFFFF",night:"#737B8C",dawn:"#E8F0F8",dusk:"#B0B8C8"},fog:{day:"#E0E8F0",night:"#5A6B7D",dawn:"#D8E4F0",dusk:"#8A9BAD"},sun:{day:"#FFD700",night:"#FFD700",dawn:"#FFF4B8",dusk:"#FFE066"},stars:{day:"#FFFFFF",night:"#FFFFFF",dawn:"#F0F8FF",dusk:"#E8F0FF"}};function jt(){return Date.now()+(typeof window>"u"?0:window.AnimatedWeatherCardDev?.offset??0)}function xt(){return new Date(jt())}function dr(a,e=-1/0,t=1/0){return typeof a=="number"&&!isNaN(a)&&a>=e&&a<=t}function vn(a){return typeof a!="string"?!1:/^#([0-9A-Fa-f]{3}){1,2}$/.test(a)||/^rgba?\(\s*[\d.,%\s/]+\)$/.test(a)?!0:["red","blue","green","yellow","orange","purple","pink","brown","black","white","gray","grey","transparent","aqua","cyan","magenta","fuchsia","lime","maroon","navy","olive","teal","silver","gold","coral","crimson","indigo","ivory","khaki","lavender","linen","orchid","peru","plum","salmon","sienna","tan","thistle","tomato","turquoise","violet","wheat","beige","azure","bisque","chocolate","cornsilk","firebrick","gainsboro","honeydew","lemonchiffon","lightblue","lightcoral","lightcyan","lightgray","lightgrey","lightgreen","lightpink","lightsalmon","lightyellow","mediumblue","mintcream","mistyrose","moccasin","oldlace","orangered","palegoldenrod","palegreen","paleturquoise","palevioletred","papayawhip","peachpuff","powderblue","rosybrown","royalblue","seagreen","seashell","skyblue","slateblue","slategray","slategrey","snow","springgreen","steelblue","yellowgreen","aliceblue","antiquewhite","aquamarine","blanchedalmond","blueviolet","burlywood","cadetblue","chartreuse","cornflowerblue","darkblue","darkcyan","darkgoldenrod","darkgray","darkgrey","darkgreen","darkkhaki","darkmagenta","darkolivegreen","darkorange","darkorchid","darkred","darksalmon","darkseagreen","darkslateblue","darkslategray","darkslategrey","darkturquoise","darkviolet","deeppink","deepskyblue","dimgray","dimgrey","dodgerblue","floralwhite","forestgreen","ghostwhite","goldenrod","greenyellow","hotpink","indianred","lawngreen","lightseagreen","lightskyblue","lightslategray","lightslategrey","lightsteelblue","limegreen","mediumaquamarine","mediumorchid","mediumpurple","mediumseagreen","mediumslateblue","mediumspringgreen","mediumturquoise","mediumvioletred","midnightblue","navajowhite","olivedrab","rebeccapurple","saddlebrown","sandybrown","whitesmoke"].includes(a.toLowerCase())}function M(a){return a==null?"":String(a).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Rt(a,e){return Object.prototype.hasOwnProperty.call(a,e)?a[e]:void 0}function ft(a,e,t=0){if(!isFinite(a))return"--";Math.abs(a)<.5/10**t&&(a=0);let n=e?.locale?.language||e?.language||(typeof navigator<"u"?navigator.language:"en");try{return new Intl.NumberFormat(n,{minimumFractionDigits:t,maximumFractionDigits:t}).format(a)}catch{return a.toFixed(t)}}function bn(a,e,t){if(a?.localize)try{let n=a.localize(e);if(n&&n!==e)return n}catch{}return t}function Ht(a,e){if(!isFinite(a))return 0;switch((e||"km/h").toLowerCase()){case"m/s":return a*3.6;case"mph":return a*1.609344;case"ft/s":return a*1.09728;case"kn":case"kt":case"knots":return a*1.852;case"beaufort":case"bft":return .836*Math.pow(Math.max(0,a),1.5)*3.6;default:return a}}function k(a,e,...t){a&&console.log(`[AWC Dev] ${e}`,...t)}function bu(a){let e=a?.engine_settings;return!e||typeof e!="object"?!1:Object.keys(mt).some(t=>{let n=e[t],[i,r]=Mo[t];return dr(n,i,r)&&Math.abs(n-mt[t])>1e-9})}function yi(a){let e=a?.engine_mode;return e==="auto"||e==="manual"?e:bu(a)?"manual":"auto"}function X(a,e){let t=yi(a)==="manual"?a.engine_settings||{}:{},n=(s,o,l,d)=>dr(s,l,d)?s:o,i=n(t.windSpeed,mt.windSpeed,.1,15),r=i;return dr(e,0,200)&&(r=Math.max(.1,Math.min(15,e/10*i))),{windSpeed:r,rainCount:n(t.rainCount,mt.rainCount,.1,10),leafCount:n(t.leafCount,mt.leafCount,.1,10),snowCount:n(t.snowCount,mt.snowCount,.1,10),cloudBaseSize:n(t.cloudBaseSize,mt.cloudBaseSize,.3,2.5),cloudCount:n(t.cloudCount,mt.cloudCount,1,20),splashBounce:n(t.splashBounce,mt.splashBounce,40,120)}}function cr(a){a.forEach(e=>{e!=null&&clearTimeout(e)}),a.length=0}function Do(a){let e=new Set;return a.querySelectorAll("*").forEach(t=>{window.AnimatedWeatherCardGsap.getTweensOf(t).forEach(n=>{let i=n;for(;i.parent?.parent;)i=i.parent;e.add(i)})}),e}function wi(a){window.AnimatedWeatherCardGsap&&Do(a).forEach(e=>e.pause())}function _i(a){window.AnimatedWeatherCardGsap&&Do(a).forEach(e=>e.resume())}function ur(a){window.AnimatedWeatherCardGsap&&a.querySelectorAll("*").forEach(e=>{window.AnimatedWeatherCardGsap.killTweensOf(e)})}function xn(a,e,t,n,i={}){if(typeof a!="string")return console.warn("Invalid condition type provided, using sunny as fallback"),"sunny";let r=a.toLowerCase();if(r.includes("sleet")&&(r.includes("lightning")||r.includes("thunder")||r.includes("storm")))return"sleety-stormy";if((r.includes("snow")||r.includes("sleet"))&&(r.includes("lightning")||r.includes("thunder")||r.includes("storm")))return"snowy-stormy";if(r.includes("lightning")||r.includes("thunder")||r.includes("storm"))return"stormy";if(r.includes("fog")||r.includes("mist"))return"foggy";if(r.includes("heavy")&&r.includes("rain"))return"pouring";if(r.includes("pouring")||r.includes("downpour"))return"pouring";if((r.includes("snow")||r.includes("sleet"))&&(r.includes("rain")||r.includes("drizzle")))return"snowy-rainy";if(r.includes("light")&&(r.includes("rain")||r.includes("drizzle")))return"light-rain";if(r.includes("rain")||r.includes("drizzle"))return"rainy";if(r.includes("sleet")||r.includes("hail"))return"sleety";if(r.includes("snow"))return"snowy";if(r.includes("wind"))return"windy";if(r.includes("partly")&&r.includes("cloud"))return"partly-cloudy";if(r.includes("cloud")||r.includes("overcast"))return"cloudy";if(r.includes("clear")||r.includes("sunny")){if(!i.clock){if(r.includes("night"))return"clear-night";if(r.includes("sunny"))return"sunny";if(i.night!==void 0)return i.night?"clear-night":"sunny"}let s=xt(),o;if(n)try{let h=new Intl.DateTimeFormat("en-US",{timeZone:n,hour:"numeric",hour12:!1}).formatToParts(s);o=parseInt(h.find(u=>u.type==="hour")?.value||"0",10)}catch{o=s.getHours()}else o=s.getHours();let l=e??6,d=t??20;return(o<l||o>=d)&&r.includes("clear")?"clear-night":"sunny"}return"sunny"}function Sn(a,e,t){if(typeof a!="string"||!a.trim())return console.warn("Invalid animation type provided"),t||_n("rain");if(!e||!e.isEnabled())return t||_n(a);let n=Oo[a];if(!n)return console.warn(`No color scheme found for animation type: ${a}`),t||_n(a);try{let i=e.getCurrentState(),r=e.getTimeAwareColor(n);return vn(r)?r:(console.warn(`Invalid color returned from time manager: ${r}`),t||_n(a))}catch(i){return console.error("Error getting time-aware color:",i),t||_n(a)}}function _n(a){let t={rain:"#4A9EFF",snow:"#FFFFFF",lightning:"#FFFFFF",wind:"#8FBC8F",clouds:"#FFFFFF",fog:"#E0E8F0",sun:"#FFD700",stars:"#FFFFFF"}[a];return t||(console.warn(`Unknown animation type: ${a}, using white as fallback`),"#FFFFFF")}var vi=class vi{constructor(e,t,n){this.animationHandles=[];this.timeouts=[];this.particles=[];this.amounts=null;this.element=e,this.config=t,this.cardConfig=n,this.amounts=t.amounts??null,this.state="created",queueMicrotask(()=>k(this.config.devMode,`Created ${this.animationType} animation`))}async start(){if(this.state==="active"){k(this.config.devMode,`${this.animationType} animation already active`);return}try{this.setState("starting"),k(this.config.devMode,`Starting ${this.animationType} animation with intensity ${this.config.intensity}`),this.ensureLayerVisibility(!0),await this.onStart(),this.setState("active")}catch(e){throw console.error(`Failed to start ${this.animationType} animation:`,e),this.setState("stopped"),e}}async stop(){if(!(this.state==="stopped"||this.state==="destroyed"))try{this.setState("stopping"),k(this.config.devMode,`Stopping ${this.animationType} animation`),await this.onStop(),this.cleanup(),this.ensureLayerVisibility(!1),this.setState("stopped")}catch(e){throw console.error(`Failed to stop ${this.animationType} animation:`,e),e}}async pause(){if(this.state==="active")try{k(this.config.devMode,`Pausing ${this.animationType} animation`),await this.onPause(),this.setState("paused")}catch(e){throw console.error(`Failed to pause ${this.animationType} animation:`,e),e}}async resume(){if(this.state==="paused")try{k(this.config.devMode,`Resuming ${this.animationType} animation`),this.setState("active"),await this.onResume()}catch(e){throw console.error(`Failed to resume ${this.animationType} animation:`,e),this.setState("paused"),e}}setWindSpeed(e){this.realWindSpeed=e,(this.state==="active"||this.state==="paused")&&this.onWindSpeedChange()}setAmounts(e,t=!1){let n=this.amounts;this.amounts=e,(this.state==="active"||this.state==="paused")&&this.onAmountsChange(n,t)}async destroy(){this.state!=="destroyed"&&(await this.stop(),this.setState("destroyed"),k(this.config.devMode,`Destroyed ${this.animationType} animation`))}getState(){return this.state}isActive(){return this.state==="active"}isPaused(){return this.state==="paused"}onWindSpeedChange(){}onAmountsChange(e,t){}setState(e){let t=this.state;this.state=e,k(this.config.devMode,`${this.animationType} state: ${t} \u2192 ${e}`)}ensureLayerVisibility(e){if(this.containerSelector){let n=this.element.querySelector(this.containerSelector);n&&(n.style.display=e?"block":"none",k(this.config.devMode,`Set ${this.animationType} container visibility: ${e}`))}let t=this.element.querySelector(this.layerSelector);t&&!vi.SHARED_LAYERS.includes(this.layerSelector)&&(t.style.opacity=e?"1":"0",k(this.config.devMode,`Set ${this.animationType} layer opacity: ${e?1:0}`))}cleanup(){this.animationHandles.forEach(e=>{e&&clearInterval(e)}),this.animationHandles=[],this.timeouts.forEach(e=>{if(e)if(typeof e=="function"){let t=e();t&&clearTimeout(t)}else clearTimeout(e)}),this.timeouts=[],window.AnimatedWeatherCardGsap&&this.particles.forEach(e=>{window.AnimatedWeatherCardGsap.killTweensOf(e)}),this.particles.forEach(e=>{e.parentNode&&e.parentNode.removeChild(e)}),this.particles=[],k(this.config.devMode,`Cleaned up ${this.animationType} animation resources`)}addAnimationHandle(e){this.animationHandles.push(e)}addTimeout(e){this.timeouts.push(e)}addParticle(e){this.particles.push(e)}removeParticle(e){let t=this.particles.indexOf(e);t>-1&&this.particles.splice(t,1)}};vi.SHARED_LAYERS=[".animated-weather-card",".animation-layer"];var nt=vi;var se=class{constructor(e,t,n,i){this.layer=e;this.create=t;this.cycle=n;this.onRetire=i;this.items=[];this.running=!1;this.paused=!1}start(e){this.running=!0;let t=[];for(let n=0;n<e;n++){let i=this.create(n);this.layer.appendChild(i);let r={el:i};this.items.push(r),t.push(i),this.run(r,!0)}return t}run(e,t){if(this.running){if(e.retiring){this.retire(e);return}e.el.style.visibility="",e.anim=this.cycle(e.el,()=>this.run(e,!1),t),this.paused&&e.anim.pause()}}resize(e,t=1,n=!1){if(!this.running)return[];let i=Math.max(0,Math.round(e)),r=this.items.filter(d=>!d.retiring);if(i<r.length)return r.slice(i).forEach(d=>{d.retiring=!0,n&&(d.el.style.visibility="hidden")}),[];let s=i-r.length;for(let d of this.items){if(s<=0)break;d.retiring&&(d.retiring=!1,d.anim&&(d.el.style.visibility=""),s--)}let o=window.AnimatedWeatherCardGsap,l=[];for(let d=0;d<s;d++){let c=this.create(this.items.length);c.style.visibility="hidden",this.layer.appendChild(c);let h={el:c};this.items.push(h),l.push(c);let u=n?0:t*Math.random();n?this.run(h,!0):o?.delayedCall&&u>0?(h.anim=o.delayedCall(u,()=>this.run(h,!1)),this.paused&&h.anim.pause()):this.run(h,!1)}return l}get live(){return this.items.filter(e=>!e.retiring).length}retire(e){e.anim?.kill(),window.AnimatedWeatherCardGsap?.killTweensOf(e.el),e.el.remove(),this.items=this.items.filter(t=>t!==e),this.onRetire?.(e.el)}pause(){this.paused=!0,this.items.forEach(e=>e.anim?.pause())}resume(){this.paused=!1,this.items.forEach(e=>e.anim?.resume())}stop(){this.running=!1,this.items.forEach(e=>{e.anim?.kill(),window.AnimatedWeatherCardGsap?.killTweensOf(e.el),e.el.remove()}),this.items=[]}get size(){return this.items.length}get elements(){return this.items.map(e=>e.el)}};function $e(a,e){return e&&a.progress(Math.random()),a}var xu=420*230;function be(a,e){return Math.min(3,Math.max(.6,a*e/xu))||1}function D(a,e){return a+Math.random()*(e-a)}var Su={light:10,rain:18,storm:24,pouring:32},Cu={light:[300,380],rain:[420,520],storm:[520,620],pouring:[620,760]},Ro={light:16,rain:24,storm:34,pouring:42},Au=.3,Tu=16,ku=8,Eu=[10,30],Ho="http://www.w3.org/2000/svg";function Mu(a,e,t,n){let i=0,r=0,s=0;for(let o=1;o<=16;o++){let l=o/16,d=2*(1-l)*l*a+l*l*t,c=2*(1-l)*l*e+l*l*n;i+=Math.hypot(d-r,c-s),r=d,s=c}return i}function Pu(a,e,t,n){return Math.max(4,Math.round(Su[a]*e*be(t,n)))}var bi=class extends nt{constructor(t,n,i,r){super(t,n,i);this.kind="rain";this.animationType="rain";this.layerSelector=".rain-layer";this.containerSelector=".rain-container";this.splashColor="white";this.splashBounce=1;this.splashDots=[];this.nextSplashDot=0;this.rebounds=[];this.nextRebound=0;this.realWindSpeed=r,this.rainConfig={isStorm:!1,isPouring:!1,isLightRain:!1,particleCount:50,splashEnabled:!0,...n},k(this.config.devMode,"RainAnimation created with config:",this.rainConfig)}async onStart(){if(!window.AnimatedWeatherCardGsap)throw new Error("GSAP not loaded - cannot start rain animation");let t=this.element.querySelector(this.layerSelector);if(!t)throw new Error(`Rain layer not found: ${this.layerSelector}`);let n=X(this.cardConfig,this.realWindSpeed),i=this.element.querySelector(".animated-weather-card");this.card=i,this.kind=this.amounts?.rain.kind??this.rainKind();let r=this.dropCount(),s=this.getRainColor(this.element.timeOfDayManager),o=this.cardConfig.spill_particles!==!1;this.splashLayer=t,this.splashColor=s,this.splashBounce=n.splashBounce/mt.splashBounce,this.pool=new se(t,()=>{let l=D(1,this.kind==="pouring"?3:2.4),d=Ro[this.kind],c=document.createElement("div");return c.className="raindrop",c.dataset.kind=this.kind,c.style.cssText=`
                    width: ${l.toFixed(2)}px;
                    height: ${d}px;
                    background: linear-gradient(0deg, ${s}, transparent);
                    border-radius: ${l.toFixed(2)}px;
                    top: 0;
                    left: 0;
                    transform-origin: 50% 100%;
                `,c.dataset.width=l.toFixed(2),c},(l,d,c)=>this.fall(l,i,o,d,c),l=>this.removeParticle(l)),this.pool.start(r).forEach(l=>this.addParticle(l)),k(this.config.devMode,`Rain animation started - ${r} drops (${this.kind})`)}dropCount(){let t=this.card;if(!t)return 0;if(this.amounts)return Math.max(4,Math.round(this.amounts.rain.drops*be(t.offsetWidth,t.offsetHeight)));let n=X(this.cardConfig,this.realWindSpeed);return Pu(this.kind,n.rainCount,t.offsetWidth,t.offsetHeight)}onAmountsChange(t,n){this.pool&&(this.kind=this.amounts?.rain.kind??this.rainKind(),this.pool.resize(this.dropCount(),.8).forEach(i=>this.addParticle(i)))}fall(t,n,i,r,s){let o=n.offsetWidth,l=n.offsetHeight,d=this.kind,c=Ro[d];t.dataset.kind!==d&&(t.style.height=`${c}px`,t.dataset.kind=d);let[h,u]=Cu[d],f=D(h,u),g=D(6,Math.max(7,o-6)),m=this.rainConfig.splashEnabled&&Math.random()<Au,p=-c,y=m?l-c:i?l+D(60,120):l,_=Math.max(.25,(y-p)/f),w=parseFloat(t.dataset.width||"2");window.AnimatedWeatherCardGsap.set(t,{x:g,scaleY:1,opacity:.55+.45*Math.min(1,w/2.4)});let v=window.AnimatedWeatherCardGsap.timeline({onComplete:r});if(v.fromTo(t,{y:p},{y,duration:_,ease:"none"}),m)v.call(()=>this.createSplash(g+w/2,l),[],_),v.to(t,{scaleY:0,duration:c/f,ease:"none"},_);else if(i){let b=(l-c-p)/f;v.to(t,{opacity:0,duration:_-b,ease:"power1.in"},b)}return $e(v,s)}async onStop(){this.pool?.stop(),this.pool=void 0,this.splashDots.forEach(t=>{window.AnimatedWeatherCardGsap?.killTweensOf(t),t.remove()}),this.splashDots=[],this.rebounds.forEach(t=>{window.AnimatedWeatherCardGsap?.killTweensOf([t,t.firstChild]),t.remove()}),this.rebounds=[],this.element.querySelectorAll(`${this.layerSelector} .raindrop, ${this.layerSelector} .rain-splash-svg`).forEach(t=>t.remove()),k(this.config.devMode,"Rain animation stopped")}async onPause(){this.pool?.pause(),k(this.config.devMode,"Rain animation paused")}async onResume(){this.pool?.resume(),k(this.config.devMode,"Rain animation resumed")}rainKind(){return this.rainConfig.isPouring?"pouring":this.rainConfig.isStorm?"storm":this.rainConfig.isLightRain?"light":"rain"}createSplash(t,n){if(!(!window.AnimatedWeatherCardGsap||!this.splashLayer)){this.createRebound(t,n);for(let i of[-1,1]){let r=this.splashDots[this.nextSplashDot];r||(r=document.createElement("div"),r.className="rain-splash",r.style.background=this.splashColor,this.splashLayer.appendChild(r),this.splashDots[this.nextSplashDot]=r),this.nextSplashDot=(this.nextSplashDot+1)%Tu;let s=D(.22,.28),o=D(4,10)*this.splashBounce,l=i*D(6,12)*this.splashBounce;window.AnimatedWeatherCardGsap.killTweensOf(r),window.AnimatedWeatherCardGsap.set(r,{x:t-1,y:n-2,opacity:.9}),window.AnimatedWeatherCardGsap.timeline().to(r,{x:t-1+l,duration:s,ease:"power1.out"},0).to(r,{y:n-2-o,duration:s*.45,ease:"power2.out"},0).to(r,{y:n-2,duration:s*.55,ease:"power2.in"},s*.45).to(r,{opacity:0,duration:s*.4,ease:"power1.in"},s*.6)}}}createRebound(t,n){let i=this.splashLayer,r=this.rebounds[this.nextRebound];if(!r){r=document.createElementNS(Ho,"svg"),r.classList.add("rain-rebound");let m=document.createElementNS(Ho,"path");m.setAttribute("fill","none"),m.style.stroke=this.splashColor,r.appendChild(m),i.appendChild(r),this.rebounds[this.nextRebound]=r}this.nextRebound=(this.nextRebound+1)%ku;let s=r.firstChild,[o,l]=Eu,d=D(o,l)*this.splashBounce,c=(Math.random()<.5?-1:1)*D(10,24)*this.splashBounce,h=D(6,18);s.setAttribute("d",`M 0,0 Q ${c.toFixed(1)},${(-2*d).toFixed(1)} ${(2*c).toFixed(1)},${h.toFixed(1)}`);let u=Mu(c,-2*d,2*c,h),f=Math.min(u*.45,6+d*.3);s.style.strokeDasharray=`${f.toFixed(1)} ${(u+f).toFixed(1)}`;let g=D(.42,.56);window.AnimatedWeatherCardGsap.killTweensOf([r,s]),window.AnimatedWeatherCardGsap.set(r,{x:t,y:n,opacity:.85}),window.AnimatedWeatherCardGsap.timeline().fromTo(s,{strokeDashoffset:f,strokeWidth:1.6},{strokeDashoffset:-u,strokeWidth:.6,duration:g,ease:"power2.out"},0).to(r,{opacity:0,duration:g*.35,ease:"power1.in"},g*.65)}getRainColor(t){return this.rainConfig.isStorm?Sn("lightning",t,"var(--weather-storm-rain-color)"):Sn("rain",t,"var(--weather-rain-color)")}};var Lu=36,oe=[2,6],hr=[20,38],Fo=10,Ou=.6;function Du(a,e,t){return Math.max(6,Math.round(Lu*a*be(e,t)))}function mr(a){return Math.min(2.2,Math.max(.3,a/mt.windSpeed))}var xi=class extends nt{constructor(t,n,i,r){super(t,n,i);this.animationType="snow";this.layerSelector=".snow-layer";this.containerSelector=".snow-container";this.swings=[];this.swingOf=new WeakMap;this.realWindSpeed=r,this.snowConfig={accumulation:!0,accumulationHeight:12,swayAmplitude:15,fallSpeed:3,particleCount:40,...n},k(this.config.devMode,"SnowAnimation created with config:",this.snowConfig)}async onStart(){if(!window.AnimatedWeatherCardGsap)throw new Error("GSAP not loaded - cannot start snow animation");let t=this.element.querySelector(this.layerSelector);if(!t)throw new Error(`Snow layer not found: ${this.layerSelector}`);let n=X(this.cardConfig,this.realWindSpeed),i=this.element.querySelector(".animated-weather-card");this.card=i;let r=this.flakeCount(),s="#ffffff",o=this.cardConfig.spill_particles!==!1,l=mr(n.windSpeed);this.snowConfig.accumulation&&this.createSnowAccumulation(),this.pool=new se(t,()=>this.createFlake(s),(d,c,h)=>this.fall(d,i,l,o,c,h),d=>{let c=this.swingOf.get(d);c?.kill(),this.swings=this.swings.filter(h=>h!==c),this.removeParticle(d)}),this.pool.start(r).forEach(d=>this.addParticle(d)),k(this.config.devMode,`Snow animation started - ${r} flakes`)}flakeCount(){let t=this.card;if(!t)return 0;let n=this.amounts?.snow??X(this.cardConfig,this.realWindSpeed).snowCount;return Du(n,t.offsetWidth,t.offsetHeight)}onAmountsChange(t,n){this.pool?.resize(this.flakeCount(),6,n).forEach(i=>this.addParticle(i))}createFlake(t){let n=D(oe[0],oe[1]),i=(n-oe[0])/(oe[1]-oe[0]),r=document.createElement("div");r.className="snowflake",r.dataset.size=n.toFixed(2),r.style.cssText=`
            width: ${n.toFixed(2)}px;
            height: ${n.toFixed(2)}px;
            background: radial-gradient(circle closest-side, var(--weather-snow-color, ${t}) 45%, transparent 100%);
            top: 0;
            left: 0;
        `,r.dataset.opacity=(.45+.45*i).toFixed(2),window.AnimatedWeatherCardGsap.set(r,{transformOrigin:"50% -500%",rotation:-Fo});let s=window.AnimatedWeatherCardGsap.to(r,{rotation:Fo,duration:D(1.4,2.2),ease:"sine.inOut",yoyo:!0,repeat:-1});return s.progress(Math.random()),this.state==="paused"&&s.pause(),this.swings.push(s),this.swingOf.set(r,s),r}fall(t,n,i,r,s,o){let l=n.offsetWidth,d=n.offsetHeight,c=parseFloat(t.dataset.size||"4"),h=(c-oe[0])/(oe[1]-oe[0]),u=(hr[0]+(hr[1]-hr[0])*h)*D(.9,1.1),f=this.snowConfig.accumulation&&Math.random()<Ou,g=-c*2,m=f?d-this.pileHeight()-c:r?d+D(60,120):d+c,p=m-g,y=Math.max(.5,p/u),_=p*D(.04,.13)*i,w=D(-_,Math.max(1,l-c));window.AnimatedWeatherCardGsap.set(t,{x:w,opacity:parseFloat(t.dataset.opacity||"0.7")});let v=window.AnimatedWeatherCardGsap.timeline({onComplete:s});if(v.fromTo(t,{y:g},{y:m,x:w+_,duration:y,ease:"none"}),f)v.call(()=>this.addToAccumulation(),[],y),v.to(t,{opacity:0,duration:.6,ease:"power1.out"},y);else if(r){let b=Math.min(y,(d-g)/u);v.to(t,{opacity:0,duration:Math.max(.1,y-b),ease:"power1.in"},b)}return $e(v,o)}async onStop(){this.swings.forEach(t=>t.kill()),this.swings=[],this.pool?.stop(),this.pool=void 0,this.accumulationElement&&this.accumulationElement.parentNode&&(window.AnimatedWeatherCardGsap?.killTweensOf(this.accumulationElement),this.accumulationElement.parentNode.removeChild(this.accumulationElement),this.accumulationElement=void 0),k(this.config.devMode,"Snow animation stopped")}async onPause(){this.pool?.pause(),this.swings.forEach(t=>t.pause()),k(this.config.devMode,"Snow animation paused")}async onResume(){this.pool?.resume(),this.swings.forEach(t=>t.resume()),k(this.config.devMode,"Snow animation resumed")}pileHeight(){return parseFloat(this.accumulationElement?.getAttribute("data-target-height")||"0")}createSnowAccumulation(){let t=this.element.querySelector(".animated-weather-card");if(!t)return;t.querySelectorAll('.snow-accumulation[data-modular="true"]').forEach(i=>i.remove());let n=Math.max(0,this.snowConfig.accumulationHeight);this.accumulationElement=document.createElement("div"),this.accumulationElement.className="snow-accumulation",this.accumulationElement.setAttribute("data-modular","true"),this.accumulationElement.style.cssText=`
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: ${n}px;
            background: linear-gradient(to top, #ffffff, transparent);
            transform-origin: 50% 100%;
            transform: scaleY(0);
            pointer-events: none;
            z-index: 5;
        `,t.appendChild(this.accumulationElement)}addToAccumulation(){if(this.state!=="active")return;let t=this.accumulationElement,n=this.snowConfig.accumulationHeight;if(!t?.parentNode||n<=0)return;let i=this.pileHeight();if(i>=n)return;let r=Math.min(n,i+.8);t.setAttribute("data-target-height",String(r)),window.AnimatedWeatherCardGsap.to(t,{scaleY:r/n,opacity:Math.min(.9,r/n),duration:.3,ease:"power2.out"})}};var Ru=30,Wo=[150,230],Hu=.3,Ci=6,Ai=class extends nt{constructor(t,n,i,r){super(t,n,i);this.animationType="sleet";this.layerSelector=".sleet-layer";this.containerSelector=".sleet-container";this.realWindSpeed=r,this.sleetConfig={particleCount:40,...n},k(this.config.devMode,"SleetAnimation created")}async onStart(){if(!window.AnimatedWeatherCardGsap)throw new Error("GSAP not loaded - cannot start sleet animation");let t=this.element.querySelector(this.layerSelector);if(!t)throw new Error(`Sleet layer not found: ${this.layerSelector}`);let n=X(this.cardConfig,this.realWindSpeed),i=this.element.querySelector(".animated-weather-card");this.card=i;let r=this.pelletCount(),s=this.cardConfig.spill_particles!==!1,o=mr(n.windSpeed)*.5;this.pool=new se(t,()=>{let l=D(1.5,3.5),d=document.createElement("div");return d.className="sleet-particle-gsap",d.dataset.size=l.toFixed(2),d.style.cssText=`
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: ${l.toFixed(2)}px;
                    height: ${l.toFixed(2)}px;
                    background: #e8f4fd;
                    border-radius: 20%;
                    box-shadow: 0 0 2px rgba(200, 220, 255, 0.9);
                    pointer-events: none;
                `,d},(l,d,c)=>this.fall(l,i,o,s,d,c),l=>this.removeParticle(l)),this.pool.start(r).forEach(l=>this.addParticle(l)),k(this.config.devMode,`Sleet animation started - ${r} pellets`)}pelletCount(){let t=this.card;if(!t)return 0;let n=this.amounts?.sleet??X(this.cardConfig,this.realWindSpeed).snowCount;return Math.max(6,Math.round(Ru*n*be(t.offsetWidth,t.offsetHeight)))}onAmountsChange(t,n){this.pool?.resize(this.pelletCount(),1.5,n).forEach(i=>this.addParticle(i))}fall(t,n,i,r,s,o){let l=n.offsetWidth,d=n.offsetHeight,c=parseFloat(t.dataset.size||"2"),h=D(Wo[0],Wo[1]),u=Math.random()<Hu,f=-c*2,g=u?d-c:r?d+D(60,120):d+c,m=g-f,p=Math.max(.3,m/h),y=m*D(.03,.08)*i,_=D(-y,Math.max(1,l-c));window.AnimatedWeatherCardGsap.set(t,{x:_,opacity:D(.8,1),rotation:D(0,360)});let w=window.AnimatedWeatherCardGsap.timeline({onComplete:s});if(w.fromTo(t,{y:f},{y:g,x:_+y,duration:p,ease:"none"}),u)w.call(()=>this.addToPile(n),[],p),w.to(t,{opacity:0,duration:.3,ease:"power1.out"},p);else if(r){let v=Math.min(p,(d-f)/h);w.to(t,{opacity:0,duration:Math.max(.1,p-v),ease:"power1.in"},v)}return $e(w,o)}addToPile(t){if(this.state!=="active")return;let n=t.querySelector(".sleet-accumulation");n||(n=document.createElement("div"),n.className="sleet-accumulation",n.style.cssText=`
                position: absolute;
                bottom: 0;
                left: 0;
                width: 100%;
                height: ${Ci}px;
                background: linear-gradient(to top, #e8f4fd 0%, rgba(232,244,253,0.8) 60%, rgba(232,244,253,0.2) 100%);
                border-radius: 0 0 16px 16px;
                transform-origin: 50% 100%;
                transform: scaleY(0);
                z-index: 5;
                pointer-events: none;
            `,t.appendChild(n));let i=parseFloat(n.getAttribute("data-target-height")||"0");if(i>=Ci)return;let r=Math.min(Ci,i+.4);n.setAttribute("data-target-height",String(r)),window.AnimatedWeatherCardGsap.to(n,{scaleY:r/Ci,duration:.3,ease:"power2.out"})}async onStop(){this.pool?.stop(),this.pool=void 0;let t=this.element.querySelector(".animated-weather-card");t&&t.querySelectorAll(".sleet-accumulation").forEach(n=>{window.AnimatedWeatherCardGsap&&window.AnimatedWeatherCardGsap.killTweensOf(n),n.remove()}),k(this.config.devMode,"Sleet animation stopped")}async onPause(){this.pool?.pause(),k(this.config.devMode,"Sleet animation paused")}async onResume(){this.pool?.resume(),k(this.config.devMode,"Sleet animation resumed")}};function zo(a,e,t,n){return t!==null&&t>0?a*Math.max(0,t-e):a*.6*n}var fr=[90,160];function qo(a,e,t,n,i,r=!0){let s=document.createElement("div");s.className="leaf-gsap";let o=n.offsetWidth,l=n.offsetHeight,d=20+Math.random()*Math.max(40,l-40),c=Math.random(),h=c<.25,u=c>.8&&d>100,f=n.dataset.leaves;s.style.position="absolute",s.style.borderRadius="0 100% 0 100%",s.style.transformOrigin="center",s.style.boxShadow="0 1px 3px rgba(0,0,0,0.3)";let g=(Math.random()*8+6)*t;s.style.width=s.style.height=g+"px";let m=f==="autumn"?["#e0a43a","#d98a1f","#e67e22","#c0562b","#b8432a","#8f5a2a"]:["#27ae60","#2ecc71","#16a085","#f39c12","#e67e22","#e74c3c"];s.style.background=m[Math.floor(Math.random()*m.length)];let p=-g-10,y=o+(r?60+Math.random()*80:g+10),_=(fr[0]+Math.random()*(fr[1]-fr[0]))*xe(e.windSpeed)*(h?.6:1),w=(y-p)/_,v=Math.min(w,(o-p)/_),b=u?-(60+Math.random()*80):h?80+Math.random()*80:(Math.random()-.5)*80;window.AnimatedWeatherCardGsap.set(s,{x:p,y:d,rotation:Math.random()*360,opacity:0}),a.appendChild(s);let S=window.AnimatedWeatherCardGsap.timeline({onComplete:()=>{s.parentNode&&s.parentNode.removeChild(s),i&&i(s)}});return S.to(s,{opacity:f==="autumn"?.72:.85,duration:.25,ease:"power1.out"},0).to(s,{x:y,duration:w,ease:"none"},0).to(s,{y:d+b,duration:w,ease:h?"sine.in":"sine.inOut"},0).to(s,{rotation:`+=${120+Math.random()*180}`,duration:w,ease:"none"},0),r&&w>v&&S.to(s,{opacity:0,duration:w-v,ease:"power1.in"},v),s}var No="polygon(50% 100%, 22% 88%, 6% 62%, 5% 38%, 14% 17%, 30% 5%, 41% 3%, 50% 16%, 59% 3%, 70% 5%, 86% 17%, 95% 38%, 94% 62%, 78% 88%)",Io=[["#f9b9cf","#ffe1ea","#fff6f9"],["#f9b9cf","#ffe1ea","#fff6f9"],["#f9b9cf","#ffe1ea","#fff6f9"],["#f59bbb","#ffd0df","#fff0f5"],["#f59bbb","#ffd0df","#fff0f5"],["#ee86ab","#ffc2d6","#ffe3ec"]],Fu={day:.92,dusk:.8,dawn:.8,night:.7},Wu=a=>Math.min(250,Math.max(150,150+2.2*(a-20))),ot=(a,e)=>a+Math.random()*(e-a);function Go(a,e,t,n,i,r=!0,s,o=0,l=!1){let d=window.AnimatedWeatherCardGsap,c=document.createElement("div");c.className="leaf-gsap petal-gsap";let h=t.offsetWidth,u=t.offsetHeight,f=!l&&Math.random()<.3,g=l?.6+Math.random()*.4:Math.random(),m=(g<.6?ot(5.5,7):g<.9?ot(7,8.5):ot(8.5,10))*(f?.7:1),[p,y,_]=Io[f?0:Math.floor(Math.random()*Io.length)];c.style.cssText=`position:absolute;width:${m.toFixed(1)}px;height:${(m*1.2).toFixed(1)}px;border-radius:0;transform-origin:center;background:linear-gradient(to top, ${p} 0%, ${y} 35%, ${_} 100%);-webkit-clip-path:${No};clip-path:${No}`;let w=(Fu[t.dataset.phase??"day"]??.92)*(f?.8:1),v=-m-10,b=h+(r?60+Math.random()*80:m+10),S=(b-v)/(Wu(e)*ot(.85,1.2)*(f?.7:1)),C=S*(h-v)/(b-v),A=s??20+Math.random()*Math.max(40,u-60),T=S/n,x=(performance.now()/1e3/n+o/n)%1,E=z=>z+.3*(Math.sin(2*Math.PI*(T*z+x))-Math.sin(2*Math.PI*x))/(2*Math.PI*T),L=E(1);d.set(c,{x:v,y:A,rotation:Math.random()*360,scaleX:1,opacity:0}),a.appendChild(c);let O=d.timeline({delay:o,onComplete:()=>{c.remove(),i&&i(c)}});O.to(c,{opacity:w,duration:.15,ease:"power1.out"},0).to(c,{x:b,duration:S,ease:z=>E(z)/L},0);let $=Math.random()<.2?[-ot(10,20),ot(5,10),-ot(15,30)]:[ot(15,35),-ot(8,20),ot(10,30)],q=A,H=0;[.35,.25,.4].forEach((z,P)=>{q+=$[P],O.to(c,{y:q,duration:S*z,ease:"sine.inOut"},H),H+=S*z});let W=3+Math.floor(Math.random()*3),lt=Math.random()<.5?1:-1;for(let z=0;z<W;z++){let P=S/W*z+ot(0,S/W*.2),N=ot(.18,.35),F=Math.random()<.8?lt:-lt;O.to(c,{rotation:`+=${(F*ot(90,220)).toFixed(0)}`,duration:N,ease:"power2.out"},P).to(c,{rotation:`+=${(F*ot(15,40)).toFixed(0)}`,duration:ot(.3,.7),ease:"none"},P+N)}let et=2+Math.floor(Math.random()*3);for(let z=0;z<et;z++){let P=ot(.11,.2),N=S/et*z+ot(.1,Math.max(.1,S/et-P*2-.1));O.to(c,{scaleX:Math.max(.3,2/m),duration:P,ease:"sine.inOut"},N).to(c,{scaleX:1,duration:P,ease:"sine.inOut"},N+P)}return r&&S>C&&O.to(c,{opacity:0,duration:S-C,ease:"power1.in"},C),c}function Bo(a,e,t,n,i,r,s=.2){let o=document.createElement("div");o.className="wind-swoosh-gsap";let l=Math.random(),d=l>.6,c=l>1-s;o.style.position="absolute",o.style.height=(c?2:1)*t+"px",o.style.borderRadius=d?"2px 1px":"1px",o.style.transformOrigin="left center",o.style.zIndex="10";let h=i.color_palette==="theme"?"var(--secondary-text-color)":"rgb(255, 255, 255)";o.style.background=`linear-gradient(90deg, transparent 0%, ${h} 50%, transparent 100%)`;let u=Math.max(15,(20+Math.random()*60)*t);o.style.width=u+"px";let f=n.offsetWidth,g=n.offsetHeight,m=g*.15+Math.random()*(g*.7);window.AnimatedWeatherCardGsap.set(o,{x:-u,y:m,rotation:d?-5+Math.random()*10:0,scaleX:.1,scaleY:1,opacity:0}),a.appendChild(o);let y=(f+u*2)/(zu*xe(e.windSpeed));return window.AnimatedWeatherCardGsap.timeline({onComplete:()=>{o.parentNode&&o.parentNode.removeChild(o),r&&r(o)}}).to(o,{scaleX:1,opacity:c?.35:.22,duration:.3,ease:"power2.out"},0).to(o,{x:f+u,rotation:d?m>g/2?5:-5:0,duration:y,ease:"none"},0).to(o,{opacity:0,scaleX:.3,duration:Math.min(.5,y*.3)},y-Math.min(.5,y*.3)),o}var zu=230,Nu=[{name:"background",speed:6,opacity:.26,scale:.7,blur:2.5},{name:"middle",speed:12,opacity:.5,scale:.9,blur:1.5},{name:"foreground",speed:22,opacity:.66,scale:1.2,blur:.75}];function xe(a){return Math.min(2.2,Math.max(.6,Math.sqrt(a/mt.windSpeed)))}var Iu=12;function $u(a){let e=Math.round(70*a),t=Math.round(35*a);return{width:e,height:Math.round(26*a),puffs:[{x:Math.round(9*a),y:Math.round(-22*a),size:Math.round(44*a)},{x:e-Math.round(9*a)-t,y:Math.round(-13*a),size:t}]}}var Uo=a=>a>0?Math.ceil(a*3)+1:0,$o=new Map;function qu(a,e,t,n){let i=[a,e,t,n].join(","),r=$o.get(i);if(r)return r;let s=Uo(t),o=Math.ceil((a+2*s)*n),l=Math.ceil((e+2*s)*n),d=()=>{let f=document.createElement("canvas");return f.width=o,f.height=l,[f,f.getContext("2d")]},c=null,[h,u]=d();if(u){let[f,g,m]=[s*n,s*n,Math.min(50,a/2,e/2)*n],[p,y]=[f+a*n,g+e*n];if(u.fillStyle="#000",u.beginPath(),u.moveTo(f+m,g),u.arcTo(p,g,p,y,m),u.arcTo(p,y,f,y,m),u.arcTo(f,y,f,g,m),u.arcTo(f,g,p,g,m),u.closePath(),u.fill(),t>0){let[_,w]=d();w&&(w.shadowColor="#000",w.shadowBlur=2*t*n,w.shadowOffsetX=o,w.drawImage(h,-o,0),c=_.toDataURL())}else c=h.toDataURL()}return c&&$o.set(i,c),c}function Cn(a){(a.closest?.(".clouds-container")??a).querySelectorAll(".cloud-track, .cloud-gsap, .cloud-occluder").forEach(t=>{window.AnimatedWeatherCardGsap?.killTweensOf(t),t.remove()})}function Gu(a){return Math.min(1,Math.max(.5,a/160))||1}function pr(a){return[Math.ceil(a*.4),Math.ceil(a*.4),Math.ceil(a*.6)]}function Vo(a,e,t,n,i,r,s={}){let o=i.offsetWidth,l=i.offsetHeight,d=Nu[t],c=s.windFactor??xe(e.windSpeed),h=Gu(l),u=document.createElement("div");u.className=`cloud-gsap cloud-gsap-${d.name}-${n}`;let f=e.cloudBaseSize*d.scale,g=1+(n-1)*.15,m=Math.max(.3,Math.min(2.5,f))*g*h,p=$u(m);u.style.position="absolute",u.style.opacity=d.opacity.toString(),u.dataset.awcO=String(d.opacity),u.style.zIndex=(10+t).toString();let y=["var(--awc-cloud-far)","var(--awc-cloud-mid)","var(--awc-cloud-near)"][t],_=r?.color_palette==="theme"?0:d.blur,w=[{x:0,y:0,width:p.width,height:p.height},...p.puffs.map(P=>({x:P.x,y:P.y,width:P.size,height:P.size}))],v=Math.min(3,Math.max(1,window.devicePixelRatio||1)),b=w.map(P=>qu(P.width,P.height,_,v)),S=b.every(Boolean),C=S?Uo(_):0;if(u.style.width=p.width+"px",u.style.height=p.height+"px",S)u.classList.add("cloud-masked"),w.forEach((P,N)=>{let F=document.createElement("div");F.style.position="absolute",F.style.left=P.x-C+"px",F.style.top=P.y-C+"px",F.style.width=P.width+2*C+"px",F.style.height=P.height+2*C+"px",F.style.background=y;for(let dt of["-webkit-",""])F.style.setProperty(`${dt}mask-image`,`url("${b[N]}")`),F.style.setProperty(`${dt}mask-size`,"100% 100%"),F.style.setProperty(`${dt}mask-repeat`,"no-repeat");u.appendChild(F)});else{u.style.borderRadius="50px",u.style.background=y,_>0&&(u.style.filter=`blur(${_}px)`);for(let P of p.puffs){let N=document.createElement("div");N.style.position="absolute",N.style.left=P.x+"px",N.style.top=P.y+"px",N.style.width=P.size+"px",N.style.height=P.size+"px",N.style.borderRadius="50px",N.style.background=y,u.appendChild(N)}}let A=p.width+2*C,E=([[10,25,40,15,30],[20,45,60,35,50],[5,35,55,25,45]][t][n-1]||15+t*10)/60,L=p.height+Math.max(C,Math.ceil(_*3))+2,O=Number(i.dataset?.cloudBand),I=Number.isFinite(O)&&i.dataset?.cloudBand!==void 0?O:null,$=Math.max(150+t*50,A+Iu),q=d.speed*c*(.9+Math.random()*.2),H=(o+2*$)/q,W=document.createElement("div");W.className="cloud-track",W.dataset.awcF=String(E),W.dataset.awcB=String(L),W.appendChild(u),window.AnimatedWeatherCardGsap.set(u,{opacity:d.opacity});let lt=[W];if(r?.color_palette==="theme"){let P=a.parentElement?.querySelector(".clouds-occluders")??a.insertAdjacentElement("beforebegin",Object.assign(document.createElement("div"),{className:"clouds-occluders"})),N=u.cloneNode(!0);N.className="cloud-occluder",N.style.opacity="1";for(let dt of[N,...Array.from(N.querySelectorAll("div"))])dt.style.background&&(dt.style.background="var(--awc-card-bg)");let F=W.cloneNode(!1);F.appendChild(N),P?.appendChild(F),lt.push(F)}let et=lt.length>1?lt:W;window.AnimatedWeatherCardGsap.set(et,{xPercent:0,x:-$,y:zo(E,L,I,l)}),a.appendChild(W);let z=window.AnimatedWeatherCardGsap.timeline({repeat:-1,repeatDelay:Math.random()*1.5,...s.enter!==void 0?{delay:s.enter*H}:{},...s.onRepeat?{onRepeat:s.onRepeat}:{}});return z.fromTo(et,{xPercent:0,x:-$},{xPercent:100,x:$,duration:H,ease:"none"}),s.enter===void 0&&z.progress(Math.random()),{layer:t,i:n,tracks:lt,tl:z}}function Yo(a){let e=a.querySelector(".snow-accumulation");e&&(window.AnimatedWeatherCardGsap?window.AnimatedWeatherCardGsap.to(e,{height:"0px",duration:2,ease:"power2.out",onComplete:()=>{e.parentNode&&e.parentNode.removeChild(e)}}):e.parentNode?.removeChild(e))}function Ko(a,e,t,n,i){let r=document.createElement("div");r.className=`fog-layer fog-layer-${t}`;let s=n.offsetWidth,o=n.offsetHeight,l=[{opacity:.1,scale:1.8,blur:8,speed:.3,height:80},{opacity:.15,scale:1.4,blur:4,speed:.5,height:60},{opacity:.12,scale:1,blur:2,speed:.8,height:40}],d=l[t]||l[2],c=i.custom_colors?.fog_color,h=(i.color_palette||"default")!=="theme"?vn(c)?c:"#e0e0e0":"var(--secondary-text-color)",u=3+Math.floor(Math.random()*3),f=s*d.scale;r.style.cssText=`
        position: absolute;
        top: ${20+t*15}%;
        left: -50%;
        width: ${f}px;
        height: ${d.height}px;
        opacity: ${d.opacity};
        filter: blur(${d.blur}px);
        pointer-events: none;
        z-index: ${5+t};
        overflow: visible;
    `;for(let S=0;S<u;S++){let C=document.createElement("div"),A=f/u*(2+Math.random()*1.2),T=d.height*(1.2+Math.random()*1.6),x=f/u*S-A*.3,E=(Math.random()-.5)*(d.height*.5);C.style.cssText=`
            position: absolute;
            left: ${x}px;
            top: ${E}px;
            width: ${A}px;
            height: ${T}px;
            background: radial-gradient(ellipse ${A/2}px ${T/2}px at center, 
                ${h} 0%, 
                ${h} 40%, 
                transparent 70%);
            border-radius: ${A/2}px ${T/2}px;
            opacity: ${.7+Math.random()*.6}; // Varied opacity per segment
        `,r.appendChild(C)}a.appendChild(r);let g=e.windSpeed*(.5+Math.random()*.5),m=15/d.speed,p=Math.max(8,m/g),y=s*d.scale,_=-y,w=s+y;window.AnimatedWeatherCardGsap.set(r,{x:_,opacity:d.opacity});let v=window.AnimatedWeatherCardGsap.timeline({repeat:-1,delay:t*2+Math.random()*3});v.to(r,{x:w,duration:p,ease:"none",onComplete:()=>{window.AnimatedWeatherCardGsap.set(r,{x:_})}});let b=window.AnimatedWeatherCardGsap.timeline({repeat:-1,yoyo:!0});return b.to(r,{opacity:d.opacity*.6,duration:3+Math.random()*4,ease:"sine.inOut"}),{movement:v,opacity:b}}function Ti(a){a.querySelectorAll(".fog-layer, .fog-amount").forEach(t=>{t.parentNode&&t.parentNode.removeChild(t)})}var Bu=3,Uu=9,jo=[3,5],Vu=.6,Xo=[2500,5e3],Zo=[1e3,2e3],Qo=70,Jo=[2.4,3.6],Yu=2,tl=[900,1400],el=[1800,2600],Ku=.2,ki=class extends nt{constructor(t,n,i,r){super(t,n,i);this.animationType="wind";this.layerSelector=".wind-layer";this.containerSelector=".wind-container";this.leaves=new Set;this.swooshes=new Set;this.gust=D(Jo[0],Jo[1]);this.flurryAt=0;this.realWindSpeed=r,this.windConfig={leafCount:3,swooshEnabled:!0,...n},k(this.config.devMode,"WindAnimation created with config:",this.windConfig)}async onStart(){if(!window.AnimatedWeatherCardGsap)throw new Error("GSAP not loaded - cannot start wind animation");if(!this.element.querySelector(this.layerSelector))throw new Error(`Wind layer not found: ${this.layerSelector}`);this.scheduleLeaf(D(150,500)),this.windConfig.swooshEnabled&&this.scheduleSwoosh(D(300,900)),k(this.config.devMode,"Wind animation started successfully")}scheduleLeaf(t){this.leafTimer=setTimeout(()=>{if(this.state!=="active")return;let n=X(this.cardConfig,this.realWindSpeed),i=n.leafCount*(this.amounts?.leaves??1);if(this.card().dataset.leaves==="spring"){this.scheduleLeaf(this.blossom(i));return}let r=Math.max(1,Math.round(Bu*i));if(this.leaves.size<r){let s=qo(this.layer(),n,1,this.card(),o=>this.forget(o,this.leaves),this.cardConfig.spill_particles!==!1);this.leaves.add(s),this.addParticle(s)}this.scheduleLeaf(D(tl[0],tl[1])/Math.max(.5,i))},t)}blossom(t){let n=this.realWindSpeed??32,i=Math.round(Uu*Math.min(1.5,Math.max(.5,t)))-this.leaves.size,r=performance.now()>=this.flurryAt,s=Math.min(i,r?Math.round(D(jo[0],jo[1])*Math.min(1.5,Math.max(.6,n/32))*Math.max(.5,t)):1),o=performance.now()/1e3/this.gust%1,l=r?(.75-o+1)%1*this.gust:0,d=this.card().offsetHeight,c=20+Math.random()*Math.max(40,d-60-Qo);for(let h=0;h<s;h++){let u=Go(this.layer(),n,this.card(),this.gust,f=>this.forget(f,this.leaves),this.cardConfig.spill_particles!==!1,r?c+Math.random()*Qo:void 0,r?l+Math.random()*Vu:0,r&&h===0);this.leaves.add(u),this.addParticle(u)}return r&&(this.flurryAt=performance.now()+l*1e3+D(Xo[0],Xo[1])),D(Zo[0],Zo[1])/Math.max(.5,t)}scheduleSwoosh(t){this.swooshTimer=setTimeout(()=>{if(this.state!=="active")return;let n=X(this.cardConfig,this.realWindSpeed),i=this.amounts?.gusts??0;if(this.swooshes.size<Yu+Math.round(2*i)){let r=Bo(this.layer(),n,1,this.card(),this.cardConfig,s=>this.forget(s,this.swooshes),Ku+.3*i);this.swooshes.add(r),this.addParticle(r)}this.scheduleSwoosh(D(el[0],el[1])/(1+i))},t)}forget(t,n){n.delete(t),this.removeParticle(t)}layer(){return this.element.querySelector(this.layerSelector)}card(){return this.element.querySelector(".animated-weather-card")}clearTimers(){this.leafTimer&&clearTimeout(this.leafTimer),this.swooshTimer&&clearTimeout(this.swooshTimer),this.leafTimer=void 0,this.swooshTimer=void 0}async onStop(){this.clearTimers(),this.element.querySelector(this.layerSelector)?.querySelectorAll(".leaf-gsap, .wind-swoosh-gsap").forEach(n=>{window.AnimatedWeatherCardGsap&&window.AnimatedWeatherCardGsap.killTweensOf(n),n.remove()}),this.leaves.clear(),this.swooshes.clear(),k(this.config.devMode,"Wind animation stopped")}async onPause(){this.clearTimers(),wi(this.layer()),k(this.config.devMode,"Wind animation paused")}async onResume(){_i(this.layer()),this.clearTimers(),this.scheduleLeaf(D(300,900)),this.windConfig.swooshEnabled&&this.scheduleSwoosh(D(600,1500)),k(this.config.devMode,"Wind animation resumed")}};var An=[6e3,18e3],ju=[1500,6e3],nl=.16,Ei=class extends nt{constructor(t,n,i,r){super(t,n,i);this.animationType="lightning";this.layerSelector=".lightning";this.containerSelector=".lightning-container";this.realWindSpeed=r,this.lightningConfig={disableShake:i.disable_lightning_shake||!1,minInterval:An[0],maxInterval:An[1],...n},k(this.config.devMode,"LightningAnimation created")}async onStart(){if(!window.AnimatedWeatherCardGsap)throw new Error("GSAP not loaded - cannot start lightning animation");let t=this.element.querySelector(this.layerSelector);if(!t)throw new Error(`Lightning layer not found: ${this.layerSelector}`);t.style.opacity="0";let[n,i]=ju;this.flashTimeout=setTimeout(()=>{this.state==="active"&&(this.flash(),this.scheduleNext())},n+Math.random()*(i-n)),this.addTimeout(this.flashTimeout),k(this.config.devMode,"Lightning animation started")}flash(){if(!window.AnimatedWeatherCardGsap||this.state!=="active")return;let t=this.element.querySelector(this.layerSelector),n=this.element.querySelector(".animated-weather-card");if(!t||!n)return;let i=n.offsetWidth,r=n.offsetHeight,s=parseFloat(n.style.getPropertyValue("--scale-factor"))||1,o=document.createElementNS("http://www.w3.org/2000/svg","svg");o.style.cssText="position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:50;";let l=document.createElementNS("http://www.w3.org/2000/svg","path"),d=30+Math.random()*(i-60),c=20*s,h=20,u=[d+",0"];for(let p=0;p<h;p++){let y=d+(Math.random()*c-c/2),_=r/h*(p+1);u.push(y+","+_)}l.setAttribute("d","M"+u.join(" L"));let f=this.element.timeOfDayManager,g=Sn("lightning",f,"white");l.setAttribute("stroke",g),l.setAttribute("stroke-width",((2+Math.random()*2)*s).toString()),l.setAttribute("fill","none"),o.appendChild(l),t.appendChild(o);let m=window.AnimatedWeatherCardGsap.timeline({onComplete:()=>{o.parentNode&&o.parentNode.removeChild(o)}});if(this.flashTimeline=m,m.set(t,{opacity:.9},0).to(t,{opacity:.3,duration:.06,ease:"none"},0).to(t,{opacity:.8,duration:.04,ease:"none"},.06).to(t,{opacity:0,duration:.38,ease:"expo.out"},.1),!this.lightningConfig.disableShake){let p=-6*s;m.to(n,{y:p,duration:.06,ease:"power2.out"},nl).to(n,{y:0,duration:.42,ease:"power3.out",clearProps:"transform"},nl+.06)}}scheduleNext(){if(this.state!=="active")return;let t=this.lightningConfig.minInterval+Math.random()*(this.lightningConfig.maxInterval-this.lightningConfig.minInterval);this.flashTimeout=setTimeout(()=>{this.state==="active"&&(this.flash(),this.scheduleNext())},t),this.addTimeout(this.flashTimeout)}async onStop(){this.flashTimeout&&(clearTimeout(this.flashTimeout),this.flashTimeout=void 0),this.flashTimeline?.kill(),this.flashTimeline=void 0;let t=this.element.querySelector(".animated-weather-card");t&&window.AnimatedWeatherCardGsap&&window.AnimatedWeatherCardGsap.set(t,{clearProps:"transform"});let n=this.element.querySelector(this.layerSelector);n&&(n.querySelectorAll("svg").forEach(r=>{window.AnimatedWeatherCardGsap&&window.AnimatedWeatherCardGsap.killTweensOf(r.querySelector("path")),r.parentNode&&r.parentNode.removeChild(r)}),n.style.opacity="0"),k(this.config.devMode,"Lightning animation stopped")}async onPause(){this.flashTimeout&&(clearTimeout(this.flashTimeout),this.flashTimeout=void 0),k(this.config.devMode,"Lightning animation paused")}async onResume(){this.scheduleNext(),k(this.config.devMode,"Lightning animation resumed")}};var gr=Array.from({length:25},(a,e)=>[e%5/2-1,Math.floor(e/5)/2-1]).filter(([a,e])=>a*a+e*e<=1),Xu=1.9,Zu=.6,Qu=.3,Ju=.3,Mi=class extends nt{constructor(t,n,i,r){super(t,n,i);this.animationType="clouds";this.layerSelector=".clouds-layer";this.containerSelector=".clouds-container";this.clouds=[];this.startWindFactor=1;this.sunLit=1;this.looks=null;this.realWindSpeed=r,this.cloudsConfig={cloudCount:3,isPartlyCloudy:!1,...n},k(this.config.devMode,"CloudsAnimation created")}async onStart(){if(!window.AnimatedWeatherCardGsap)throw new Error("GSAP not loaded - cannot start clouds animation");let t=this.element.querySelector(this.layerSelector);if(!t)throw new Error(`Cloud layer not found: ${this.layerSelector}`);let n=X(this.cardConfig,this.realWindSpeed),i=this.element.querySelector(".animated-weather-card");Cn(t);let r=this.amounts?.clouds??pr(this.cloudCount(n));this.startWindFactor=xe(n.windSpeed),this.clouds=[],r.forEach((s,o)=>{for(let l=1;l<=s;l++)this.addCloud(o,l,n)}),this.looks?.kill(),this.looks=window.AnimatedWeatherCardGsap.timeline({repeat:-1,onRepeat:()=>this.veilSun()}),this.looks.to({},{duration:.12}),this.veilSun(!0),k(this.config.devMode,`Clouds animation started with ${this.clouds.length} clouds`)}async onStop(){this.clouds.forEach(({tl:n})=>{window.AnimatedWeatherCardGsap?.killTweensOf(n),n&&typeof n.kill=="function"&&n.kill()}),this.clouds=[],this.looks?.kill(),this.looks=null;let t=this.element.querySelector(this.layerSelector);t&&Cn(t),this.lightSun(1),this.element.querySelector(".animated-weather-card")?.removeAttribute("data-occlude"),k(this.config.devMode,"Clouds animation stopped")}async onPause(){this.clouds.forEach(({tl:t})=>{t&&typeof t.pause=="function"&&t.pause()}),this.looks?.pause(),k(this.config.devMode,"Clouds animation paused")}async onResume(){this.clouds.forEach(({tl:t})=>{t&&typeof t.resume=="function"&&t.resume()}),this.looks?.resume(),k(this.config.devMode,"Clouds animation resumed")}veilSun(t=!1){if(this.occlude()){this.lightSun(1,t);return}let n=this.element.querySelector(".sun-track .sun"),i=n?.getBoundingClientRect(),r=Array.from(this.element.querySelectorAll(".cloud-gsap")),s=w=>Number(w.dataset.awcO)||0;if(!n||!i?.width||getComputedStyle(n).opacity==="0"){r.forEach(w=>this.dense(w,s(w),t));return}let o=i.width/2,l=i.left+o,d=i.top+i.height/2,c=this.element.querySelector(this.containerSelector),h=c?parseFloat(getComputedStyle(c).opacity):1,u=Number.isFinite(h)?h:1,f=w=>{let v=w?parseFloat(getComputedStyle(w).opacity):1;return Number.isFinite(v)?v:1},g=r.map(w=>Math.min(s(w),f(w)||0)*f(w.parentElement)*Zu*u),m=r.map(w=>[w,...Array.from(w.children)].map(v=>v.getBoundingClientRect()).filter(v=>v.width&&v.height)),p=(w,v,b)=>m[w].some(S=>{let C=Math.min(S.width,S.height)/2,A=v-Math.min(Math.max(v,S.left+C),S.right-C),T=b-Math.min(Math.max(b,S.top+C),S.bottom-C);return A*A+T*T<=C*C}),y=0,_=r.map(()=>0);for(let[w,v]of gr)y+=r.reduce((b,S,C)=>p(C,l+w*o,d+v*o)?b*(1-g[C]):b,1),r.forEach((b,S)=>{p(S,l+w*o*1.25,d+v*o*1.25)&&(_[S]+=1/gr.length)});this.lightSun(y/gr.length,t),r.forEach((w,v)=>this.dense(w,s(w)*(1+(Xu-1)*Math.min(1,_[v]*3)),t))}occlude(){let t=this.element.querySelector(".animated-weather-card");if(!t||this.cardConfig.color_palette!=="theme")return!1;let n=t.closest("ha-card"),i=n?getComputedStyle(n):null,r=!!i&&(i.backgroundImage||"none")==="none"&&!!i.backgroundColor&&!/rgba|\/|transparent/.test(i.backgroundColor);return r&&t.style.getPropertyValue("--awc-card-bg")!==i.backgroundColor&&t.style.setProperty("--awc-card-bg",i.backgroundColor),t.toggleAttribute("data-occlude",r),r}dense(t,n,i){let r=(Math.round(Math.min(.95,n)*100)/100).toString();t.dataset.awcV!==r&&(t.dataset.awcV=r,i?window.AnimatedWeatherCardGsap?.set(t,{opacity:r}):window.AnimatedWeatherCardGsap?.to(t,{opacity:r,duration:.5,ease:"sine.out",overwrite:"auto"}))}lightSun(t,n=!1){let i=this.element.querySelector(".sun-track"),r=Math.round(t*100)/100;!i||r===this.sunLit&&!n||(this.sunLit=r,n?window.AnimatedWeatherCardGsap?.set(i,{opacity:r}):window.AnimatedWeatherCardGsap?.to(i,{opacity:r,duration:.5,ease:"sine.out",overwrite:!0}))}onWindSpeedChange(){if(!window.AnimatedWeatherCardGsap)return;let t=X(this.cardConfig,this.realWindSpeed),n=xe(t.windSpeed)/this.startWindFactor;this.clouds.forEach(({tl:i})=>{window.AnimatedWeatherCardGsap.to(i,{timeScale:n,duration:Mt,ease:"sine.inOut",overwrite:!0})})}cloudCount(t){let n=Math.min(6,Math.max(1,Math.round(t.cloudCount)));return this.cloudsConfig.isPartlyCloudy?Math.max(1,Math.round(n*.6)):n}addCloud(t,n,i,r){let s=this.element.querySelector(this.layerSelector),o=this.element.querySelector(".animated-weather-card"),l=Vo(s,i,t,n,o,this.cardConfig,{enter:r,windFactor:this.startWindFactor,onRepeat:()=>{(l.retiring||l.hidden)&&this.retire(l)}}),d=xe(i.windSpeed)/this.startWindFactor;return Math.abs(d-1)>1e-6&&l.tl.timeScale(d),this.state==="paused"&&l.tl.pause(),this.clouds.push(l),l}retire(t){t.tl.kill(),window.AnimatedWeatherCardGsap?.killTweensOf(t.tl);for(let n of t.tracks)window.AnimatedWeatherCardGsap?.killTweensOf([n,...Array.from(n.children)]),n.remove();this.clouds=this.clouds.filter(n=>n!==t)}freePlace(t){let n=new Set(this.clouds.filter(r=>r.layer===t).map(r=>r.i)),i=1;for(;n.has(i);)i++;return i}onAmountsChange(t,n){let i=X(this.cardConfig,this.realWindSpeed);(this.amounts?.clouds??pr(this.cloudCount(i))).forEach((s,o)=>n?this.showClouds(o,s,i):this.driftClouds(o,s,i))}driftClouds(t,n,i){let r=this.clouds.filter(o=>o.layer===t).sort((o,l)=>o.i-l.i);r.filter(o=>o.hidden).forEach(o=>this.retire(o));let s=r.filter(o=>!o.hidden&&!o.retiring);for(let o of r.filter(l=>l.retiring)){if(s.length>=n)break;o.retiring=!1,s.push(o)}for(let o=0,l=n-s.length;o<l;o++)this.addCloud(t,this.freePlace(t),i,o*Ju);s.sort((o,l)=>o.i-l.i).slice(n).forEach(o=>{o.retiring=!0})}showClouds(t,n,i){let r=this.clouds.filter(s=>s.layer===t).sort((s,o)=>s.i-o.i);r.forEach((s,o)=>this.fadeCloud(s,o<n));for(let s=r.length;s<n;s++){let o=this.addCloud(t,this.freePlace(t),i);window.AnimatedWeatherCardGsap?.set(o.tracks,{opacity:0}),o.hidden=!0,this.fadeCloud(o,!0)}}fadeCloud(t,n){t.retiring=!1,!!t.hidden!=!n&&(t.hidden=!n,window.AnimatedWeatherCardGsap?.to(t.tracks,{opacity:n?1:0,duration:Qu,ease:"sine.out",overwrite:"auto"}))}};var Pi=class extends nt{constructor(t,n,i,r){super(t,n,i);this.animationType="fog";this.layerSelector=".animation-layer";this.containerSelector=".fog-container";this.fogTimelines=[];this.realWindSpeed=r,this.fogConfig={layerCount:3,...n},k(this.config.devMode,"FogAnimation created")}async onStart(){if(!window.AnimatedWeatherCardGsap)throw new Error("GSAP not loaded - cannot start fog animation");let t=this.element.querySelector(".fog-container")||this.element.querySelector(this.layerSelector);if(!t)throw new Error("Fog container not found");let n=X(this.cardConfig,this.realWindSpeed),i=this.element.querySelector(".animated-weather-card");Ti(i);let r=document.createElement("div");r.className="fog-amount",t.appendChild(r),window.AnimatedWeatherCardGsap.set(r,{opacity:this.amounts?.fog??1}),this.fogTimelines=[];for(let s=0;s<this.fogConfig.layerCount;s++){let o=Ko(r,n,s,i,this.cardConfig);this.fogTimelines.push(o.movement),this.fogTimelines.push(o.opacity)}k(this.config.devMode,`Fog animation started with ${this.fogConfig.layerCount} layers`)}async onStop(){this.fogTimelines.forEach(i=>{i&&typeof i.kill=="function"&&i.kill()}),this.fogTimelines=[],this.element.querySelector(".animated-weather-card")?.querySelectorAll(".fog-layer, .fog-amount")?.forEach(i=>{window.AnimatedWeatherCardGsap&&window.AnimatedWeatherCardGsap.killTweensOf(i),i.parentNode&&i.parentNode.removeChild(i)}),k(this.config.devMode,"Fog animation stopped")}async onPause(){this.fogTimelines.forEach(t=>{t&&typeof t.pause=="function"&&t.pause()}),k(this.config.devMode,"Fog animation paused")}async onResume(){this.fogTimelines.forEach(t=>{t&&typeof t.resume=="function"&&t.resume()}),k(this.config.devMode,"Fog animation resumed")}onAmountsChange(t,n){let i=this.element.querySelector(".fog-amount");i&&window.AnimatedWeatherCardGsap?.to(i,{opacity:this.amounts?.fog??1,duration:n?.3:Mt,ease:"sine.inOut",overwrite:!0})}};var th=5,il=353,eh=1440,nh=1/2,ih=.25,ah=.2,rh=2,sh=2;function yr(a,e){let t=e>0?Math.min(e,eh):il;return Math.max(15,Math.round(a*th*Math.max(1,t/il)))}var Li=4;function oh(a,e){return Math.round(Math.min(1,Math.max(0,a*Li-e))*100)/100}function Di(a,e,t=0){a.querySelectorAll(".stars-band").forEach((n,i)=>{let r=oh(e,i%Li);t>0&&window.AnimatedWeatherCardGsap?window.AnimatedWeatherCardGsap.to(n,{opacity:r,duration:t,ease:"sine.inOut",overwrite:!0}):(window.AnimatedWeatherCardGsap?.killTweensOf(n),n.style.opacity=r<1?String(r):"")})}var al=20,rl=10,lh=12,sl=(a,e)=>a.right>e.left-al&&a.left<e.right+al&&a.bottom>e.top-rl&&a.top<e.bottom+rl;function Tn(a){let e=[],t=document.createRange();if(typeof t.getClientRects!="function")return e;let n=".animation-layer, .animation-container, style, script",i=document.createTreeWalker(a,NodeFilter.SHOW_TEXT);for(let r=i.nextNode();r;r=i.nextNode())if(!(!r.nodeValue?.trim()||r.parentElement?.closest(n))){t.selectNodeContents(r);for(let s of Array.from(t.getClientRects()))s.width&&s.height&&e.push(s)}for(let r of Array.from(a.querySelectorAll("svg, ha-icon"))){if(r.closest(n))continue;let s=r.getBoundingClientRect();s.width&&s.height&&e.push(s)}return e}function dh(a,e){for(let t of a){let n=t.getBoundingClientRect();t.classList.toggle("awc-veiled",!!n.width&&e.some(i=>sl(n,i)))}}function ol(a){let e=a.querySelectorAll(".stars-field .star-gsap");if(!e.length)return;let t=a.querySelector(".moon-gsap")?.getBoundingClientRect();dh(e,t?.width?[...Tn(a),t]:Tn(a))}function wr(a,e,{moon:t,still:n=!1,words:i=[],share:r=1}){let s=document.createElement("div");s.className="stars-field";let o=Array.from({length:Li},()=>s.appendChild(Object.assign(document.createElement("div"),{className:"stars-band"}))),l=t?document.createElement("div"):null;if(l){l.className="moon-gsap",a.appendChild(l);let h=l.getBoundingClientRect();h.width&&h.height&&(i=[...i,h])}let d=a.getBoundingClientRect(),c=i.length>0&&d.width>0&&d.height>0;for(let h=0;h<e;h++){let u=document.createElement("div");u.className="star-gsap";let f=1+Math.random()*3,g=.3+Math.random()*.5,m=0,p=0,y=!1;for(let _=0;_<(c?lh:1)&&!y;_++){m=Math.random()*100,p=Math.random()*70;let w=d.left+m/100*d.width,v=d.top+p/100*d.height;y=!c||!i.some(b=>sl({left:w,top:v,right:w+f,bottom:v+f},b))}if(y||u.classList.add("awc-veiled"),u.style.cssText=`
            width: ${f.toFixed(2)}px;
            height: ${f.toFixed(2)}px;
            left: ${m.toFixed(2)}%;
            top: ${p.toFixed(2)}%;
            opacity: ${g.toFixed(2)};
        `,!n&&Math.random()<nh){let _=rh+Math.random()*sh;u.classList.add("twinkle"),u.style.setProperty("--star-o",g.toFixed(2)),u.style.setProperty("--star-dim",(g*(ih+Math.random()*ah)).toFixed(2)),u.style.animationDuration=`${_.toFixed(2)}s`,u.style.animationDelay=`${(-Math.random()*_).toFixed(2)}s`}o[h%Li].appendChild(u)}return Di(s,r),l?a.insertBefore(s,l):a.appendChild(s),l?[s,l]:[s]}var Oi=class extends nt{constructor(t,n,i,r){super(t,n,i);this.animationType="stars";this.layerSelector=".animation-layer";this.containerSelector=".stars-container";this.realWindSpeed=r,this.starsConfig={starCount:30,showMoon:!0,...n},k(this.config.devMode,"StarsAnimation created")}async onStart(){if(!window.AnimatedWeatherCardGsap)throw new Error("GSAP not loaded - cannot start stars animation");let t=this.element.querySelector(this.layerSelector);if(!t)throw new Error(`Animation layer not found: ${this.layerSelector}`);let n=X(this.cardConfig,this.realWindSpeed),i=this.element.querySelector(".animated-weather-card");i?.querySelectorAll(".stars-field, .star-gsap, .moon-gsap").forEach(s=>{window.AnimatedWeatherCardGsap&&window.AnimatedWeatherCardGsap.killTweensOf(s),s.remove()});let r=yr(n.cloudCount,t.clientWidth||i?.clientWidth||0);for(let s of wr(t,r,{moon:this.starsConfig.showMoon,words:i?Tn(i):[],share:this.amounts?.stars??1}))this.addParticle(s),window.AnimatedWeatherCardGsap.fromTo(s,{opacity:0},{opacity:1,duration:1.2,ease:"power1.out"});k(this.config.devMode,`Stars animation started with ${r} stars`)}async onStop(){let t=this.element.querySelector(this.layerSelector);t&&t.querySelectorAll(".stars-field, .star-gsap, .moon-gsap").forEach(i=>{window.AnimatedWeatherCardGsap&&window.AnimatedWeatherCardGsap.killTweensOf(i),i.parentNode&&i.parentNode.removeChild(i)}),k(this.config.devMode,"Stars animation stopped")}setPaused(t){this.element.querySelectorAll(`${this.layerSelector} .stars-field, ${this.layerSelector} .moon-gsap`).forEach(n=>n.classList.toggle("paused",t))}async onPause(){this.setPaused(!0),k(this.config.devMode,"Stars animation paused")}async onResume(){this.setPaused(!1),k(this.config.devMode,"Stars animation resumed")}onAmountsChange(t,n){let i=this.element.querySelector(`${this.layerSelector} .stars-field`);i&&Di(i,this.amounts?.stars??1,n?.3:Mt)}};var Ri=class extends nt{constructor(t,n,i,r){super(t,n,i);this.animationType="sun";this.layerSelector=".sun";this.containerSelector=".sun-container";k(this.config.devMode,"SunAnimation created")}async onStart(){let t=this.element.querySelector(this.layerSelector);if(!t){k(this.config.devMode,"Sun element not found \u2014 CSS sun handles rendering");return}t.style.opacity="1",k(this.config.devMode,"Sun animation started (CSS-driven)")}async onStop(){let t=this.element.querySelector(this.layerSelector);t&&(t.style.opacity="0"),k(this.config.devMode,"Sun animation stopped")}async onPause(){let t=this.element.querySelector(this.layerSelector);t&&(t.style.animationPlayState="paused"),k(this.config.devMode,"Sun animation paused")}async onResume(){let t=this.element.querySelector(this.layerSelector);t&&(t.style.animationPlayState="running"),k(this.config.devMode,"Sun animation resumed")}};var Hi=class{constructor(e,t,n,i){this.amounts=null;this.activeAnimations=new Map;this.element=e,this.config=t,this.timeOfDayManager=n,this.realWindSpeed=i}async startModularAnimation(e,t){this.activeAnimations.has(e)&&await this.stopModularAnimation(e);try{let n={intensity:t,scale:1,windSpeed:this.realWindSpeed||10,timeOfDay:this.timeOfDayManager?.getCurrentState()?.timePhase||"day",devMode:this.config.dev_mode||!1,amounts:this.amounts},i=null;switch(e){case"rain":i=new bi(this.element,{...n,isStorm:t>=2&&t<=4,isPouring:t>4,isLightRain:t<1,particleCount:Math.floor(t*50),splashEnabled:!0},this.config,this.realWindSpeed);break;case"snow":i=new xi(this.element,{...n,particleCount:Math.floor(t*30),accumulation:!0,accumulationHeight:0,swayAmplitude:30,fallSpeed:1},this.config,this.realWindSpeed);break;case"sleet":i=new Ai(this.element,{...n,particleCount:Math.floor(t*40)},this.config,this.realWindSpeed);break;case"wind":i=new ki(this.element,{...n,leafCount:Math.max(1,Math.floor(t*3)),swooshEnabled:!0},this.config,this.realWindSpeed);break;case"lightning":i=new Ei(this.element,{...n,disableShake:this.config.disable_lightning_shake||!1,minInterval:An[0],maxInterval:An[1]},this.config,this.realWindSpeed);break;case"clouds":i=new Mi(this.element,{...n,cloudCount:Math.max(1,Math.floor(t*2)),isPartlyCloudy:t<3},this.config,this.realWindSpeed);break;case"fog":i=new Pi(this.element,{...n,layerCount:Math.max(2,Math.min(5,Math.floor(t)))},this.config,this.realWindSpeed);break;case"stars":i=new Oi(this.element,{...n,starCount:Math.max(15,Math.floor(t*10)),showMoon:!0},this.config,this.realWindSpeed);break;case"sun":i=new Ri(this.element,n,this.config);break;default:return k(this.config.dev_mode,`No modular animation registered for type: ${e}`),null}return await i.start(),this.activeAnimations.set(e,i),k(this.config.dev_mode,`Started modular ${e} animation with intensity ${t}`),i}catch(n){return console.error(`Failed to start modular ${e} animation:`,n),null}}async stopModularAnimation(e){let t=this.activeAnimations.get(e);if(t)try{await t.destroy(),k(this.config.dev_mode,`Stopped modular ${e} animation`)}catch(n){console.error(`Error stopping modular ${e} animation:`,n)}finally{this.activeAnimations.delete(e)}}async pauseModularAnimation(e){let t=this.activeAnimations.get(e);if(t&&t.isActive())try{await t.pause()}catch(n){console.error(`Error pausing modular ${e} animation:`,n)}}async resumeModularAnimation(e){let t=this.activeAnimations.get(e);if(t&&t.isPaused())try{await t.resume()}catch(n){console.error(`Error resuming modular ${e} animation:`,n)}}updateWindSpeed(e){if(!Object.is(e,this.realWindSpeed)){this.realWindSpeed=e;for(let[t,n]of this.activeAnimations)try{n.setWindSpeed(e)}catch(i){console.warn(`Failed to update wind speed for ${t}:`,i)}}}updateAmounts(e,t=!1){if(JSON.stringify(e)!==JSON.stringify(this.amounts)){this.amounts=e;for(let[n,i]of this.activeAnimations)try{i.setAmounts(e,t)}catch(r){console.warn(`Failed to update amounts for ${n}:`,r)}}}async cleanup(){let e=Array.from(this.activeAnimations.keys()).map(t=>this.stopModularAnimation(t));await Promise.all(e),this.activeAnimations.clear()}};var Fi=class{constructor(e,t,n,i){this.currentWindSpeed=10;this.generation=0;this.animations={rain:{isActive:!1,isPaused:!1,intensity:1,animationHandles:[],timeouts:[]},snow:{isActive:!1,isPaused:!1,intensity:1,animationHandles:[],timeouts:[]},sleet:{isActive:!1,isPaused:!1,intensity:1,animationHandles:[],timeouts:[]},wind:{isActive:!1,isPaused:!1,intensity:1,animationHandles:[],timeouts:[]},lightning:{isActive:!1,isPaused:!1,intensity:1,animationHandles:[],timeouts:[]},clouds:{isActive:!1,isPaused:!1,intensity:1,animationHandles:[],timeouts:[]},fog:{isActive:!1,isPaused:!1,intensity:1,animationHandles:[],timeouts:[]},stars:{isActive:!1,isPaused:!1,intensity:1,animationHandles:[],timeouts:[]},sun:{isActive:!1,isPaused:!1,intensity:1,animationHandles:[],timeouts:[]}};this.defaultWeatherMappings={sunny:{animations:["sun"]},rainy:{animations:["rain"]},snowy:{animations:["snow"]},stormy:{animations:["rain","lightning"],overrides:{rain:{intensity:2}}},windy:{animations:["wind"]},cloudy:{animations:["clouds"]},foggy:{animations:["fog"]},"partly-cloudy":{animations:["sun","clouds"],overrides:{sun:{intensity:.7},clouds:{intensity:.6}}},pouring:{animations:["rain"],overrides:{rain:{intensity:8}}},"snowy-rainy":{animations:["snow","rain"]},"clear-night":{animations:["stars"]},sleety:{animations:["sleet"]},"snowy-stormy":{animations:["snow","lightning"]},"light-rain":{animations:["rain"],overrides:{rain:{intensity:.3}}},"sleety-stormy":{animations:["sleet","lightning"]}};this.homeAmounts=null;this.hourAmounts=null;this.element=e,this.config=t,this.isPausedFn=n,this.timeOfDayManager=i,this.modularBridge=new Hi(e,t,i,this.currentWindSpeed),k(this.config.dev_mode,"WeatherAnimationController initialized")}setWindSpeed(e){this.currentWindSpeed=e,this.modularBridge.updateWindSpeed(e)}setAmounts(e){this.homeAmounts=e,this.modularBridge.updateAmounts(this.hourAmounts??e)}showAmounts(e){this.hourAmounts=e,this.modularBridge.updateAmounts(e??this.homeAmounts,!0)}get amounts(){return this.hourAmounts??this.homeAmounts}async startAnimation(e,t){let n=this.animations[e];if(n.isActive){k(this.config.dev_mode,`Animation ${e} already active \u2014 skipping`);return}let i=t?.intensity??1,r=this.generation;n.isActive=!0,n.intensity=i,this.setAnimationLayerVisibility(e,!0);try{let s=await this.modularBridge.startModularAnimation(e,i);if(r!==this.generation){k(this.config.dev_mode,`Discarding stale start for ${e} (generation drifted)`),await this.modularBridge.stopModularAnimation(e);return}if(!s){n.isActive=!1,console.warn(`No modular animation available for type: ${e}`);return}k(this.config.dev_mode,`Started ${e} animation with intensity ${i}`)}catch(s){console.error(`Failed to start ${e} animation:`,s),n.isActive=!1}}async stopAnimation(e){let t=this.animations[e];if(t.isActive){this.generation++;try{await this.modularBridge.stopModularAnimation(e),k(this.config.dev_mode,`Stopped ${e} animation`)}catch(n){console.error(`Error stopping ${e} animation:`,n)}this.setAnimationLayerVisibility(e,!1),t.isActive=!1,t.isPaused=!1,t.intensity=1}}pauseAnimation(e){let t=this.animations[e];!t.isActive||t.isPaused||(t.isPaused=!0,this.modularBridge.pauseModularAnimation(e),k(this.config.dev_mode,`Paused ${e} animation`))}resumeAnimation(e){let t=this.animations[e];!t.isActive||!t.isPaused||(t.isPaused=!1,this.modularBridge.resumeModularAnimation(e),k(this.config.dev_mode,`Resumed ${e} animation`))}async stopAllAnimations(){this.generation++,await Promise.all(Object.keys(this.animations).map(e=>this.stopAnimation(e)))}pauseAllAnimations(){Object.keys(this.animations).forEach(e=>this.pauseAnimation(e))}resumeAllAnimations(){Object.keys(this.animations).forEach(e=>this.resumeAnimation(e))}async applyWeatherCondition(e){await this.stopAllAnimations(),this.clearIndividualAnimationClasses();let t=this.defaultWeatherMappings[e.toLowerCase()];if(!t){console.warn(`No animation mapping for weather condition: ${e}`);return}await Promise.all(t.animations.map(n=>{let i=t.overrides?.[n];return this.startAnimation(n,i)})),k(this.config.dev_mode,`Applied weather condition: ${e} with animations: ${t.animations.join(", ")}`)}getAnimationStates(){return{...this.animations}}getWeatherMappings(){return this.defaultWeatherMappings}setAnimationLayerVisibility(e,t){let n=this.element.querySelector(".animated-weather-card");if(!n)return;let i=`individual-${e}-active`;t?n.classList.add(i):n.classList.remove(i)}clearIndividualAnimationClasses(){let e=this.element.querySelector(".animated-weather-card");if(e)for(let t of Object.keys(this.animations))e.classList.remove(`individual-${t}-active`)}};var Wi=new Map,_r=new Set;function vr(a,e,t){let n=Wi.get(a);if(!e){n&&(Wi.delete(a),ll());return}let i={entity:e,sun:t||"sun.sun"};n&&n.entity===i.entity&&n.sun===i.sun||(Wi.set(a,i),ll())}function dl(a){if(a){for(let e of Wi.values())if(e.sun===a)return e.entity}}function cl(a){return _r.add(a),()=>{_r.delete(a)}}function ll(){for(let a of[..._r])a()}var zi=a=>{if(a==null||a==="")return null;let e=typeof a=="number"?a:Number(a);return Number.isFinite(e)?e:null},le=a=>typeof a=="string"?a.trim():"";function ch(a){if(!a||typeof a!="object")return null;let e=a,t=typeof e.id=="number"?String(e.id):le(e.id);return t?{id:t,label:le(e.flight_number)||le(e.callsign),aircraftCode:le(e.aircraft_code),originCity:le(e.airport_origin_city),originCode:le(e.airport_origin_code_iata),destinationCity:le(e.airport_destination_city),destinationCode:le(e.airport_destination_code_iata),altitudeFt:zi(e.altitude),groundSpeedKt:zi(e.ground_speed),heading:zi(e.heading),verticalSpeed:zi(e.vertical_speed),onGround:e.on_ground===1||e.on_ground===!0||e.on_ground==="1"}:null}function br(a,e){if(!a||!e)return null;let t=a.states[e];if(!t||t.state==="unavailable"||t.state==="unknown")return null;let n=t.attributes?.flights;if(!Array.isArray(n))return[];let i=[];for(let r of n){let s=ch(r);s&&i.push(s)}return i}var Ni=class{constructor(){this.known=null}get seeded(){return this.known!==null}update(e,t=!1){if(!e)return[];let n=e.filter(o=>!o.onGround),i=new Set(n.map(o=>o.id));if(this.known===null)return this.known=i,t?n.filter((o,l)=>n.findIndex(d=>d.id===o.id)===l):[];let r=[],s=new Set;for(let o of n)this.known.has(o.id)||s.has(o.id)||(s.add(o.id),r.push(o));return this.known=i,r}reset(){this.known=null}};var Ii=class{constructor(e={}){this.listeners=new Set;this.config={enableDayNightCycle:e.enableDayNightCycle??!1,sunriseHour:6,sunsetHour:20,useBrowserTime:!0,...e},this.updateState(),this.config.enableDayNightCycle&&this.startAutoUpdate()}getCurrentState(){return this.currentState||this.updateState(),this.currentState}isEnabled(){return this.config.enableDayNightCycle||!1}updateConfig(e){let t=this.config.enableDayNightCycle;this.config={...this.config,...e},this.updateState(),this.config.enableDayNightCycle&&!t?this.startAutoUpdate():!this.config.enableDayNightCycle&&t&&this.updateInterval&&(clearInterval(this.updateInterval),this.updateInterval=void 0)}addListener(e){this.listeners.add(e)}removeListener(e){this.listeners.delete(e)}getTimeAwareColor(e){let t=this.getCurrentState();if(!this.isEnabled())return e.day;switch(t.timePhase){case"dawn":return e.dawn||this.blendColors(e.night,e.day,.3);case"day":return e.day;case"dusk":return e.dusk||this.blendColors(e.day,e.night,.3);case"night":return e.night;default:return e.day}}destroy(){this.updateInterval&&(clearInterval(this.updateInterval),this.updateInterval=void 0),this.listeners.clear()}updateState(){let e=xt(),t,n;if(!this.config.useBrowserTime&&this.config.timeZone){let g=new Intl.DateTimeFormat("en-US",{timeZone:this.config.timeZone,hour:"numeric",minute:"numeric",hour12:!1}).formatToParts(e);t=parseInt(g.find(m=>m.type==="hour")?.value||"0",10),n=parseInt(g.find(m=>m.type==="minute")?.value||"0",10)}else t=e.getHours(),n=e.getMinutes();let i=t+n/60,r,s=this.config.sunriseHour,o=this.config.sunsetHour,l=(s-1+24)%24,d=(s+.5)%24,c=(o-.5+24)%24,h=(o+1)%24,u=(g,m,p)=>m<=p?g>=m&&g<p:g>=m||g<p;u(i,l,d)?r="dawn":u(i,d,c)?r="day":u(i,c,h)?r="dusk":r="night";let f={isDaytime:r==="day"||r==="dawn",isNighttime:r==="night"||r==="dusk",isDawn:r==="dawn",isDusk:r==="dusk",currentHour:t,timePhase:r};!this.currentState||this.currentState.timePhase!==f.timePhase?(this.currentState=f,this.notifyListeners(f)):this.currentState=f}startAutoUpdate(){this.updateInterval=window.setInterval(()=>{this.updateState()},Po.UPDATE_INTERVAL)}notifyListeners(e){this.listeners.forEach(t=>{try{t(e)}catch(n){console.error("TimeOfDayManager: Error in listener callback:",n)}})}blendColors(e,t,n){let i=e.replace("#",""),r=t.replace("#",""),s=parseInt(i.substring(0,2),16),o=parseInt(i.substring(2,4),16),l=parseInt(i.substring(4,6),16),d=parseInt(r.substring(0,2),16),c=parseInt(r.substring(2,4),16),h=parseInt(r.substring(4,6),16),u=Math.round(s*(1-n)+d*n),f=Math.round(o*(1-n)+c*n),g=Math.round(l*(1-n)+h*n),m=u.toString(16).padStart(2,"0"),p=f.toString(16).padStart(2,"0"),y=g.toString(16).padStart(2,"0");return`#${m}${p}${y}`}};var xr={feels_like:"F\xF8les som",indoors:"Inne",sunrise:"Soloppgang",sunset:"Solnedgang",solar_noon:"Solens h\xF8ydepunkt",daylight:"Dagslengde",first_light:"Morgengry",last_light:"Kveldsskumring",moon:"M\xE5ne",in_duration:"om {duration}",daylight_day:"{delta} siden i g\xE5r",daylight_week:"{delta} siden forrige uke",daylight_month:"{delta} siden forrige m\xE5ned",shift_earlier:"{delta} tidligere",shift_later:"{delta} senere",shift_day:"{shift} enn i g\xE5r",shift_week:"{shift} enn forrige uke",shift_month:"{shift} enn forrige m\xE5ned",note_reading:"Leser v\xE6rmeldingen",note_writing:"Skriver notatet",uv_index:"UV-indeks",uv_low:"Lav",uv_moderate:"Moderat",uv_high:"H\xF8y",uv_very_high:"Sv\xE6rt h\xF8y",uv_extreme:"Ekstrem",rain_today:"Regn i dag",rain_now:"Regn n\xE5",dew_point:"Duggpunkt",visibility:"Sikt",cloud_cover:"Skydekke",gusts:"Vindkast",aqi:"Luftkvalitet",aqi_good:"God",aqi_moderate:"Moderat",aqi_sensitive:"Usunn for f\xF8lsomme",aqi_unhealthy:"Usunn",aqi_very_unhealthy:"Sv\xE6rt usunn",aqi_hazardous:"Farlig"},uh={en:{feels_like:"Feels like",indoors:"Indoors",sunrise:"Sunrise",sunset:"Sunset",solar_noon:"Solar noon",daylight:"Daylight",first_light:"First light",last_light:"Last light",moon:"Moon",in_duration:"in {duration}",daylight_day:"{delta} since yesterday",daylight_week:"{delta} since last week",daylight_month:"{delta} since last month",shift_earlier:"{delta} earlier",shift_later:"{delta} later",shift_day:"{shift} than yesterday",shift_week:"{shift} than last week",shift_month:"{shift} than last month",note_reading:"Reading the forecast",note_writing:"Writing the note",uv_index:"UV index",uv_low:"Low",uv_moderate:"Moderate",uv_high:"High",uv_very_high:"Very high",uv_extreme:"Extreme",rain_today:"Rain today",rain_now:"Rain now",dew_point:"Dew point",visibility:"Visibility",cloud_cover:"Cloud cover",gusts:"Gusts",aqi:"Air quality",aqi_good:"Good",aqi_moderate:"Moderate",aqi_sensitive:"Unhealthy for some",aqi_unhealthy:"Unhealthy",aqi_very_unhealthy:"Very unhealthy",aqi_hazardous:"Hazardous"},de:{feels_like:"Gef\xFChlt",indoors:"Innen",sunrise:"Sonnenaufgang",sunset:"Sonnenuntergang",solar_noon:"Sonnenh\xF6chststand",daylight:"Tagesl\xE4nge",first_light:"Morgend\xE4mmerung",last_light:"Abendd\xE4mmerung",moon:"Mond",in_duration:"in {duration}",daylight_day:"{delta} seit gestern",daylight_week:"{delta} seit letzter Woche",daylight_month:"{delta} seit letztem Monat",shift_earlier:"{delta} fr\xFCher",shift_later:"{delta} sp\xE4ter",shift_day:"{shift} als gestern",shift_week:"{shift} als letzte Woche",shift_month:"{shift} als letzten Monat",note_reading:"Vorhersage wird gelesen",note_writing:"Notiz wird geschrieben",uv_index:"UV-Index",uv_low:"Niedrig",uv_moderate:"M\xE4\xDFig",uv_high:"Hoch",uv_very_high:"Sehr hoch",uv_extreme:"Extrem",rain_today:"Regen heute",rain_now:"Regen jetzt",dew_point:"Taupunkt",visibility:"Sichtweite",cloud_cover:"Bew\xF6lkung",gusts:"B\xF6en",aqi:"Luftqualit\xE4t",aqi_good:"Gut",aqi_moderate:"M\xE4\xDFig",aqi_sensitive:"Ungesund f\xFCr Empfindliche",aqi_unhealthy:"Ungesund",aqi_very_unhealthy:"Sehr ungesund",aqi_hazardous:"Gef\xE4hrlich"},es:{feels_like:"Sensaci\xF3n t\xE9rmica",indoors:"Interior",sunrise:"Salida del sol",sunset:"Puesta del sol",solar_noon:"Mediod\xEDa solar",daylight:"Duraci\xF3n del d\xEDa",first_light:"Alba",last_light:"Anochecer",moon:"Luna",in_duration:"en {duration}",daylight_day:"{delta} desde ayer",daylight_week:"{delta} desde la semana pasada",daylight_month:"{delta} desde el mes pasado",shift_earlier:"{delta} antes",shift_later:"{delta} despu\xE9s",shift_day:"{shift} que ayer",shift_week:"{shift} que la semana pasada",shift_month:"{shift} que el mes pasado",note_reading:"Leyendo el pron\xF3stico",note_writing:"Escribiendo la nota",uv_index:"\xCDndice UV",uv_low:"Bajo",uv_moderate:"Moderado",uv_high:"Alto",uv_very_high:"Muy alto",uv_extreme:"Extremo",rain_today:"Lluvia hoy",rain_now:"Lluvia ahora",dew_point:"Punto de roc\xEDo",visibility:"Visibilidad",cloud_cover:"Nubosidad",gusts:"R\xE1fagas",aqi:"Calidad del aire",aqi_good:"Buena",aqi_moderate:"Moderada",aqi_sensitive:"Da\xF1ina para sensibles",aqi_unhealthy:"Da\xF1ina",aqi_very_unhealthy:"Muy da\xF1ina",aqi_hazardous:"Peligrosa"},fr:{feels_like:"Ressenti",indoors:"Int\xE9rieur",sunrise:"Lever du soleil",sunset:"Coucher du soleil",solar_noon:"Midi solaire",daylight:"Dur\xE9e du jour",first_light:"Aube",last_light:"Cr\xE9puscule",moon:"Lune",in_duration:"dans {duration}",daylight_day:"{delta} depuis hier",daylight_week:"{delta} depuis la semaine derni\xE8re",daylight_month:"{delta} depuis le mois dernier",shift_earlier:"{delta} plus t\xF4t",shift_later:"{delta} plus tard",shift_day:"{shift} qu\u2019hier",shift_week:"{shift} que la semaine derni\xE8re",shift_month:"{shift} que le mois dernier",note_reading:"Lecture des pr\xE9visions",note_writing:"R\xE9daction de la note",uv_index:"Indice UV",uv_low:"Faible",uv_moderate:"Mod\xE9r\xE9",uv_high:"\xC9lev\xE9",uv_very_high:"Tr\xE8s \xE9lev\xE9",uv_extreme:"Extr\xEAme",rain_today:"Pluie aujourd\u2019hui",rain_now:"Pluie en cours",dew_point:"Point de ros\xE9e",visibility:"Visibilit\xE9",cloud_cover:"Couverture nuageuse",gusts:"Rafales",aqi:"Qualit\xE9 de l'air",aqi_good:"Bonne",aqi_moderate:"Mod\xE9r\xE9e",aqi_sensitive:"Mauvaise pour les sensibles",aqi_unhealthy:"Mauvaise",aqi_very_unhealthy:"Tr\xE8s mauvaise",aqi_hazardous:"Dangereuse"},it:{feels_like:"Percepita",indoors:"Interno",sunrise:"Alba",sunset:"Tramonto",solar_noon:"Mezzogiorno solare",daylight:"Durata del giorno",first_light:"Prima luce",last_light:"Ultima luce",moon:"Luna",in_duration:"tra {duration}",daylight_day:"{delta} da ieri",daylight_week:"{delta} dalla settimana scorsa",daylight_month:"{delta} dal mese scorso",shift_earlier:"{delta} prima",shift_later:"{delta} dopo",shift_day:"{shift} rispetto a ieri",shift_week:"{shift} rispetto alla settimana scorsa",shift_month:"{shift} rispetto al mese scorso",note_reading:"Lettura delle previsioni",note_writing:"Scrittura della nota",uv_index:"Indice UV",uv_low:"Basso",uv_moderate:"Moderato",uv_high:"Alto",uv_very_high:"Molto alto",uv_extreme:"Estremo",rain_today:"Pioggia oggi",rain_now:"Pioggia ora",dew_point:"Punto di rugiada",visibility:"Visibilit\xE0",cloud_cover:"Copertura nuvolosa",gusts:"Raffiche",aqi:"Qualit\xE0 dell'aria",aqi_good:"Buona",aqi_moderate:"Moderata",aqi_sensitive:"Nociva per i sensibili",aqi_unhealthy:"Nociva",aqi_very_unhealthy:"Molto nociva",aqi_hazardous:"Pericolosa"},nl:{feels_like:"Voelt als",indoors:"Binnen",sunrise:"Zonsopkomst",sunset:"Zonsondergang",solar_noon:"Zonnemiddag",daylight:"Daglengte",first_light:"Ochtendschemering",last_light:"Avondschemering",moon:"Maan",in_duration:"over {duration}",daylight_day:"{delta} sinds gisteren",daylight_week:"{delta} sinds vorige week",daylight_month:"{delta} sinds vorige maand",shift_earlier:"{delta} eerder",shift_later:"{delta} later",shift_day:"{shift} dan gisteren",shift_week:"{shift} dan vorige week",shift_month:"{shift} dan vorige maand",note_reading:"Verwachting lezen",note_writing:"Notitie schrijven",uv_index:"UV-index",uv_low:"Laag",uv_moderate:"Matig",uv_high:"Hoog",uv_very_high:"Zeer hoog",uv_extreme:"Extreem",rain_today:"Regen vandaag",rain_now:"Regen nu",dew_point:"Dauwpunt",visibility:"Zicht",cloud_cover:"Bewolking",gusts:"Windstoten",aqi:"Luchtkwaliteit",aqi_good:"Goed",aqi_moderate:"Matig",aqi_sensitive:"Ongezond voor gevoeligen",aqi_unhealthy:"Ongezond",aqi_very_unhealthy:"Zeer ongezond",aqi_hazardous:"Gevaarlijk"},pl:{feels_like:"Odczuwalna",indoors:"Wewn\u0105trz",sunrise:"Wsch\xF3d s\u0142o\u0144ca",sunset:"Zach\xF3d s\u0142o\u0144ca",solar_noon:"Po\u0142udnie s\u0142oneczne",daylight:"D\u0142ugo\u015B\u0107 dnia",first_light:"\u015Awit",last_light:"Zmierzch",moon:"Ksi\u0119\u017Cyc",in_duration:"za {duration}",daylight_day:"{delta} od wczoraj",daylight_week:"{delta} od zesz\u0142ego tygodnia",daylight_month:"{delta} od zesz\u0142ego miesi\u0105ca",shift_earlier:"{delta} wcze\u015Bniej",shift_later:"{delta} p\xF3\u017Aniej",shift_day:"{shift} ni\u017C wczoraj",shift_week:"{shift} ni\u017C w zesz\u0142ym tygodniu",shift_month:"{shift} ni\u017C w zesz\u0142ym miesi\u0105cu",note_reading:"Czytanie prognozy",note_writing:"Pisanie notatki",uv_index:"Indeks UV",uv_low:"Niski",uv_moderate:"Umiarkowany",uv_high:"Wysoki",uv_very_high:"Bardzo wysoki",uv_extreme:"Ekstremalny",rain_today:"Deszcz dzi\u015B",rain_now:"Deszcz teraz",dew_point:"Punkt rosy",visibility:"Widoczno\u015B\u0107",cloud_cover:"Zachmurzenie",gusts:"Porywy",aqi:"Jako\u015B\u0107 powietrza",aqi_good:"Dobra",aqi_moderate:"Umiarkowana",aqi_sensitive:"Szkodliwa dla wra\u017Cliwych",aqi_unhealthy:"Szkodliwa",aqi_very_unhealthy:"Bardzo szkodliwa",aqi_hazardous:"Niebezpieczna"},pt:{feels_like:"Sensa\xE7\xE3o t\xE9rmica",indoors:"Interior",sunrise:"Nascer do sol",sunset:"P\xF4r do sol",solar_noon:"Meio-dia solar",daylight:"Dura\xE7\xE3o do dia",first_light:"Aurora",last_light:"Crep\xFAsculo",moon:"Lua",in_duration:"em {duration}",daylight_day:"{delta} desde ontem",daylight_week:"{delta} desde a semana passada",daylight_month:"{delta} desde o m\xEAs passado",shift_earlier:"{delta} mais cedo",shift_later:"{delta} mais tarde",shift_day:"{shift} do que ontem",shift_week:"{shift} do que na semana passada",shift_month:"{shift} do que no m\xEAs passado",note_reading:"Leitura da previs\xE3o",note_writing:"Escrita da nota",uv_index:"\xCDndice UV",uv_low:"Baixo",uv_moderate:"Moderado",uv_high:"Alto",uv_very_high:"Muito alto",uv_extreme:"Extremo",rain_today:"Chuva hoje",rain_now:"Chuva agora",dew_point:"Ponto de orvalho",visibility:"Visibilidade",cloud_cover:"Nebulosidade",gusts:"Rajadas",aqi:"Qualidade do ar",aqi_good:"Boa",aqi_moderate:"Moderada",aqi_sensitive:"M\xE1 para sens\xEDveis",aqi_unhealthy:"M\xE1",aqi_very_unhealthy:"Muito m\xE1",aqi_hazardous:"Perigosa"},ro:{feels_like:"Resim\u021Bit\u0103",indoors:"Interior",sunrise:"R\u0103s\u0103rit",sunset:"Apus",solar_noon:"Amiaza solar\u0103",daylight:"Durata zilei",first_light:"Zori",last_light:"Amurg",moon:"Lun\u0103",in_duration:"\xEEn {duration}",daylight_day:"{delta} fa\u021B\u0103 de ieri",daylight_week:"{delta} fa\u021B\u0103 de s\u0103pt\u0103m\xE2na trecut\u0103",daylight_month:"{delta} fa\u021B\u0103 de luna trecut\u0103",shift_earlier:"cu {delta} mai devreme",shift_later:"cu {delta} mai t\xE2rziu",shift_day:"{shift} dec\xE2t ieri",shift_week:"{shift} dec\xE2t s\u0103pt\u0103m\xE2na trecut\u0103",shift_month:"{shift} dec\xE2t luna trecut\u0103",note_reading:"Citesc prognoza",note_writing:"Scriu nota",uv_index:"Indice UV",uv_low:"Sc\u0103zut",uv_moderate:"Moderat",uv_high:"Ridicat",uv_very_high:"Foarte ridicat",uv_extreme:"Extrem",rain_today:"Ploaie azi",rain_now:"Ploaie acum",dew_point:"Punct de rou\u0103",visibility:"Vizibilitate",cloud_cover:"Nebulozitate",gusts:"Rafale",aqi:"Calitatea aerului",aqi_good:"Bun\u0103",aqi_moderate:"Moderat\u0103",aqi_sensitive:"Nociv\u0103 pentru sensibili",aqi_unhealthy:"Nociv\u0103",aqi_very_unhealthy:"Foarte nociv\u0103",aqi_hazardous:"Periculoas\u0103"},nb:xr,no:xr,nn:xr,uk:{feels_like:"\u0412\u0456\u0434\u0447\u0443\u0432\u0430\u0454\u0442\u044C\u0441\u044F \u044F\u043A",indoors:"\u0423 \u043F\u0440\u0438\u043C\u0456\u0449\u0435\u043D\u043D\u0456",sunrise:"\u0421\u0445\u0456\u0434 \u0441\u043E\u043D\u0446\u044F",sunset:"\u0417\u0430\u0445\u0456\u0434 \u0441\u043E\u043D\u0446\u044F",solar_noon:"\u0421\u043E\u043D\u044F\u0447\u043D\u0438\u0439 \u043F\u043E\u043B\u0443\u0434\u0435\u043D\u044C",daylight:"\u0422\u0440\u0438\u0432\u0430\u043B\u0456\u0441\u0442\u044C \u0434\u043D\u044F",first_light:"\u0421\u0432\u0456\u0442\u0430\u043D\u043E\u043A",last_light:"\u0412\u0435\u0447\u0456\u0440\u043D\u0456 \u0441\u0443\u0442\u0456\u043D\u043A\u0438",moon:"\u041C\u0456\u0441\u044F\u0446\u044C",in_duration:"\u0447\u0435\u0440\u0435\u0437 {duration}",daylight_day:"{delta} \u0437 \u0443\u0447\u043E\u0440\u0430\u0448\u043D\u044C\u043E\u0433\u043E \u0434\u043D\u044F",daylight_week:"{delta} \u0437 \u043C\u0438\u043D\u0443\u043B\u043E\u0433\u043E \u0442\u0438\u0436\u043D\u044F",daylight_month:"{delta} \u0437 \u043C\u0438\u043D\u0443\u043B\u043E\u0433\u043E \u043C\u0456\u0441\u044F\u0446\u044F",shift_earlier:"\u043D\u0430 {delta} \u0440\u0430\u043D\u0456\u0448\u0435",shift_later:"\u043D\u0430 {delta} \u043F\u0456\u0437\u043D\u0456\u0448\u0435",shift_day:"{shift}, \u043D\u0456\u0436 \u0443\u0447\u043E\u0440\u0430",shift_week:"{shift}, \u043D\u0456\u0436 \u043C\u0438\u043D\u0443\u043B\u043E\u0433\u043E \u0442\u0438\u0436\u043D\u044F",shift_month:"{shift}, \u043D\u0456\u0436 \u043C\u0438\u043D\u0443\u043B\u043E\u0433\u043E \u043C\u0456\u0441\u044F\u0446\u044F",note_reading:"\u0410\u043D\u0430\u043B\u0456\u0437 \u043F\u0440\u043E\u0433\u043D\u043E\u0437\u0443",note_writing:"\u041F\u0456\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u043D\u043E\u0442\u0430\u0442\u043A\u0438",uv_index:"\u0423\u0424-\u0456\u043D\u0434\u0435\u043A\u0441",uv_low:"\u041D\u0438\u0437\u044C\u043A\u0438\u0439",uv_moderate:"\u041F\u043E\u043C\u0456\u0440\u043D\u0438\u0439",uv_high:"\u0412\u0438\u0441\u043E\u043A\u0438\u0439",uv_very_high:"\u0414\u0443\u0436\u0435 \u0432\u0438\u0441\u043E\u043A\u0438\u0439",uv_extreme:"\u0415\u043A\u0441\u0442\u0440\u0435\u043C\u0430\u043B\u044C\u043D\u0438\u0439",rain_today:"\u0414\u043E\u0449 \u0441\u044C\u043E\u0433\u043E\u0434\u043D\u0456",rain_now:"\u0414\u043E\u0449 \u0437\u0430\u0440\u0430\u0437",dew_point:"\u0422\u043E\u0447\u043A\u0430 \u0440\u043E\u0441\u0438",visibility:"\u0412\u0438\u0434\u0438\u043C\u0456\u0441\u0442\u044C",cloud_cover:"\u0425\u043C\u0430\u0440\u043D\u0456\u0441\u0442\u044C",gusts:"\u041F\u043E\u0440\u0438\u0432\u0438",aqi:"\u042F\u043A\u0456\u0441\u0442\u044C \u043F\u043E\u0432\u0456\u0442\u0440\u044F",aqi_good:"\u0414\u043E\u0431\u0440\u0430",aqi_moderate:"\u041F\u043E\u043C\u0456\u0440\u043D\u0430",aqi_sensitive:"\u0428\u043A\u0456\u0434\u043B\u0438\u0432\u0430 \u0434\u043B\u044F \u0447\u0443\u0442\u043B\u0438\u0432\u0438\u0445",aqi_unhealthy:"\u0428\u043A\u0456\u0434\u043B\u0438\u0432\u0430",aqi_very_unhealthy:"\u0414\u0443\u0436\u0435 \u0448\u043A\u0456\u0434\u043B\u0438\u0432\u0430",aqi_hazardous:"\u041D\u0435\u0431\u0435\u0437\u043F\u0435\u0447\u043D\u0430"}};function qe(a){return a?.locale?.language||a?.language||"en"}function Ge(a){return`${qe(a)}|${a?.locale?.time_format??""}|${Se(a)??""}`}function Se(a){if(a?.locale?.time_zone!=="server")return;let e=a.config?.time_zone;if(e)try{return new Intl.DateTimeFormat("en",{timeZone:e}),e}catch{return}}function U(a,e,t={}){return hh(uh,a,e,t)}function hh(a,e,t,n={}){let i=qe(e).toLowerCase();return(a[i]?.[t]??a[i.split("-")[0]]?.[t]??a.en[t]).replace(/\{(\w+)\}/g,(s,o)=>n[o]??"")}function mh(a){let e=a?.locale;if(!e?.time_format)return;if(e.time_format==="12")return!0;if(e.time_format==="24")return!1;let t=e.time_format==="language"?qe(a):void 0;try{return new Date("January 1, 2023 22:00:00").toLocaleString(t).includes("10")}catch{return}}function Be(a,e){if(!a)return"--";let t=new Date(a);if(isNaN(t.getTime()))return"--";try{return ul(e,{hour:"numeric",minute:"2-digit"}).format(t)}catch{return t.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}}function ul(a,e){let t=mh(a),n={...e,timeZone:Se(a)};return t!==void 0&&(n.hourCycle=t?"h12":"h23"),new Intl.DateTimeFormat(a?qe(a):void 0,n)}function hl(a,e){try{let t=ul(e,{hour:"numeric",minute:"2-digit"}).formatToParts(a),n=t.filter(r=>r.type==="dayPeriod").map(r=>r.value).join("");return{time:t.filter(r=>r.type!=="dayPeriod").map(r=>r.value).join("").trim(),period:n}}catch{return{time:a.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}),period:""}}}function Ue(a,e){try{let t=new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23",timeZone:Se(e)}).formatToParts(a),n=i=>Number(t.find(r=>r.type===i)?.value??0);return n("hour")+n("minute")/60+n("second")/3600}catch{return a.getHours()+a.getMinutes()/60+a.getSeconds()/3600}}function Sr(a,e){let t=Math.round(Math.abs(a)*60),n=Math.floor(t/60),i=t%60,r=qe(e),s=Intl.DurationFormat;if(s&&e)try{return new s(r,{style:"narrow"}).format(n>0?{hours:n,minutes:i}:{minutes:i})}catch{}return r.toLowerCase().split("-")[0]==="uk"?n>0?`${n}\xA0\u0433\u043E\u0434 ${i}\xA0\u0445\u0432`:`${i}\xA0\u0445\u0432`:n>0?`${n}h ${i}m`:`${i}m`}function $i(a,e,t=!0){let n=Math.round(Math.abs(a)),i=t?n===0?"\xB1":a>0?"+":"\u2212":"",r=Math.floor(n/3600),s=Math.floor(n%3600/60),o=n%60,l=r?{hours:r,minutes:s}:s?{minutes:s,seconds:o}:{seconds:o};for(let f of Object.keys(l).slice(1))l[f]||delete l[f];let d=qe(e),c=Intl.DurationFormat;if(c&&e)try{let f=new c(d,n?{style:"narrow"}:{style:"narrow",secondsDisplay:"always"}).format(l);if(f)return i+f}catch{}let u=d.toLowerCase().split("-")[0]==="uk"?{hours:"\xA0\u0433\u043E\u0434",minutes:"\xA0\u0445\u0432",seconds:"\xA0\u0441"}:{hours:"h",minutes:"m",seconds:"s"};return i+Object.entries(l).map(([f,g])=>`${g}${u[f]}`).join(" ")}function Cr(a,e){let t=Se(e);if(t)try{let n=new Intl.DateTimeFormat("en-US",{timeZone:t,hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric"}).formatToParts(new Date(a)),i=s=>Number(n.find(o=>o.type===s)?.value),r=Date.UTC(i("year"),i("month")-1,i("day"),i("hour"),i("minute"),i("second"));if(Number.isFinite(r))return r-Math.floor(a/1e3)*1e3}catch{}return-new Date(a).getTimezoneOffset()*6e4}function Ar(a,e){let t=a.getFullYear(),n=a.getMonth()+1,i=a.getDate();try{let s=new Intl.DateTimeFormat("en-GB",{year:"numeric",month:"numeric",day:"numeric",timeZone:Se(e)}).formatToParts(a),o=l=>Number(s.find(d=>d.type===l)?.value);[o("year"),o("month"),o("day")].every(Number.isFinite)&&([t,n,i]=[o("year"),o("month"),o("day")])}catch{}let r=new Date(Date.UTC(t,n-1,0)).getUTCDate();return Math.round((Date.UTC(t,n-1,i)-Date.UTC(t,n-2,Math.min(i,r)))/864e5)}function qi(a,e){let t=a.match(/^(.*?)\s?([AaPp]\.?\s?[Mm]\.?)$/);return t?`${M(t[1])}<span class="${e}">${M(t[2])}</span>`:M(a)}var ml=["humidity","wind","pressure","sun","uv","rain"],fl=["humidity","wind","pressure","sun"];function Tr(a){let e=a.metrics,t=Array.isArray(e)?e:typeof e=="string"?e.split(","):null;if(!t)return[...fl];let n=[];for(let i of t){let r=String(i).trim().toLowerCase();ml.includes(r)&&!n.includes(r)&&n.push(r)}return n}var Gi=[3,6,8,11],pl=["low","moderate","high","very_high","extreme"];function kn(a){let e=a.uv_levels,t=Array.isArray(e)?e:typeof e=="string"?e.split(","):null;if(!t||t.length!==4)return Gi;let n=t.map(i=>typeof i=="number"?i:parseFloat(String(i)));return n.every((i,r)=>isFinite(i)&&(r===0||i>n[r-1]))?n:Gi}function En(a,e=Gi){let t=Math.round(a),n=0;for(;n<4&&t>=e[n];)n++;return pl[n]}var fh={"clear-night":"Clear, night",cloudy:"Cloudy",exceptional:"Exceptional",fog:"Fog",hail:"Hail",lightning:"Lightning","lightning-rainy":"Lightning, rainy",partlycloudy:"Partly cloudy",pouring:"Pouring",rainy:"Rainy",snowy:"Snowy","snowy-rainy":"Snowy, rainy",sunny:"Sunny",windy:"Windy","windy-variant":"Windy, cloudy"};function ph(a,e){try{let t=a.formatEntityState?.(e);if(t&&t!==e.state)return t}catch{}return Rt(fh,e.state)||e.state}var kr=a=>{if(a==null||a==="")return null;let e=typeof a=="number"?a:parseFloat(String(a));return isFinite(e)?e:null};function Er(a,e){return(e.uv_entity?kr(a?.states[e.uv_entity]?.state):null)??kr(e.entity?a?.states[e.entity]?.attributes?.uv_index:void 0)}function gl(a,e,t){if(t===null||!isFinite(t))return{text:"--",level:null};let n=En(t,kn(e));return{text:`${ft(Math.max(0,Math.round(t)),a)} ${Mr(a,n)}`,level:n}}function Mr(a,e){return U(a,`uv_${e}`)}function Pn(a,e,t){let n=/\bin\b|inch/i.test(e)?2:1;return`${ft(Math.max(0,a),t,n)} ${e}`.trim()}function Ce(a,e,t){let n=e?a?.states[e]:void 0,i=kr(n?.state);return i===null?null:{value:i,unit:typeof n?.attributes?.unit_of_measurement=="string"?n.attributes.unit_of_measurement:t}}var Bi=(a,e)=>U(a,e?"rain_now":"rain_today"),gh=180;function yl(a,e){let t=e.note_entity?a?.states[e.note_entity]:void 0;if(!t)return null;let n=o=>typeof o=="string"?o.trim():"",i=t.state==="unknown"||t.state==="unavailable"?"":n(t.state),r=n(t.attributes?.[e.note_attribute||"note"]);if(!i&&!r)return null;let s=Date.parse(t.attributes?.generated_at);return{line:i||r,note:r||i,writtenAt:Number.isNaN(s)?null:s}}function wl(a,e){let t=Number(e.note_max_age??gh);return a.writtenAt===null||!(t>0)?null:a.writtenAt+t*6e4}function Pr(a,e){return a?wh(a,e):{temperature:"--",weatherCondition:"",location:e.name||"",humidity:"--",pressure:"--",pressureValue:null,feelsLike:null,windSpeed:"--",windSpeedValue:0,windBearing:null,indoorTemperature:"--",indoorHumidity:"--",uv:null}}var yh={N:0,NNE:22.5,NE:45,ENE:67.5,E:90,ESE:112.5,SE:135,SSE:157.5,S:180,SSW:202.5,SW:225,WSW:247.5,W:270,WNW:292.5,NW:315,NNW:337.5};function Mn(a){let e=typeof a=="number"?a:typeof a=="string"?parseFloat(a):NaN;return isFinite(e)?(e%360+360)%360:typeof a=="string"?yh[a.trim().toUpperCase()]??null:null}function Ve(a){return Number(a.temperature_decimals)===1?1:0}function wh(a,e){if(!e.entity)throw new Error("Weather entity is required");let t=a.states[e.entity];if(!t)throw new Error(`Entity ${e.entity} not found`);let n;if(e.outdoor_sensor_entity){let x=a.states[e.outdoor_sensor_entity];x&&x.state&&!isNaN(parseFloat(x.state))?n=parseFloat(x.state):n=t.attributes.temperature}else n=t.attributes.temperature;let i=Ve(e),r=x=>ft(i?x:Math.round(x),a,i),s=n!=null&&!isNaN(n)?r(n):"--",o=ph(a,t),l=e.name||t.attributes.friendly_name||"",d=x=>{let E=typeof x=="number"?x:parseFloat(x);return isFinite(E)?ft(Math.round(E),a)+"%":null},c="--";if(e.humidity_sensor_entity){let x=a.states[e.humidity_sensor_entity];c=x&&d(x.state)||d(t.attributes.humidity)||"--"}else c=d(t.attributes.humidity)||"--";let h="--",u=10,f=(x,E)=>{let L=typeof x=="number"?x:parseFloat(x);return isFinite(L)?(u=Ht(L,E||"km/h"),h=ft(Math.round(L),a)+" "+(E||"km/h"),!0):!1},g=e.wind_speed_sensor_entity?a.states[e.wind_speed_sensor_entity]:void 0;g&&f(g.state,g.attributes?.unit_of_measurement)||f(t.attributes.wind_speed,t.attributes.wind_speed_unit);let m=e.wind_direction_sensor_entity?a.states[e.wind_direction_sensor_entity]:void 0,p=Mn(m?.state)??Mn(t.attributes.wind_bearing),y=(x,E)=>{let L=typeof x=="number"?x:parseFloat(x);if(!isFinite(L))return null;let O=E.toLowerCase()==="inhg"?2:0;return ft(L,a,O)+" "+E},_=x=>{let E=typeof x=="number"?x:parseFloat(x);return isFinite(E)?E:null},w="--",v=null;if(e.pressure_sensor_entity){let x=a.states[e.pressure_sensor_entity];if(x){let E=x.attributes.unit_of_measurement||"hPa",L=y(x.state,E);L&&(w=L,v=_(x.state))}if(w==="--"&&t.attributes.pressure!==void 0){let E=t.attributes.pressure_unit||"hPa";w=y(t.attributes.pressure,E)||"--",v=_(t.attributes.pressure)}}else if(t.attributes.pressure!==void 0){let x=t.attributes.pressure_unit||"hPa";w=y(t.attributes.pressure,x)||"--",v=_(t.attributes.pressure)}let b=null,S;if(e.feels_like_entity&&(S=a.states[e.feels_like_entity]?.state),S===void 0&&t.attributes.apparent_temperature!==void 0&&(S=t.attributes.apparent_temperature),S!==void 0){let x=typeof S=="number"?S:parseFloat(S);isFinite(x)&&(b=r(x)+"\xB0")}let C="--";if(e.indoor_temperature_entity){let x=a.states[e.indoor_temperature_entity];x&&x.state&&!isNaN(parseFloat(x.state))&&(C=r(parseFloat(x.state))+"\xB0")}let A="--";if(e.indoor_humidity_entity){let x=a.states[e.indoor_humidity_entity];x&&x.state&&!isNaN(parseFloat(x.state))&&(A=ft(Math.round(parseFloat(x.state)),a)+"%")}let T;if(e.sun_entity){let x=a.states[e.sun_entity];x&&(T={sunrise:x.attributes.next_rising||null,sunset:x.attributes.next_setting||null,dawn:x.attributes.next_dawn||null,dusk:x.attributes.next_dusk||null,noon:x.attributes.next_noon||null,elevation:x.attributes.elevation??null,aboveHorizon:x.state==="above_horizon"})}return{temperature:s,weatherCondition:o,location:l,humidity:c,windSpeed:h,windSpeedValue:u,windBearing:p,pressure:w,pressureValue:v,feelsLike:b,indoorTemperature:C,indoorHumidity:A,uv:Er(a,e),sun:T}}var _h=["humidity","wind","pressure","sun","uv","rain","aqi","feels_like","dew_point","visibility","cloud_cover","gust","uv_max","rain_event","rain_week","rain_month","rain_year","sensor"],On={humidity:"humidity",wind:"wind_speed",pressure:"pressure",uv:"uv_index",feels_like:"apparent_temperature",dew_point:"dew_point",visibility:"visibility",cloud_cover:"cloud_coverage",gust:"wind_gust_speed"},Lr=["uv_max","rain_event","rain_week","rain_month","rain_year"],vh=a=>a!=="sun"&&!Object.prototype.hasOwnProperty.call(On,a);var _l=a=>typeof a=="string"&&_h.includes(a),Ui=a=>typeof a=="string"&&a.trim()?a.trim():void 0;function bh(a){if(typeof a=="string"){let l=a.trim().toLowerCase();return _l(l)?{type:l,view:Lr.includes(l)}:null}if(!a||typeof a!="object")return null;let e=a,t=typeof e.type=="string"?e.type.trim().toLowerCase():"";if(!_l(t))return null;let n={type:t,view:e.view===!0||Lr.includes(t)},i=Ui(e.entity);i&&(n.entity=i);let r=Ui(e.direction_entity);t==="wind"&&r&&(n.direction_entity=r);let s=Ui(e.rate_entity);t==="rain"&&s&&(n.rate_entity=s);let o=Ui(e.name);return o&&(n.name=o),n}function Dn(a){let e=a.readings;if(Array.isArray(e))return e.map(bh).filter(r=>!!r);let t=[],n=r=>{let s=Object.fromEntries(Object.entries(r).filter(([,o])=>o!==void 0&&o!==""));t.push({...s,view:!!r.view||Lr.includes(r.type)})},i=Tr(a);for(let r of i){if(r==="sun"){a.show_sun!==!1&&n({type:"sun"});continue}r==="humidity"?n({type:"humidity",entity:a.humidity_sensor_entity}):r==="wind"?n({type:"wind",entity:a.wind_speed_sensor_entity,direction_entity:a.wind_direction_sensor_entity}):r==="pressure"?n({type:"pressure",entity:a.pressure_sensor_entity}):r==="uv"?n({type:"uv",entity:a.uv_entity}):r==="rain"&&n({type:"rain",entity:a.rain_entity,rate_entity:a.rain_rate_entity})}!i.includes("wind")&&(a.wind_speed_sensor_entity||a.wind_direction_sensor_entity)&&n({type:"wind",entity:a.wind_speed_sensor_entity,direction_entity:a.wind_direction_sensor_entity,view:!0}),!i.includes("uv")&&a.uv_entity&&n({type:"uv",entity:a.uv_entity,view:!0}),!i.includes("rain")&&(a.rain_entity||a.rain_rate_entity)&&n({type:"rain",entity:a.rain_entity,rate_entity:a.rain_rate_entity,view:!0}),a.uv_max_entity&&n({type:"uv_max",entity:a.uv_max_entity});for(let r of["rain_event","rain_week","rain_month","rain_year"]){let s=a[`${r}_entity`];s&&n({type:r,entity:s})}return t}var Dr=["metrics","show_sun","humidity_sensor_entity","wind_speed_sensor_entity","wind_direction_sensor_entity","pressure_sensor_entity","uv_entity","uv_max_entity","rain_entity","rain_rate_entity","rain_event_entity","rain_week_entity","rain_month_entity","rain_year_entity"],Ln=a=>a?.entity&&!a.entity.startsWith("weather.")?a.entity:void 0;function vl(a){if(!Array.isArray(a.readings))return a;let e=Dn(a),t=o=>e.find(l=>l.type===o),n={...a};for(let o of Dr)delete n[o];let i=t("wind"),r=t("rain"),s={humidity_sensor_entity:Ln(t("humidity")),wind_speed_sensor_entity:Ln(i),wind_direction_sensor_entity:i?.direction_entity,pressure_sensor_entity:Ln(t("pressure")),uv_entity:Ln(t("uv")),uv_max_entity:t("uv_max")?.entity,rain_entity:Ln(r),rain_rate_entity:r?.rate_entity,rain_event_entity:t("rain_event")?.entity,rain_week_entity:t("rain_week")?.entity,rain_month_entity:t("rain_month")?.entity,rain_year_entity:t("rain_year")?.entity};for(let[o,l]of Object.entries(s))l&&(n[o]=l);return n}var bl=a=>a.map((e,t)=>({r:e,i:t})).filter(({r:e})=>!e.view&&!(vh(e.type)&&!e.entity)),xl=a=>[...new Set(a.flatMap(e=>[e.entity,e.direction_entity,e.rate_entity]).filter(e=>!!e))];var Or=[51,101,151,201,301],xh=["good","moderate","sensitive","unhealthy","very_unhealthy","hazardous"];function Sl(a){let e=a.aqi_levels,t=Array.isArray(e)?e:typeof e=="string"?e.split(","):null;if(!t||t.length!==5)return Or;let n=t.map(i=>typeof i=="number"?i:parseFloat(String(i)));return n.every((i,r)=>isFinite(i)&&(r===0||i>n[r-1]))?n:Or}function Cl(a,e=Or){let t=Math.round(a),n=0;for(;n<5&&t>=e[n];)n++;return xh[n]}var Rr=a=>{if(a==null||a==="")return null;let e=typeof a=="number"?a:parseFloat(String(a));return isFinite(e)?e:null},Al=(a,e,t)=>{let n=t.entity?.startsWith("weather.")?t.entity:e.entity;return n?a?.states[n]:void 0},Sh=(a,e)=>e.entity&&!e.entity.startsWith("weather.")?a?.states[e.entity]:void 0;function $t(a,e,t,n,i=""){let r=Sh(a,t),s=Rr(r?.state);if(s!==null)return{value:s,unit:typeof r?.attributes?.unit_of_measurement=="string"?r.attributes.unit_of_measurement:i};let o=Rt(On,t.type);if(!o)return{value:null,unit:""};let l=Al(a,e,t),d=n?l?.attributes?.[n]:void 0;return{value:Rr(l?.attributes?.[o]),unit:typeof d=="string"?d:i}}var Rn=(a,e)=>e?`${a} ${e}`:a,St="--",Vi=(a,e,t)=>bn(a,`ui.card.weather.attributes.${e}`,U(a,t)),Ch={temperature:"thermometer",apparent_temperature:"thermometer",humidity:"humidity",moisture:"humidity",pressure:"pressure",atmospheric_pressure:"pressure",wind_speed:"wind",precipitation:"rain",precipitation_intensity:"rain",illuminance:"noon",irradiance:"noon",aqi:"aqi",pm25:"aqi",pm10:"aqi",pm1:"aqi",carbon_dioxide:"aqi",carbon_monoxide:"aqi",nitrogen_dioxide:"aqi",ozone:"aqi",sulphur_dioxide:"aqi",volatile_organic_compounds:"aqi",volatile_organic_compounds_parts:"aqi",distance:"eye"},Ah=(a,e)=>U(a,`aqi_${e}`);function Th(a,e){let t=e.sun_entity?a?.states[e.sun_entity]:void 0,n=t?.state==="above_horizon",i=t?Be(n?t.attributes?.next_setting:t.attributes?.next_rising,a):St;return{label:U(a,n?"sunset":"sunrise"),icon:n?"sunset":"sunrise",html:qi(i,"awc-ampm"),text:i}}function Hr(a,e,t){let n=(s,o=0)=>ft(o?s:Math.round(s),a,o),i=s=>`${ft(Ve(e)?s:Math.round(s),a,Ve(e))}\xB0`,r=(s,o,l)=>({label:s,icon:o,html:M(l),text:l});switch(t.type){case"humidity":{let{value:s}=$t(a,e,t);return r(bn(a,"ui.card.weather.attributes.humidity","Humidity"),"humidity",s===null?St:`${n(s)}%`)}case"wind":{let{value:s,unit:o}=$t(a,e,t,"wind_speed_unit","km/h"),l=t.direction_entity?a?.states[t.direction_entity]?.state:void 0,d=Mn(l)??Mn(Al(a,e,t)?.attributes?.wind_bearing);return{...r(bn(a,"ui.card.weather.attributes.wind_speed","Wind"),"wind",s===null?St:Rn(n(s),o||"km/h")),bearing:d}}case"pressure":{let{value:s,unit:o}=$t(a,e,t,"pressure_unit","hPa"),l=o||"hPa";return{...r(bn(a,"ui.card.weather.attributes.air_pressure","Pressure"),"pressure",s===null?St:Rn(n(s,l.toLowerCase()==="inhg"?2:0),l)),pressure:s}}case"sun":return Th(a,e);case"uv":{let{value:s}=$t(a,e,t),o=gl(a,e,s);return{label:U(a,"uv_index"),icon:"noon",html:M(o.text),text:o.text,level:o.level}}case"rain":{let s=Ce(a,t.rate_entity,"mm/h"),o=Ce(a,t.entity,"mm"),l=!!s&&s.value>0,d=l?s:o;return r(Bi(a,l),"rain",d?Pn(d.value,d.unit,a):St)}case"aqi":{let{value:s}=$t(a,e,t);if(s===null)return{label:U(a,"aqi"),icon:"aqi",html:St,text:St,level:null};let o=Cl(s,Sl(e)),l=n(Math.max(0,s)),d=Ah(a,o);return{label:U(a,"aqi"),icon:"aqi",html:M(`${l} ${d}`),text:`${l} ${d}`,value:l,word:d,level:o}}case"feels_like":{let{value:s}=$t(a,e,t);return r(U(a,"feels_like"),"thermometer",s===null?St:i(s))}case"dew_point":{let{value:s}=$t(a,e,t);return r(Vi(a,"dew_point","dew_point"),"thermometer",s===null?St:i(s))}case"visibility":{let{value:s,unit:o}=$t(a,e,t,"visibility_unit","km");return r(Vi(a,"visibility","visibility"),"eye",s===null?St:Rn(n(s,s<10?1:0),o))}case"cloud_cover":{let{value:s}=$t(a,e,t);return r(Vi(a,"cloud_coverage","cloud_cover"),"cloud",s===null?St:`${n(s)}%`)}case"gust":{let{value:s,unit:o}=$t(a,e,t,"wind_speed_unit","km/h");return r(Vi(a,"wind_gust_speed","gusts"),"wind",s===null?St:Rn(n(s),o||"km/h"))}case"sensor":{let s=t.entity?a?.states[t.entity]:void 0,o=t.name||(typeof s?.attributes?.friendly_name=="string"?s.attributes.friendly_name:t.entity??""),l=Rt(Ch,String(s?.attributes?.device_class??""))??"pressure";if(!s||s.state==="unavailable"||s.state==="unknown")return r(o,l,St);let d;try{d=a?.formatEntityState?.(s)}catch{}if(!d||d===s.state){let c=Rr(s.state),h=typeof s.attributes?.unit_of_measurement=="string"?s.attributes.unit_of_measurement:"";d=c===null?s.state:Rn(ft(c,a,Math.min(2,(String(s.state).split(".")[1]??"").length)),h)}return r(o,l,d)}default:{let s=Ce(a,t.entity,t.type==="uv_max"?"":"mm");return r(t.type,t.type==="uv_max"?"noon":"rain",s?t.type==="uv_max"?n(s.value):Pn(s.value,s.unit,a):St)}}}function Fr(a){return a&&typeof a=="object"&&typeof a.action=="string"?a:void 0}function Yi(a,e){return{entity:e,tap_action:Fr(a?.tap_action),hold_action:Fr(a?.hold_action),double_tap_action:Fr(a?.double_tap_action)}}function Ye(a){return!!a&&a.action!=="none"}function Tl(a){return a.tap_action?Ye(a.tap_action):!!a.entity}function Hn(a,e,t,n={}){let i=e[`${t}_action`],r=i&&Object.prototype.hasOwnProperty.call(n,i.action)?n[i.action]:void 0;if(r){r(t);return}if(t==="tap"&&!i){e.entity&&a.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:e.entity},bubbles:!0,composed:!0}));return}Ye(i)&&a.dispatchEvent(new CustomEvent("hass-action",{detail:{config:e,action:t},bubbles:!0,composed:!0}))}function Ki(a,e,t,n={}){if(a.dataset.actionsBound)return;a.dataset.actionsBound="1";let i=null,r=!1,s,o,l=()=>{clearTimeout(s),s=void 0},d=()=>{i=null,l()},c=()=>{Ye(t().double_tap_action)?o?(clearTimeout(o),o=void 0,Hn(e,t(),"double_tap",n)):o=setTimeout(()=>{o=void 0,Hn(e,t(),"tap",n)},250):Hn(e,t(),"tap",n)},h=u=>u.target!==a&&!!u.target?.closest?.('button, a, input, [role="slider"], [role="radio"]');a.addEventListener("pointerdown",u=>{u.button!==0||h(u)||(i={x:u.clientX,y:u.clientY},r=!1,l(),Ye(t().hold_action)&&(s=setTimeout(()=>{s=void 0,r=!0,Hn(e,t(),"hold",n)},500)))}),a.addEventListener("pointermove",u=>{i&&Math.hypot(u.clientX-i.x,u.clientY-i.y)>10&&d()}),a.addEventListener("pointerup",()=>{let u=!!i&&!r;d(),u&&c()}),a.addEventListener("pointercancel",d),a.addEventListener("pointerleave",d),a.addEventListener("keydown",u=>{u.key!=="Enter"&&u.key!==" "||u.target!==a||!Tl(t())||(u.preventDefault(),Hn(e,t(),"tap",n))}),a.addEventListener("contextmenu",u=>{Ye(t().hold_action)&&u.preventDefault()})}function Fn(a,e,t){Tl(e)?(a.setAttribute("role","button"),a.tabIndex=0,a.style.cursor="pointer"):(t?a.setAttribute("role",t):a.removeAttribute("role"),a.removeAttribute("tabindex"),a.style.cursor="");let n=Ye(e.hold_action);a.style.userSelect=n?"none":"",a.style.setProperty("-webkit-user-select",n?"none":""),a.style.setProperty("-webkit-touch-callout",n?"none":"")}var Wr=new Map;function de(a,e){let t=Wr.get(a);if(t)return t;let n=new Promise((i,r)=>{let o=Array.from(document.querySelectorAll("script[src]")).find(c=>/animated-weather-card(?:\.min)?\.js/.test(c.src)),l=o?o.src.replace(/animated-weather-card(\.min)?\.js/,`${a}$1.js`):`${a}.js`,d=document.createElement("script");d.src=l,d.type="module",d.async=!0,d.onload=()=>e()?i():r(new Error(`${l} loaded but registered nothing`)),d.onerror=()=>r(new Error(`Failed to load ${l}`)),document.head.appendChild(d)});return n.catch(()=>Wr.delete(a)),Wr.set(a,n),n}function Wn(a){return de("animated-weather-card-editor",()=>!!customElements.get(a))}var kl={humidity:"m12.1 2.2c-4.7 6.5-7.1 10.9-7.1 13.6 0 4 3.4 7.2 7.5 7.2 4.1 0 7.5-3.2 7.5-7.2 0-2.7-2.4-7.1-7.1-13.6-.1-.1-.2-.2-.4-.2-.2 0-.3.1-.4.2",rain:"m5.16 9.5v.05h-.11c-1.69 0-3.05 1.45-3.05 3.22 0 1.78 1.36 3.23 3.05 3.23h13.24c2.6 0 4.71-2.18 4.71-4.86 0-2.69-2.11-4.87-4.71-4.87-.44 0-.87.07-1.29.18-1.07-2.09-3.19-3.45-5.55-3.45-3.48 0-6.29 2.91-6.29 6.5M18 18.5v3.89c0 .27.22.5.5.5.28 0 .5-.23.5-.5v-3.89c0-.28-.22-.5-.5-.5-.28 0-.5.22-.5.5m-4 0v2c0 .28.22.5.5.5.28 0 .5-.22.5-.5v-2c0-.28-.22-.5-.5-.5-.28 0-.5.22-.5.5m-4 0v3.89c0 .27.22.5.5.5.28 0 .5-.23.5-.5v-3.89c0-.28-.22-.5-.5-.5-.28 0-.5.22-.5.5m-4 0v2c0 .28.22.5.5.5.28 0 .5-.22.5-.5v-2c0-.28-.22-.5-.5-.5-.28 0-.5.22-.5.5",wind:"m14.4 5c-.4 0-.7.3-.7.8 0 .4.3.7.7.7h.3c1.3 0 2.3 1 2.3 2.3 0 1.2-1 2.2-2.3 2.2h-10.4c-1.3 0-2.3 1-2.3 2.3 0 1.2 1 2.2 2.3 2.2h.8c.5 0 .8-.3.8-.7 0-.5-.3-.8-.8-.8h-.8c-.5 0-.8-.3-.8-.7 0-.5.3-.8.8-.8h10.4c2.1 0 3.8-1.7 3.8-3.7 0-2.1-1.7-3.8-3.8-3.8zm6.2 3.8c0 .4.3.7.8.7.3 0 .6.3.6.7 0 .5-.3.8-.7.8h-2.5c-.5 0-.8.3-.8.7 0 .5.3.8.8.8h2.5c1.2 0 2.2-1 2.2-2.3 0-1.2-.9-2.2-2.1-2.2-.5 0-.8.3-.8.8m-12.8 5.2c-.5 0-.8.3-.8.8 0 .4.3.7.8.7h6.1c.6 0 1.1.6 1.1 1.3 0 .6-.5 1.2-1.1 1.2h-.1c-.4 0-.7.3-.7.8 0 .4.3.7.7.7h.1c1.5 0 2.6-1.2 2.6-2.7 0-1.6-1.1-2.8-2.6-2.8zm0 0m-1-6c-.5 0-.8.3-.8.8 0 .4.3.7.8.7h4.9c.5 0 .8-.3.8-.7 0-.5-.3-.8-.8-.8zm11.5 6.5c-.5 0-.8.3-.8.8 0 .4.3.7.8.7h2.5c.4 0 .7.3.7.8 0 .4-.3.7-.7.7h-.8c-.4 0-.7.3-.7.8 0 .4.3.7.7.7h.8c1.2 0 2.2-1 2.2-2.2 0-1.3-1-2.3-2.2-2.3z",cloud:"m5.16 12.5v.05h-.11c-1.69 0-3.05 1.45-3.05 3.22 0 1.78 1.36 3.23 3.05 3.23h13.24c2.6 0 4.71-2.18 4.71-4.86 0-2.69-2.11-4.87-4.71-4.87-.44 0-.87.07-1.29.18-1.07-2.09-3.19-3.45-5.55-3.45-3.48 0-6.29 2.91-6.29 6.5",thermometer:"m10 5.5a2.5 2.5 0 0 1 5 0v8.7a4.6 4.6 0 1 1-5 0zm1.5 0v9.4a3.1 3.1 0 1 0 2 0v-9.4a1 1 0 0 0-2 0zm.5 4.5a.5.5 0 0 1 1 0v7h-1zm-1.1 7.9a1.6 1.6 0 1 1 3.2 0 1.6 1.6 0 1 1-3.2 0z",eye:"m2.5 12.5c2.5-5 6.5-7 10-7s7.5 2 10 7c-2.5 5-6.5 7-10 7s-7.5-2-10-7zm1.8 0c2.3 3.9 5.3 5.5 8.2 5.5s5.9-1.6 8.2-5.5c-2.3-3.9-5.3-5.5-8.2-5.5s-5.9 1.6-8.2 5.5zm5.2 0a3 3 0 1 1 6 0 3 3 0 1 1-6 0z",aqi:"m5 19.5c0-8.5 5-14 15-14.5-.5 10-6 15-14.5 15zm2 -.5l8.6-8.6-.8-.8-8.6 8.6z",pressure:"m5.1 20.9a10.5 10.5 0 1 1 14.8 0 .8.8 0 0 1-1-1 9 9 0 1 0-12.8 0 .8.8 0 0 1-1 1zm6.8-7.9l4.1-4.9a.8.8 0 0 1 1.2 1l-4.1 4.9a.8.8 0 0 1-1.2-1zm-1.5.5a2.1 2.1 0 1 1 4.2 0 2.1 2.1 0 1 1-4.2 0z",sunrise:"m6.9 15.4c0 .7.2 1.5.5 2.2h-4.7c-.4 0-.7.3-.7.7 0 .4.3.7.7.7h5.9c.1 0 .3 0 .4-.1.3-.2.4-.7.2-1-.5-.7-.9-1.7-.9-2.5 0-2.2 1.9-4 4.2-4 2.3 0 4.2 1.8 4.2 4 0 .9-.3 1.7-.8 2.4-.1.1-.2.3-.2.5 0 .4.3.7.7.7h5.9c.9 0 .9-1.4 0-1.4h-4.6c.3-.7.4-1.4.4-2.2 0-3-2.5-5.4-5.6-5.4-3.1 0-5.6 2.4-5.6 5.4m4.9-9.7v1.9c0 .4.3.7.7.7.4 0 .7-.3.7-.7v-1.9c0-.4-.3-.7-.7-.7-.4 0-.7.3-.7.7m7.1 2.3l-1.4 1.4c-.3.2-.3.7 0 1 .3.3.7.3 1 0l1.4-1.4c.3-.2.3-.7 0-1-.1-.1-.3-.2-.5-.2-.2 0-.4.1-.5.2m-13.8 1.1l1.4 1.3c.3.3.7.3 1 0 .3-.3.3-.7 0-1l-1.4-1.4c-.1-.1-.3-.2-.5-.2-.6 0-1 .7-.5 1.3m15.2 5.5c-1 0-1 1.4 0 1.4h2c.9 0 .9-1.4 0-1.4zm-17.6 0c-.9 0-.9 1.4 0 1.4h2c1 0 1-1.4 0-1.4zm9.4.6l-1.7 2c-.2.2-.2.5 0 .7.2.2.6.1.7-.1l.9-1v3.7c0 .3.2.5.5.5.3 0 .5-.2.5-.5v-3.7l.9 1c.1.2.5.3.7.1.2-.2.2-.5 0-.7l-1.7-2c0 0-.1-.1-.1-.1-.1-.1-.2-.1-.3-.1-.1 0-.3.1-.4.2",sunset:"m11.8 14.7v2.9l-.6-.6c-.3-.3-.7-.3-1 0-.3.2-.3.7 0 .9l1.8 1.8c0 .1.1.2.2.2.1.1.2.1.3.1.1 0 .2 0 .3-.1.1 0 .2-.1.3-.2l1.7-1.8c.3-.2.3-.7 0-.9-.3-.3-.7-.3-1 0l-.6.6v-2.9c0-.5-.4-.7-.7-.7-.3 0-.7.2-.7.7m-4.9-1.8c0 .7.1 1.4.4 2.1h-4.6c-.4 0-.7.3-.7.8 0 .4.3.7.7.7h5.9c.4 0 .7-.3.7-.7 0-.1 0-.1 0-.1 0-.2-.1-.3-.2-.5-.5-.8-.8-1.6-.8-2.3 0-2.5 1.9-4.4 4.2-4.4 2.3 0 4.2 1.9 4.2 4.4 0 .8-.3 1.5-.8 2.3-.1.2-.2.3-.2.5 0 0 0 0 0 .1 0 .4.3.7.7.7h5.9c.9 0 .9-1.5 0-1.5h-4.6c.3-.7.4-1.4.4-2.1 0-3.3-2.5-5.9-5.6-5.9-3.1 0-5.6 2.6-5.6 5.9",indoor:"m13.4 3.5l7.7 6.5a1.4 1.4 0 0 1 .5 1.1v9.1a1.4 1.4 0 0 1-1.4 1.4h-15.4a1.4 1.4 0 0 1-1.4-1.4v-9.1a1.4 1.4 0 0 1 .5-1.1l7.7-6.5a1.4 1.4 0 0 1 1.8 0zm-2 6.1v5.2a2.4 2.4 0 1 0 2.2 0v-5.2a1.1 1.1 0 0 0-2.2 0z",alert:"m5.2 12.5c-1.8.1-3.2 1.5-3.2 3.3 0 1.8 1.4 3.2 3.2 3.2h12.5c.1 0 .2 0 .2 0 .2 0 .3 0 .4 0 2.6 0 4.7-2.2 4.7-4.9 0-2.6-2.1-4.8-4.7-4.8-.4 0-.9 0-1.3.2-1.1-2.1-3.2-3.5-5.6-3.5-3.4 0-6.2 2.9-6.2 6.5m6.6-3.1a.8.8 0 0 1 1.5 0v4a.8.8 0 0 1-1.5 0zm-.1 6.5a.8.8 0 1 1 1.6 0 .8.8 0 1 1-1.6 0z",noon:"m7 12.5c0 3 2.5 5.5 5.5 5.5 3 0 5.5-2.5 5.5-5.5 0-3-2.5-5.5-5.5-5.5-3 0-5.5 2.5-5.5 5.5m4.8-9.8v2c0 .4.3.7.7.7.4 0 .7-.3.7-.7v-2c0-.4-.3-.7-.7-.7-.4 0-.7.3-.7.7m7.1 2.4l-1.4 1.4c-.3.2-.3.7 0 1 .3.3.7.3 1 0l1.4-1.4c.3-.3.3-.7 0-1-.1-.2-.3-.2-.5-.2-.2 0-.4 0-.5.2m-13.8 0c-.3.3-.3.7 0 1l1.4 1.4c.7.7 1.7-.3 1-1l-1.4-1.4c-.1-.1-.3-.2-.5-.2-.2 0-.4.1-.5.2m15.2 6.7c-1 0-1 1.4 0 1.4h2c.9 0 .9-1.4 0-1.4zm-17.6 0c-.9 0-.9 1.4 0 1.4h2c1 0 1-1.4 0-1.4zm14.8 5.7c-.3.3-.3.7 0 1l1.4 1.4c.3.3.7.3 1 0 .3-.3.3-.7 0-1l-1.4-1.4c-.1-.2-.3-.2-.5-.2-.2 0-.4 0-.5.2m-11 0l-1.4 1.4c-.3.3-.3.7 0 1 .3.3.7.3 1 0l1.4-1.4c.3-.3.3-.7 0-1-.1-.1-.3-.2-.5-.2-.2 0-.4.1-.5.2m5.3 2.8v2c0 .9 1.4.9 1.4 0v-2c0-.5-.3-.7-.7-.7-.4 0-.7.2-.7.7",daylight:"m7.4 5h10.2a.9.9 0 0 1 .9.9v1.4a.9.9 0 0 1-.2.5l-3.1 4.2a.9.9 0 0 1 0 1l3.1 4.2a.9.9 0 0 1 .2.5v1.4a.9.9 0 0 1-.9.9h-10.2a.9.9 0 0 1-.9-.9v-1.4a.9.9 0 0 1 .2-.5l3.1-4.2a.9.9 0 0 1 0-1l-3.1-4.2a.9.9 0 0 1-.2-.5v-1.4a.9.9 0 0 1 .9-.9zm.6 2.1l4.1 5.4-4.1 5.4v.6h9v-.6l-4.1-5.4 4.1-5.4v-.6h-9zm-3-3.4h15a.8.8 0 0 1 0 1.5h-15a.8.8 0 0 1 0-1.5zm0 16.2h15a.8.8 0 0 1 0 1.5h-15a.8.8 0 0 1 0-1.5zm5.9-11h3.2a.4.4 0 0 1 .3.7l-1.6 1.7a.4.4 0 0 1-.6 0l-1.6-1.7a.4.4 0 0 1 .3-.7zm1.9 6.1l2.5 2.9a.4.4 0 0 1-.3.7h-5a.4.4 0 0 1-.3-.7l2.5-2.9a.4.4 0 0 1 .6 0z","first-light":"m6.9 15.9c0 .7.1 1.4.4 2.1h-4.6c-.4 0-.7.3-.7.8 0 .4.3.7.7.7h19.6c.9 0 .9-1.5 0-1.5h-4.5c.2-.6.3-1.3.3-2.1 0-3.3-2.5-5.9-5.6-5.9-3.1 0-5.6 2.6-5.6 5.9m4.9-9.2v1.9c0 .4.3.7.7.7.4 0 .7-.3.7-.7v-1.9c0-.4-.3-.7-.7-.7-.4 0-.7.3-.7.7m7.1 2.3l-1.4 1.4c-.3.3-.3.7 0 1 .3.3.7.3 1 0l1.4-1.3c.3-.3.3-.8 0-1.1-.1-.1-.3-.2-.5-.2-.2 0-.4.1-.5.2m-13.8 0c-.3.3-.3.8 0 1.1l1.4 1.3c.3.3.7.3 1 0 .3-.3.3-.7 0-1l-1.4-1.4c-.1-.1-.3-.2-.5-.2-.2 0-.4.1-.5.2m15.2 6.6c-1 0-1 1.4 0 1.4h2c.9 0 .9-1.4 0-1.4zm-17.6 0c-.9 0-.9 1.4 0 1.4h2c1 0 1-1.4 0-1.4z","last-light":"m12 3.5c-4.8.3-8.5 4.2-8.5 9 0 5 4.1 9 9.2 9 3.3 0 6.3-1.7 7.9-4.5.2-.3 0-.7-.4-.7-.2.1-.4.1-.6.1-4.5 0-8.3-3.7-8.3-8.2 0-1.5.4-2.9 1.1-4.1.2-.3 0-.6-.3-.6 0 0-.1 0-.1 0","moon-new":"m2 12.5a10.5 10.5 0 1 1 21 0 10.5 10.5 0 1 1-21 0zm1.5 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0z","moon-waxing-crescent":"m2 12.5a10.5 10.5 0 1 1 21 0 10.5 10.5 0 1 1-21 0zm1.5 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0zm9-10.5a10.5 10.5 0 0 1 0 21 5.8 10.5 0 0 0 0-21z","moon-first-quarter":"m2 12.5a10.5 10.5 0 1 1 21 0 10.5 10.5 0 1 1-21 0zm1.5 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0zm9-10.5a10.5 10.5 0 0 1 0 21v-21z","moon-waxing-gibbous":"m2 12.5a10.5 10.5 0 1 1 21 0 10.5 10.5 0 1 1-21 0zm1.5 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0zm9-10.5a10.5 10.5 0 0 1 0 21 4.2 10.5 0 0 1 0-21z","moon-full":"m2 12.5c0 5.8 4.7 10.5 10.5 10.5 5.8 0 10.5-4.7 10.5-10.5 0-5.8-4.7-10.5-10.5-10.5-5.8 0-10.5 4.7-10.5 10.5m9-6.5c0-1.1.9-2 2-2 1.1 0 2 .9 2 2 0 1.1-.9 2-2 2-1.1 0-2-.9-2-2m5 4c0-1.1.9-2 2-2 1.1 0 2 .9 2 2 0 1.1-.9 2-2 2-1.1 0-2-.9-2-2m-11 4c0-1.1.9-2 2-2 1.1 0 2 .9 2 2 0 1.1-.9 2-2 2-1.1 0-2-.9-2-2m7-8c0 .6.4 1 1 1 .6 0 1-.4 1-1 0-.6-.4-1-1-1-.6 0-1 .4-1 1m-6 8c0 .6.4 1 1 1 .6 0 1-.4 1-1 0-.6-.4-1-1-1-.6 0-1 .4-1 1m11-4c0 .6.4 1 1 1 .6 0 1-.4 1-1 0-.6-.4-1-1-1-.6 0-1 .4-1 1","moon-waning-gibbous":"m2 12.5a10.5 10.5 0 1 1 21 0 10.5 10.5 0 1 1-21 0zm1.5 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0zm9 10.5a10.5 10.5 0 0 1 0-21 4.2 10.5 0 0 1 0 21z","moon-last-quarter":"m2 12.5a10.5 10.5 0 1 1 21 0 10.5 10.5 0 1 1-21 0zm1.5 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0zm9 10.5a10.5 10.5 0 0 1 0-21v21z","moon-waning-crescent":"m2 12.5a10.5 10.5 0 1 1 21 0 10.5 10.5 0 1 1-21 0zm1.5 0a9 9 0 1 0 18 0 9 9 0 1 0-18 0zm9 10.5a10.5 10.5 0 0 1 0-21 5.8 10.5 0 0 0 0 21z"};function Ae(a,e){return`<svg class="${e} awc-icon" data-icon="${a}" viewBox="0 0 25 25" aria-hidden="true" focusable="false"><path d="${kl[a]}"/></svg>`}function El(a,e){!a||a.getAttribute("data-icon")===e||(a.setAttribute("data-icon",e),a.firstElementChild?.setAttribute("d",kl[e]))}var kh=29.530588853,Eh=Date.UTC(2e3,0,6,18,14),Mh={new_moon:[-.5,.5],waxing_crescent:[.5,6.5],first_quarter:[6.5,7.5],waxing_gibbous:[7.5,13.5],full_moon:[13.5,14.5],waning_gibbous:[14.5,20.5],last_quarter:[20.5,21.5],waning_crescent:[21.5,27.5]};function Ml(a,e){let n=((a.getTime()-Eh)/864e5/kh%1+1)%1,i=e?Rt(Mh,e):void 0;if(!i)return n;let r=n*28;return r>=27.5&&(r-=28),r=Math.min(i[1],Math.max(i[0],r)),(r/28%1+1)%1}function Pl(a,e=!1){let t=Math.cos(2*Math.PI*a),n=(1-t)/2,i=a<.5!==e,r=n<.5,s=(Math.abs(t)*50).toFixed(1),o=i===r?1:0,l=i?130:-30,c=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><filter id='s' x='-1' y='-1' width='3' height='3'><feGaussianBlur stdDeviation='2.5'/></filter><path filter='url(#s)' d='${`M50 -30L50 0A${s} 50 0 0 ${o} 50 100L50 130L${l} 130L${l} -30Z`}'/></svg>`,h=.3+.7*n;return{mask:`url("data:image/svg+xml,${encodeURIComponent(c)}")`,halo:`0 0 16px 2px rgba(226, 232, 255, ${(.28*h).toFixed(3)}), 0 0 56px 12px rgba(190, 206, 255, ${(.12*h).toFixed(3)})`}}var J=Math.PI/180,Nn=6e4,Ct=864e5;function zr(a){let e=(a/Ct+24405875e-1-2451545)/36525,t=(280.46646+e*(36000.76983+e*3032e-7))%360,n=357.52911+e*(35999.05029-1537e-7*e),i=.016708634-e*(42037e-9+1267e-10*e),r=Math.sin(n*J)*(1.914602-e*(.004817+14e-6*e))+Math.sin(2*n*J)*(.019993-101e-6*e)+Math.sin(3*n*J)*289e-6,s=125.04-1934.136*e,o=t+r-.00569-.00478*Math.sin(s*J),l=23+(26+(21.448-e*(46.815+e*(59e-5-e*.001813)))/60)/60+.00256*Math.cos(s*J),d=Math.asin(Math.sin(l*J)*Math.sin(o*J)),c=Math.tan(l/2*J)**2,h=4/J*(c*Math.sin(2*t*J)-2*i*Math.sin(n*J)+4*i*c*Math.sin(n*J)*Math.cos(2*t*J)-.5*c*c*Math.sin(4*t*J)-1.25*i*i*Math.sin(2*n*J));return{declination:d,equationOfTime:h}}function Ol(a,e,t){let{declination:n,equationOfTime:i}=zr(a.getTime()),s=((a.getUTCHours()*60+a.getUTCMinutes()+a.getUTCSeconds()/60+a.getUTCMilliseconds()/6e4+i+4*t)%1440+1440)%1440/4-180,o=Math.sin(e*J)*Math.sin(n)+Math.cos(e*J)*Math.cos(n)*Math.cos(s*J);return 90-Math.acos(Math.max(-1,Math.min(1,o)))/J}function Dl(a,e){let t=a+(720-4*e)*Nn,{equationOfTime:n}=zr(t),i=a+(720-4*e-n)*Nn;return{noon:i,declination:zr(i).declination}}var Ph=-.833;function zn(a,e){let t=Math.floor(e/Ct)*Ct,n=NaN;for(let i=-1;i<=1;i++){let r=Dl(t+i*Ct,a).noon;Math.abs(r-e)>=Math.abs(n-e)||(n=r)}return n}function Nr(a,e,t){let n=l=>Ol(new Date(l),a,e)>Ph,i=t-Ct/2,r=t+Ct/2,s=n(t);if(!s)return{up:s,start:i,end:r,rise:null,set:null};let o=(l,d)=>{for(let c=0;c<24;c++){let h=(l+d)/2;n(h)?d=h:l=h}return(l+d)/2};return{up:s,start:i,end:r,rise:n(i)?null:o(i,t),set:n(r)?null:o(r,t)}}function Ll(a,e,t){let n=Nr(a,e,zn(e,t));return n.up?n.rise===null&&n.set===null?{minutes:1440,polar:!0}:{minutes:((n.set??n.end)-(n.rise??n.start))/Nn,polar:!1}:{minutes:0,polar:!0}}function Rl(a,e,t,n,i){let r=zn(e,t),s=null,o=r;for(let d of[r-Ct,r,r+Ct]){let c=Nr(a,e,zn(e,d))[n];c!==null&&(s===null||Math.abs(c-t)<Math.abs(s-t))&&(s=c,o=zn(e,d))}if(s===null)return null;let l=Nr(a,e,zn(e,o-i*Ct))[n];return l===null?null:{now:s,then:l}}function Hl(a,e,t,n){let i=Ll(a,e,t);return i.polar?null:Math.round((i.minutes-Ll(a,e,t-n*Ct).minutes)*60)}function Fl(a,e,t=xt()){let n=t.getTime(),i=Math.floor(n/Ct)*Ct,r={noon:[],midnight:[],rising:[],setting:[],dawn:[],dusk:[]},s=a*J;for(let m=-1;m<=2;m++){let{noon:p,declination:y}=Dl(i+m*Ct,e);r.noon.push(p),r.midnight.push(p+Ct/2);for(let[_,w,v]of[[-.833,"rising","setting"],[-6,"dawn","dusk"]]){let b=(Math.sin(_*J)-Math.sin(s)*Math.sin(y))/(Math.cos(s)*Math.cos(y));if(!(Math.abs(b)<=1))continue;let S=Math.acos(b)/J*4;r[w].push(p-S*Nn),r[v].push(p+S*Nn)}}let o=m=>m.filter(p=>p>n).sort((p,y)=>p-y)[0]??null,l=m=>m===null?null:new Date(m).toISOString(),d=Ol(t,a,e),c=o(r.rising),h=o(r.setting),u=o(r.noon),f=o(r.midnight);return{state:(h!==null&&c!==null?h<c:h!==null?!0:c!==null?!1:d>-.833)?"above_horizon":"below_horizon",attributes:{next_dawn:l(o(r.dawn)),next_dusk:l(o(r.dusk)),next_midnight:l(f),next_noon:l(u),next_rising:l(c),next_setting:l(h),elevation:Math.round(d*100)/100,rising:u!==null&&f!==null?u<f:!1}}}var Wl=a=>typeof a=="number"?a:typeof a=="string"&&a.trim()?Number(a):NaN;function Lh(a){let e=a.latitude!==void 0&&a.latitude!==null&&a.latitude!=="",t=a.longitude!==void 0&&a.longitude!==null&&a.longitude!=="",n=typeof a.time_zone=="string"&&a.time_zone.trim()?a.time_zone.trim():void 0;if(!e&&!t&&!n)return null;let i,r;if(e||t){if(i=Wl(a.latitude),r=Wl(a.longitude),!e||!t)throw new Error("latitude and longitude go together: set both, or neither");if(!(i>=-90&&i<=90))throw new Error(`latitude must be a number between -90 and 90 (got ${a.latitude})`);if(!(r>=-180&&r<=180))throw new Error(`longitude must be a number between -180 and 180 (got ${a.longitude})`)}if(n)try{new Intl.DateTimeFormat("en",{timeZone:n})}catch{throw new Error(`time_zone must be a time zone name, such as Europe/Rome (got ${n})`)}let s=l=>String(Math.round(l*1e4)).replace("-","m"),o=i!==void 0&&r!==void 0?`sun.awc_${s(i)}_${s(r)}`:void 0;return{latitude:i,longitude:r,timeZone:n,sunId:o,key:`${o??""}|${n??""}`}}function Oh(a,e,t,n=[]){let i=a;if(i.awcPlace===e.key)return a;let r=i.awcHome??a,s=Object.create(r);if(e.sunId&&t){let o=Object.create(r.states);o[e.sunId]=t;let l=t.state==="above_horizon"?"sunny":"clear-night";for(let d of n){let c=d?r.states[d]:void 0;d&&c&&(c.state==="sunny"||c.state==="clear-night")&&c.state!==l&&(o[d]={...c,state:l})}s.states=o}return s.config={...r.config,...e.latitude!==void 0?{latitude:e.latitude,longitude:e.longitude}:{},...e.timeZone?{time_zone:e.timeZone}:{}},e.timeZone&&(s.locale={...r.locale??{},time_zone:"server"}),s.awcPlace=e.key,s.awcHome=r,s}function Dh(a,e=xt()){if(!a.sunId||a.latitude===void 0||a.longitude===void 0)return;let t=Fl(a.latitude,a.longitude,e),n=e.toISOString();return{entity_id:a.sunId,state:t.state,attributes:{...t.attributes,friendly_name:"Sun"},last_changed:n,last_updated:n,context:{id:"",parent_id:null,user_id:null}}}var Ke=class{constructor(e=()=>[]){this.weather=e;this.place=null;this.timer=0}set(e){let t=Lh(e),n=(t?.key??"")!==(this.place?.key??"");return this.place=t,n&&(this.sun=void 0),n}see(e){if(!this.place)return e;let t=Math.floor(jt()/6e4);if(this.place.sunId&&this.sun?.minute!==t){let n=Dh(this.place);this.sun=n?{minute:t,entity:n}:void 0}return Oh(e,this.place,this.sun?.entity,this.weather())}tick(e){this.stop(),this.place?.sunId&&(this.timer=window.setInterval(e,6e4))}stop(){this.timer&&window.clearInterval(this.timer),this.timer=0}};var zl=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;function Nl(a){let e=a.color_palette||"default",t=a.custom_colors||{},n="";if(e!=="theme"){let r=c=>{if(typeof c!="string"||!zl.test(c))return null;let h=c.replace("#","");h.length===3&&(h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2]);let u=parseInt(h,16);return{r:u>>16&255,g:u>>8&255,b:u&255}},s=(c,h,u)=>"#"+(c<<16|h<<8|u).toString(16).padStart(6,"0"),o=(c,h)=>{let u=r(c);if(!u)return c;let f=1-h/100;return s(Math.max(0,Math.floor(u.r*f)),Math.max(0,Math.floor(u.g*f)),Math.max(0,Math.floor(u.b*f)))},l=(c,h)=>{let u=r(c);if(!u)return c;let f=h/100;return s(Math.min(255,Math.floor(u.r+(255-u.r)*f)),Math.min(255,Math.floor(u.g+(255-u.g)*f)),Math.min(255,Math.floor(u.b+(255-u.b)*f)))},d=(c,h)=>{let u=t[c];if(!u||typeof u!="string"||!zl.test(u))return;let f=l(u,12),g=o(u,22);n+=`--weather-${h}-background: linear-gradient(180deg, transparent 40%, rgba(6, 12, 28, 0.38) 100%), linear-gradient(180deg, ${f} 0%, ${u} 55%, ${g} 100%); `};d("sunny_bg","sunny"),d("rainy_bg","rainy"),d("snowy_bg","snowy"),d("stormy_bg","stormy"),d("windy_bg","windy"),d("cloudy_bg","cloudy")}let i=(r,s)=>{r&&vn(r)&&(n+=s.replace(/\$\{value\}/g,r))};return i(t.text_color,"--weather-text-color: ${value} !important; "),i(t.temperature_color,"--awc-hero-color: ${value} !important; "),i(t.sun_color,"--weather-sun-primary: ${value} !important; --weather-sun-secondary: ${value} !important; "),i(t.rain_color,"--weather-rain-color: ${value} !important; "),i(t.snow_color,"--weather-snow-color: ${value} !important; "),n}var je="animated-weather-card-hour";var Xe="animated-weather-card-dev",Il="weather.awc_dev";function In(a){return a.awcDevBase??a}function Xi(a,e){let t=In(a),n=window.AnimatedWeatherCardDev;if(!n||!e)return t;try{return n.wants(e)?n.lens(t,e):t}catch(i){return console.warn("Animated Weather Card: the dev card's world failed",i),t}}function $n(a){if(!a)return!1;let e=window.AnimatedWeatherCardDev;if(!e)return!!a.dev_mode;try{return e.wants(a)}catch{return!!a.dev_mode}}function qn(a){if(a)try{return window.AnimatedWeatherCardDev?.season?.(a)}catch{return}}function Zi(){return window.AnimatedWeatherCardDev?.offset??0}function Ze(){return window.AnimatedWeatherCardsOnPage??(window.AnimatedWeatherCardsOnPage=new Set)}function Gn(){return window.AnimatedWeatherCardDevCards?Promise.resolve():de("animated-weather-card-dev",()=>!!window.AnimatedWeatherCardDevCards)}var ji=class extends HTMLElement{setConfig(e){this.devCardConfig={...e},this.view?.update()}set hass(e){this.devCardHass=e,this.view?.update()}connectedCallback(){if(this.view){this.view.connected();return}Gn().then(()=>{this.isConnected&&!this.view&&(this.view=window.AnimatedWeatherCardDevCards.attach(this))}).catch(e=>{console.warn(`Animated Weather Card: ${e.message}`),this.view||(this.innerHTML=`<ha-card style="display:block;padding:16px;line-height:20px">The dev card needs animated-weather-card-dev.js from the same build, beside animated-weather-card.js. Copy it in, change the resource's ?v= and reload.</ha-card>`)})}disconnectedCallback(){this.view?.disconnected()}getCardSize(){return 8}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}};var $l={horizon:196,peak:34,trough:276,twilightRy:78},ql={horizon:200,peak:96,trough:262,twilightRy:44};function Qi(a,e,t){let n=t-e;if(n<=0||n>=24)return 0;if(a>=e&&a<=t)return Math.sin(Math.PI*(a-e)/n);let i=((a-t)%24+24)%24;return-Math.sin(Math.PI*i/(24-n))}var Ir=(a,e=!1)=>e?1-a/24:a/24,ce=(a,e=!1)=>Ir(a,e)*1e3,$r=(a,e)=>a>=0?e.horizon-a*(e.horizon-e.peak):e.horizon-a*(e.trough-e.horizon);var Ul={new_moon:"New Moon",waxing_crescent:"Waxing Crescent",first_quarter:"First Quarter",waxing_gibbous:"Waxing Gibbous",full_moon:"Full Moon",waning_gibbous:"Waning Gibbous",last_quarter:"Last Quarter",waning_crescent:"Waning Crescent"},Rh={new_moon:"moon-new",waxing_crescent:"moon-waxing-crescent",first_quarter:"moon-first-quarter",waxing_gibbous:"moon-waxing-gibbous",full_moon:"moon-full",waning_gibbous:"moon-waning-gibbous",last_quarter:"moon-last-quarter",waning_crescent:"moon-waning-crescent"};function Hh(a){return Rt(Rh,a)??"last-light"}function qr(a,e){let t=i=>i.startsWith("sensor.")&&Rt(Ul,e.states[i]?.state)!==void 0,n=e?t("sensor.moon_phase")?"sensor.moon_phase":Object.keys(e.states).find(t):"sensor.moon_phase";return n?{sun_entity:a,moon_entity:n}:{sun_entity:a}}var Fh=124,Gl=16;function Wh(a,e){if(a<1)return 1;let t=Math.max(2,Math.floor((e+Gl)/(Fh+Gl))),n=Math.ceil(a/t);return Math.ceil(a/n)}function zh(a,e,t){if(e==="none")return null;let n=a?.config?.latitude,i=a?.config?.longitude;if(typeof n!="number"||typeof i!="number"||!Number.isFinite(n)||!Number.isFinite(i))return null;let r=e==="week"||e==="month"?e:"day",s=r==="week"?7:r==="month"?Ar(t,a):1,o=t.getTime()+(12-Ue(t,a))*36e5,l=Hl(n,i,o,s);if(l===null)return null;let d="\0",[c="",h=""]=U(a,r==="week"?"daylight_week":r==="month"?"daylight_month":"daylight_day",{delta:d}).split(d);return{before:c,figure:$i(l,a),after:h}}function Nh(a,e,t,n){if(e==="none"||!n)return null;let i=a?.config?.latitude,r=a?.config?.longitude;if(typeof i!="number"||typeof r!="number"||!Number.isFinite(i)||!Number.isFinite(r))return null;let s=Date.parse(n);if(!Number.isFinite(s))return null;let o=e==="week"?7:e==="month"?Ar(new Date(s),a):1,l=Rl(i,r,s,t,o);if(!l)return null;let d=l.now-l.then-o*864e5+Cr(l.now,a)-Cr(l.then,a),c=Math.round(d/1e3);return c===0?null:c}function Ih(a,e,t,n){let i=[];for(let r=0;r<=240;r++){let s=r/10;i.push(`${ce(s,n).toFixed(1)},${$r(Qi(s,a,e),t).toFixed(1)}`)}return"M"+i.join(" L")}function ta(a,e){if(!a)return 0;let t=new Date(a);return isNaN(t.getTime())?0:Ue(t,e)}var $h=a=>qi(a,"st-ampm"),qh=.35,Gh=.25,Bh=420,Uh=55,Vh=1100,Yh=.55,Kh='<div class="st-dot"><span class="st-sun"><i class="st-halo"><i class="st-halo-out"></i><i class="st-halo-in"></i><i class="st-halo-warm"></i></i><i class="st-core"></i><i class="st-core st-core-warm"></i></span><span class="st-moon"></span></div>';Jn();var Bl=Gt(Dt(ke)),jh=`
    :host([data-awc-dev]) .st-card::after {
        content: 'Simulated';
        position: absolute;
        top: 8px;
        right: 8px;
        z-index: 5;
        padding: 0 8px;
        border-radius: 9px;
        font-size: 11px;
        line-height: 18px;
        font-weight: 600;
        letter-spacing: 0.01em;
        color: ${an.text};
        background: ${an.fill};
        pointer-events: none;
    }
    /* The compact strip's next event sits in its top right: the marker takes the bottom corner */
    :host([data-awc-dev]) .st-card.compact::after { top: auto; bottom: 8px; }
    :host {
        display: block;
        height: 100%;
        --st-font: -apple-system, BlinkMacSystemFont, "SF Pro Text", var(--ha-font-family-body, Roboto), "Segoe UI", system-ui, sans-serif;
        --st-font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display", var(--ha-font-family-body, Roboto), "Segoe UI", system-ui, sans-serif;
    }

    ha-card {
        height: 100%;
        overflow: hidden;
    }
    ha-card.sky {
        background: none;
        border-color: transparent;
    }

    .st-card {
        position: relative;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        height: 100%;
        min-height: 220px;
        padding: 20px;
        gap: 14px;
        container: st / inline-size;
        font-family: var(--st-font);
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        color: var(--st-text);
        --st-text: var(--primary-text-color);
        --st-secondary: var(--secondary-text-color);
        --st-secondary-opacity: 1;
        /* Theme palette: the headline time and the day's arc in the theme's
           primary color, with a faint tint of it under the arc (an amber
           fill turns muddy on dark themes), icons in its icon color, and no
           twilight glows */
        --st-path: var(--primary-color);
        --st-path-night: var(--secondary-text-color);
        --st-horizon: var(--divider-color, rgba(0, 0, 0, 0.12));
        --st-icon: var(--state-icon-color, var(--primary-color));
        --st-hero: var(--primary-color, var(--primary-text-color));
        --st-day-fill: var(--primary-color);
        --st-day-fill-opacity: 0.08;
        --st-twilight: var(--state-sun-above_horizon-color, #ffb300);
        --st-twilight-opacity: 0;
        --st-twilight-near: 0;
        --st-ahead-opacity: 0.4;
        --st-ahead-fill: 0.45;
    }

    /* Colorized: the card's sky follows the sun */
    .st-card.sky {
        --st-text: ${Bl};
        --st-secondary: ${Bl};
        --st-secondary-opacity: ${jn};
        --st-path: rgba(255, 232, 180, 0.95);
        --st-path-night: rgba(214, 224, 255, 0.4);
        --st-horizon: rgba(255, 255, 255, 0.3);
        --st-day-fill: #ffd98a;
        --st-day-fill-opacity: 0.22;
        --st-twilight: #ffb98a;
        --st-twilight-opacity: 0.38;
        --st-twilight-near: 0.2;
        background:
            ${Ee(Xn,"var(--awc-sky-glow)")},
            linear-gradient(180deg, transparent 40%, var(--awc-sky-scrim) 100%),
            linear-gradient(180deg, var(--awc-sky-top) 0%, var(--awc-sky-mid) 55%, var(--awc-sky-bottom) 100%);
        text-shadow: 0 1px 12px rgba(6, 12, 28, 0.22);
        /* Same registered colors and curve as the weather card's sky */
        transition: ${fa.map(a=>`${a} ${Mt}s ${Me}`).join(", ")};
    }
    .st-card.following { transition: none; }

    /* \u2500\u2500 Headline: the next sunrise or sunset \u2500\u2500 */
    .st-hero {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        flex-shrink: 0;
        min-width: 0;
    }
    .st-title {
        font-size: 15px;
        font-weight: 600;
        line-height: 20px;
        letter-spacing: -0.01em;
        margin-bottom: 6px;
        opacity: 0.94;
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
    .st-eyebrow,
    .st-metric-label {
        display: flex;
        align-items: center;
        gap: 5px;
        font-size: 11px;
        font-weight: 600;
        line-height: 14px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        white-space: nowrap;
        color: var(--st-secondary);
        opacity: var(--st-secondary-opacity);
    }
    /* Long labels (German "Sonnenh\xF6chststand") end in an ellipsis rather
       than running into the next column; the full word is in the title */
    .st-metric-label { min-width: 0; }
    .st-metric-label > span {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    /* The tracker's icons (icons.ts): inline SVG, sized like ha-icon and in the text's colour */
    .st-eyebrow .awc-icon,
    .st-metric-label .awc-icon {
        --mdc-icon-size: 13px;
        display: inline-block;
        width: var(--mdc-icon-size);
        height: var(--mdc-icon-size);
        fill: currentColor;
        /* Optical: centred on the capitals of the uppercase label */
        margin-top: -0.5px;
        flex-shrink: 0;
    }
    .st-time {
        margin: 6px 0 0 -0.04em;
        font-family: var(--st-font-display);
        font-size: 52px;
        font-weight: 250;
        line-height: 0.95;
        letter-spacing: -0.035em;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
    }
    .st-ampm {
        font-size: 0.42em;
        font-weight: 500;
        letter-spacing: 0.02em;
        margin-left: 0.32em;
    }
    .st-countdown {
        margin-top: 6px;
        font-size: 15px;
        line-height: 20px;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        color: var(--st-secondary);
        opacity: var(--st-secondary-opacity);
    }
    /* How much earlier or later the sunrise or sunset is, after the countdown: in words, or the signed figure where
       they don't fit, or nothing (_fit). What it's compared with is its tooltip, and screen readers hear it all.
       Never cut short, never on a second line */
    .st-shift-sign { display: none; }
    .st-shift[data-form="sign"] .st-shift-sign { display: inline; }
    .st-shift-period,
    .st-shift[data-form="sign"] .st-shift-words {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
    }
    .st-shift[hidden] { display: none; }

    /* \u2500\u2500 Sun path \u2500\u2500 */
    .st-chart {
        position: relative;
        flex: 1 1 auto;
        min-height: 64px;
        /* The path stretches to the chart, so cap its height: the arc keeps
           the same gentle shape in a tall frame instead of becoming a peak */
        max-height: 96px;
        margin: auto -20px;
    }
    .st-chart svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: visible;
    }
    .st-path-day,
    .st-path-night {
        fill: none;
        stroke-width: 2.25;
        stroke-linecap: round;
        stroke-linejoin: round;
        vector-effect: non-scaling-stroke;
    }
    .st-path-day { stroke: var(--st-path); }
    /* The day's path is lit as far as the sun has come (.st-lit, clipped at the sun); the way ahead is quieter */
    .st-ahead { opacity: var(--st-ahead-opacity); }
    .st-path-night { stroke: var(--st-path-night); stroke-dasharray: 2 5; }
    .st-day-fill { fill: var(--st-day-fill); opacity: var(--st-day-fill-opacity); }
    .st-day-fill.st-ahead { opacity: calc(var(--st-day-fill-opacity) * var(--st-ahead-fill)); }
    /* Each twilight glows a little more while the sun is near its crossing */
    .st-twilight { opacity: calc(var(--st-twilight-opacity) + var(--st-twilight-near) * var(--st-near, 0)); }
    .st-horizon {
        stroke: var(--st-horizon);
        stroke-width: 1;
        vector-effect: non-scaling-stroke;
    }
    .st-now-line {
        stroke: var(--st-horizon);
        stroke-width: 1;
        stroke-dasharray: 2 4;
        vector-effect: non-scaling-stroke;
    }

    /* The sun (or the moon, when it's below the horizon) at this moment: a point on the path, kept across renders,
       holding both, which cross at the horizon. --st-low is how near the horizon the sun is, 0 high to 1 on it */
    .st-dot {
        position: absolute;
        width: 0;
        height: 0;
    }
    .st-sun,
    .st-moon {
        position: absolute;
        left: 0;
        top: 0;
        border-radius: 50%;
        transition: opacity 0.45s ease;
    }
    .st-card.following .st-sun,
    .st-card.following .st-moon { transition: none; }
    .st-sun {
        width: 14px;
        height: 14px;
        margin: -7px 0 0 -7px;
    }
    .st-sun i {
        position: absolute;
        inset: 0;
        border-radius: 50%;
    }
    /* Its light: two halos breathing on the weather card's sun's two periods, as bright at their height as the
       still sun's. Shadows on boxes the sun's size, so nothing past the card's edge counts as overflow in the fit.
       Low in the sky the light is quieter, wider than it's tall, and warmer */
    .st-halo {
        opacity: calc(1 - 0.3 * var(--st-low, 0));
        transform: scale(calc(1 + 0.4 * var(--st-low, 0)), calc(1 - 0.2 * var(--st-low, 0)));
        transition: opacity 0.35s ease-out;
    }
    .st-dot.arriving .st-halo { opacity: 0; transition: none; }
    .st-halo-in {
        box-shadow: 0 0 10px 3px rgba(255, 200, 110, 0.55);
        animation: stHaloIn 7s ease-in-out infinite alternate;
    }
    .st-halo-out {
        box-shadow: 0 0 30px 10px rgba(255, 200, 110, 0.22);
        animation: stHaloOut 9s ease-in-out infinite alternate;
    }
    .st-halo-warm {
        box-shadow: 0 0 14px 4px rgba(255, 138, 76, 0.5);
        opacity: var(--st-low, 0);
    }
    @keyframes stHaloIn {
        from { opacity: 0.72; transform: scale(0.94); }
        to { opacity: 1; transform: scale(1.06); }
    }
    @keyframes stHaloOut {
        from { opacity: 0.5; transform: scale(0.86); }
        to { opacity: 1; transform: scale(1.14); }
    }
    .st-core { background: radial-gradient(circle at 50% 50%, #fffaf0 0%, #ffe3a3 55%, #ffb547 100%); }
    .st-core-warm {
        background: radial-gradient(circle at 50% 50%, #fff3e0 0%, #ffc98a 55%, #ff9d5c 100%);
        opacity: var(--st-low, 0);
    }
    .st-moon {
        width: 10px;
        height: 10px;
        margin: -5px 0 0 -5px;
        background: radial-gradient(circle at 40% 40%, #ffffff 0%, #dfe6f5 70%, #b9c3d8 100%);
        opacity: 0;
    }
    .st-moon::before {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: 50%;
        box-shadow: 0 0 10px 2px rgba(200, 214, 255, 0.35);
        animation: stMoonHalo 13s ease-in-out infinite alternate;
    }
    @keyframes stMoonHalo {
        from { opacity: 0.55; }
        to { opacity: 1; }
    }
    .st-dot.below .st-sun { opacity: 0; }
    .st-dot.below .st-moon { opacity: 1; }
    /* Theme palette: a flat sun in Home Assistant's sun color, like the
       weather card's, in a disc of the same colour that breathes. Below the
       horizon it takes the night path's color: HA's indigo for a set sun is
       too faint on dark themes. */
    .st-card:not(.sky) .st-halo { opacity: 1; transform: none; }
    .st-card:not(.sky) .st-halo-in,
    .st-card:not(.sky) .st-halo-warm,
    .st-card:not(.sky) .st-core-warm { display: none; }
    .st-card:not(.sky) .st-halo-out {
        inset: -6px;
        box-shadow: none;
        background: var(--state-sun-above_horizon-color, #ffc107);
        animation-name: stHaloFlat;
    }
    .st-card:not(.sky) .st-dot.below .st-halo-out { display: none; }
    @keyframes stHaloFlat {
        from { opacity: 0.12; }
        to { opacity: 0.26; }
    }
    .st-card:not(.sky) .st-core {
        background: var(--state-sun-above_horizon-color, #ffc107);
    }
    .st-card:not(.sky) .st-moon {
        background: var(--st-path-night);
    }
    .st-card:not(.sky) .st-moon::before { display: none; }
    /* Still (animate: false, reduced motion): the halos rest at their height. Out of sight: the loops rest */
    .st-card.still *,
    .st-card.still *::before { animation: none !important; transition: none !important; }
    :host([data-paused]) .st-card *,
    :host([data-paused]) .st-card *::before { animation-play-state: paused !important; }
    @media (prefers-reduced-motion: reduce) {
        .st-card *,
        .st-card *::before { animation: none !important; transition: none !important; }
    }
    .st-card:not(.sky) .st-eyebrow .awc-icon,
    .st-card:not(.sky) .st-metric-label .awc-icon {
        color: var(--st-icon);
    }
    /* The headline time is the tracker's hero, like the weather card's temperature */
    .st-card:not(.sky) .st-time {
        color: var(--st-hero);
    }

    /* \u2500\u2500 Facts \u2500\u2500 */
    .st-metrics {
        position: relative;
        display: grid;
        /* The column count comes from _fit (detailColumns) */
        grid-template-columns: repeat(var(--st-cols, 2), minmax(0, 1fr));
        gap: 14px 16px;
        padding-top: 14px;
        flex-shrink: 0;
    }
    .st-metrics::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 1px;
        background: currentColor;
        opacity: 0.2;
    }
    .st-card:not(.sky) .st-metrics::before {
        background: var(--divider-color, rgba(0, 0, 0, 0.12));
        opacity: 1;
    }
    .st-metric {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
    }
    .st-metric-value {
        font-size: 16px;
        font-weight: 500;
        line-height: 21px;
        letter-spacing: -0.012em;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }
    .st-metric-value .st-ampm { font-size: 0.7em; margin-left: 0.24em; }
    /* Moon phase names are long; let them wrap rather than truncate */
    .st-metric-value.wrap {
        white-space: normal;
        text-wrap: balance;
    }
    /* How much the daylight changed, quiet after its value on the same line, so the details take no more room. Its
       words show where the column has room for them; where it doesn't, the figure stands alone and the words stay for
       screen readers; where even that doesn't fit, it's left out (_fit). Never cut short. */
    .st-delta {
        margin-left: 0.5em;
        font-size: 13px;
        /* Its own smaller line box, so the value's line keeps its height */
        line-height: 1;
        font-weight: 400;
        letter-spacing: 0;
        color: var(--st-secondary);
        opacity: var(--st-secondary-opacity);
    }
    .st-delta[data-words="off"] .st-delta-words {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
    }
    .st-delta[hidden] { display: none; }

    /* Fit to the frame, stepped down until nothing overflows (see _fit) */
    .st-card[data-fit="compact"] .st-metric[data-kind="first-light"],
    .st-card[data-fit="compact"] .st-metric[data-kind="last-light"],
    .st-card[data-fit="short"] .st-metric[data-kind="first-light"],
    .st-card[data-fit="short"] .st-metric[data-kind="last-light"],
    .st-card[data-fit="short"] .st-countdown,
    .st-card[data-fit="tight"] .st-countdown,
    .st-card[data-fit="tight"] .st-metrics { display: none; }
    .st-card[data-fit="short"] .st-time,
    .st-card[data-fit="tight"] .st-time { font-size: 40px; }
    .st-card[data-fit="short"],
    .st-card[data-fit="tight"] { gap: 10px; }
    .st-card[data-fit="short"] .st-chart,
    .st-card[data-fit="tight"] .st-chart { min-height: 44px; }

    @container st (max-width: 299px) {
        .st-time { font-size: 44px; }
        .st-metric-value { font-size: 16px; }
    }
    @container st (min-width: 460px) {
        .st-time { font-size: 60px; }
        .st-metric-value { font-size: 18px; line-height: 24px; }
    }

    /* \u2500\u2500 Compact: the next sunrise or sunset beside the sun's day \u2500\u2500
       One line, built to sit under a weather card: same left edge and
       label style, the time a quiet step down from the temperature. */
    .st-card.compact {
        flex-direction: row;
        align-items: center;
        gap: 20px;
        min-height: 0;
        padding: 16px 20px;
    }
    /* Under a weather card the real sun is just above, so no second light
       source: the sky's gradient and scrim only */
    .st-card.sky.compact {
        /* From the sky's mid tone down: under a weather card it reads as
           the lower sky, not a brighter strip below a darker card */
        background:
            linear-gradient(180deg, transparent 40%, var(--awc-sky-scrim) 100%),
            linear-gradient(180deg, var(--awc-sky-mid) 0%, var(--awc-sky-bottom) 100%);
        --st-twilight-opacity: 0.3;
    }
    .st-card.compact .st-hero { flex: 0 0 auto; }
    .st-card.compact .st-time { font-size: 34px; margin-top: 5px; }
    .st-card.compact .st-countdown { margin-top: 5px; font-size: 13px; line-height: 18px; }
    .st-card.compact .st-chart {
        flex: 1 1 auto;
        align-self: stretch;
        max-height: none;
        /* Full height of the card, out to its right edge */
        margin: -16px -20px -16px 0;
        /* The path fades in beside the headline instead of starting at a hard edge */
        -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 36px);
        mask-image: linear-gradient(90deg, transparent 0, #000 36px);
    }
    .st-card.compact[data-fit] .st-chart { min-height: 0; }
    /* The other event, small, in the open sky at the top-right */
    .st-chart-note {
        position: absolute;
        top: 14px;
        right: 20px;
        font-size: 11px;
        font-weight: 600;
        line-height: 14px;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        white-space: nowrap;
        color: var(--st-secondary);
        opacity: var(--st-secondary-opacity);
    }
    .st-chart-note .st-chart-note-time {
        margin-left: 4px;
        font-weight: 500;
        letter-spacing: 0;
        text-transform: none;
        font-variant-numeric: tabular-nums;
    }
    .st-chart-note .st-ampm { font-size: 1em; margin-left: 0.2em; font-weight: 500; }
    @container st (max-width: 419px) {
        .st-chart-note { display: none; }
    }
    /* Short frames (a one-row section): the countdown goes, then the label */
    .st-card.compact[data-fit="short"],
    .st-card.compact[data-fit="tight"] { gap: 16px; }
    .st-card.compact[data-fit="short"] .st-time,
    .st-card.compact[data-fit="tight"] .st-time { font-size: 28px; }
    .st-card.compact[data-fit="tight"] .st-eyebrow { display: none; }
    .st-card.compact[data-fit="tight"] { padding-block: 12px; }
    .st-card.compact[data-fit="tight"] .st-chart { margin-block: -12px; }
    .st-card.compact[data-fit="tight"] .st-time { margin-top: 0; }

    .st-no-data {
        position: relative;
        margin: auto;
        text-align: center;
        font-size: 14px;
        line-height: 20px;
        color: var(--st-secondary);
        opacity: var(--st-secondary-opacity);
    }
`,Gr=class extends HTMLElement{constructor(){super();this.config={};this._place=new Ke(()=>[this.config?this._weatherId():void 0]);this._path=null;this._link=null;this._onHour=t=>this._follow(t.detail);this._drawnIn=!1;this._sweep=0;this._seen=!0;this._onVisibility=()=>this._syncPause();this.wasManuallyPaused=!1;this.devKind="tracker";this._onDev=()=>{this.toggleAttribute("data-awc-dev",$n(this.config)),this._homeHass&&this.isConnected&&(this.hass=this._homeHass);let t=Zi();t!==this._devClock&&(this._devClock=t,this._render())};this._devClock=0;this._shadow=this.attachShadow({mode:"open"})}devConfig(){return this.config}setAnimationsPaused(t){this.wasManuallyPaused=t,this._syncPause()}_syncPause(){this.toggleAttribute("data-paused",this.wasManuallyPaused||!this._seen||document.hidden)}_still(){return this.config.animate===!1||!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches}_sunAt(t,n=t){let i=this._shadow.querySelector(".st-card");if(!i||!this._path)return;let{riseH:r,setH:s,rtl:o}=this._path,l=ce(n,o),d=i.querySelector(".st-lit-clip rect");d&&(d.setAttribute("x",(o?l:0).toFixed(1)),d.setAttribute("width",(o?1e3-l:l).toFixed(1)));let c=Qi(t,r,s);i.querySelector(".st-dot")?.style.setProperty("--st-low",Math.min(1,Math.max(0,1-c/qh)).toFixed(3));let u=Math.min(1,Math.max(0,1-Math.abs(c)/Gh)),f=Math.abs(t-r)<=Math.abs(t-s);i.querySelector(".st-twilight-rise")?.style.setProperty("--st-near",(f?u:0).toFixed(3)),i.querySelector(".st-twilight-set")?.style.setProperty("--st-near",(f?0:u).toFixed(3))}_drawIn(){if(this._drawnIn||!this._seen||!this._path||this._link)return;let t=this._shadow.querySelector(".st-card"),n=t?.querySelector(".st-dot");if(!t||!n||!t.clientWidth)return;this._drawnIn=!0;let i=Ue(xt(),this._hass),{riseH:r,setH:s}=this._path;if(this._still()||i<=r||i>=s||typeof requestAnimationFrame!="function")return;let o=performance.now(),l=Math.min(Vh,Bh+Uh*(i-r));n.classList.add("arriving");let d=c=>{let h=Math.min(1,Math.max(0,(c-o)/l)),u=1-Math.pow(1-h,4);this._sunAt(i,r+(i-r)*u),h>=Yh&&n.classList.remove("arriving"),this._sweep=h<1?requestAnimationFrame(d):0};this._sunAt(i,r),this._sweep=requestAnimationFrame(d)}_endDrawIn(){this._sweep&&(cancelAnimationFrame(this._sweep),this._sweep=0,this._shadow.querySelector(".st-dot")?.classList.remove("arriving"))}_see(t){return this._place.see(Xi(t,this.config))}setConfig(t){let n=this._place.set(t),i=this._place.place?.sunId;if(!t.sun_entity&&!i&&!t.dev_mode)throw new Error("Please define a sun_entity (e.g. sun.sun), or the latitude and longitude of a place");let r=!!this.config.dev_mode!=!!t.dev_mode;this.config={...t,sun_entity:i||t.sun_entity||"sun.sun"},this.toggleAttribute("data-awc-dev",$n(this.config)),t.dev_mode&&Gn().then(this._onDev).catch(s=>console.warn(`Animated Weather Card: ${s.message}`)),(n||r)&&this._homeHass&&(this._hass=this._see(this._homeHass)),this._render()}set hass(t){this._homeHass=In(t),t=this._see(t);let n=this.config.sun_entity||"",i=this.config.moon_entity||"",r=this._hass?.states[n],s=t.states[n],o=this._hass?.states[i]?.state,l=t.states[i]?.state,d=Ge(this._hass)!==Ge(t),c=this._weatherId()||"",h=c&&this._hass?.states[c]?.state!==t.states[c]?.state;this._hass=t;let u=r?.attributes?.elevation,f=s?.attributes?.elevation;(!r||r.state!==s?.state||r.attributes?.next_rising!==s?.attributes?.next_rising||r.attributes?.next_setting!==s?.attributes?.next_setting||Math.abs((u||0)-(f||0))>=.5||i&&o!==l||d||h)&&this._render()}connectedCallback(){this._clock||(this._clock=setInterval(()=>{this._homeHass&&this._place.place&&(this._hass=this._see(this._homeHass)),this._render()},6e4)),window.addEventListener(je,this._onHour),window.addEventListener(Xe,this._onDev),Ze().add(this),this._unshare||(this._unshare=cl(()=>{this._weatherId()!==this._drawnWeather&&this._render()})),!this._resizeObserver&&typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(()=>{this._fit(),this._drawIn()}),this._resizeObserver.observe(this)),!this._intersection&&typeof IntersectionObserver<"u"&&(this._seen=!1,this._intersection=new IntersectionObserver(t=>{this._seen=t[t.length-1].isIntersecting,this._syncPause(),this._drawIn()}),this._intersection.observe(this)),document.addEventListener("visibilitychange",this._onVisibility),this._syncPause()}disconnectedCallback(){this._clock&&clearInterval(this._clock),this._clock=void 0,window.removeEventListener(je,this._onHour),window.removeEventListener(Xe,this._onDev),Ze().delete(this),this._unshare?.(),this._unshare=void 0,this._link=null,this._resizeObserver?.disconnect(),this._resizeObserver=void 0,this._intersection?.disconnect(),this._intersection=void 0,this._seen=!0,document.removeEventListener("visibilitychange",this._onVisibility),this._endDrawIn()}_fit(){let t=this._shadow.querySelector(".st-card");if(!t)return;let n=t.querySelector(".st-metrics"),i=t.querySelector(".st-delta");for(let r of["regular","compact","short","tight"]){if(t.dataset.fit=r,this._fitShift(t),n){let s=Array.from(n.children).filter(o=>getComputedStyle(o).display!=="none").length;n.style.setProperty("--st-cols",String(Wh(s,n.clientWidth)))}if(i?.parentElement){let s=i.parentElement,o=()=>s.scrollWidth>s.clientWidth+.5;i.hidden=!1,delete i.dataset.words,o()&&(i.dataset.words="off"),o()&&(i.hidden=!0)}if(t.scrollHeight<=t.clientHeight+1)return}}_shiftHtml(t,n){let i=this.config.daylight_delta,r=U(n,t<0?"shift_earlier":"shift_later",{delta:$i(t,n,!1)}),s="\0",o=U(n,i==="week"?"shift_week":i==="month"?"shift_month":"shift_day",{shift:s}),[l="",d=""]=o.split(s),c=h=>h?`<span class="st-shift-period">${M(h)}</span>`:"";return`<span class="st-shift" title="${M(l+r+d)}"><span class="st-shift-sep" aria-hidden="true"> \xB7 </span>${c(l)}<span class="st-shift-words">${M(r)}</span>${c(d)}<span class="st-shift-sign" aria-hidden="true">${M($i(t,n))}</span></span>`}_fitShift(t){let n=t.querySelector(".st-shift"),i=n?.parentElement;if(!n||!i||(n.hidden=!1,getComputedStyle(i).display==="none"))return;let r=i.clientWidth;t.classList.contains("compact")&&(n.hidden=!0,r=(t.querySelector(".st-hero")?.getBoundingClientRect().width??i.clientWidth)+Math.min(40,.08*t.clientWidth),n.hidden=!1);for(let s of["words","sign"])if(n.dataset.form=s,i.scrollWidth<=r+.5)return;n.hidden=!0}_actions(){let t=this.config.sun_entity===this._place.place?.sunId?void 0:this.config.sun_entity;return Yi(this.config,t)}getCardSize(){return this.config.compact?2:6}getGridOptions(){return this.config.compact?{columns:12,rows:2,min_columns:6,min_rows:1}:{columns:12,rows:6,min_columns:6,min_rows:3}}_weatherId(){return this.config.weather_entity||dl(this.config.sun_entity)}_skyCondition(t){let n=this._weatherId(),i=n?this._hass?.states[n]?.state:void 0;if(i&&i!=="unavailable"&&i!=="unknown"){let r=xn(i,void 0,void 0,this._hass?.config?.time_zone,{night:t==="night"});if(ma.includes(r))return r}return t==="night"?"clear-night":"sunny"}static async getConfigElement(){return customElements.get("animated-sun-tracker-editor")||await Wn("animated-sun-tracker-editor"),document.createElement("animated-sun-tracker-editor")}static getStubConfig(t,n=[],i=[]){let r=[...n,...i,...Object.keys(t?.states??{})];return qr(r.find(s=>s.startsWith("sun."))??"sun.sun",t)}_getSunData(){if(!this._hass||!this.config.sun_entity)return null;let t=this._hass.states[this.config.sun_entity];return t?{sunrise:t.attributes.next_rising||null,sunset:t.attributes.next_setting||null,dawn:t.attributes.next_dawn||null,dusk:t.attributes.next_dusk||null,noon:t.attributes.next_noon||null,elevation:typeof t.attributes.elevation=="number"?t.attributes.elevation:null,aboveHorizon:t.state==="above_horizon",rising:!!t.attributes.rising}:null}_getMoonData(){if(!this._hass||!this.config.moon_entity)return null;let t=this._hass.states[this.config.moon_entity];if(!t)return null;let n=t.state,i;try{i=this._hass.formatEntityState?.(t)}catch{}return{phase:n,phaseName:(i&&i!==n?i:void 0)||Rt(Ul,n)||n.replace(/_/g," ").replace(/\b\w/g,r=>r.toUpperCase()),icon:Hh(n)}}_render(){this._drawnWeather=this._weatherId();let t=this._getSunData(),n=this._getMoonData(),i=this.config.color_palette!=="theme";if(!t||!t.sunrise||!t.sunset){this._path=null,this._mount('<div class="st-no-data">No sun data yet.<br>Choose a sun entity, usually sun.sun.</div>',null);return}let r=xt(),s=Ue(r,this._hass),o=ta(t.sunrise,this._hass),l=ta(t.sunset,this._hass),d=t.dawn?ta(t.dawn,this._hass):Math.max(0,o-.5),c=t.dusk?ta(t.dusk,this._hass):Math.min(24,l+.5),h=l-o,u=t.aboveHorizon,f=u?t.sunset:t.sunrise,g=new Date(f).getTime()-r.getTime(),m=this._hass,p=Ft=>M(U(m,Ft)),y=Ft=>$h(Be(Ft,m)),_=g>0?U(m,"in_duration",{duration:Sr(g/36e5,m)}):"",w=_&&this.config.show_header!==!1?Nh(m,this.config.daylight_delta,u?"set":"rise",f):null,v=w===null?"":this._shiftHtml(w,m),b=Qn(t.elevation,t.rising,t.aboveHorizon),S=Te(this._skyCondition(b),b),C=i?{"--awc-sky-top":S.top,"--awc-sky-mid":S.mid,"--awc-sky-bottom":S.bottom,"--awc-sky-glow":S.glow,"--awc-sky-scrim":S.scrim}:null,A=this.config.compact?ql:$l,T=this.config.direction,x=T==="right_to_left"||T!=="left_to_right"&&(this._hass?.config?.latitude??0)<0;this._path={riseH:o,setH:l,rtl:x};let E=Ih(o,l,A,x),L=`${E} L${ce(24,x)},${A.horizon} L${ce(0,x)},${A.horizon} Z`,O=Qi(s,o,l),I=Ir(s,x)*100,$=$r(O,A)/300*100,q=(Ft,sa,Kn)=>{let oa=Math.max(70,Math.abs(sa)/24*1e3*2.4);return`<ellipse cx="${ce(Ft,x).toFixed(1)}" cy="${A.horizon}" rx="${oa.toFixed(1)}" ry="${A.twilightRy}" fill="url(#twilight)" class="st-twilight st-twilight-${Kn}"/>`},H=!!this.config.compact,W=this.config.show_header!==!1,lt=W?`
            <div class="st-hero">
                ${this.config.title&&!H?`<div class="st-title">${M(this.config.title)}</div>`:""}
                <div class="st-eyebrow">
                    ${Ae(u?"sunset":"sunrise","st-glyph")}
                    <span>${p(u?"sunset":"sunrise")}</span>
                </div>
                <div class="st-time">${y(f)}</div>
                ${_?`<div class="st-countdown">${M(_)}${v}</div>`:""}
            </div>`:this.config.title&&!H?`<div class="st-hero"><div class="st-title">${M(this.config.title)}</div></div>`:"",et=(Ft,sa,Kn,oa,bd=!1)=>`
                <div class="st-metric" data-kind="${M(Ft)}">
                    <div class="st-metric-label">${Ae(sa,"st-glyph")}<span title="${M(Kn)}">${M(Kn)}</span></div>
                    <div class="st-metric-value${bd?" wrap":""}">${oa}</div>
                </div>`,z=!H&&this.config.show_details!==!1,P=z?zh(m,this.config.daylight_delta,r):null,N=Ft=>Ft.trim()?`<span class="st-delta-words">${M(Ft)}</span>`:"",F=P?`<span class="st-delta" title="${M(P.before+P.figure+P.after)}">${N(P.before)}<span class="st-delta-figure">${M(P.figure)}</span>${N(P.after)}</span>`:"",dt=H&&W?`
                        <div class="st-chart-note">${p(u?"sunrise":"sunset")}<span class="st-chart-note-time">${y(u?t.sunrise:t.sunset)}</span></div>`:"",_d=z?`
            <div class="st-metrics">
                ${u?et("sunrise","sunrise",p("sunrise"),y(t.sunrise)):et("sunset","sunset",p("sunset"),y(t.sunset))}
                ${et("noon","noon",p("solar_noon"),y(t.noon))}
                ${et("daylight","daylight",p("daylight"),M(Sr(h,m))+F)}
                ${et("first-light","first-light",p("first_light"),y(t.dawn))}
                ${et("last-light","last-light",p("last_light"),y(t.dusk))}
                ${n?et("moon",n.icon,p("moon"),M(n.phaseName),!0):""}
            </div>`:"",ts=this.config.sun_entity?m?.states[this.config.sun_entity]:void 0,es="";try{es=ts&&m?.formatEntityState?.(ts)||""}catch{}let vd=[`${U(m,"sunrise")} ${Be(t.sunrise,m)}`,`${U(m,"sunset")} ${Be(t.sunset,m)}`,es].filter(Boolean).join(" \xB7 ");this._mount({hero:lt,label:vd,svg:`
                        <svg viewBox="0 0 ${1e3} ${300}" preserveAspectRatio="none" aria-hidden="true">
                            <defs>
                                <radialGradient id="twilight">
                                    <stop offset="0" style="stop-color: var(--st-twilight); stop-opacity: 1"/>
                                    <stop offset="1" style="stop-color: var(--st-twilight); stop-opacity: 0"/>
                                </radialGradient>
                                <clipPath id="above"><rect x="0" y="0" width="${1e3}" height="${A.horizon}"/></clipPath>
                                <clipPath id="below"><rect x="0" y="${A.horizon}" width="${1e3}" height="${300-A.horizon}"/></clipPath>
                                <clipPath id="lit" class="st-lit-clip"><rect x="0" y="0" width="0" height="${A.horizon}"/></clipPath>
                            </defs>
                            ${q(o,o-d,"rise")}
                            ${q(l,c-l,"set")}
                            <path d="${L}" class="st-day-fill st-ahead" clip-path="url(#above)"/>
                            <path d="${L}" class="st-day-fill st-lit" clip-path="url(#lit)"/>
                            <line x1="0" y1="${A.horizon}" x2="${1e3}" y2="${A.horizon}" class="st-horizon"/>
                            <line x1="${ce(s,x).toFixed(1)}" y1="0" x2="${ce(s,x).toFixed(1)}" y2="${300}" class="st-now-line"/>
                            <path d="${E}" class="st-path-night" clip-path="url(#below)"/>
                            <path d="${E}" class="st-path-day st-ahead" clip-path="url(#above)"/>
                            <path d="${E}" class="st-path-day st-lit" clip-path="url(#lit)"/>
                        </svg>`,dot:{left:I,top:$,below:O<0},note:dt,details:_d},C),this._sunAt(s),this._link?this._follow():this._drawIn()}_mount(t,n){let i=this._shadow.querySelector(".st-card");i||(this._shadow.innerHTML=`<style>${jh}</style><ha-card><div class="st-card"></div></ha-card>`,i=this._shadow.querySelector(".st-card"),Ki(i.parentElement,this,()=>this._actions())),Fn(i.parentElement,this._actions());let r=!!n;i.classList.toggle("sky",r),i.classList.toggle("compact",!!this.config.compact),i.classList.toggle("still",this._still()),i.parentElement?.classList.toggle("sky",r);for(let o of fa)n?i.style.setProperty(o,n[o]):i.style.removeProperty(o);this._endDrawIn();let s=typeof t=="string"?null:i.querySelector(".st-chart");for(let o of Array.from(i.children))o!==s&&o.remove();if(typeof t=="string")i.insertAdjacentHTML("beforeend",t);else{s||(i.insertAdjacentHTML("beforeend",`<div class="st-chart" role="img">${Kh}</div>`),s=i.querySelector(".st-chart")),s.setAttribute("aria-label",t.label),s.querySelector("svg")?.remove(),s.querySelector(".st-chart-note")?.remove(),s.insertAdjacentHTML("afterbegin",t.svg),s.insertAdjacentHTML("beforeend",t.note);let o=s.querySelector(".st-dot");o.style.left=`${t.dot.left.toFixed(2)}%`,o.style.top=`${t.dot.top.toFixed(2)}%`,o.classList.toggle("below",t.dot.below),s.insertAdjacentHTML("beforebegin",t.hero),s.insertAdjacentHTML("afterend",t.details)}this._fit()}_follow(t){if(t){if(!t.source||t.sun!==this.config.sun_entity||t.at===null&&!this._link)return;if(this._link=t.at===null?null:t,!this._link){this._shadow.querySelector(".st-card")?.classList.remove("following"),this._render();return}}let n=this._shadow.querySelector(".st-card");n&&this._path&&this._link&&this._link.at!==null&&(this._drawnIn=!0,this._endDrawIn(),window.AnimatedWeatherCardForecast?.followTracker?.({card:n,hass:this._hass,weather:this._weatherId(),...this._path,compact:!!this.config.compact},this._link),this._sunAt(Ue(new Date(this._link.at),this._hass)))}};customElements.define("animated-sun-tracker-card",Gr);window.customCards=window.customCards||[];window.customCards.push({type:"animated-sun-tracker-card",name:"Animated Sun Tracker",description:"The sun's path through the day with the next sunrise or sunset, first and last light, solar noon, daylight and moon phase",preview:!0,documentationURL:"https://github.com/alexsto1an/ha-ani-weather-card",getEntitySuggestion:(a,e)=>e.startsWith("sun.")?[{label:"Regular",config:{type:"custom:animated-sun-tracker-card",...qr(e,a)}},{label:"Compact",config:{type:"custom:animated-sun-tracker-card",...qr(e,a),compact:!0}}]:null});function Je(a){let e=Number(a?.attributes?.supported_features);if(!isFinite(e))return["hourly","daily"];let t=[];return e&2&&t.push("hourly"),e&4&&t.push("twice_daily"),e&1&&t.push("daily"),t}function Vl(a){let e=Je(a);return e.includes("daily")?"daily":e.includes("twice_daily")?"twice_daily":null}var Xh=5e3;function Zh(){let a=new WeakMap;return{subscribe(e,t,n,i){let r=a.get(e);r||a.set(e,r=new Map);let s=`${t}|${n}`,o=r.get(s);if(!o){let d={listeners:new Set};o=d,r.set(s,d);let c=h=>{d.last=h;for(let u of[...d.listeners])u(h)};d.unsubscribe=e.subscribeMessage(h=>c({type:h?.type??n,forecast:Array.isArray(h?.forecast)?h.forecast:null}),{type:"weather/subscribe_forecast",entity_id:t,forecast_type:n}).catch(()=>{r.get(s)===d&&r.delete(s),c({type:n,forecast:null,failed:!0})})}let l=o;return clearTimeout(l.closing),l.closing=void 0,l.listeners.add(i),l.last&&i(l.last),()=>{!l.listeners.delete(i)||l.listeners.size||(l.closing=setTimeout(()=>{l.listeners.size||(r.get(s)===l&&r.delete(s),l.unsubscribe?.then(d=>{typeof d=="function"&&d()}).catch(()=>{}))},Xh))}}}}function Qh(){return window.AnimatedWeatherCardForecasts??(window.AnimatedWeatherCardForecasts=Zh())}function Yl(a,e,t,n){return a?.connection?.subscribeMessage?Qh().subscribe(a.connection,e,t,n):()=>{}}var Bn=class{constructor(e){this.changed=e;this.hourly=null;this.daily=null;this.dailyType=null;this.settled=!1;this.stops=[];this.pending=new Set}sync(e,t,n,i){let r=t?e?.states[t]:void 0,s=Je(r),o=n.hourly&&s.includes("hourly"),l=n.daily?Vl(r):null,d=`${t}|${o}|${l}|${i?.key??""}`;if(!e?.connection||!t||!r){this.key&&this.stop();return}if(d===this.key&&this.connection===e.connection)return;this.stop(),this.key=d,this.connection=e.connection,this.dailyType=l,this.pending=new Set([o?"hourly":"",l??""].filter(Boolean)),this.settled=this.pending.size===0;let c=(h,u)=>{this.stops.push(Yl(e,t,h,f=>{f.failed||u(i?i.convert(f.forecast):f.forecast),this.pending.delete(h),this.settled=this.pending.size===0,this.changed()}))};o&&c("hourly",h=>{this.hourly=h}),l&&c(l,h=>{this.daily=h}),this.settled&&this.changed()}stop(){for(let e of this.stops)e();this.stops=[],this.key=void 0,this.connection=void 0,this.hourly=null,this.daily=null,this.dailyType=null,this.settled=!1}};function Ur(a,e){let t=a?.precipitation_unit;return t!=null&&t!==""?String(t):e?.accumulated_precipitation||(e?.length==="mi"?"in":"mm")}var Jh=["km/h","mph","m/s","kn","ft/s"];function na(a){let e=typeof a=="string"?a.trim().toLowerCase().replace("\xB0",""):"";return e==="c"||e==="celsius"?"C":e==="f"||e==="fahrenheit"?"F":e==="both"?"both":void 0}function Un(a){let e=typeof a=="string"?a.trim().toLowerCase():"",t=e==="kph"||e==="kmh"?"km/h":e==="kt"||e==="knots"?"kn":e==="ms"?"m/s":e;return Jh.includes(t)?t:void 0}function tm(a){let e=na(a?.temperature_unit),t=e==="C"?"\xB0C":e==="F"?"\xB0F":void 0,n=Un(a?.wind_speed_unit);return t||n?{temperature:t,wind:n,key:`${t??""}|${n??""}`}:null}var Xl=a=>typeof a=="string"&&/F/.test(a),em=a=>typeof a=="string"&&/^\s*°?\s*[CF]\s*$/.test(a),Kl={"km/h":1,mph:1.609344,"m/s":3.6,kn:1.852,"ft/s":1.09728},Zl=a=>Math.round(a*1e6)/1e6;function ia(a,e,t){return Xl(e)===(t==="\xB0F")?a:Zl(t==="\xB0F"?a*9/5+32:(a-32)*5/9)}function Ql(a,e,t){let n=Un(e);return!n||n===t?a:Zl(a*Kl[n]/Kl[t])}var nm=["temperature","templow","apparent_temperature","dew_point"],im=["wind_speed","wind_gust_speed"];function Jl(a,e,t){let n={...a};if(t.temperature)for(let i of nm)typeof n[i]=="number"&&(n[i]=ia(n[i],e.temperature,t.temperature));if(t.wind)for(let i of im)typeof n[i]=="number"&&(n[i]=Ql(n[i],e.wind,t.wind));return n}function Vr(a,e){return{temperature:String(a?.attributes?.temperature_unit??e?.temperature??"\xB0C"),wind:String(a?.attributes?.wind_speed_unit??"km/h")}}var jl=new WeakMap;function td(a,e,t){if(!a||!t)return a;let n=`${String(e.temperature)}|${String(e.wind)}>${t.key}`,i=jl.get(a);i||jl.set(a,i=new Map);let r=i.get(n);return r||i.set(n,r=a.map(s=>Jl(s,e,t))),r}function am(a,e){let t=a.attributes??{};if(a.entity_id?.startsWith("weather.")){let r=Vr(a),s=Jl(t,r,e);return e.temperature&&(s.temperature_unit=e.temperature),e.wind&&Un(r.wind)&&(s.wind_speed_unit=e.wind),{...a,attributes:s}}let n=t.unit_of_measurement,i=Number(a.state);return a.state===""||!isFinite(i)?a:e.temperature&&em(n)&&Xl(n)!==(e.temperature==="\xB0F")?{...a,state:String(ia(i,n,e.temperature)),attributes:{...t,unit_of_measurement:e.temperature}}:e.wind&&Un(n)&&Un(n)!==e.wind?{...a,state:String(Ql(i,n,e.wind)),attributes:{...t,unit_of_measurement:e.wind}}:a}function ed(a){return a.awcUnitsBase??a}function Br(a,e=new Set){if(typeof a=="string")/^[a-z_]+\.[a-z0-9_]+$/.test(a)&&e.add(a);else if(Array.isArray(a))for(let t of a)Br(t,e);else if(a&&typeof a=="object")for(let t of Object.values(a))Br(t,e);return e}var ea=class{constructor(){this.units=null;this.ids=[];this.made=new WeakMap}set(e){let t=tm(e),n=(t?.key??"")!==(this.units?.key??"");return this.units=t,this.ids=t?[...Br(e)]:[],n&&(this.made=new WeakMap),n}see(e){let t=this.units;if(!t)return e;let n=Object.create(e),i=Object.create(e.states);for(let s of this.ids){let o=e.states[s];if(!o)continue;let l=this.made.get(o);l||this.made.set(o,l=am(o,t)),l!==o&&(i[s]=l)}n.states=i;let r=e.config?.unit_system;return n.config={...e.config,unit_system:{...r,...t.temperature?{temperature:t.temperature}:{},...t.wind?{wind_speed:t.wind}:{}}},n.awcUnits=t.key,n.awcUnitsBase=e,n}};var Yr=36e5,jr=a=>String(a??"").toLowerCase().replace(/\s+/g,"");function rm(a,e){let t=jr(e),n=a;return t.startsWith("in")||t.includes("inch")?n*=25.4:t.startsWith("cm")&&(n*=10),/\/(d|day|24h)$/.test(t)&&(n/=24),n}function rd(a,e){let t=jr(e);return t.startsWith("in")||t.includes("inch")?a*25.4:t.startsWith("cm")?a*10:a}function nd(a,e){let t=jr(e);return t.startsWith("mi")?a*1.609344:t.startsWith("ft")?a*3048e-7:t==="m"||t.startsWith("met")?a/1e3:a}var it=a=>{let e=typeof a=="number"?a:typeof a=="string"&&a.trim()!==""?Number(a):NaN;return Number.isFinite(e)?e:void 0};function sd(a,e){let t=(a??[]).map(i=>({e:i,t:Date.parse(i.datetime)})).filter(i=>!isNaN(i.t)).sort((i,r)=>i.t-r.t);for(let i=0;i<t.length;i++){let r=t[i+1]?.t??t[i].t+Yr;if(t[i].t<=e&&e<Math.min(r,t[i].t+Yr))return t[i].e}let n=t[0];return n&&n.t>e&&n.t-e<=Yr?n.e:void 0}function od(a,e,t){let n=a?.states??{},r=(e.entity?n[e.entity]:void 0)?.attributes??{},s={},o=(()=>{try{return Dn(e)}catch{return[]}})(),l=y=>{let _=o.find(b=>b.type===y&&b.entity),w=_?.entity?n[_.entity]:void 0;if(!_?.entity||!w)return;if(_.entity.startsWith("weather.")){let b=w.attributes??{},S=it(b[On[y]??""]);return S===void 0?void 0:{value:S,unit:void 0,attrs:b}}let v=it(w.state);return v===void 0?void 0:{value:v,unit:w.attributes?.unit_of_measurement}},d=e.rain_rate_entity?n[e.rain_rate_entity]:void 0,c=it(d?.state);if(c!==void 0&&c>0)s.rate=rm(c,d?.attributes?.unit_of_measurement);else{let y=it(t?.precipitation);y!==void 0&&y>0&&(s.rate=rd(y,Ur(r,a?.config?.unit_system)))}let h=l("cloud_cover")?.value??it(r.cloud_coverage)??it(t?.cloud_coverage);h!==void 0&&(s.cloud=Math.min(100,Math.max(0,h)));let u=l("visibility");if(u)s.visibility=nd(u.value,u.attrs?u.attrs.visibility_unit??"km":u.unit);else{let y=it(r.visibility);y!==void 0&&(s.visibility=nd(y,r.visibility_unit??"km"))}let f=e.wind_speed_sensor_entity?n[e.wind_speed_sensor_entity]:void 0,g=it(f?.state),m=r.wind_speed_unit;g!==void 0?s.wind=Ht(g,f?.attributes?.unit_of_measurement):it(r.wind_speed)!==void 0?s.wind=Ht(it(r.wind_speed),m):it(t?.wind_speed)!==void 0&&(s.wind=Ht(it(t?.wind_speed),m));let p=l("gust");return p?s.gust=Ht(p.value,p.attrs?p.attrs.wind_speed_unit:p.unit):it(r.wind_gust_speed)!==void 0?s.gust=Ht(it(r.wind_gust_speed),m):it(t?.wind_gust_speed)!==void 0&&(s.gust=Ht(it(t?.wind_gust_speed),m)),s}function ld(a,e,t){let n={},i=e?.wind_speed_unit,r=it(a.precipitation);r!==void 0&&r>0&&(n.rate=rd(r,Ur(e,t)));let s=it(a.cloud_coverage);s!==void 0&&(n.cloud=Math.min(100,Math.max(0,s)));let o=it(a.wind_speed);o!==void 0&&(n.wind=Ht(o,i));let l=it(a.wind_gust_speed);return l!==void 0&&(n.gust=Ht(l,i)),n}function tn(a,e,t=!1){if(e<=a[0][0])return a[0][1];let n=a[a.length-1];if(e>=n[0])return n[1];for(let i=1;i<a.length;i++){let[r,s]=a[i-1],[o,l]=a[i];if(e<=o){let d=t?Math.log(e/r)/Math.log(o/r):(e-r)/(o-r);return s+(l-s)*d}}return n[1]}var Vn=(a,e,t)=>Math.min(t,Math.max(e,a)),en=["light","rain","storm","pouring"],sm=[.5,2.5,8],id=1.15,om=[[.1,6],[.3,10],[1.5,18],[4,24],[10,32],[30,44]],lm={"light-rain":[.05,.3,2.4],rainy:[.1,1.5,60],stormy:[1,4,60],pouring:[8,10,60],"snowy-rainy":[.1,1.5,60]},dm={"light-rain":"light",rainy:"rain",stormy:"storm",pouring:"pouring","snowy-rainy":"rain"},cm={light:10,rain:18,storm:24,pouring:32},um=[[.1,.4],[.3,.6],[1,1],[2.5,1.6],[5,2.2]],hm=[[0,2],[25,3],[50,4],[75,6],[100,8]],mm={"partly-cloudy":[3,5],cloudy:[4,8]},fm=[[.2,1],[1,.8],[3,.6],[8,.45]],pm=[[10,.5],[20,.75],[30,1],[50,1.6],[80,2.4]],gm=[[0,1],[10,.85],[25,.6],[50,.35],[75,.25]];function Kr(a,e){let t=e?en.indexOf(e):-1,n=0;return sm.forEach((i,r)=>{let s=t<0?i:r<t?i/id:i*id;a>=s&&(n=r+1)}),en[n]}function ym(a){let e=Math.max(1,Math.floor(a*.3)),t=Math.max(1,Math.round(a*.3));return[e,t,Math.max(1,a-e-t)]}var ad={rain:{kind:"rain",drops:18},snow:1,sleet:1,clouds:[1,1,2],fog:1,leaves:1,gusts:0,stars:1};function Xr(a,e,t){let n={...ad,rain:{kind:dm[a]??"rain",drops:0},clouds:[...ad.clouds]};n.rain.drops=cm[n.rain.kind];let i=lm[a];if(i&&e.rate!==void 0){let s=Vn(e.rate,i[0],i[2]),o=en.indexOf(Kr(i[0])),l=en.indexOf(Kr(i[2])),d=en[Vn(en.indexOf(Kr(s,t)),o,l)];n.rain={kind:d,drops:Math.round(tn(om,s,!0))}}if(e.rate!==void 0){let s=tn(um,Vn(e.rate,.1,10),!0);n.snow=Math.round(s*100)/100,n.sleet=n.snow}let r=mm[a];if(r&&e.cloud!==void 0&&(n.clouds=ym(Vn(Math.round(tn(hm,e.cloud)),r[0],r[1]))),e.visibility!==void 0&&(n.fog=Math.round(tn(fm,e.visibility)*100)/100),e.wind!==void 0&&(n.leaves=Math.round(tn(pm,e.wind)*100)/100),e.gust!==void 0){let s=e.wind!==void 0?(e.gust-e.wind)/25:(e.gust-30)/40;n.gusts=Math.round(Vn(s,0,1)*100)/100}return e.cloud!==void 0&&(n.stars=Math.round(tn(gm,e.cloud)*100)/100),n}var wm=["compact","layout","show_forecast","show_days","show_clock","show_date","hero","show_attributes","grid_options"];var _m=[{id:"standard",label:"Standard",description:"The sky, the temperature and four readings",options:{}},{id:"simple",label:"Simple",description:"The sky, the temperature and the condition, nothing else",options:{show_attributes:!1}},{id:"forecast",label:"Forecast",description:"The next hours under the readings; drag through them",options:{show_forecast:!0}},{id:"full",label:"Full info",description:"The time and date, the hours and the week",options:{show_forecast:!0,show_days:!0,show_clock:!0,show_date:!0}},{id:"strip",label:"Strip",description:"One line, to sit under other cards",options:{compact:!0}},{id:"bedside",label:"Bedside",description:"A clock that goes red on black at night",options:{layout:"nightstand"}},{id:"wall",label:"Wall",description:"A panel to read across the room",options:{show_forecast:!0,show_clock:!0,show_date:!0,grid_options:{columns:"full",rows:10}}}];var Zr=a=>_m.find(e=>e.id===a);function dd(a,e){let t=Zr(e);if(!t)return a;let n={...a};for(let i of wm)delete n[i];return{...n,...t.options}}var cd=["christmas","new_year","halloween","meteors","national_day","lanterns","fireflies"];function aa(a){return a==="auto"||a===!0?"auto":cd.includes(a)?a:"off"}function ud(a,e){let t={},n=new Intl.DateTimeFormat("en-US",{timeZone:e,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"});for(let i of n.formatToParts(a))i.type!=="literal"&&(t[i.type]=Number(i.value));return{year:t.year,month:t.month,day:t.day,hour:t.hour%24,minute:t.minute}}var vm=a=>a.hour*60+a.minute,bm=15,xm=2,Sm=["quadrantids","perseids","geminids"],Cm={quadrantids:{month:1,day:3},perseids:{month:8,day:12},geminids:{month:12,day:13}};function Am(a,e){let{month:t,day:n}=Cm[a];return e.month===t&&(e.day===n&&e.hour>=12||e.day===n+1||e.day===n+2&&e.hour<12)}var hd=(a,e)=>(typeof e=="string"||typeof e=="number")&&Object.prototype.hasOwnProperty.call(a,e)?a[e]:void 0,md=a=>a.month*100+a.day,Qr=a=>a.hour>=17,Tm=[31,28,31,30,31,30,31,31,30,31,30,31];function km(a,e){if(Qr(a))return md(a);if(a.hour>=e)return;if(a.day>1)return a.month*100+a.day-1;let t=a.month===1?12:a.month-1;return t*100+Tm[t-1]+(t===2&&a.year!==void 0&&a.year%4===0?1:0)}var Em={AR:709,AT:1026,AU:126,BE:721,BG:303,BR:907,CA:701,CH:801,CL:918,CO:720,CZ:1028,DE:1003,DK:605,EE:224,ES:1012,FI:1206,FR:714,GB:1105,GR:325,HR:530,HU:820,ID:817,IE:317,IN:815,IS:617,IT:602,LT:216,LU:623,LV:1118,MX:916,MY:831,NL:427,NO:517,NZ:206,PH:612,PL:1111,PT:610,RO:1201,SE:606,SG:809,SI:625,TR:1029,UA:824,US:704,ZA:427};function Mm(a){return hd(Em,typeof a=="string"?a.toUpperCase():a)}var Pm={2027:[206,1029],2028:[126,1017],2029:[213,1105],2030:[203,1026],2031:[123,1114],2032:[211,1102],2033:[131,1022],2034:[219,1110],2035:[208,1030]};function fd(a,e=!1){let t=a.month>=3&&a.month<=5,n=a.month>=9&&a.month<=11;if(!(!t&&!n))return t===e?"autumn":"spring"}var Lm={christmas:a=>a.month===12||a.month===1&&a.day<=6,new_year:a=>a.month===12&&a.day===31&&Qr(a)||a.month===1&&a.day===1&&vm(a)<bm,halloween:a=>a.month===10&&a.day>=25||Om(a),meteors:a=>Sm.some(e=>Am(e,a)),national_day:(a,e)=>{let t=km(a,xm);return t!==void 0&&Mm(e.country)===t},lanterns:a=>Qr(a)&&!!hd(Pm,a.year)?.includes(md(a)),fireflies:(a,e)=>a.month===(e.south?12:6)};function pd(a,e,t={}){let n=aa(a);return n==="off"?[]:n!=="auto"?[n]:cd.filter(i=>Lm[i](e,t))}function Om(a){return a.month===10&&a.day===31&&a.hour>=18||a.month===11&&a.day===1&&a.hour<6}Jn();var gd=a=>`Wind from ${Math.round(a)}\xB0`,yd=a=>a==="rising"?"mdi:arrow-top-right":"mdi:arrow-bottom-right",Dm=18,Rm=450,Hm=1600,Fm=["standard","forecast","full","strip"];function Yn(a,e){return e?.states["sun.sun"]?{entity:a,sun_entity:"sun.sun"}:{entity:a}}var Wm=400,zm=120,Nm=220,Im=24;window.AnimatedWeatherCardGsap=or;var wd=["regular","compact","short","tight","minimal"],$m=[["regular","long"],["close","long"],["regular","line"],["snug","line"],...wd.map(a=>[a,"none"])],qm=new Set(["tap_action","hold_action","double_tap_action","readings","uv_levels","aqi_levels","show_attributes","show_attribute_labels","show_attribute_icons",...Dr]),ra=class extends HTMLElement{constructor(){super(...arguments);this.placeView=new Ke(()=>[this.config?.entity]);this.readingList=[];this._initialRender=!0;this.isInitializing=!1;this.pendingTimeouts=[];this.animationsPaused=!1;this.currentWeatherClass="";this.wasManuallyPaused=!1;this._needsAnimationRestart=!1;this.currentWindSpeedValue=10;this._animationGeneration=0;this.visibilityChangeHandler=null;this.windowFocusHandler=null;this.windowBlurHandler=null;this.tabHidden=!1;this.offscreen=!1;this.windowBlurred=!1;this.heroTextPending=new WeakMap;this.planesWanted=!1;this.flightTracker=new Ni;this.devPlanes=!1;this.writtenNote=null;this.noteComing=!1;this.surface="card";this.forecastFeed=new Bn(()=>this.extras?.update());this.engineHours=new Bn(()=>this.syncEngine());this.seasonsMissing=!1;this.lastPicture=null;this.following=!1;this.starFrame=0;this.unitsView=new ea;this.devChanged=()=>{this.markDev(),this.homeHass&&this.isConnected&&(this.hass=this.homeHass),this.isConnected&&this.surface==="card"&&(this.seasonTimer||qn(this.config))&&this.syncSeasons();let t=Zi();t!==this.devClock&&(this.devClock=t,this.timeOfDayManager?.updateConfig({}),this.noteVisible&&this.extras?.seen(!0),this.syncEngine(),this.seasonTimer&&this.syncSeasons())};this.devClock=0;this.onNeedle=t=>{let n=t.detail;this.following||this.forecastOn()||n?.at==null||n.source===this||n.entity!==this.config?.entity||(this.following=!0,this.syncForecastFeed(),this.extras?this.extras.update():this.mountExtras())}}static getStubConfig(t,n=[],i=[]){let r=[...n,...i,...Object.keys(t?.states??{})];return Yn(r.find(s=>s.startsWith("weather."))??lr.entity,t)}actionsConfig(){if(this.surface==="view")return{};let t=Yi(this.config,this.config?.entity);return t.tap_action?t:this.config?.layout==="nightstand"&&this.surface==="card"?{...t,tap_action:{action:"none"}}:this.forecastOn()?{...t,tap_action:{action:"forecast"}}:t}see(t){return this.given=this.placeView.see(Xi(t,this.config)),this.unitsView.see(this.given)}forecastUnits(){let t=this.unitsView.units;if(!t)return;let n=Vr(this.config?.entity?this.given?.states[this.config.entity]:void 0,this.given?.config?.unit_system);return{key:`${n.temperature}|${n.wind}>${t.key}`,convert:i=>td(i,n,t)}}forecastIn(t){return this.forecastUnits()?.convert(t)??t}markDev(){this.toggleAttribute("data-awc-dev",this.surface!=="view"&&$n(this.config))}get devKind(){return this.surface==="forecast"?"forecast":"weather"}devConfig(){return this.config}forecastOn(){return this.surface!=="card"||!!this.config?.show_forecast||this.config?.layout==="nightstand"}extrasWanted(){return this.forecastOn()||this.following||!!this.config?.show_clock||!!this.config?.show_date||this.heroClock()}shareSky(){let t=this.isConnected&&this.surface!=="view";vr(this,t?this.config?.entity:void 0,this.config?.sun_entity)}weatherShown(){return this.surface!=="forecast"||this.config?.weather_effects===!0}applyTextSizes(){let t=this.config??{},n=this.surface==="view"||t.layout==="nightstand",i=t.compact?Math.min(as,ca(t.forecast_size))*la.forecast_size:t.forecast_size,r=ss(n?{}:this.surface==="forecast"?{forecast_size:i}:t,this.heroClock());for(let[s,o]of Object.entries(r))o===null?this.style.removeProperty(s):this.style.setProperty(s,o)}heroClock(){return this.config?.hero==="clock"&&this.surface!=="forecast"&&this.config.layout!=="nightstand"}newController(){let t=new Fi(this,this.config,()=>this.animationsPaused,this.timeOfDayManager);return yi(this.config)==="auto"&&(t.amountsAt=n=>this.hourAmounts(n)),t}weatherClassNow(){let t=this.config,n=t?.entity?this._hass?.states[t.entity]:void 0;if(!(!t||!n))return xn(n.state.toLowerCase(),t.sunrise_hour,t.sunset_hour,this._hass?.config?.time_zone,{clock:!!t.enable_day_night_cycle,night:this.skyIsNight()})}engineAuto(){return!!this.config&&yi(this.config)==="auto"&&this.weatherShown()}enginePicture(){let t=this.engineAuto()?this.weatherClassNow():void 0;if(!t||!this.config)return null;let n=sd(this.engineHours.hourly,jt());return Xr(t,od(this._hass,this.config,n),this.lastPicture?.rain.kind)}hourAmounts(t){if(!this.engineAuto()||!this.config)return;let n=this.config.entity?this._hass?.states[this.config.entity]:void 0,i=xn(String(t.condition??"").toLowerCase(),this.config.sunrise_hour,this.config.sunset_hour,this._hass?.config?.time_zone);return Xr(i,ld(t,n?.attributes,this._hass?.config?.unit_system))}syncEngine(){clearTimeout(this.engineTimer),this.engineTimer=void 0;let t=this.syncEngineHours(),n=t?this.enginePicture():null;this.lastPicture=n;let i=!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;if(this.config?.animate===!1||i){let r=this.querySelector(".animation-layer .stars-field");r&&Di(r,n?.stars??1)}else this.animationController?.setAmounts(n);t&&this.engineHours.hourly?.length&&(clearTimeout(this.engineTimer),this.engineTimer=setTimeout(()=>this.syncEngine(),36e5-jt()%36e5+1e3))}syncEngineHours(){let t=this.isConnected&&this.engineAuto();return t?this.engineHours.sync(this._hass,this.config?.entity,{hourly:!0,daily:!1},this.forecastUnits()):this.engineHours.stop(),t}syncForecastFeed(){if(!this.isConnected||!(this.forecastOn()||this.following)){this.forecastFeed.stop();return}let t=this.surface!=="forecast"||this.config?.show_hours!==!1||this.config?.compact;this.forecastFeed.sync(this._hass,this.config?.entity,{hourly:t!==!1,daily:!0},this.forecastUnits())}mountExtras(){if(this.extras?.destroy(),this.extras=void 0,!this.isConnected||!this.extrasWanted()||!this.querySelector(".animated-weather-card .weather-info"))return;let t=window.AnimatedWeatherCardForecast;if(!t){de("animated-weather-card-forecast",()=>!!window.AnimatedWeatherCardForecast).then(()=>{this.isConnected&&!this.extras&&this.mountExtras()}).catch(n=>console.warn(`Animated Weather Card: ${n.message}`));return}t.version===2&&(this.extras=t.attach(this.forecastHost()),this.extras.update(),this.applySizeState())}forecastHost(){return{element:this,surface:this.surface,config:()=>this.config,hass:()=>this._hass,forecast:()=>this.forecastFeed,layers:()=>this.weatherShown()?this.animationController:void 0,skyColors:Te,phase:()=>this.currentSkyPhase(),current:()=>{let t=this.config?.outdoor_sensor_entity||this.config?.entity,n=Number(t?this.config?.outdoor_sensor_entity?this._hass?.states[t]?.state:this._hass?.states[t]?.attributes?.temperature:NaN);return isFinite(n)?n:void 0},temperature:t=>{let n=this.config?Ve(this.config):0;return ft(n?t:Math.round(t),this._hass,n).replace(/^-/,"\u2212")},conditionName:t=>this._hass?.formatEntityState?.({entity_id:this.config?.entity??"",state:t,attributes:{},last_changed:"",last_updated:""})??t,fit:()=>this.applySizeState(),refresh:()=>this._updateDataInPlace(),following:()=>this.following,seen:()=>this.noteVisible,still:()=>this.config?.animate===!1||!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,moreInfo:()=>this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:this.config?.entity},bubbles:!0,composed:!0})),readings:()=>this.readingList.filter(t=>(t.type==="aqi"||t.type==="sensor")&&!!t.entity).map(t=>{let n=Hr(this._hass,this.config,t);return{label:n.label,value:n.value??n.text,...n.word?{word:n.word}:{},...n.level?{level:n.level}:{}}}),reading:(t,n)=>{if(!this.config)return null;if(t==="rain_today"||t==="rain_now"){let s=t==="rain_now"?Ce(this._hass,this.config.rain_rate_entity,"mm/h"):Ce(this._hass,this.config.rain_entity,"mm");return!s||t==="rain_now"&&!(s.value>0)?null:{label:Bi(this._hass,t==="rain_now"),value:Pn(s.value,s.unit,this._hass)}}if(t!=="uv")return null;let i=n??Er(this._hass,this.config);if(i===null||!isFinite(i))return null;let r=En(i,kn(this.config));return{label:U(this._hass,"uv_index"),value:ft(Math.max(0,Math.round(i)),this._hass),word:Mr(this._hass,r),level:r}}}}openForecast(){this.extras?this.extras.open():this.mountExtras()}static get properties(){return{hass:{},config:{}}}setConfig(t){if(!t.entity&&!t.dev_mode)throw new Error("You need to define an entity or enable dev mode");let n=m=>m===void 0||typeof m=="number"&&isFinite(m)&&m>=0&&m<=23;if(!n(t.sunrise_hour))throw new Error(`sunrise_hour must be a number between 0 and 23 (got ${t.sunrise_hour})`);if(!n(t.sunset_hour))throw new Error(`sunset_hour must be a number between 0 and 23 (got ${t.sunset_hour})`);let i=JSON.stringify(t);if(this.config&&i===this.configGiven)return;let r=this.configBefore,s=!!r&&[...new Set([...Object.keys(r),...Object.keys(t)])].filter(m=>JSON.stringify(r[m])!==JSON.stringify(t[m])).every(m=>qm.has(m));this.configGiven=i,this.configBefore={...t};let o=this.placeView.set(t),l=this.placeView.place?.sunId;l&&(t={...t,sun_entity:l}),t=vl(t),t.layout==="nightstand"&&t.compact&&this.surface==="card"&&(t={...t,compact:!1});let d=Dn(t),c=JSON.stringify(d)!==JSON.stringify(this.readingList)||["show_attributes","show_attribute_labels","show_attribute_icons"].some(m=>this.config?.[m]!==t[m]);this.readingList=d;let h=!!this.config?.dev_mode!=!!t.dev_mode;t.dev_mode&&(t.entity||(t={...t,entity:Il}),Gn().then(()=>this.devChanged()).catch(m=>console.warn(`Animated Weather Card: ${m.message}`)));let u=this.config?.auto_pause;this.config?.flights_entity!==t.flights_entity&&(this.flightTracker.reset(),this.lastFlightsState=void 0,this.heldPlanes=void 0),this.config?.entity!==t.entity&&(this.following=!1),this.config=t;let f=this.unitsView.set(t);this.markDev(),this.applyTextSizes(),c&&this.redrawRow(),(o||h||f)&&this.homeHass&&(this._hass=this.see(this.homeHass)),this.isConnected&&this.tickPlace(),this.shareSky();let g=this.querySelector(".weather-info");if(g&&Fn(g,this.actionsConfig(),"group"),this.isConnected&&!s){this.initializeTimeOfDayManager();let m=this.animationController;this._animationGeneration++,this.animationController=this.newController(),m&&m.stopAllAnimations().catch(p=>k(this.config?.dev_mode,"Error stopping previous animation controller:",p))}this.isConnected&&(this.noteWriter?.stop(),this.noteWriter=void 0,this.writtenNote=null,this.noteComing=!1,this.mountNoteWriter()),this.isConnected&&(this.syncForecastFeed(),this.mountExtras(),this.syncEngine()),this.isConnected&&!!t.auto_pause!=!!u&&(this.removeVisibilityTracking(),this.setupVisibilityTracking()),!s&&this.isConnected&&this._hass&&this.querySelector(".animated-weather-card")&&(this.render(),this.initializeAnimations())}connectedCallback(){if(this.style.position="relative",this.style.display="block",this.style.height="100%",this.shareSky(),window.addEventListener(je,this.onNeedle),window.addEventListener(Xe,this.devChanged),this.surface!=="view"&&Ze().add(this),this.tickPlace(),!this.resizeObserver&&typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.applySizeState()),this.resizeObserver.observe(this),document.fonts?.ready.then(()=>this.applySizeState()).catch(()=>{})),!this._initialRender&&this.querySelector(".animated-weather-card")){this.config&&(this.initializeTimeOfDayManager(),this.animationController||(this.animationController=this.newController())),this.attachEventListeners(),this.setupVisibilityTracking(),this.syncForecastFeed(),this.mountExtras(),this._updateDataInPlace(),this.initializeAnimations();return}this.config&&(this.initializeTimeOfDayManager(),this.animationController=this.newController()),this._initialRender=!1,this.render(),this.setupVisibilityTracking(),this.initializeAnimations(),requestAnimationFrame(()=>{let n=this.querySelector(".animated-weather-card");n&&(n.classList.remove("no-transitions"),n.classList.add("transitions-enabled"))})}render(){if(!this.config||!this.hass||this.config.dev_mode&&!this.hass.states[this.config.entity??""])return;ur(this),this.stopPlanes();let t=this.config.color_palette||"default",n;try{n=Pr(this.hass,this.config)}catch(y){let _=y?.message||"Error loading weather data";this.innerHTML=`
              <ha-card>
                <div class="awc-empty-state" role="status">
                  ${Ae("alert","awc-empty-icon")}
                  <div class="awc-empty-title">Animated Weather Card</div>
                  <div class="awc-empty-message">${M(_)}</div>
                  <div class="awc-empty-hint">Open the card editor to choose a weather entity.</div>
                </div>
                <style>
                  .awc-empty-state {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    padding: 32px 16px;
                    text-align: center;
                    color: var(--primary-text-color, #333);
                  }
                  .awc-empty-icon {
                    width: 48px;
                    height: 48px;
                    fill: currentColor;
                    color: var(--secondary-text-color, #888);
                  }
                  .awc-empty-title {
                    font-size: 1.1rem;
                    font-weight: 500;
                  }
                  .awc-empty-message {
                    font-size: 0.9rem;
                    color: var(--secondary-text-color, #888);
                  }
                  .awc-empty-hint {
                    font-size: 0.85rem;
                    color: var(--secondary-text-color, #888);
                    opacity: 0.8;
                  }
                </style>
              </ha-card>
            `;return}let{temperature:i,weatherCondition:r,location:s,windSpeedValue:o,pressureValue:l,feelsLike:d,indoorTemperature:c,indoorHumidity:h}=n,u=this.updatePressureTrend(l);this.currentWindSpeedValue=o;let f=!!this.config.compact,g=this.heroClock(),m=Nl(this.config),p=this.rowHtml(u);this.innerHTML=`
      <ha-card>
        <div class="animated-weather-card no-transitions${this.surface==="view"?"":" loading"} ${t==="theme"?"theme-colors":""}"${this.config.spill_particles!==!1?" data-spill":""}${f?' data-variant="compact"':""} style="${M(m)}">
          <div class="sky" aria-hidden="true"></div>
          <div class="weather-skeleton" aria-hidden="true">
            <div class="skeleton-line"></div>
            <div class="skeleton-line large"></div>
            <div class="skeleton-line medium"></div>
            <div class="skeleton-line small"></div>
          </div>
          <div class="weather-content">
            <!-- Sky-borne animation layer (decorative) -->
            <div class="animation-layer" role="presentation" aria-hidden="true">
              <div class="sun-track"><div class="sun"></div></div>
              <div class="lightning" id="lightning"></div>
              <div class="planes-layer"></div>
            </div>

            <div class="weather-info" role="group" aria-label="Current weather">
              <div class="main-weather-info">
                ${this.locationHtml(f,s)}
                ${g?`<div class="temperature awc-hero-clock"><span class="awc-clock">${this.heroTime()}</span></div>
                <div class="awc-desc-row awc-lead-row"><span class="awc-temp-lead" aria-live="polite"><span class="temperature-value">${M(i)}</span>${this.degreeHtml()}</span><div class="weather-desc" aria-live="polite">${M(r)}</div></div>`:`<div class="temperature" aria-live="polite"><span class="temperature-value">${M(i)}</span>${this.degreeHtml()}</div>
                <div class="weather-desc" aria-live="polite">${M(r)}</div>`}
                ${f?`<div class="compact-meta">${this.config.show_clock&&!g?'<span class="awc-clock"></span>':""}${this.config.show_date?'<span class="awc-date"></span>':""}<span class="awc-meta-text">${M(this.compactMeta(s,d))}</span></div>`:`<div class="hero-meta">${this.heroMetaHtml(d,c,h)}</div>`}
                ${this.noteEnabled()?this.noteHtml(this.currentNote()):""}
              </div>
              ${f?"":p}
            </div>
          </div>

          <!-- Precipitation and wind containers (decorative) -->
          <div class="animation-container rain-container" aria-hidden="true">
            <div class="rain-layer"></div>
          </div>
          <div class="animation-container snow-container" aria-hidden="true">
            <div class="snow-layer"></div>
          </div>
          <div class="animation-container sleet-container" aria-hidden="true">
            <div class="sleet-layer"></div>
          </div>
          <div class="animation-container wind-container" aria-hidden="true">
            <div class="wind-layer"></div>
          </div>
          <div class="animation-container lightning-container" aria-hidden="true">
            <div class="lightning"></div>
          </div>
          <div class="animation-container clouds-container" aria-hidden="true">
            <div class="clouds-layer"></div>
          </div>
          <div class="animation-container fog-container" aria-hidden="true"></div>
          <div class="animation-container stars-container" aria-hidden="true"></div>
          <div class="animation-container sun-container" aria-hidden="true"></div>
        </div>
      </ha-card>
      
      <style>
        ${xs()}
      </style>
    `,this.attachEventListeners(),this.applySkyPhase(),this.applySizeState(),this.applySpill(),this.syncForecastFeed(),this.mountExtras()}locationHtml(t,n){if(t)return"";let i=this.config?.show_location!==!1&&n?`<span class="awc-place">${M(n)}</span>`:"",r=this.config?.show_clock&&!this.heroClock()?'<span class="awc-clock"></span>':"",s=this.config?.show_date?'<span class="awc-date"></span>':"";return i||r||s?`<div class="location">${r}${s}${i}</div>`:""}heroTime(){let{time:t,period:n}=hl(xt(),this._hass);return n?`${M(t)}<span class="awc-ampm">${M(n)}</span>`:M(t.replace(/^(\d)(\D)/,"0$1$2"))}applySpill(){let t=this.querySelector("ha-card");if(!t)return;let n=this.config?.spill_particles!==!1?"visible":"hidden";t.style.setProperty("overflow",n,"important");let i=()=>{let r=t.shadowRoot;if(!r)return;let s=r.querySelector("#awc-overflow");s||(s=document.createElement("style"),s.id="awc-overflow",r.appendChild(s)),s.textContent=`:host { overflow: ${n} !important; }`};i(),!t.shadowRoot&&typeof customElements<"u"&&customElements.whenDefined("ha-card").then(()=>requestAnimationFrame(i))}transitionCondition(){let t=this.querySelector(".animated-weather-card");if(!t||t.classList.contains("loading")){this.initializeAnimations();return}t.classList.add("condition-out"),this.conditionChangeTimeout&&clearTimeout(this.conditionChangeTimeout),this.conditionChangeTimeout=setTimeout(()=>{this.conditionChangeTimeout=void 0,this.isConnected&&this.initializeAnimations()},Wm)}noteEnabled(){return!!(this.config?.note_entity||this.config?.show_note)&&!this.config.compact&&this.surface!=="forecast"&&this.config.layout!=="nightstand"}mountNoteWriter(){if(!this.noteEnabled()||this.config?.note_entity||!this.isConnected){this.noteWriter?.stop(),this.noteWriter=void 0;return}let t=window.AnimatedWeatherCardNote;if(t){this.noteWriter??(this.noteWriter=new t(this)),this.noteWriter.start();return}de("animated-weather-card-note",()=>!!window.AnimatedWeatherCardNote).then(()=>{this.isConnected&&this.mountNoteWriter()}).catch(n=>console.warn(`Animated Weather Card: ${n.message}`))}get noteVisible(){return!this.tabHidden&&!this.offscreen}showNote(t){this.writtenNote=t,this.updateNote()}noteWriting(t){this.noteComing!==t&&(this.noteComing=t,this.updateNote())}currentNote(){if(clearTimeout(this.noteExpiryTimer),this.noteExpiryTimer=void 0,!this.config)return null;let t=this.config.note_entity?yl(this._hass,this.config):this.writtenNote,n=t?wl(t,this.config):null;if(!t||n===null)return t;let i=n-jt();return i<=0?null:(i<2**31-1&&(this.noteExpiryTimer=setTimeout(()=>this.updateNote(),i+50)),t)}noteHtml(t){return`<p class="weather-note"${t?"":" hidden"}><span class="note-long">${M(t?.note??"")}</span><span class="note-short">${M(t?.line??"")}</span><span class="note-status" aria-hidden="true"><span class="note-dots"><i></i><i></i><i></i></span><span class="note-phrase"></span></span></p>`}updateNote(){let t=this.querySelector(".weather-note");if(!t)return;let n=t.querySelector(".note-long"),i=t.querySelector(".note-short"),r=t.dataset.writing!==void 0;if(this.noteComing&&!this.config?.note_entity){this.noteTyping?.finish();let l=t.querySelector(".note-phrase"),d=U(this._hass,this.noteComing==="forecast"?"note_reading":"note_writing");!r||t.hidden?(l&&(l.textContent=d),t.dataset.writing="",t.setAttribute("aria-busy","true"),t.hidden=!1,this.applySizeState()):this.fadeThrough(l,d);return}r&&(delete t.dataset.writing,t.removeAttribute("aria-busy"));let s=this.currentNote();if(!s){this.noteTyping?.finish(),(!t.hidden||r)&&(t.hidden=!0,this.applySizeState());return}if(t.hidden||r){this.noteTyping?.finish(),n&&(n.textContent=s.note),i&&(i.textContent=s.line),t.hidden=!1,this.applySizeState(),r&&this.typeIn(t);return}if(this.noteTyping){if(this.noteTyping.text===s.note+s.line)return;this.noteTyping.finish()}let o=()=>this.applySizeState();this.fadeThrough(n,s.note,o),this.fadeThrough(i,s.line,o)}degreeHtml(){let t=na(this.config?.temperature_unit),n=t==="both"&&!this.config?.compact?`<span class="awc-other">${M(this.otherTemperature())}</span>`:"";return`<span class="degree">\xB0${t?`<span class="awc-unit">${this.fahrenheit()?"F":"C"}</span>`:""}</span>${n}`}keepUnitsFromLight(t){let n=t.querySelectorAll(".temperature .awc-unit, .temperature .awc-other");if(!n.length)return;let i=t.getBoundingClientRect(),r=i.width>0&&i.width<640;for(let s of n)s.toggleAttribute("data-out",r&&s.getBoundingClientRect().right>i.left+i.width*bs)}fahrenheit(){let t=this.config?.entity?this._hass?.states[this.config.entity]:void 0;return/F/.test(String(t?.attributes?.temperature_unit??this._hass?.config?.unit_system?.temperature??""))}otherTemperature(){let t=this._hass,n=this.config?.entity?t?.states[this.config.entity]:void 0;if(!t||!n||na(this.config?.temperature_unit)!=="both")return"";let i=this.config?.outdoor_sensor_entity?t.states[this.config.outdoor_sensor_entity]:void 0,r=i?parseFloat(i.state):NaN,s=isFinite(r)?r:Number(n.attributes.temperature);if(!isFinite(s)||n.attributes.temperature==null)return"";let o=String((isFinite(r)?i?.attributes?.unit_of_measurement:void 0)??(this.fahrenheit()?"\xB0F":"\xB0C")),l=/F/.test(o)?"\xB0C":"\xB0F";return`${ft(Math.round(ia(s,o,l)),t)}${l}`}compactMeta(t,n){return[this.config?.show_location!==!1?t:"",this.config?.compact?this.otherTemperature():"",n?`${U(this._hass,"feels_like")} ${n}`:""].filter(Boolean).join(" \xB7 ")}indoorLead(){let t=this.config?.indoor_style,n=M(U(this._hass,"indoors")),i=Ae("indoor","indoor-icon");if(t==="icon")return`${i}<span class="awc-visually-hidden">${n} </span>`;let r=`<span class="indoor-label">${n}</span>`;return t==="both"?i+r:r}heroMetaHtml(t,n,i){let r=[];t&&r.push(`<span class="feels-like">${M(U(this._hass,"feels_like"))} ${M(t)}</span>`);let s=[n,i].filter(o=>o&&o!=="--");return this.config?.show_indoor!==!1&&s.length&&r.push(`<span class="indoor-climate-inline">${this.indoorLead()}${s.map(o=>M(o)).join('<span class="indoor-sep">\xB7</span>')}</span>`),r.join("")}attachEventListeners(){this.mountNoteWriter();let t=this.querySelector(".weather-info");if(t&&(Ki(t,this,()=>this.actionsConfig(),{forecast:()=>this.openForecast()}),Fn(t,this.actionsConfig(),"group")),!this.isInitializing){let n=window.setTimeout(()=>this.initializeAnimations(),100);this.pendingTimeouts.push(n)}}setAnimationsPaused(t){this.animationsPaused=t,this.toggleAttribute("data-paused",t),this.animationsPaused?(this.animationController?.pauseAllAnimations(),this.planes?.pause(),this.seasons?.pause(),wi(this)):this._needsAnimationRestart?(this._needsAnimationRestart=!1,this.initializeAnimations()):(this.animationController?.resumeAllAnimations(),this.planes?.resume(),_i(this),this.seasons?.resume(),this.flyHeldPlanes())}getWeatherSettings(t){if(!this.config)throw new Error("getWeatherSettings called before setConfig");return X(this.config,t)}initializeAnimations(){if(this.isInitializing)return;this.isInitializing=!0;let t=++this._animationGeneration;try{if(!this.config)return;let n=this.config,i=this.querySelector(".animated-weather-card");if(!i||(this.clearAnimations(),!this.hass||!n.entity)||!this.hass.states[n.entity])return;let s=this.weatherClassNow(),o=(n.color_palette||"default")==="theme"?"theme-colors":"",l=i.classList.contains("loading"),d=(...h)=>{i.className=["animated-weather-card",s,...h,o,l?"no-transitions":"transitions-enabled"].filter(Boolean).join(" "),l&&requestAnimationFrame(()=>requestAnimationFrame(()=>{i.classList.remove("no-transitions"),i.classList.add("transitions-enabled")}))},c=typeof window<"u"&&!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;if(n.animate===!1||c||!this.weatherShown()){let h=s==="clear-night"&&this.surface!=="forecast";d(n.animate===!1?"static":"",h?"individual-stars-active":"");let u=i.querySelector(".animation-layer");h&&u&&wr(u,yr(X(n).cloudCount,i.clientWidth),{moon:!0,still:!0,words:Tn(i),share:this.enginePicture()?.stars??1}),this.currentWeatherClass=s,this.syncSeasons();return}this.animationInitTimeout&&(clearTimeout(this.animationInitTimeout),this.animationInitTimeout=void 0),this.animationInitTimeout=setTimeout(()=>{if(this.animationInitTimeout=void 0,!!this.isConnected&&t===this._animationGeneration){if(d(),this.animationsPaused){this.currentWeatherClass=s,this._needsAnimationRestart=!0;return}this.animationController&&(this.animationController.setWindSpeed(this.currentWindSpeedValue),this.syncEngine(),this.animationController.applyWeatherCondition(s)),this.startPlanes(),this.syncSeasons()}},n.dev_mode?50:this.surface==="view"?0:200)}finally{this.isInitializing=!1}}clearAnimations(){this.animationController?.stopAllAnimations(),this.stopPlanes(),this.seasons?.land(),ur(this),this.animationInitTimeout&&(clearTimeout(this.animationInitTimeout),this.animationInitTimeout=void 0),this.querySelectorAll(".rain-layer, .snow-layer, .sleet-layer, .wind-layer").forEach(s=>{s.innerHTML=""});let n=this.querySelector(".animated-weather-card"),i=this.querySelector(".animation-layer");i&&(Cn(this),i.querySelectorAll(".stars-field, .star-gsap, .moon-gsap").forEach(o=>{o.parentNode&&o.parentNode.removeChild(o)}),i.querySelectorAll(".plane-gsap").forEach(o=>o.remove())),n&&(Ti(n),Yo(n));let r=this.querySelector(".lightning");r&&(r.classList.remove("flash"),r.innerHTML=""),cr(this.pendingTimeouts)}set hass(t){t=ed(t),this.homeHass=In(t),t=this.see(t);let n=this._hass;if(this._hass=t,this.config){this.handleFlightUpdates();let i=this.config.aurora_entity;if(i&&n&&n.states[i]?.state!==t.states[i]?.state&&this.syncSeasons(),this.noteWriter?.hassChanged(),this.syncForecastFeed(),this.syncEngineHours(),this.extras?.update(),!n){this.render(),this.initializeAnimations();return}if(Ge(n)!==Ge(t)){this.render(),this.initializeAnimations();return}if(!this.config.entity)return;let r=n.states[this.config.entity],s=t.states[this.config.entity];if(!r||!s){this.render(),this.initializeAnimations();return}if(r.state!==s.state){this._updateDataInPlace(),this.transitionCondition();return}let o=!1,l=c=>c==null?"__missing__":String(c),d=["temperature","apparent_temperature","humidity","wind_speed","pressure","wind_bearing","uv_index","friendly_name","dew_point","visibility","cloud_coverage","wind_gust_speed"];for(let c of d)if(l(r.attributes[c])!==l(s.attributes[c])){o=!0;break}if(this.config.note_entity&&n.states[this.config.note_entity]!==t.states[this.config.note_entity]&&(o=!0),!o){let c=[this.config.outdoor_sensor_entity,this.config.feels_like_entity,this.config.indoor_temperature_entity,this.config.indoor_humidity_entity,this.config.sun_entity,...xl(this.readingList)];for(let h of c){if(!h)continue;let u=n.states[h],f=t.states[h];if(u?.state!==f?.state||u?.attributes?.unit_of_measurement!==f?.attributes?.unit_of_measurement){o=!0;break}}}if(o)this._updateDataInPlace();else{let c=this.config.sun_entity||"sun.sun";n.states[c]!==t.states[c]&&this.applySkyPhase()}}}_updateDataInPlace(){if(!this.config||!this._hass)return;let t;try{t=Pr(this._hass,this.config)}catch{return}let{temperature:n,weatherCondition:i,windSpeedValue:r,pressureValue:s,feelsLike:o,indoorTemperature:l,indoorHumidity:d}=t;this.currentWindSpeedValue=r;let c=!!this.extras?.away(),h=this.config.entity?this._hass?.states[this.config.entity]?.state:void 0,u=h&&this.extras?.conditionText(h)||i,f=(y,_)=>{y&&y.textContent!==_&&(y.textContent=_)};f(this.querySelector(".awc-other"),this.otherTemperature()),c||(this.fadeThrough(this.querySelector(".temperature-value"),n),this.fadeThrough(this.querySelector(".weather-desc"),u));let g=this.updatePressureTrend(s);c||this.updateRow(g);let m=this.querySelector(".compact-meta .awc-meta-text");m&&f(m,this.compactMeta(t.location,o)),f(this.querySelector(".location .awc-place"),t.location);let p=this.querySelector(".hero-meta");if(p){let y=this.heroMetaHtml(o,l,d),_=p.querySelector(".awc-line");Array.from(p.children).filter(v=>v!==_).map(v=>v.outerHTML).join("")!==y&&(p.innerHTML=y,_&&p.prepend(_))}this.updateNote(),this.applySkyPhase(),this.applySizeState(),this.animationController&&this.animationController.setWindSpeed(r),this.syncEngine()}rowItem(t,n,i,r){let s=this.config?.show_attribute_icons!==!1,o=this.config?.show_attribute_labels!==!1,l=s||o?`<div class="attribute-label">${s?Ae(i.icon,"attribute-icon"):""}${o?`<span>${M(i.label)}</span>`:""}</div>`:"",d=t.type==="wind"&&typeof i.bearing=="number"?`<ha-icon class="wind-bearing-arrow" icon="mdi:navigation" style="transform: rotate(${i.bearing+180}deg);" aria-label="${gd(i.bearing)}"></ha-icon>`:t.type==="pressure"&&r?`<ha-icon class="pressure-trend ${r}" icon="${yd(r)}" aria-label="Pressure ${r}"></ha-icon>`:"",c=i.level?` data-level="${M(i.level)}"`:"";return`<div class="attribute" data-kind="${t.type}" data-i="${n}"${c}>${l}<div class="attribute-value"><span class="attribute-text">${i.html}</span>${d}</div></div>`}shownReadings(){return this.config?bl(this.readingList).map(({r:t,i:n})=>({r:t,i:n,v:Hr(this._hass,this.config,t)})).filter(({r:t,v:n})=>t.type!=="sun"||n.html.replace(/<[^>]*>/g,"")!=="--"):[]}rowHtml(t){return!this.config||this.config.show_attributes===!1?"":`
              <div class="weather-attributes${this.config.show_attribute_labels!==!1?"":" values-only"}">${this.shownReadings().map(({r:i,i:r,v:s})=>this.rowItem(i,r,s,t)).join("")}</div>`}redrawRow(){let t=this.querySelector(".animated-weather-card .weather-info");if(!t||this.config?.compact)return;let n=t.querySelector(":scope > .weather-attributes"),i=this.rowHtml(this._pressureTrend??null).trim();if(n&&i){let r=document.createRange().createContextualFragment(i).firstElementChild;n.querySelectorAll(":scope > .attribute").forEach(s=>s.remove()),n.prepend(...Array.from(r.querySelectorAll(":scope > .attribute"))),n.classList.toggle("values-only",r.classList.contains("values-only"))}else if(n)n.remove();else if(i){let r=t.querySelector(":scope > .fc-section");r?r.insertAdjacentHTML("beforebegin",i):t.insertAdjacentHTML("beforeend",i)}this.applySizeState()}updateRow(t){let n=this.querySelector(".weather-attributes");if(!n||!this.config)return;let i=this.shownReadings();if([...n.querySelectorAll(":scope > .attribute")].map(s=>s.dataset.i).join()!==i.map(s=>String(s.i)).join()){this.redrawRow();return}for(let{r:s,i:o,v:l}of i){let d=n.querySelector(`:scope > .attribute[data-i="${o}"]`);if(!d)continue;let c=d.querySelector(".attribute-text");c&&c.innerHTML!==l.html&&(c.innerHTML=l.html);let h=d.querySelector(".attribute-label > span");h&&h.textContent!==l.label&&(h.textContent=l.label),El(d.querySelector(".attribute-icon"),l.icon),l.level?d.dataset.level=l.level:delete d.dataset.level,s.type==="wind"&&this.syncValueIcon(d,"wind-bearing-arrow",typeof l.bearing=="number"?{icon:"mdi:navigation",transform:`rotate(${l.bearing+180}deg)`,label:gd(l.bearing)}:null),s.type==="pressure"&&this.syncValueIcon(d,"pressure-trend",t?{icon:yd(t),label:`Pressure ${t}`,className:t}:null)}}updatePressureTrend(t){return typeof t!="number"?this._pressureTrend??null:(typeof this._lastPressureValue!="number"?this._lastPressureValue=t:Math.abs(t-this._lastPressureValue)>=.5&&(this._pressureTrend=t>this._lastPressureValue?"rising":"falling",this._lastPressureValue=t),this._pressureTrend??null)}syncValueIcon(t,n,i){let r=t.querySelector(".attribute-value");if(!r)return;let s=r.querySelector(`.${n}`);if(!i){s?.remove();return}s||(s=document.createElement("ha-icon"),r.appendChild(s)),s.className=[n,i.className].filter(Boolean).join(" "),s.getAttribute("icon")!==i.icon&&s.setAttribute("icon",i.icon),s.setAttribute("aria-label",i.label),s.style.transform=i.transform??""}typeIn(t){if(this.noteTyping?.finish(),window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||this.config?.animate===!1)return;let n=Array.from(t.querySelectorAll(".note-long, .note-short")).map(u=>{let f=u.textContent??"",g=document.createElement("span");g.className="note-typed";let m=document.createElement("span");return m.className="note-untyped",m.textContent=f,u.replaceChildren(g,m),{span:u,text:f,typed:g,rest:m}}),i=Math.max(0,...n.map(u=>u.text.length)),r=Math.min(Hm,Math.max(Rm,i*Dm)),s=window.requestAnimationFrame?.bind(window)??(u=>window.setTimeout(()=>u(Date.now()),16)),o=window.cancelAnimationFrame?.bind(window)??window.clearTimeout.bind(window),l=Date.now(),d=0,c={text:n.map(u=>u.text).join(""),finish:()=>{o(d);for(let u of n)u.span.textContent=u.text;this.noteTyping===c&&(this.noteTyping=void 0)}},h=()=>{let u=Math.min(1,(Date.now()-l)/r);for(let f of n){let g=Math.round(u*f.text.length);f.typed.textContent=f.text.slice(0,g),f.rest.textContent=f.text.slice(g)}u<1?d=s(h):c.finish()};this.noteTyping=c,d=s(h)}fadeThrough(t,n,i){if(!t)return;let r=this.heroTextPending.get(t);if((r??t.textContent)===n)return;let s=!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;if(typeof t.animate!="function"||s){t.textContent=n,i?.();return}if(this.heroTextPending.set(t,n),r!==void 0)return;let o=()=>{let d=this.heroTextPending.get(t);this.heroTextPending.delete(t),d!==void 0&&(t.textContent=d),i?.()},l=t.animate([{opacity:1},{opacity:0}],{duration:zm,easing:"cubic-bezier(0.5, 0, 0.75, 0)",fill:"forwards"});l.onfinish=()=>{o(),t.animate([{opacity:0,transform:"translateY(0.12em)"},{opacity:1,transform:"none"}],{duration:Nm,easing:"cubic-bezier(0.25, 1, 0.5, 1)"}),l.cancel()},l.oncancel=o}get hass(){return this._hass}startPlanes(){if(!this.config||this.planes||!this.config.flights_entity&&!this.devPlanes)return;this.planesWanted=!0;let t=window.AnimatedWeatherCardPlanes;if(!t){de("animated-weather-card-planes",()=>!!window.AnimatedWeatherCardPlanes).then(()=>{this.planesWanted&&this.isConnected&&this.startPlanes()}).catch(i=>console.warn(`Animated Weather Card: ${i.message}`));return}let n=new t(this,{intensity:1,scale:1,devMode:!!this.config.dev_mode},this.config);this.planes=n,n.start().then(()=>{if(this.animationsPaused)n.pause();else if(this.planes===n){this.flyHeldPlanes();let i=this.askedPlanes;this.askedPlanes=void 0,i&&this.flyPlanes(i)}}).catch(i=>{console.error("Failed to start plane fly-overs:",i),this.planes===n&&(this.planes=void 0)})}syncSeasons(){this.syncLeaves();let t=this.surface==="card"?aa(this.seasonConfig()?.seasonal):"off",n=this.surface==="card"&&(!!this.config?.aurora_entity||qn(this.config)==="aurora");if(t==="off"&&!n||!this.isConnected){this.stopSeasons();return}this.seasonTimer??(this.seasonTimer=setInterval(()=>this.syncSeasons(),6e4));let i=this.seasonDate(),r=this.seasonPlace(),s=pd(t,i,r);if(n&&this.auroraStrength()>0&&s.push("aurora"),!s.length){this.seasons?.update([]);return}let o=window.AnimatedWeatherCardSeasons;if(!o){if(this.seasonsMissing)return;de("animated-weather-card-seasons",()=>!!window.AnimatedWeatherCardSeasons).then(()=>{this.seasonTimer&&this.syncSeasons()}).catch(l=>{this.seasonsMissing=!0,console.warn(`Animated Weather Card: ${l.message}`)});return}this.seasons??(this.seasons=o.attach({element:this,config:()=>this.seasonConfig(),date:()=>this.seasonDate(),night:()=>this.isNightForPlanes(),still:()=>this.config?.animate===!1||!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,paused:()=>this.animationsPaused,wind:()=>this.currentWindSpeedValue,celsius:()=>this.seasonCelsius(),aurora:()=>this.auroraStrength(),darkHours:()=>this.seasonDarkHours()})),this.seasons.update(s)}syncLeaves(){let t=this.querySelector(".animated-weather-card");if(!t)return;let n=fd(this.seasonDate(),this.seasonPlace().south);n?t.dataset.leaves=n:delete t.dataset.leaves}seasonPlace(){let t=this._hass?.config?.latitude,n=this.config?.latitude!==void 0&&this.config?.longitude!==void 0,i=typeof this.config?.country=="string"?this.config.country.trim():"";return{south:typeof t=="number"&&t<0,country:i||(n?void 0:this._hass?.config?.country)}}seasonDarkHours(){if(this.timeOfDayManager?.isEnabled()){let i=this.seasonDate();return(i.hour+i.minute/60-(this.config?.sunset_hour||20)+24)%24}let t=this._hass?.states[this.config?.sun_entity||"sun.sun"],n=Date.parse(t?.attributes?.next_setting);if(!(t?.state!=="below_horizon"||!Number.isFinite(n)))return 24-(n-jt())/36e5}seasonCelsius(){let t=this.config?.entity?this._hass?.states[this.config.entity]:void 0,n=Number(t?.attributes?.temperature);return!t||t.attributes?.temperature==null||!Number.isFinite(n)?void 0:String(t.attributes.temperature_unit??this._hass?.config?.unit_system?.temperature??"").includes("F")?(n-32)*5/9:n}auroraStrength(){if(qn(this.config)==="aurora")return .7;let t=this.config?.aurora_entity,n=t?this._hass?.states[t]?.state:void 0;if(n===void 0)return 0;if(n==="on")return .6;let i=Number(n);return n===""||!Number.isFinite(i)||i<5?0:Math.min(1,.2+(i-5)/45*.8)}seasonConfig(){let t=aa(qn(this.config));return t==="off"||!this.config?this.config:{...this.config,seasonal:t}}flySeason(){this.seasons?.show?.()}seasonDate(){return ud(jt(),Se(this._hass))}stopSeasons(){clearInterval(this.seasonTimer),this.seasonTimer=void 0,this.seasons?.destroy(),this.seasons=void 0}stopPlanes(){this.planesWanted=!1;let t=this.planes;t&&(this.planes=void 0,t.destroy().catch(n=>k(this.config?.dev_mode,"Error stopping plane fly-overs:",n)))}handleFlightUpdates(){if(!this.config?.flights_entity)return;let t=this._hass?.states[this.config.flights_entity];if(t&&t===this.lastFlightsState)return;this.lastFlightsState=t;let n=!this.flightTracker.seeded,i=!!this.config.planes_on_load&&this.surface!=="view",r=this.flightTracker.update(br(this._hass,this.config.flights_entity),i);r.length&&(n&&(!this.planes||this.animationsPaused)?this.heldPlanes=new Set(r.map(s=>s.id)):this.flyPlanes(r))}flyHeldPlanes(){let t=this.heldPlanes;if(!t||!this.planes||this.animationsPaused)return;this.heldPlanes=void 0;let n=(br(this._hass,this.config?.flights_entity)??[]).filter(i=>!i.onGround&&t.has(i.id));n.length&&this.flyPlanes(n)}flyOver(t){let n=this.config?.animate===!1||!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches||!this.weatherShown();if(!(this.animationsPaused||n)){if(this.planes){this.flyPlanes(t);return}this.devPlanes=!0,this.askedPlanes=t,this.startPlanes()}}flyPlanes(t){!this.planes||this.animationsPaused||this.planes.flyOver(t,{night:this.config?.color_palette!=="theme"&&this.isNightForPlanes(),showLabels:this.config?.show_flight_labels!==!1,labelMode:this.config?.flight_label,speed:this.config?.plane_speed})}isNightForPlanes(){return this.querySelector(".animated-weather-card")?.classList.contains("clear-night")?!0:this.timeOfDayManager?.isEnabled()?this.timeOfDayManager.getCurrentState().isNighttime:this._hass?.states[this.config?.sun_entity||"sun.sun"]?.state==="below_horizon"}updateAutoPause(){if(this.noteVisible&&this.noteWriter?.wake(),this.extras?.seen(this.noteVisible),this.wasManuallyPaused)return;let t=this.tabHidden||this.offscreen||!!this.config?.auto_pause&&this.windowBlurred;t!==this.animationsPaused&&this.setAnimationsPaused(t)}setupVisibilityTracking(){this.visibilityChangeHandler||this.isConnected&&(this.tabHidden=document.hidden,this.visibilityChangeHandler=()=>{this.tabHidden=document.hidden,this.updateAutoPause()},document.addEventListener("visibilitychange",this.visibilityChangeHandler),typeof IntersectionObserver<"u"&&(this.intersectionObserver=new IntersectionObserver(t=>{this.offscreen=!t[t.length-1].isIntersecting,this.updateAutoPause()},{rootMargin:"100px"}),this.intersectionObserver.observe(this)),this.config?.auto_pause&&(this.windowFocusHandler=()=>{this.windowBlurred=!1,this.updateAutoPause()},this.windowBlurHandler=()=>{this.windowBlurred=!0,this.updateAutoPause()},window.addEventListener("focus",this.windowFocusHandler),window.addEventListener("blur",this.windowBlurHandler)),this.updateAutoPause())}removeVisibilityTracking(){this.visibilityChangeHandler&&(document.removeEventListener("visibilitychange",this.visibilityChangeHandler),this.visibilityChangeHandler=null),this.intersectionObserver?.disconnect(),this.intersectionObserver=void 0,this.windowFocusHandler&&(window.removeEventListener("focus",this.windowFocusHandler),this.windowFocusHandler=null),this.windowBlurHandler&&(window.removeEventListener("blur",this.windowBlurHandler),this.windowBlurHandler=null),this.tabHidden=!1,this.offscreen=!1,this.windowBlurred=!1}tickPlace(){this.placeView.tick(()=>{this.homeHass&&this.isConnected&&(this.hass=this.homeHass)})}disconnectedCallback(){this.placeView.stop(),vr(this),window.removeEventListener(je,this.onNeedle),window.removeEventListener(Xe,this.devChanged),Ze().delete(this),cancelAnimationFrame(this.starFrame),this.conditionChangeTimeout&&clearTimeout(this.conditionChangeTimeout),this.conditionChangeTimeout=void 0,clearTimeout(this.noteExpiryTimer),this.noteExpiryTimer=void 0,this.noteWriter?.stop(),this.noteTyping?.finish(),this.extras?.destroy(),this.extras=void 0,this.forecastFeed.stop(),this.engineHours.stop(),clearTimeout(this.engineTimer),this.engineTimer=void 0,this.stopSeasons(),this.clearAnimations(),this.resizeObserver?.disconnect(),this.resizeObserver=void 0,this.removeVisibilityTracking(),this.timeOfDayManager&&(this.timeOfDayManager.destroy(),this.timeOfDayManager=void 0),cr(this.pendingTimeouts)}initializeTimeOfDayManager(){if(this.timeOfDayManager&&this.timeOfDayManager.destroy(),this.timeOfDayManager=new Ii({enableDayNightCycle:this.config?.enable_day_night_cycle||!1,sunriseHour:this.config?.sunrise_hour||6,sunsetHour:this.config?.sunset_hour||20,useBrowserTime:!0}),this.timeOfDayManager=this.timeOfDayManager,this.timeOfDayManager.addListener(t=>{this.onTimeOfDayChanged(t)}),this.config?.enable_day_night_cycle){let t=this.timeOfDayManager.getCurrentState();this.updateDayNightBackground(t)}}onTimeOfDayChanged(t){this.config?.enable_day_night_cycle&&(k(this.config?.dev_mode,`Time of day changed to: ${t.timePhase}`),this.updateDayNightBackground(t))}updateDayNightBackground(t){this.applySkyPhase()}currentSkyPhase(){if(this.timeOfDayManager?.isEnabled())return this.timeOfDayManager.getCurrentState().timePhase;let t=this._hass?.states[this.config?.sun_entity||"sun.sun"];if(!t)return"day";let n=t.attributes?.elevation;return Qn(typeof n=="number"?n:Number(n),!!t.attributes?.rising,t.state!=="below_horizon")}skyIsNight(){if(!(!this.timeOfDayManager?.isEnabled()&&!this._hass?.states[this.config?.sun_entity||"sun.sun"]))return this.currentSkyPhase()==="night"}applySkyPhase(){let t=this.querySelector(".animated-weather-card");if(!t)return;let n=this.currentSkyPhase();t.dataset.phase!==n&&(t.dataset.phase=n),this.applyMoon(t)}applyMoon(t){let n=t.querySelector(".animation-layer");if(!n)return;let i=this.config?.moon_entity,r=Ml(xt(),i?this._hass?.states[i]?.state:void 0),s=(this.latitude()??0)<0,o=`${r.toFixed(3)}${s?"s":"n"}`;if(n.dataset.moon===o)return;n.dataset.moon=o;let l=Pl(r,s);n.style.setProperty("--awc-moon-mask",l.mask),n.style.setProperty("--awc-moon-halo",l.halo)}latitude(){let t=Number(this._hass?.config?.latitude);return this._hass?.config?.latitude!==void 0&&isFinite(t)?t:void 0}applySizeState(){let t=this.querySelector(".animated-weather-card"),n=t?.querySelector(".weather-info");if(!t||!n)return;t.toggleAttribute("data-wall-frame",this.surface==="card"&&!!this.config?.show_forecast&&this.config?.layout!=="nightstand"&&gs(t)),cancelAnimationFrame(this.starFrame),this.starFrame=requestAnimationFrame(()=>{ol(t),this.keepUnitsFromLight(t)});let i=t.querySelector(".main-weather-info"),r=t.querySelector(".weather-attributes");if(t.dataset.height="regular",t.querySelector(".awc-hero-clock")?.style.removeProperty("font-size"),r){let m=t.dataset.metrics;t.dataset.metrics="row";let p=Array.from(r.children),y=parseFloat(getComputedStyle(r).columnGap)||0,_=p.reduce((b,S)=>b+S.getBoundingClientRect().width,0)+y*Math.max(0,p.length-1),w=r.clientWidth-_,v=w<-.5||m==="grid"&&w<Im;t.dataset.metrics=v?"grid":"row"}let s=t.dataset.variant==="compact",o=s?t.querySelector(".weather-desc"):null,l=t.querySelector(".weather-note"),d=()=>n.scrollHeight>n.clientHeight+1||!s&&!!i&&i.scrollHeight>i.clientHeight+1||!!o&&o.scrollWidth>o.clientWidth+1||!!l&&!l.hidden&&l.scrollHeight>l.clientHeight+1,h=!!l&&!l.hidden?$m:wd.map(m=>[m,void 0]),u=([m,p])=>{t.dataset.height=m,p?t.dataset.note=p:delete t.dataset.note},f=this.extras,g=f?.levels()??[];if(!f||!g.length){for(let m of h)if(u(m),!d())break;f?.fitted();return}for(let m=0;m<g.length;m++){f.setLevel(g[m]);let p=m===g.length-1;for(let y of h){if(!p&&!["regular","close","compact"].includes(y[0]))break;if(u(y),!d()&&(p||f.levelOk(d))){f.fitted();return}}}f.fitted()}getGridOptions(){return this.config?.compact?{columns:12,rows:2,min_columns:6,min_rows:1}:{columns:12,rows:this.gridRows(),min_columns:6,min_rows:3}}gridRows(){let t=this.noteEnabled()?1:0;return this.config?.layout==="nightstand"?6:this.config?.show_forecast?(Je(this.config.entity?this._hass?.states[this.config.entity]:void 0).includes("hourly")?8:5)+this.dayRows()+t:4+t}dayRows(){if(!this.config?.show_days||this.config.compact)return 0;let t=Math.max(0,Math.min(10,Math.round(Number(this.config.forecast_days??7))||0));return t?Math.ceil((t*32+12)/64):0}getCardSize(){if(this.config?.compact)return 2;let t=3;return this.config?.show_indoor!==!1&&(t+=1),this.config?.show_attributes!==!1&&(t+=1),this.noteEnabled()&&(t+=1),this.config?.show_forecast&&(t+=3+this.dayRows()),t}static async getConfigElement(){return customElements.get("animated-weather-card-editor")||await Wn("animated-weather-card-editor"),document.createElement("animated-weather-card-editor")}};customElements.define("animated-weather-card",ra);var Jr=class extends ra{constructor(){super(),this.surface="forecast"}setConfig(e){if(!e.entity&&!e.dev_mode)throw new Error("Please define a weather entity (entity: weather.home)");super.setConfig(e)}gridRows(){if(this.config?.compact)return 2;let e=this.config?.show_hours!==!1&&Je(this.config?.entity?this.hass?.states[this.config.entity]:void 0).includes("hourly"),t=Math.max(0,Math.min(10,this.config?.forecast_days??7));return e?t<=3?5:Math.max(7,Math.ceil((208+t*32)/64)):Math.max(3,Math.ceil((58+t*32+20)/64))}getCardSize(){return this.config?.compact?2:this.gridRows()}static getStubConfig(e,t=[],n=[]){let i=[...t,...n,...Object.keys(e?.states??{})];return Yn(i.find(r=>r.startsWith("weather."))??lr.entity,e)}static async getConfigElement(){return customElements.get("animated-forecast-card-editor")||await Wn("animated-forecast-card-editor"),document.createElement("animated-forecast-card-editor")}};customElements.define("animated-forecast-card",Jr);customElements.define("animated-weather-dev-card",ji);window.customCards=window.customCards||[];window.customCards.push({type:"animated-weather-card",name:"Animated Weather Card",description:"The weather as a moving sky that follows the sun, with the temperature, feels like, wind, humidity, pressure and sunset",preview:!0,documentationURL:"https://github.com/alexsto1an/ha-ani-weather-card",getEntitySuggestion:(a,e)=>e.startsWith("weather.")?Fm.map(t=>({label:Zr(t).label,config:dd({type:"custom:animated-weather-card",...Yn(e,a)},t)})):null});window.customCards.push({type:"animated-forecast-card",name:"Animated Forecast",description:"The next hours and days of a weather entity, in its own sky: drag through the hours and the sky goes there",preview:!0,documentationURL:"https://github.com/alexsto1an/ha-ani-weather-card#the-forecast-card",getEntitySuggestion:(a,e)=>e.startsWith("weather.")?[{label:"Forecast",config:{type:"custom:animated-forecast-card",...Yn(e,a)}},{label:"Forecast strip",config:{type:"custom:animated-forecast-card",...Yn(e,a),compact:!0}}]:null});if(!window.animatedWeatherCardBannerShown){window.animatedWeatherCardBannerShown=!0;let a=Te("sunny","day"),e=["display: inline-block","line-height: 12px","font-size: 12px","font-weight: 600","padding: 4px 8px","margin: 5px 0"];console.groupCollapsed(`%c \u26C5 Animated Weather Card %cv${Lo} `,[`background: linear-gradient(90deg, ${a.top}, ${a.mid} 55%, ${a.bottom})`,`color: ${Gt(Dt(ke))}`,"border-radius: 4px 0 0 4px",...e].join(";"),["background: linear-gradient(90deg, #ffd67a, #ffb547)",`color: ${a.top}`,"border-radius: 0 4px 4px 0",...e].join(";")),console.log("%c Readme: %c https://github.com/alexsto1an/ha-ani-weather-card ","font-weight: bold","font-weight: normal"),console.groupEnd()}})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.0
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.0
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
