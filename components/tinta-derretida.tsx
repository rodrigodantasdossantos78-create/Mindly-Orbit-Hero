"use client";

/**
 * Efeito "Reach Out" do Molten Ink Template (21st.dev, MIT,
 * @kedhareswer) aplicado ao card final: tinta amarela líquida
 * (metaballs em WebGL) que escorre do topo quando o card entra
 * na tela, forma uma poça larga atravessando o título e segue
 * o mouse como rastro. Onde a tinta cruza as letras do título,
 * o texto fica preto (máscara do texto no shader).
 */

import { useEffect, useRef } from "react";

const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

const FRAG = [
  "precision highp float;",
  "uniform vec2 uRes;uniform float uDpr;uniform vec3 uPts[64];uniform int uCount;uniform float uTime;",
  "uniform vec3 uInk;uniform sampler2D uTex;uniform float uHasTex;",
  "float field(vec2 q){float f=0.;for(int i=0;i<64;i++){if(i>=uCount)break;vec3 b=uPts[i];vec2 d=q-b.xy;float k=clamp(1.-dot(d,d)/(4.*b.z*b.z+.001),0.,1.);f+=2.37*k*k*k;}return f;}",
  "void main(){",
  " vec2 q=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uDpr;",
  " float f=field(q);",
  " float w=fwidth(f)*1.2+0.02;",
  " float a=smoothstep(1.-w,1.+w,f);",
  " vec2 uv=gl_FragCoord.xy/uRes;",
  " vec4 tex=uHasTex>0.5?texture2D(uTex,uv):vec4(0.);",
  // onde a tinta cruza as letras do título, o texto fica preto
  " vec3 col=mix(uInk,vec3(.07,.07,.07),tex.r);",
  " gl_FragColor=vec4(col*a,a);",
  "}",
].join("\n");

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const easeOut3 = (x: number) => 1 - Math.pow(1 - x, 3);

function inkLife(age: number, hold: number) {
  if (age < hold) return 1;
  const k = (age - hold) / 0.3;
  return k >= 1 ? 0 : 1 - k * k;
}

type Blob = { x: number; y: number; r: number; born: number; hold: number };

