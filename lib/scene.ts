import * as T from "three";

// Hero and footer scene (three.js r149), ported from design/scene.js.
// startScene(canvas, bodyUrl, eyesUrl, onReady) draws the drizzle hero with the character.
// startScene(canvas, null, null, onReady) draws the calm footer, plane flying home.
// It returns a function that stops the scene and frees it.
export function startScene(
  canvas: HTMLCanvasElement,
  characterUrl: string | null,
  eyesUrl: string | null,
  ready?: () => void,
): (() => void) | null {
  let renderer: T.WebGLRenderer;
  try { renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true }); } catch { return null; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(35, 1, 0.1, 200);
  const time = { value: 0 };
  const rain = !!characterUrl, mood = { value: rain ? 1 : 0 }, ratio = { value: 1.6 };

  const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const noise = (x: number, y: number) => {
    const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j;
    const u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g);
    return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v;
  };
  const fbm = (x: number, y: number) => noise(x, y) * 0.55 + noise(x * 2.1, y * 2.1) * 0.28 + noise(x * 4.3, y * 4.3) * 0.17;
  const riverX = (z: number) => Math.sin(z * 1.15 + 0.3) * 0.2 * Math.pow(Math.max(z, 0), 0.8) - 0.12 * z;

  const height = (x: number, z: number, peak: number, river: boolean, seed: number) => {
    const sd = seed || 0;
    const r = Math.hypot(x, z), a = Math.atan2(z, x);
    const near = river && z > 0 ? Math.exp(-Math.pow((x - riverX(z)) / (0.5 + 0.28 * z), 2)) : 0;
    let ridge = 1 - Math.abs(noise(Math.cos(a) * 2.4 + 7 + sd, Math.sin(a) * 2.4 + 3 + sd + r * 0.1) * 2 - 1);
    ridge = ridge * (1 - near) + 0.62 * near;
    const rr = r * (1.34 - 0.62 * ridge * Math.min(1, r / 1.6));
    let h = river ? peak * Math.exp(-Math.pow(rr / (peak * 0.36), 1.12)) - 1.1
      : peak * (0.42 * Math.exp(-Math.pow(Math.hypot(x * 0.55, z) / 4.6, 2)) + 0.9 * fbm(x * 0.17 + sd, z * 0.17 + sd) * Math.exp(-Math.pow(Math.hypot(x * 0.42, z) / 4.8, 2))) - 1.1;
    h += (fbm(x * 0.7 + 11, z * 0.7 + 4) - 0.5) * 1.5 * Math.min(1, r / 2.5) * (1 - near * 0.9);
    if (river && z > 0.3) {
      const d = (x - riverX(z)) / (0.16 + 0.09 * z);
      h -= 0.24 * Math.exp(-d * d) * Math.min(1, (z - 0.3) / 1.2);
    }
    return h;
  };

  const glslNoise = `
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
    float fbm(vec2 p){ return noise(p)*0.55+noise(p*2.1)*0.28+noise(p*4.3)*0.17; }`;
  const vert = `
    varying vec3 vP; varying vec3 vN; varying vec3 vW;
    void main(){ vP=position; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;

  const mountain = (peak: number, size: number, seg: number, haze: number, river: boolean, seed: number) => {
    const g = new T.PlaneGeometry(size, size, seg, seg);
    g.rotateX(-Math.PI / 2);
    const p = g.attributes.position as T.BufferAttribute;
    for (let i = 0; i < p.count; i++) p.setY(i, height(p.getX(i), p.getZ(i), peak, river, seed));
    g.computeVertexNormals();
    const m = new T.ShaderMaterial({
      uniforms: { time, mood, haze: { value: haze }, river: { value: river ? 1 : 0 } },
      vertexShader: vert,
      fragmentShader: `varying vec3 vP; varying vec3 vN; varying vec3 vW; uniform float time, mood, haze, river;` + glslNoise + `
        void main(){
          vec3 n=normalize(vN);
          float l=dot(n,normalize(vec3(-0.92,0.30,0.16)));
          float brush=fbm(vec2(vP.x*3.2+vP.z*1.4,vP.y*0.8))-0.5;
          l+=brush*0.34;
          vec3 deep=vec3(0.05,0.42,0.50), mid=vec3(0.12,0.55,0.58), lit=vec3(0.30,0.70,0.66);
          vec3 c=mix(deep,mid,smoothstep(-0.12,-0.04,l));
          c=mix(c,lit,smoothstep(0.30,0.37,l));
          float z=vP.z;
          float cx=sin(z*1.15+0.3)*0.2*pow(max(z,0.0),0.8)-0.12*z;
          float w=0.012+0.075*z;
          float d=abs(vP.x-cx)/w+(noise(vec2(z*5.0,2.0))-0.5)*0.25;
          float on=river*step(0.12,z);
          vec3 water=mix(vec3(0.02,0.42,0.86),vec3(0.28,0.72,0.98),step(0.70,noise(vec2((vP.x-cx)/w*3.0,vP.y*2.2+time*1.5))));
          c=mix(c,vec3(1.0),on*(1.0-smoothstep(1.18,1.26,d)));
          c=mix(c,water,on*(1.0-smoothstep(0.94,1.02,d)));
          c=mix(c,c*vec3(0.62,0.74,0.82),mood); vec3 air=mix(vec3(0.80,0.91,0.99),vec3(0.74,0.83,0.87),mood);
          c=mix(c,air,haze);
          c=mix(c,vec3(0.90,0.97,0.98),smoothstep(0.16,0.08,vW.y));
          gl_FragColor=vec4(c,1.0);
        }`
    });
    return new T.Mesh(g, m);
  };

  [[-13, -38, 7.5, 0.18, 0.12], [9, -56, 12, 0.46, 0.31], [27, -42, 9, 0.28, 0.23], [-34, -62, 13, 0.52, 0.47]].forEach(([x, z, h, haze, rot]) => {
    const m = mountain(h, 44, 130, haze, false, rot * 7);
    m.position.set(x, -0.6, z); m.rotation.y = rot; scene.add(m);
  });

  const sea = new T.Mesh(new T.PlaneGeometry(260, 150, 1, 1), new T.ShaderMaterial({
    uniforms: { time, mood }, vertexShader: vert,
    fragmentShader: `varying vec3 vP; varying vec3 vN; varying vec3 vW; uniform float time, mood;` + glslNoise + `
      float rings(vec2 p, float k){ vec2 g=p*k, id=floor(g); float h=hash(id); float t=fract(time*0.55+h*7.0); vec2 o=(vec2(hash(id+3.1),hash(id+8.7))-0.5)*0.4; float d=length(fract(g)-0.5-o); return smoothstep(0.035,0.0,abs(d-t*0.28))*(1.0-t)*step(0.45,h); }
      void main(){
        vec2 p=vW.xz*vec2(0.045,0.085)+vec2(time*0.035,0.0);
        float n=fbm(p*1.8+fbm(p*1.7)*0.8);
        vec3 c=mix(vec3(0.30,0.72,0.84),vec3(0.44,0.82,0.90),smoothstep(0.40,0.66,n));
        c=mix(c,vec3(0.86,0.97,0.99),smoothstep(0.80,0.84,noise(vW.xz*vec2(0.9,3.4)+vec2(time*0.3,0.0)))*0.55*smoothstep(-30.0,4.0,vW.z));
        c=mix(c,c*vec3(0.52,0.70,0.80),mood);
        c=mix(c,vec3(0.86,0.94,0.97),mood*0.6*smoothstep(-26.0,2.0,vW.z)*max(rings(vW.xz,0.75),rings(vW.xz+4.3,1.15)));
        float far=smoothstep(-12.0,-62.0,vW.z);
        c=mix(c,mix(vec3(0.80,0.91,0.99),vec3(0.95,0.91,0.80),mood),far);
        gl_FragColor=vec4(c,1.0);
      }`
  }));
  sea.rotation.x = -Math.PI / 2; sea.position.set(0, 0, -55);
  scene.add(sea);

  const puffMat = new T.ShaderMaterial({
    uniforms: { mood },
    vertexShader: vert,
    fragmentShader: `varying vec3 vP; varying vec3 vN; varying vec3 vW; uniform float mood;` + glslNoise + `
      void main(){
        float l=dot(normalize(vN),normalize(vec3(-0.45,0.8,0.4)))+(fbm(vW.xy*1.3)-0.5)*0.22;
        vec3 c=mix(vec3(0.66,0.83,0.97),vec3(0.87,0.945,1.0),smoothstep(-0.35,0.30,l));
        c=mix(c,vec3(1.0),smoothstep(0.15,0.75,l));
        c=mix(vec3(0.96,0.985,1.0),c,smoothstep(-0.1,0.7,vW.y));
        c=mix(c,mix(mix(vec3(0.25,0.38,0.55),vec3(0.42,0.55,0.71),smoothstep(-0.35,0.25,l)),vec3(0.68,0.78,0.88),smoothstep(0.25,0.9,l)),mood);
        gl_FragColor=vec4(c,1.0);
      }`
  });
  const ball = new T.IcosahedronGeometry(1, 5);
  const puffs: { g: T.Group; x: number; y: number; s: number }[] = [];
  const puff = (x: number, y: number, z: number, s: number, seed: number) => {
    const g = new T.Group();
    [[0, 0.75, 0, 1.15], [-1.25, 0.4, 0.15, 0.88], [1.3, 0.45, 0.1, 0.92], [-2.25, 0.12, 0, 0.6], [2.35, 0.14, 0.05, 0.62], [0.55, 0.3, 0.75, 0.78], [-0.7, 0.22, 0.8, 0.72]].forEach((b, i) => {
      const m = new T.Mesh(ball, puffMat), k = b[3] * (0.88 + hash(seed, i) * 0.26);
      m.scale.set(k, k * 0.9, k); m.position.set(b[0], b[1], b[2]); g.add(m);
    });
    g.position.set(x, y, z); g.scale.setScalar(s); scene.add(g);
    puffs.push({ g, x, y, s: seed });
  };
  if (!characterUrl) { puff(-7.5, 17.6, -14, 0.7, 2); puff(12.6, 14.6, -14, 1.25, 1); }
  else [[-16.5, 18.5, 1.5, 3], [-8.6, 19.5, 1.35, 1], [-1.6, 18.7, 1.45, 5], [5.6, 19.3, 1.5, 2], [12.4, 18.4, 1.55, 6], [19.2, 18.9, 1.5, 4], [16.8, 13.4, 0.95, 7]].forEach((p) => puff(p[0], p[1], -14, p[2], p[3]));

  // light rain, drawn behind the character
  if (rain) {
    const m = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false, uniforms: { time, ratio },
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }',
      fragmentShader: `varying vec2 vUv; uniform float time, ratio;
        float h1(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85); }
        float fall(vec2 p,float cols,float rows,float speed,float len,float w){
          p.x+=p.y*0.10; float col=floor(p.x*cols); float y=p.y*rows+time*speed*rows+h1(vec2(col,1.7))*20.0;
          float cell=floor(y), on=step(0.62,h1(vec2(col,cell))), f=fract(y);
          float x=abs(fract(p.x*cols)-0.5)/w;
          return on*(1.0-smoothstep(0.1,1.0,x))*smoothstep(0.0,len*0.4,f)*smoothstep(len,len*0.4,f); }
        void main(){ vec2 p=vec2(vUv.x*ratio,vUv.y);
          float a=fall(p,70.0,3.2,1.15,0.30,0.11)*0.55+fall(p+3.7,120.0,5.0,0.85,0.28,0.13)*0.34;
          // the blue of the clouds, paler where the sky is, and gone before the water turns to mist
          vec3 c=mix(vec3(0.80,0.90,0.97),vec3(0.55,0.73,0.93),smoothstep(0.35,0.80,vUv.y));
          gl_FragColor=vec4(c,a*smoothstep(0.12,0.55,vUv.y)); }`
    }));
    m.frustumCulled = false; m.renderOrder = 1; scene.add(m);
  }

  let stopped = false;
  const hero = new T.Group();
  camera.add(hero); scene.add(camera);
  // The body stays still. Only the irises follow the pointer, clipped to the eye openings.
  const gaze = { value: new T.Vector2(0, 0) };
  const loader = new T.TextureLoader();
  if (characterUrl && eyesUrl) Promise.all([loader.loadAsync(characterUrl), loader.loadAsync(eyesUrl)]).then(([body, eyes]) => {
    body.anisotropy = renderer.capabilities.getMaxAnisotropy();
    eyes.generateMipmaps = false; eyes.minFilter = T.LinearFilter;
    hero.add(new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false, uniforms: { body: { value: body }, eyes: { value: eyes }, gaze },
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
      fragmentShader: `varying vec2 vUv; uniform sampler2D body, eyes; uniform vec2 gaze;
        vec3 tile(vec2 px, float k){ vec2 q=clamp((px-vec2(370.0,320.0))/vec2(272.0,96.0),0.01,0.99); return texture2D(eyes,vec2(q.x,1.0-(q.y+k)/3.0)).rgb; }
        void main(){
          vec4 c=texture2D(body,vUv);
          vec2 px=vec2(vUv.x,1.0-vUv.y)*1024.0;
          if(px.x>370.0&&px.x<642.0&&px.y>320.0&&px.y<416.0) c.rgb=mix(c.rgb,tile(px-gaze,0.0),tile(px-gaze,1.0).r*tile(px,2.0).r);
          if(c.a<0.01) discard;
          gl_FragColor=c;
        }`
    })));
    hero.children.forEach((m) => { m.renderOrder = 2; });
    if (stopped) return;
    draw(time.value || 4); if (ready) ready();
  }).catch(() => {});

  // airliner, nose along +x
  const paint = (hex: string) => new T.ShaderMaterial({
    uniforms: { c: { value: new T.Color(hex) } }, vertexShader: vert, side: T.DoubleSide,
    fragmentShader: `varying vec3 vN; varying vec3 vP; varying vec3 vW; uniform vec3 c; void main(){ float l=dot(normalize(gl_FrontFacing?vN:-vN),normalize(vec3(-0.3,0.85,0.45))); gl_FragColor=vec4(c*mix(vec3(0.80,0.87,0.95),vec3(1.0),smoothstep(-0.35,0.45,l)),1.0); }`
  });
  const white = paint('#ffffff'), yellow = paint('#ffc83d'), navy = paint('#123f86'), blue = paint('#2b7fe0');
  const plane = new T.Group(), way = new T.Group(); way.add(plane); scene.add(way);
  if (!rain) way.scale.x = -1; // the footer flight heads home, right to left
  const put = (geo: T.BufferGeometry, mat: T.Material, x: number, y: number, z: number) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); plane.add(m); return m; };
  const profile = [[0, -1.75], [0.07, -1.7], [0.15, -1.35], [0.24, -0.8], [0.27, -0.3], [0.27, 0.95], [0.25, 1.25], [0.19, 1.5], [0.1, 1.66], [0, 1.72]].map((p) => new T.Vector2(p[0], p[1]));
  put(new T.LatheGeometry(new T.SplineCurve(profile).getPoints(40).map((p) => new T.Vector2(Math.max(0, p.x), p.y)), 28), white, 0, 0, 0).rotation.z = -Math.PI / 2;
  const slab = (pts: number[][], depth: number) => { const sh = new T.Shape(); pts.forEach((p, i) => (i ? sh.lineTo(p[0], p[1]) : sh.moveTo(p[0], p[1]))); return new T.ExtrudeGeometry(sh, { depth, bevelEnabled: false }); };
  [1, -1].forEach((d) => {
    const wing = put(slab([[0.5, 0], [-0.3, 0], [-0.95, 1.95], [-0.68, 1.95]], 0.05), white, 0.1, -0.08, 0.1 * d); wing.rotation.x = d > 0 ? Math.PI / 2 - 0.08 : -Math.PI / 2 + 0.08;
    const tail = put(slab([[0.3, 0], [-0.12, 0], [-0.42, 0.75], [-0.24, 0.75]], 0.04), white, -1.35, 0.06, 0.05 * d); tail.rotation.x = d > 0 ? Math.PI / 2 : -Math.PI / 2;
    put(new T.CylinderGeometry(0.115, 0.095, 0.42, 18), blue, 0.18, -0.25, 0.78 * d).rotation.z = -Math.PI / 2;
    for (let i = 0; i < 11; i++) put(new T.SphereGeometry(0.03, 8, 6), navy, -0.72 + i * 0.16, 0.08, 0.247 * d);
    put(new T.BoxGeometry(0.13, 0.07, 0.02), navy, 1.36, 0.1, 0.175 * d).rotation.y = 0.38 * d;
  });
  put(slab([[0.42, 0], [-0.22, 0], [-0.5, 0.8], [-0.24, 0.8]], 0.05), yellow, -1.35, 0.12, -0.025);

  let tall = false, cx = 0, cy = 0, px = 0, py = 0, tx = 0, ty = 0, base = { x: 0, y: 2.7, z: 22 }, aim = 6.1;
  const size = () => {
    const w = canvas.clientWidth || 1440, h = canvas.clientHeight || 900;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; ratio.value = w / h;
    const narrow = camera.aspect < 1;
    hero.position.set(narrow ? 0 : 3.55, narrow ? -2.6 : -0.75, -18); hero.scale.setScalar(narrow ? 3.3 : 5.05);
    base = narrow ? { x: 0, y: 3.4, z: 34 } : { x: 0, y: 2.7, z: 22 }; aim = narrow ? 9 : 6.1; tall = narrow;
    camera.updateProjectionMatrix();
  };
  const draw = (t: number) => {
    time.value = t;
    puffs.forEach((p) => { p.g.position.x = p.x + Math.sin(t * 0.2 + p.s * 1.7) * 1.1; p.g.position.y = p.y + (tall ? 6.2 : 0); });
    const u = (t / 32 + 0.31) % 1;
    plane.position.set(-18 + u * 36, (rain ? (tall ? 9.2 : 12.6) : (tall ? 20 : 13.5)) + Math.sin(u * 5) * 0.35, -7); plane.rotation.set(0.86 + Math.sin(t * 0.4) * 0.04, -0.3, 0.07);
    px += (tx - px) * 0.12; py += (ty - py) * 0.12; gaze.value.set(px * 8, py * 4);
    // the world drifts and follows the pointer; the character is attached to the camera, so he stays put
    cx += (tx - cx) * 0.045; cy += (ty - cy) * 0.045;
    const sway = Math.sin(t * 0.28) * 0.35;
    camera.position.set(base.x + cx * 1.1 + sway, base.y - cy * 0.4 + Math.sin(t * 0.21) * 0.08, base.z);
    camera.lookAt((cx * 1.1 + sway) * 0.28, aim, 0);
    renderer.render(scene, camera);
  };
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  const t0 = performance.now();
  let raf = 0, seen = true;
  const loop = (n: number) => { raf = 0; draw((n - t0) / 1000 + 4); if (seen && !still.matches) raf = requestAnimationFrame(loop); };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const move = (e: PointerEvent) => { if (still.matches) return; const r = canvas.getBoundingClientRect(); const dx = (e.clientX - r.left - r.width * (camera.aspect < 1 ? 0.5 : 0.7)) / (r.width * 0.35), dy = (e.clientY - r.top - r.height * 0.43) / (r.height * 0.45), k = Math.max(1, Math.hypot(dx, dy)); tx = dx / k; ty = dy / k; };
  const ro = new ResizeObserver(() => { size(); draw(time.value || 4); });
  const io = new IntersectionObserver((s) => { seen = s[0].isIntersecting; if (seen) kick(); });
  ro.observe(canvas); io.observe(canvas);
  const rest = () => { tx = 0; ty = 0; };
  window.addEventListener('pointermove', move); document.documentElement.addEventListener('pointerleave', rest); still.addEventListener('change', kick);
  size(); draw(4); kick();
  if (!characterUrl && ready) ready();
  return () => { stopped = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', rest); still.removeEventListener('change', kick); renderer.dispose(); };
}
