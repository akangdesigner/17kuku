// 寬幅牆面會動：只有紗帳、芒草、燭光、水面會動；家具和橋一律不動（前後景錯開試過，床會像軟的，康寶打槍）。不支援 WebGL 就維持靜態圖
window.liveWall = (() => {
  const VS = 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;varying vec2 u;uniform sampler2D img,day,msk;uniform float t,dk,mist;uniform vec3 cd;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 c=u,q=c;
 vec3 k=texture2D(msk,q).rgb;
 q.x+=k.g*(sin(q.y*7.-t*1.1+q.x*14.)*.0016+sin(t*.53+q.x*31.)*.0008);
 q+=k.b*vec2(sin(q.y*190.+t*1.7)*.0013+(n(q*vec2(30.,90.)+t*.5)-.5)*.004,(n(q*vec2(40.,60.)-t*.4)-.5)*.005);
 vec3 o=mix(texture2D(img,q).rgb,texture2D(day,q).rgb,dk);
 float fl=n(vec2(t*5.,1.))*.6+n(vec2(t*13.,7.))*.4;
 if(cd.z>0.){float r=length((c-cd.xy)*vec2(1.78,1.));o*=1.+(fl-.45)*.75*exp(-r*r/(cd.z*cd.z));}
 float f=n(vec2(c.x*4.-t*.05,c.y*9.+t*.02))*.6+n(vec2(c.x*9.-t*.09,c.y*18.))*.4;
 o+=mist*mix(vec3(.10,.085,.06),vec3(.20,.23,.27),dk)*f*f*smoothstep(.34,.66,c.y)*smoothstep(1.02,.7,c.y);
 gl_FragColor=vec4(o,1.);}`;
  const load = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  return async function (wall, base, opt) {
    const cv = document.createElement('canvas'), gl = cv.getContext('webgl', {antialias:false, powerPreference:'low-power'}); if (!gl) return;
    const [img, msk, day] = await Promise.all([load(base + '_w.jpg'), load(base + '_m.jpg'), opt.day ? load(base + '_w_d.jpg') : null]);
    cv.width = Math.min(1672, Math.max(1100, innerHeight * devicePixelRatio * 1.777 | 0)); cv.height = cv.width * .5628 | 0;
    const P = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(o)); return; } gl.attachShader(P, o); }
    gl.linkProgram(P); gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'p'); gl.linkProgram(P); gl.useProgram(P); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const U = k => gl.getUniformLocation(P, k);
    [[img, 'img'], [day || img, 'day'], [msk, 'msk']].forEach(([im, k], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, v); gl.uniform1i(U(k), i); });
    const u = {t:U('t'), dk:U('dk')}; gl.uniform1f(U('mist'), opt.mist || 0); gl.uniform3fv(U('cd'), opt.candle || [0,0,0]); gl.viewport(0, 0, cv.width, cv.height);
    let dk = document.body.classList.contains('dawn') ? 1 : 0, last = 0, first = true;
    const draw = now => { requestAnimationFrame(draw); if (!first && (still || wall.classList.contains('hide') || document.hidden || document.body.classList.contains('hold') || now - last < 30)) return;
      last = now; const s = now / 1000; dk += ((document.body.classList.contains('dawn') ? 1 : 0) - dk) * .03;
      gl.uniform1f(u.t, s % 1000); gl.uniform1f(u.dk, dk); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (first) { first = false; cv.className = 'bg live'; wall.querySelector('.bg').after(cv); } };
    requestAnimationFrame(draw);
  };
})();
