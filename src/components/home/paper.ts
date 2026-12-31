/**
 * Paper engine: draws the pasted posters on the wall as real bending sheets.
 *
 * Layout lives in CSS. The engine reads the position of each poster <img> from
 * the DOM and draws a sheet in the same place, so responsive design stays in the
 * stylesheet and the plain images remain as the fallback.
 *
 * World units are CSS pixels, origin at the centre of the stage, y up, z towards the viewer.
 */

export type Sheet = {
  /** centre, relative to the stage centre, y up */
  x: number;
  y: number;
  w: number;
  h: number;
  /** radians, counter-clockwise */
  r: number;
  z: number;
  /** 0 = rolled up, 1 = pasted flat */
  paste: number;
  /** 0..1 how far the loose corner lifts */
  lift: number;
};

export type Camera = { zoom: number; x: number; y: number; r: number };

/** 0 = flat, 1 = the lead sheet has left the screen */
export type Frame = { camera: Camera; peel: number; time: number };

const VERT = `#version 300 es
in vec2 aUv;
uniform vec2 uSize, uStage, uPos, uCam, uDir;
uniform float uRot, uCamR, uZoom, uDist, uZ, uLine, uRadius, uTight, uFlat;
out vec2 vUv; out vec3 vN; out float vS;
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,s,-s,c); }
void main(){
  vUv = aUv;
  vec2 p = (aUv - .5) * uSize * vec2(1.,-1.);
  float s = dot(p, uDir) - uLine;
  vec3 q = vec3(p, 0.);
  vec3 n = vec3(0.,0.,1.);
  if (s > 0. && uFlat < .5) {
    float a = s / uRadius;
    float r = uRadius * max(.4, 1. - uTight * a);
    q.xy = p - uDir * (s - r * sin(a));
    q.z = r * (1. - cos(a)) + (uRadius - r);
    n = vec3(-sin(a) * uDir, cos(a));
  }
  vS = s;
  q.xy = rot(uRot) * q.xy + uPos;
  n.xy = rot(uRot) * n.xy;
  q.xy = rot(-uCamR) * (q.xy - uCam);
  n.xy = rot(-uCamR) * n.xy;
  q *= uZoom;
  q.z += uZ;
  vN = n;
  float w = 1. - q.z / uDist;
  gl_Position = vec4(q.x / uStage.x * 2., q.y / uStage.y * 2., -q.z / uDist * .5 * w, w);
}`;

const FRAG = `#version 300 es
precision highp float;
in vec2 vUv; in vec3 vN; in float vS;
uniform sampler2D uTex;
uniform float uSeed, uWrinkle;
out vec4 o;
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)) + uSeed) * 43758.5); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
void main(){
  vec3 n = normalize(vN);
  vec3 L = normalize(vec3(-.35,.55,.76));
  vec3 c;
  if (gl_FrontFacing) {
    c = texture(uTex, vUv).rgb;
    float lit = max(dot(n, L), 0.) / L.z;
    c *= mix(1., .42 + .58 * lit, clamp(1.6 * (1. - n.z), 0., 1.));
    // paste ridges: thin creases where the paper did not lie flat
    vec2 w = vUv * vec2(3.2, 5.);
    float r = abs(noise(w + noise(w * 1.7) * 1.6) - .5);
    float crease = smoothstep(.045, .0, r) * noise(w * 2.3);
    c = mix(c, c * .8 + .06, crease * uWrinkle);
    // sheen on the curl
    c += pow(max(dot(reflect(-L, n), vec3(0,0,1)), 0.), 18.) * .16 * clamp(4. * (1. - n.z), 0., 1.);
  } else {
    // the unprinted back, with the print ghosting through and dried paste
    vec3 ghost = texture(uTex, vUv).rgb;
    float g = noise(vUv * vec2(9., 60.)) * .06 + noise(vUv * 14.) * .05;
    c = mix(vec3(.93,.915,.88), ghost, .07) - g;
    c *= .56 + .5 * max(dot(-n, L), 0.);
  }
  o = vec4(c, 1.);
}`;

