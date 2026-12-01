"use strict";(()=>{var yt=420*230;function f(o,a){return o+Math.random()*(a-o)}var b=12,rt=15e5,W=8,nt=200,L=new WeakMap,G=["rain","snow","sleet"],B=!1;function z(o){B||(B=!0,console.warn("Animated Weather Card: WebGL precipitation unavailable; using standard effects.",o))}function T(o,a,t,i,r,n,e,l){let s=L.get(o),h;try{return s||(s=new F(o,i),L.set(o,s)),h=r(s,{layer:a,kind:t,fallback:e,color:l}),s.add(h),n(h),h}catch(d){z(d),h?.stop(),s?.releaseIfEmpty();return}}function k(o,a,t){let i=o.createShader(a);if(!i)throw new Error("Could not allocate a precipitation shader");if(o.shaderSource(i,t),o.compileShader(i),o.getShaderParameter(i,o.COMPILE_STATUS))return i;let r=o.getShaderInfoLog(i);throw o.deleteShader(i),new Error(`Could not compile a precipitation shader: ${r}`)}function at(o,a,t){let i=o.createProgram();if(!i)throw new Error("Could not allocate the precipitation program");let r=[];try{r.push(k(o,o.VERTEX_SHADER,a)),r.push(k(o,o.FRAGMENT_SHADER,t));for(let n of r)o.attachShader(i,n);if(o.linkProgram(i),o.getProgramParameter(i,o.LINK_STATUS))return i;throw new Error(`Could not link the precipitation shaders: ${o.getProgramInfoLog(i)}`)}catch(n){throw o.deleteProgram(i),n}finally{for(let n of r)o.deleteShader(n)}}var F=class{constructor(a,t){this.card=a;this.spill=t;this.width=-1;this.height=-1;this.canvas=document.createElement("canvas");this.frame=document.createElement("div");this.batches=[];this.frameId=0;this.side=-1;this.frameWidth=0;this.frameHeight=0;this.closed=!1;this.tick=a=>{this.frameId=0,this.draw(a),this.schedule()};this.contextLost=()=>{if(this.closed)return;z("Shared WebGL context lost");let a=[...this.batches];this.close();for(let t of a)t.stop();for(let t of a)try{t.fallback()}catch(i){console.error("Animated Weather Card: could not start standard precipitation.",i)}};let i=document.createElement("canvas");i.width=i.height=1;let r=i.getContext("2d",{willReadFrequently:!0});if(!r||typeof ResizeObserver!="function")throw new Error("Canvas color or size tracking unavailable");this.colorReader=r;let{canvas:n}=this,e=n.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0});if(!e)throw new Error("Hardware WebGL 2 unavailable");this.gl=e;let l=null,s;try{if(l=e.createBuffer(),!l)throw new Error("Could not allocate the precipitation quad");this.quad=l,this.maxBufferSize=e.getParameter(e.MAX_TEXTURE_SIZE),e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW),e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),n.className="precipitation-webgl",this.frame.className="precipitation-surface",this.frame.setAttribute("aria-hidden","true"),this.frame.appendChild(n);let h=a.querySelector(".animation-layer")??a;h.insertBefore(this.frame,h.querySelector(":scope > .wind-container")),this.observer=s=new ResizeObserver(()=>{this.resize()&&!this.frameId&&this.draw()}),s.observe(a),n.addEventListener("webglcontextlost",this.contextLost)}catch(h){throw s?.disconnect(),e.deleteBuffer(l),this.releaseContext(),h}}add(a){this.batches.push(a),this.batches.sort((t,i)=>G.indexOf(t.effect)-G.indexOf(i.effect)),this.resize()}remove(a){let t=this.batches.indexOf(a);t!==-1&&this.batches.splice(t,1),!(this.closed||this.releaseIfEmpty())&&(this.resize(),this.schedule(),this.frameId||this.draw())}resize(){let{gl:a,canvas:t,card:i}=this,r=i.offsetWidth,n=i.offsetHeight,e=this.spill?Math.min(nt,Math.ceil(Math.max(0,...this.batches.map(d=>d.sideSpill(n))))+W):0;if(r===this.width&&n===this.height&&e===this.side)return!1;this.width=r,this.height=n,this.side=e;let l=this.frameWidth=Math.max(1,r+e*2),s=this.frameHeight=Math.max(1,n+(this.spill?120+W:0)),h=Math.min(window.devicePixelRatio||1,2,Math.sqrt(rt/(l*s)),this.maxBufferSize/Math.max(l,s));return t.style.left=`${-e}px`,t.style.width=`${l}px`,t.style.height=`${s}px`,t.width=Math.max(1,Math.round(l*h)),t.height=Math.max(1,Math.round(s*h)),a.viewport(0,0,t.width,t.height),!0}readColor(a){let t=this.colorReader;return t.clearRect(0,0,1,1),t.fillStyle="#fff",t.fillStyle=a,t.fillRect(0,0,1,1),t.getImageData(0,0,1,1).data}drawIfIdle(a){if((a||!this.frameId)&&this.draw(),a&&this.gl.getError()!==this.gl.NO_ERROR)throw new Error("WebGL could not draw the particle field")}draw(a){if(!(this.closed||this.gl.isContextLost())){this.gl.clear(this.gl.COLOR_BUFFER_BIT);for(let t of this.batches)t.draw(this.frameWidth,this.frameHeight,this.side,a)}}schedule(){!this.closed&&this.batches.some(a=>a.running)?this.frameId||(this.frameId=window.requestAnimationFrame(this.tick)):this.frameId&&(window.cancelAnimationFrame(this.frameId),this.frameId=0)}releaseIfEmpty(){return this.batches.length?!1:(this.close(),!0)}close(){this.closed||(this.closed=!0,L.delete(this.card),this.schedule(),this.observer.disconnect(),this.canvas.removeEventListener("webglcontextlost",this.contextLost),this.gl.deleteBuffer(this.quad),this.releaseContext())}releaseContext(){this.gl.isContextLost()||this.gl.getExtension("WEBGL_lose_context")?.loseContext(),this.frame.remove()}},x=class{constructor(a,t,i,r,n){this.surface=a;this.batch=t;this.sideSpill=i;this.data=new Float32Array(0);this.dirty=!1;this.time=0;this.drawnCount=0;this.playing=!1;this.stopped=!1;this.lastColor="";this.tint=new Uint8ClampedArray([255,255,255,255]);this.nextColorRead=0;let{gl:e,quad:l}=a,s=at(e,r,n),h=e.createBuffer(),d=e.createVertexArray();if(!h||!d)throw e.deleteVertexArray(d),e.deleteBuffer(h),e.deleteProgram(s),new Error("Could not allocate the precipitation batch");this.program=s,this.buffer=h,this.vao=d,this.timeUniform=e.getUniformLocation(s,"time"),this.frameUniform=e.getUniformLocation(s,"frame"),this.tintUniform=e.getUniformLocation(s,"tint"),e.bindVertexArray(d),e.bindBuffer(e.ARRAY_BUFFER,l),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,h);for(let c=1;c<=3;c++)e.enableVertexAttribArray(c),e.vertexAttribPointer(c,4,e.FLOAT,!1,b*4,(c-1)*16),e.vertexAttribDivisor(c,1);e.bindVertexArray(null)}get width(){return this.surface.width}get height(){return this.surface.height}get effect(){return this.batch.kind}get running(){return this.playing}reserve(a){if(a*b<=this.data.length)return;let t=new Float32Array(Math.max(this.data.length*2,a*b));t.set(this.data),this.data=t;let{gl:i}=this.surface;i.bindBuffer(i.ARRAY_BUFFER,this.buffer),i.bufferData(i.ARRAY_BUFFER,t.byteLength,i.DYNAMIC_DRAW),this.dirty=!0}draw(a,t,i,r){if(r!==void 0&&this.playing&&(this.lastFrame!==void 0&&(this.time+=Math.min(.1,(r-this.lastFrame)/1e3)),this.lastFrame=r,this.drawnCount=this.advance()),!this.drawnCount)return;let{layer:n,color:e}=this.batch,l=n.parentElement;if(!l)return;let s=getComputedStyle(n),h=getComputedStyle(l),d=h.display==="none"||s.display==="none"?0:Number(s.opacity||1)*Number(h.opacity||1);if(!d)return;if(this.time>=this.nextColorRead){let y=e??(s.color||"#fff");y!==this.lastColor&&(this.tint=this.surface.readColor(this.lastColor=y)),this.nextColorRead=this.time+1}let{gl:c}=this.surface;c.useProgram(this.program),c.bindVertexArray(this.vao),this.dirty&&(c.bindBuffer(c.ARRAY_BUFFER,this.buffer),c.bufferSubData(c.ARRAY_BUFFER,0,this.data,0,this.drawnCount*b),this.dirty=!1);let[p,u,m,v]=this.tint;c.uniform4f(this.tintUniform,p/255,u/255,m/255,v/255*d),c.uniform4f(this.frameUniform,a,t,i,0),c.uniform1f(this.timeUniform,this.time),c.drawArraysInstanced(c.TRIANGLE_STRIP,0,4,this.drawnCount)}paint(a,t){this.drawnCount=a,this.surface.drawIfIdle(t)}pause(){this.playing=!1,this.lastFrame=void 0,this.surface.schedule()}resume(){this.stopped||(this.playing=!0,this.surface.schedule())}stop(){if(this.stopped)return;this.stopped=!0,this.playing=!1;let{gl:a}=this.surface;a.deleteVertexArray(this.vao),a.deleteBuffer(this.buffer),a.deleteProgram(this.program),this.surface.remove(this)}fallback(){this.batch.fallback()}};var E=[2,6],I=[20,38],U=10,H=2.2,P=.13;var st=[150,230],C=[1.5,3.5],M=.08;function O(o){return(o-E[0])/(E[1]-E[0])}function Y(o,a,t,i,r,n){let e=O(o),l=(I[0]+(I[1]-I[0])*e)*f(.9,1.1),s=n!==void 0&&Math.random()<.6,h=-o*2,d=s?t-n-o:t+(r?f(60,120):o),c=d-h,p=Math.max(.5,c/l),u=c*f(.04,P)*i,m=f(-u,Math.max(1,a-o)),v=s?p:r?Math.min(p,(t-h)/l):p,y=s?p+.6:r?Math.max(p,v+.1):p;return{startY:h,endY:d,fallSec:p,settles:s,drift:u,x:m,fadeStart:v,endSec:y}}function K(o,a,t,i,r){let n=f(...st),e=Math.random()<.3,l=-o*2,s=e?t-o:r?t+f(60,120):t+o,h=s-l,d=Math.max(.3,h/n),c=h*f(.03,M)*i,p=f(-c,Math.max(1,a-o)),u=e?d:r?Math.min(d,(t-l)/n):d,m=e?d+.3:r?Math.max(d,u+.1):d;return{startY:l,endY:s,fallSec:d,settles:e,drift:c,x:p,fadeStart:u,endSec:m}}var lt=`
layout(location=0) in vec2 corner;
layout(location=1) in vec4 path;
layout(location=2) in vec4 timing;
layout(location=3) in vec4 flake;
uniform vec4 frame;
uniform float time;
out vec2 point;
out float opacity;
#ifdef SLEET
out mediump float halfSize;
#endif
void main() {
    float age = time - timing.x;
    float fall = clamp(age / timing.y, 0.0, 1.0);
    float fade = clamp((age - timing.z) / max(0.001, timing.w - timing.z), 0.0, 1.0);
    opacity = age < 0.0 ? 0.0 : flake.y * (flake.w < 0.0 ? (1.0 - fade) * (1.0 - fade) : 1.0 - fade * fade);
    vec2 pos = mix(path.xy, path.zw, fall) + frame.zw;
#ifdef SLEET
    halfSize = flake.x * 0.5;
    point = corner * (halfSize + 1.5);
    float c = cos(flake.z);
    float s = sin(flake.z);
    pos += vec2(halfSize) + mat2(c, s, -s, c) * point;
#else
    float angle = radians(${U}.0) * cos(6.2831853 * (age / abs(flake.w) + flake.z));
    pos += vec2(-sin(angle), cos(angle) - 1.0) * flake.x * 5.5 + flake.x * (corner + 1.0) * 0.5;
    point = corner;
#endif
    gl_Position = vec4(pos / frame.xy * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
}`,ht=`
precision mediump float;
in vec2 point;
in float opacity;
#ifdef SLEET
in float halfSize;
#endif
uniform vec4 tint;
out vec4 color;
void main() {
#ifdef SLEET
    float radius = halfSize * 0.4;
    vec2 q = abs(point) - (halfSize - radius);
    float edge = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
    float core = 1.0 - smoothstep(-0.3, 0.3, edge);
    float halo = (1.0 - core) * 0.75 * (1.0 - smoothstep(0.0, 1.5, edge));
    color = vec4(tint.rgb * core + vec3(0.784, 0.863, 1.0) * halo, core + halo) * opacity * tint.a;
#else
    float alpha = clamp((1.0 - length(point)) / 0.55, 0.0, 1.0) * opacity * tint.a;
    color = vec4(tint.rgb * alpha, alpha);
#endif
}`,A=class extends x{constructor(t,i,r){let n=r.kind==="sleet",e=`#version 300 es
${n?`#define SLEET
`:""}`,l=n?C:E,s=n?M*r.wind:P*H;super(t,i,h=>(h+120+l[1]*2)*s,e+lt,e+ht);this.options=r;this.particles=[];this.count=0}resizePopulation(t,i,r=!1){this.count=t,i&&(this.particles.length=Math.min(t,this.particles.length)),this.reserve(t);let n=this.options.kind==="sleet";for(;this.particles.length<t;){let e=f(...n?C:E);this.particles.push({size:e,end:0,settleAt:1/0}),this.assign(this.particles.length-1,r||i,r||i?0:f(0,n?1.5:6))}this.paint(this.particles.length,r)}assign(t,i=!1,r=0){let n=this.particles[t],{size:e}=n,{wind:l,spill:s,pile:h,kind:d}=this.options,c=d==="sleet",{startY:p,endY:u,fallSec:m,settles:v,x:y,drift:J,fadeStart:Q,endSec:R}=c?K(e,this.width,this.height,l,s):Y(e,this.width,this.height,l,s,h?.()),_=this.time+r-(i?f(0,R):0);n.end=_+R,n.settleAt=v?_+m:1/0;let tt=c?f(.8,1):.45+.45*O(e),et=Math.random()*(c?2*Math.PI:1),it=c?1:f(2.8,4.4);this.data.set([y,p,y+J,u,_,m,Q,R,e,tt,et,it*(v?-1:1)],t*b),this.dirty=!0}advance(){for(let t=this.particles.length-1;t>=0;t--){let i=this.particles[t];if(i.settleAt<=this.time&&(i.settleAt=1/0,this.options.settle()),!(i.end>this.time))if(this.particles.length>this.count){let r=this.particles.length-1;this.particles[t]=this.particles[r],this.particles.pop(),this.data.copyWithin(t*b,r*b,(r+1)*b),this.dirty=!0}else this.assign(t)}return this.particles.length}};var ct={light:[300,380],rain:[420,520],storm:[520,620],pouring:[620,760]},dt={light:16,rain:24,storm:34,pouring:42},ft=.3,N=16,w=8,X=.8,pt=[10,30],D=48;function ut(o,a,t,i){let r=0,n=0,e=0;for(let l=1;l<=16;l++){let s=l/16,h=2*(1-s)*s*o+s*s*t,d=2*(1-s)*s*a+s*s*i;r+=Math.hypot(h-n,d-e),n=h,e=d}return r}function q(o){return f(1,o==="pouring"?3:2.4)}function V(o){return .55+.45*Math.min(1,o/2.4)}function Z(o,a,t,i,r){let n=dt[o],e=f(...ct[o]),l=f(6,Math.max(7,a-6)),s=r&&Math.random()<ft,h=-n,d=s?t-n:i?t+f(60,120):t,c=Math.max(.25,(d-h)/e),p=s?c:i?t/e:c,u=s?c+n/e:c;return{length:n,x:l,splash:s,startY:h,endY:d,fallSec:c,fadeStart:p,endSec:u}}function $(o,a){let t=f(.22,.28),i=f(4,10)*a,r=o*f(6,12)*a;return{duration:t,rise:i,spread:r}}function j(o){let a=f(...pt)*o,t=(Math.random()<.5?-1:1)*f(10,D/2)*o,i=f(6,18),r=ut(t,-2*a,2*t,i),n=Math.min(r*.45,6+a*.3),e=f(.42,.56);return{rise:a,reach:t,fall:i,length:r,streak:n,duration:e}}var mt=`#version 300 es
layout(location=0) in vec2 corner;
layout(location=1) in vec4 path;
layout(location=2) in vec4 timing;
layout(location=3) in vec4 look;
uniform vec4 frame;
uniform float time;
out vec2 point;
out float opacity;
out float halfLine;
out float radius;
flat out int effect;

float ramp(float t, float edge) { return clamp((t - edge) / (1.0 - edge), 0.0, 1.0); }
float squared(float x) { return x * x; }
vec2 arc(float t) { return vec2(2.0 * path.z * t, -4.0 * path.w * (1.0 - t) * t + look.x * t * t); }

void main() {
    float age = time - timing.x;
    effect = int(look.w);
    opacity = look.y;
    point = corner;
    radius = 0.0;
    halfLine = 0.0;
    if (age < 0.0 || age >= timing.z) {
        gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
        return;
    }
    vec2 pos;
    if (effect == 0) {
        // path: origin, width, length. look.x is the end of the fall.
        float head = mix(path.y, look.x, min(1.0, age / timing.y)) + path.w;
        float shrink = clamp((age - timing.y) / max(0.001, timing.z - timing.y), 0.0, 1.0);
        float length = path.w * (1.0 - shrink);
        float fade = clamp((age - timing.w) / max(0.001, timing.z - timing.w), 0.0, 1.0);
        opacity *= 1.0 - fade * fade;
        point = (corner + 1.0) * 0.5;
        pos = vec2(path.x, head - length) + point * vec2(path.z, length);
    } else if (effect == 1) {
        // A round splash droplet travels out and back to the lip.
        float t = age / timing.z;
        float up = 1.0 - pow(max(0.0, 1.0 - t / 0.45), 3.0);
        float down = pow(ramp(t, 0.45), 3.0);
        pos = path.xy + vec2(path.z * (1.0 - squared(1.0 - t)), -path.w * (up - down)) + corner;
        opacity *= 1.0 - squared(ramp(t, 0.6));
    } else {
        // The SVG's travelling dash becomes a short, rounded chord of the same arc.
        float t = age / timing.z;
        float travel = 1.0 - pow(1.0 - t, 3.0);
        float end = travel * (1.0 + look.z);
        vec2 a = arc(clamp(end - look.z, 0.0, 1.0));
        vec2 b = arc(min(end, 1.0));
        vec2 chord = b - a;
        float span = length(chord);
        vec2 direction = span > 0.001 ? chord / span : vec2(1.0, 0.0);
        radius = mix(0.8, 0.3, travel);
        halfLine = span * 0.5;
        point = corner * vec2(halfLine + radius + 0.45, radius + 0.45);
        pos = path.xy + (a + b) * 0.5 + direction * point.x + vec2(-direction.y, direction.x) * point.y;
        opacity *= 1.0 - squared(ramp(t, 0.65));
    }
    gl_Position = vec4((pos + frame.zw) / frame.xy * vec2(2.0, -2.0) + vec2(-1.0, 1.0), 0.0, 1.0);
}`,bt=`#version 300 es
precision mediump float;
in vec2 point;
in float opacity;
in float halfLine;
in float radius;
flat in int effect;
uniform vec4 tint;
out vec4 color;
void main() {
    float shape = point.y;
    if (effect == 1) shape = 1.0 - smoothstep(0.55, 1.0, length(point));
    if (effect == 2) {
        float dist = length(vec2(max(abs(point.x) - halfLine, 0.0), point.y));
        shape = 1.0 - smoothstep(max(radius - 0.25, 0.0), radius + 0.45, dist);
    }
    float alpha = shape * opacity * tint.a;
    color = vec4(tint.rgb * alpha, alpha);
}`,gt=w+N,S=class extends x{constructor(t,i,r){super(t,i,()=>r.splash?D*r.bounce:0,mt,bt);this.options=r;this.drops=[];this.kind="rain";this.count=0;this.nextDot=0;this.nextRebound=0;this.splashSlots=r.splash?gt:0}resizePopulation(t,i,r=!1){for(this.kind=t,this.count=i,this.reserve(this.splashSlots+i);this.drops.length<i;)this.drops.push({width:q(t),end:0,impact:1/0,x:0,y:0}),this.assign(this.drops.length-1,r,r?0:f(0,X));this.paint(this.splashSlots+this.drops.length,r)}assign(t,i=!1,r=0){let n=this.drops[t],{length:e,x:l,splash:s,startY:h,endY:d,fallSec:c,fadeStart:p,endSec:u}=Z(this.kind,this.width,this.height,this.options.spill,this.options.splash),m=this.time+r-(i?f(0,u):0);n.end=m+u,n.impact=s?m+c:1/0,n.x=l+n.width/2,n.y=d+e,this.data.set([l,h,n.width,e,m,c,u,s?u:p,d,V(n.width),0,0],(this.splashSlots+t)*b),this.dirty=!0}splash(t){let{x:i,y:r,impact:n}=t,{bounce:e}=this.options,{rise:l,reach:s,fall:h,length:d,streak:c,duration:p}=j(e);this.data.set([i,r,s,l,n,0,p,0,h,.85,c/d,2],this.nextRebound*b),this.nextRebound=(this.nextRebound+1)%w;for(let u of[-1,1]){let m=$(u,e);this.data.set([i,r-1,m.spread,m.rise,n,0,m.duration,0,0,.9,0,1],(w+this.nextDot)*b),this.nextDot=(this.nextDot+1)%N}this.dirty=!0}advance(){for(let t=this.drops.length-1;t>=0;t--){let i=this.drops[t];if(i.impact<=this.time&&(this.splash(i),i.impact=1/0),!(i.end>this.time))if(this.drops.length>this.count){let r=this.drops.length-1,n=(this.splashSlots+r)*b;this.drops[t]=this.drops[r],this.drops.pop(),this.data.copyWithin((this.splashSlots+t)*b,n,n+b),this.dirty=!0}else this.assign(t)}return this.splashSlots+this.drops.length}};var vt={rain(o,a,t,i,r,n,e){return T(o,a,"rain",t.spill,(l,s)=>new S(l,s,t),l=>l.resizePopulation(r,n,!0),e,i)},frozen(o,a,t,i,r){return T(o,a,t.kind,t.spill,(n,e)=>new A(n,e,t),n=>n.resizePopulation(i,!0,!0),r,t.kind==="sleet"?"#e8f4fd":void 0)}};window.AnimatedWeatherCardWebGL=vt;})();
