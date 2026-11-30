// GPU glow: a flowing multicolor light that hugs the edges of rectangles (WebGL, no CSS gradients).
(function (g) {
  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const FS = `precision highp float;
uniform vec2 R;uniform float T,I,S,M,IN;uniform int N;uniform vec4 RC[3];uniform vec2 RS[3];uniform vec3 AC;
float sd(vec2 p,vec2 c,vec2 h,float r){vec2 q=abs(p-c)-(h-r);return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);}
vec3 pal(float x,float n){if(M<.5)return mix(vec3(1.),hue(x),.9);if(M<1.5)return mix(vec3(1.),hue(.52+.17*sin(6.28318*x)+.1*n),.88);return mix(AC,vec3(1.),.12+.28*n);}
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec3 acc=vec3(0.);float w=0.,a=0.;
for(int i=0;i<3;i++){if(i>=N)break;vec4 r=RC[i];vec2 c=r.xy+r.zw*.5;float d=sd(p,c,r.zw*.5,RS[i].x);float sc=S*RS[i].y;
if(IN>.5&&d>0.)continue;
float ad=abs(d);float core=exp(-ad/(2.4*max(sc,.6)));float soft=exp(-ad/(8.5*sc));float haze=exp(-ad/(28.*sc))*.07;
float gl=(core*.9+soft*.75+haze)*(d>0.?.85:1.);
vec2 q=(p-c)/max(r.zw*.5,vec2(1.));float ang=atan(q.y,q.x);vec2 cn=vec2(cos(ang),sin(ang));
float n=vn(cn*2.2+vec2(T*.45,T*.22))+.5*vn(cn*4.5-vec2(T*.6,-T*.37));
float pulse=.82+.18*sin(T*1.5+ang*2.+n*3.);vec3 cc=pal(ang/6.28318+T*.06+n*.45,n);
acc+=cc*gl*pulse;w+=gl*pulse;a=max(a,gl*pulse);}
if(w<.002){gl_FragColor=vec4(0.);return;}
a=clamp(a*I,0.,1.);gl_FragColor=vec4(acc/w*a,a);}`;
  g.machaGlow = function (cv, o) {
    let gl; try { gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false, depth: false, stencil: false }); } catch (e) {}
    if (!gl) return null;
    const mk = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return gl.getShaderParameter(x, gl.COMPILE_STATUS) ? x : null; };
    const vs = mk(gl.VERTEX_SHADER, VS), fs = mk(gl.FRAGMENT_SHADER, FS); if (!vs || !fs) return null;
    const pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null; gl.useProgram(pr);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const al = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(pr, n), u = { R: U('R'), T: U('T'), I: U('I'), S: U('S'), M: U('M'), IN: U('IN'), N: U('N'), RC: U('RC'), RS: U('RS'), AC: U('AC') };
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    let raf = 0, fade = 0, target = 1, last = performance.now(), t = 0, dead = false;
    const stop = () => { dead = true; cancelAnimationFrame(raf); o.onstop ? o.onstop() : cv.remove(); };
    const frame = now => {
      if (dead) return; const dt = Math.min(.1, (now - last) / 1000); last = now; const op = o.opts ? o.opts() : o;
      t += dt * (op.speed || 1); fade += (target - fade) * Math.min(1, dt * 3.2); if (target === 0 && fade < .015) return stop();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5), w = Math.max(1, Math.round(cv.clientWidth * dpr)), h = Math.max(1, Math.round(cv.clientHeight * dpr));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      const rs = (o.rects() || []).slice(0, 3), RC = new Float32Array(12), RS = new Float32Array(6);
      rs.forEach((r, i) => { RC.set([r.x * dpr, r.y * dpr, r.w * dpr, r.h * dpr], i * 4); RS.set([(r.r || 0) * dpr, r.s || 1], i * 2); });
      gl.uniform2f(u.R, w, h); gl.uniform1f(u.T, t); gl.uniform1f(u.I, (op.intensity == null ? .8 : op.intensity) * fade); gl.uniform1f(u.S, (op.size || 1) * dpr);
      gl.uniform1f(u.M, op.mode || 0); gl.uniform1f(u.IN, o.inside ? 1 : 0); gl.uniform1i(u.N, rs.length); gl.uniform4fv(u.RC, RC); gl.uniform2fv(u.RS, RS); gl.uniform3fv(u.AC, op.acc || [.2, .7, .4]);
      gl.drawArrays(gl.TRIANGLES, 0, 3); raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return { fadeOut() { target = 0; }, fadeIn() { target = 1; }, stop };
  };
})(typeof window !== 'undefined' ? window : this);