const SHADOW = `#version 300 es
precision highp float;
in vec2 vUv; in vec3 vN; in float vS;
uniform vec2 uSize;
uniform float uSoft, uAlpha, uRadius;
out vec4 o;
void main(){
  vec2 p = abs(vUv - .5) * uSize - (uSize * .5 - uSoft * 2.);
  float d = length(max(p, 0.)) + min(max(p.x, p.y), 0.);
  float a = 1. - smoothstep(-uSoft, uSoft * 1.9, d);
  a *= 1. - smoothstep(-uRadius * .2, uRadius * 2.2, vS);
  o = vec4(0., 0., 0., a * uAlpha);
}`;

const COLS = 48;
const ROWS = 72;

export class PaperStage {
  private gl: WebGL2RenderingContext;
  private sheet: WebGLProgram;
  private shadow: WebGLProgram;
  private count = 0;
  private textures: WebGLTexture[] = [];
  private uniforms = new Map<WebGLProgram, Record<string, WebGLUniformLocation | null>>();
  private width = 1;
  private height = 1;

  static create(canvas: HTMLCanvasElement): PaperStage | null {
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
    if (!gl) return null;
    try {
      return new PaperStage(canvas, gl);
    } catch (error) {
      console.warn('Paper stage unavailable, using still posters.', error);
      return null;
    }
  }