export function TintaDerretida() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const card = canvas?.closest(".cta-final") as HTMLElement | null;
    if (!canvas || !card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl", {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false,
    });
    if (!gl || gl.isContextLost()) {
      // Sem WebGL: mesma tinta em canvas 2D com o filtro gooey do cursor.
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        canvas.style.display = "none";
        return;
      }
      canvas.style.filter = "url(#gooey-cursor)";
      canvas.style.zIndex = "0";
      let px2 = -1e4;
      let py2 = -1e4;
      let lastX = -1e4;
      let lastY = -1e4;
      const rastro: Blob[] = [];
      const mover = (e: PointerEvent) => {
        px2 = e.clientX;
        py2 = e.clientY;
      };
      window.addEventListener("pointermove", mover, { passive: true });
      let vivo = true;
      let raf2 = 0;
      const inicio2 = performance.now();
      const quadro = () => {
        if (!vivo) return;
        raf2 = requestAnimationFrame(quadro);
        const tn = (performance.now() - inicio2) / 1000;
        const vh = window.innerHeight;
        const r = card.getBoundingClientRect();
        if (canvas.width !== Math.round(r.width) || canvas.height !== Math.round(r.height)) {
          canvas.width = Math.round(r.width);
          canvas.height = Math.round(r.height);
        }
        if (r.bottom < 0 || r.top > vh) return;
        const w2 = r.width;
        const h2 = r.height;
        const lx = px2 - r.left;
        const ly = py2 - r.top;
        if (lx > 0 && ly > 0 && lx < w2 && ly < h2) {
          const d = Math.hypot(px2 - lastX, py2 - lastY);
          if (d > 14) {
            const steps = lastX < -1e3 ? 1 : Math.min(6, Math.ceil(d / 24));
            for (let s2 = 1; s2 <= steps; s2++) {
              const f = s2 / steps;
              rastro.push({
                x: lastX < -1e3 ? lx : lx - (px2 - lastX) * (1 - f),
                y: lastY < -1e3 ? ly : ly - (py2 - lastY) * (1 - f),
                r: 26 + Math.min(1, d / 60) * 16,
                born: tn,
                hold: 0.6,
              });
            }
            lastX = px2;
            lastY = py2;
          }
        } else {
          lastX = -1e4;
          lastY = -1e4;
        }
        const blobs: { x: number; y: number; r: number }[] = [];
        const enter = clamp01((vh - r.top) / Math.max(1, Math.min(h2, vh * 0.6)));
        const sx = w2 * 0.62;
        const poolY = h2 * 0.17;
        const p1 = clamp01(enter / 0.45);
        const p2 = easeOut3(clamp01((enter - 0.3) / 0.7));
        if (p1 > 0 && p2 < 0.85) {
          const len = p1 * poolY;
          const sr = 14 + 12 * (1 - p2 / 0.85);
          for (let y = -20; y < len; y += sr * 1.2)
            blobs.push({ x: sx + Math.sin(y * 0.02 + tn * 2) * 4, y, r: sr });
        }
        if (p2 > 0) {
          const spread = 30 + p2 * w2 * 0.5;
          const n = Math.min(40, Math.max(2, Math.ceil((2 * spread) / 34)));
          for (let j = 0; j <= n; j++) {
            const u2 = j / n;
            const bx = sx - spread + u2 * 2 * spread + Math.sin(tn * 0.3) * 40;
            const taper = Math.sin(Math.PI * u2);
            blobs.push({
              x: bx,
              y: poolY + Math.sin(bx * 0.008 + tn * 0.8) * 12 + (u2 - 0.5) * 30,
              r: (17 + 11 * taper) * (0.7 + 0.3 * p2),
            });
          }
        }
        for (let i = rastro.length - 1; i >= 0; i--) {
          const b = rastro[i];
          const k = inkLife(tn - b.born, b.hold);
          if (k <= 0) {
            rastro.splice(i, 1);
            continue;
          }
          blobs.push({ x: b.x, y: b.y + (1 - k) * 22, r: b.r * Math.sqrt(k) });
        }
        ctx.clearRect(0, 0, w2, h2);
        ctx.fillStyle = "#fdff00";
        blobs.forEach((b) => {
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
        });
      };
      raf2 = requestAnimationFrame(quadro);
      return () => {
        vivo = false;
        cancelAnimationFrame(raf2);
        window.removeEventListener("pointermove", mover);
      };
    }
    gl.getExtension("OES_standard_derivatives");
    const sh = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = sh(gl.VERTEX_SHADER, VERT);
    const fs = sh(
      gl.FRAGMENT_SHADER,
      "#extension GL_OES_standard_derivatives : enable\n" + FRAG
    );
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const tex = gl.createTexture();

    let w = 0;
    let h = 0;
    let dpr = 1;
    let hasTex = 0;

    // Máscara do título: onde a tinta cruza as letras, ficam pretas.
    const pintarMascara = () => {
      const titulo = card.querySelector("h2");
      if (!titulo || !w || !h) return;
      const mask = document.createElement("canvas");
      mask.width = Math.round(w * dpr);
      mask.height = Math.round(h * dpr);
      const ctx = mask.getContext("2d");
      if (!ctx) return;
      const origem = card.getBoundingClientRect();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = "#fff";
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      // desenha palavra por palavra na posição exata de cada uma, para a
      // máscara bater com as letras mesmo quando o título quebra em linhas
      const walker = document.createTreeWalker(titulo, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      let node: Node | null;
      while ((node = walker.nextNode())) {
        const texto = node.textContent || "";
        if (!texto.trim()) continue;
        const el = node.parentElement || titulo;
        const cs = getComputedStyle(el);
        ctx.font =
          cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
        const ls = parseFloat(cs.letterSpacing);
        const ctxLs = ctx as CanvasRenderingContext2D & { letterSpacing?: string };
        if ("letterSpacing" in ctxLs)
          ctxLs.letterSpacing = (isNaN(ls) ? 0 : ls) + "px";
        const m = ctx.measureText("Hg");
        const ascent = m.fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.8;
        const descent = m.fontBoundingBoxDescent || parseFloat(cs.fontSize) * 0.2;
        const palavras = texto.matchAll(/\S+/g);
        for (const palavra of palavras) {
          const ini = palavra.index ?? 0;
          range.setStart(node, ini);
          range.setEnd(node, ini + palavra[0].length);
          const r = range.getBoundingClientRect();
          if (!r.width) continue;
          const pad = (r.height - (ascent + descent)) / 2;
          ctx.fillText(
            palavra[0],
            r.left - origem.left,
            r.top - origem.top + pad + ascent
          );
        }
      }
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      hasTex = 1;
    };

    const medir = () => {
      const r = card.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      pintarMascara();
    };
    medir();
    // fontes carregando mudam a largura do título: repinta a máscara
    document.fonts?.ready.then(() => pintarMascara()).catch(() => {});
    const ro = new ResizeObserver(medir);
    ro.observe(card);
    const repintar = window.setInterval(pintarMascara, 1500);

    let px = -1e4;
    let py = -1e4;
    let lastPx = -1e4;
    let lastPy = -1e4;
    const trail: Blob[] = [];
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let alive = true;
    let raf = 0;
    const inicio = performance.now();

    const frame = () => {
      if (!alive) return;
      raf = requestAnimationFrame(frame);
      const tn = (performance.now() - inicio) / 1000;
      const vh = window.innerHeight;
      const r = card.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh || !w) return;

      const lx = px - r.left;
      const ly = py - r.top;
      if (lx > 0 && ly > 0 && lx < w && ly < h) {
        const d = Math.hypot(px - lastPx, py - lastPy);
        if (d > 14) {
          const steps = lastPx < -1e3 ? 1 : Math.min(6, Math.ceil(d / 24));
          for (let s2 = 1; s2 <= steps; s2++) {
            const f = s2 / steps;
            trail.push({
              x: lastPx < -1e3 ? lx : lx - (px - lastPx) * (1 - f),
              y: lastPy < -1e3 ? ly : ly - (py - lastPy) * (1 - f),
              r: 26 + Math.min(1, d / 60) * 16,
              born: tn,
              hold: 0.6,
            });
          }
          lastPx = px;
          lastPy = py;
        }
      } else {
        lastPx = -1e4;
        lastPy = -1e4;
      }

      // a tinta escorre do topo quando o card chega e forma a poça larga
      const blobs: { x: number; y: number; r: number }[] = [];
      const enter = clamp01((vh - r.top) / Math.max(1, Math.min(h, vh * 0.6)));
      const sx = w * 0.62;
      const poolY = h * 0.17;
      const p1 = clamp01(enter / 0.45);
      const p2 = easeOut3(clamp01((enter - 0.3) / 0.7));
      if (p1 > 0 && p2 < 0.85) {
        const len = p1 * poolY;
        const sr = 14 + 12 * (1 - p2 / 0.85);
        for (let y = -20; y < len; y += sr * 1.2)
          blobs.push({ x: sx + Math.sin(y * 0.02 + tn * 2) * 4, y, r: sr });
      }
      if (p2 > 0) {
        const spread = 30 + p2 * w * 0.5;
        const n = Math.min(40, Math.max(2, Math.ceil((2 * spread) / 34)));
        for (let j = 0; j <= n; j++) {
          const u2 = j / n;
          const bx = sx - spread + u2 * 2 * spread + Math.sin(tn * 0.3) * 40;
          const taper = Math.sin(Math.PI * u2);
          blobs.push({
            x: bx,
            y: poolY + Math.sin(bx * 0.008 + tn * 0.8) * 12 + (u2 - 0.5) * 30,
            r: (17 + 11 * taper) * (0.7 + 0.3 * p2),
          });
        }
      }
      const room = 64 - blobs.length;
      for (let i = trail.length - 1; i >= 0; i--) {
        const b = trail[i];
        const k = inkLife(tn - b.born, b.hold);
        if (k <= 0) {
          trail.splice(i, 1);
          continue;
        }
        if (trail.length - i <= room)
          blobs.push({ x: b.x, y: b.y + (1 - k) * 22, r: b.r * Math.sqrt(k) });
      }

      const pts = blobs.slice(0, 64);
      const arr = new Float32Array(64 * 3);
      pts.forEach((b, i) => {
        arr[i * 3] = b.x;
        arr[i * 3 + 1] = b.y;
        arr[i * 3 + 2] = b.r;
      });
      gl.uniform2f(u("uRes"), canvas.width, canvas.height);
      gl.uniform1f(u("uDpr"), dpr);
      gl.uniform3fv(u("uPts"), arr);
      gl.uniform1i(u("uCount"), pts.length);
      gl.uniform1f(u("uTime"), tn);
      // amarelo do DNT
      gl.uniform3f(u("uInk"), 0.992, 1.0, 0.0);
      gl.uniform1i(u("uTex"), 0);
      gl.uniform1f(u("uHasTex"), hasTex);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.clearInterval(repintar);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="cta-tinta" aria-hidden="true" />;
}