  private constructor(private canvas: HTMLCanvasElement, gl: WebGL2RenderingContext) {
    this.gl = gl;
    this.sheet = this.program(VERT, FRAG);
    this.shadow = this.program(VERT, SHADOW);

    const uv = new Float32Array((COLS + 1) * (ROWS + 1) * 2);
    let k = 0;
    for (let j = 0; j <= ROWS; j++) for (let i = 0; i <= COLS; i++) { uv[k++] = i / COLS; uv[k++] = j / ROWS; }
    const idx = new Uint16Array(COLS * ROWS * 6);
    k = 0;
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
      const a = j * (COLS + 1) + i;
      const c = a + COLS + 1;
      // counter-clockwise once y is flipped in the vertex shader
      idx[k++] = a; idx[k++] = c; idx[k++] = a + 1;
      idx[k++] = a + 1; idx[k++] = c; idx[k++] = c + 1;
    }
    this.count = idx.length;
    gl.bindVertexArray(gl.createVertexArray());
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, uv, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }

  private program(vs: string, fs: string): WebGLProgram {
    const { gl } = this;
    const p = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
      gl.attachShader(p, s);
    }
    gl.bindAttribLocation(p, 0, 'aUv');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'link');
    const names = ['uSize', 'uStage', 'uPos', 'uCam', 'uDir', 'uRot', 'uCamR', 'uZoom', 'uDist', 'uZ', 'uLine', 'uRadius', 'uTight', 'uFlat', 'uTex', 'uSeed', 'uWrinkle', 'uSoft', 'uAlpha'];
    this.uniforms.set(p, Object.fromEntries(names.map((n) => [n, gl.getUniformLocation(p, n)])));
    return p;
  }

  async load(urls: string[]): Promise<void> {
    const { gl } = this;
    const images = await Promise.all(urls.map(async (url) => {
      const img = new Image();
      img.src = url;
      await img.decode();
      return img;
    }));
    const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
    this.textures = images.map((img) => {
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
      return t;
    });
  }

  resize(width: number, height: number, dpr: number): void {
    this.width = width;
    this.height = height;
    this.canvas.width = Math.round(width * dpr);
    this.canvas.height = Math.round(height * dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  }

  clear(): void {
    this.gl.clearColor(0, 0, 0, 0);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
  }

  /** Sheets are drawn in order; the last one is the lead sheet that fills the screen and peels. */
  draw(sheets: Sheet[], frame: Frame): void {
    const { gl } = this;
    this.clear();
    sheets.forEach((s, i) => {
      if (!this.textures[i] || s.paste <= 0) return;
      const lead = i === sheets.length - 1;
      // once the lead sheet covers the screen nothing else on the wall is visible
      if (!lead && frame.peel > 0) return;
      const { zoom } = frame.camera;

      let dir: [number, number];
      let line: number;
      let radius: number;
      let tight = 0;
      if (s.paste < 1) {
        // unrolling down the wall
        dir = [0, -1];
        radius = s.w * 0.1;
        tight = 0.02;
        line = -s.h / 2 + (s.h + radius) * s.paste;
      } else if (lead && frame.peel > 0) {
        // the big peel, from the bottom right corner to the top left
        const len = Math.hypot(0.8, 0.6);
        dir = [0.8 / len, -0.6 / len];
        radius = (0.17 * Math.max(this.width, this.height)) / zoom;
        const reach = (this.width * dir[0] - this.height * dir[1]) / 2 / zoom + radius * 1.4;
        const cam = (frame.camera.x - s.x) * dir[0] + (frame.camera.y - s.y) * dir[1];
        line = cam + reach - reach * 2 * frame.peel;
        tight = 0.03;
      } else {
        dir = [Math.SQRT1_2, -Math.SQRT1_2];
        radius = s.w * 0.17;
        const breeze = 0.5 + 0.5 * Math.sin(frame.time * 1.1 + i * 2.1);
        const amount = (0.13 + breeze * 0.05 + s.lift * 0.3) * Math.min(s.w, s.h);
        // the corner settles flat as the camera arrives
        const calm = lead ? Math.max(0, 1 - (zoom - 1) * 0.9) : 1;
        line = (s.w + s.h) * 0.5 * Math.SQRT1_2 - amount * calm;
      }

      this.pass(this.shadow, s, frame, dir, line, radius, tight, i, true);
      this.pass(this.sheet, s, frame, dir, line, radius, tight, i, false);
    });
  }

  private pass(p: WebGLProgram, s: Sheet, f: Frame, dir: [number, number], line: number, radius: number, tight: number, i: number, shadow: boolean): void {
    const { gl } = this;
    const u = this.uniforms.get(p)!;
    const soft = Math.min(s.w, s.h) * 0.05;
    const grow = shadow ? soft * 4 : 0;
    gl.useProgram(p);
    gl.uniform2f(u.uSize, s.w + grow, s.h + grow);
    gl.uniform2f(u.uStage, this.width, this.height);
    gl.uniform2f(u.uPos, s.x + (shadow ? soft * 0.5 : 0), s.y - (shadow ? soft * 0.9 : 0));
    gl.uniform2f(u.uCam, f.camera.x, f.camera.y);
    gl.uniform2f(u.uDir, dir[0], dir[1]);
    gl.uniform1f(u.uRot, s.r);
    gl.uniform1f(u.uCamR, f.camera.r);
    gl.uniform1f(u.uZoom, f.camera.zoom);
    gl.uniform1f(u.uDist, Math.max(this.width, this.height) * 1.5);
    gl.uniform1f(u.uZ, s.z);
    gl.uniform1f(u.uLine, line);
    gl.uniform1f(u.uRadius, radius);
    gl.uniform1f(u.uTight, tight);
    gl.uniform1f(u.uFlat, shadow ? 1 : 0);
    if (shadow) {
      gl.disable(gl.DEPTH_TEST);
      gl.uniform1f(u.uSoft, soft);
      gl.uniform1f(u.uAlpha, 0.42 * Math.min(1, s.paste * 3));
    } else {
      // each sheet only hides itself; paint order handles the overlaps
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.textures[i]);
      gl.uniform1i(u.uTex, 0);
      gl.uniform1f(u.uSeed, i * 7.3);
      gl.uniform1f(u.uWrinkle, 0.55);
    }
    gl.drawElements(gl.TRIANGLES, this.count, gl.UNSIGNED_SHORT, 0);
  }

  destroy(): void {
    this.textures.forEach((t) => this.gl.deleteTexture(t));
    this.textures = [];
  }
}
