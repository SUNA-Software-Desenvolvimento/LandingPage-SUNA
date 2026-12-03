import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { FRAG, VERT } from '../lib/artShader';
import { prefersReducedMotion } from '../lib/motion';
import { artwork } from './Art';

// Núcleo do hero: o shader da SUNA rodando ao vivo numa esfera. A imagem estática (mesma arte)
// fica por baixo e é o que aparece sem WebGL, com movimento reduzido ou economia de dados.
// O render pausa fora da tela e com a aba oculta.
export function Orb({ labels }: { labels: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (prefersReducedMotion() || conn?.saveData) return;
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    gl.uniform1f(u('uMode'), 0);
    gl.uniform1f(u('uSeed'), 2.6);
    gl.uniform1f(u('uScale'), 0.5);
    gl.uniform1f(u('uWarm'), 0.3);

    const small = window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4;
    const quality = small ? 0.55 : 0.8;
    const frameGap = small ? 1000 / 30 : 0;
    let raf = 0;
    let visible = true;
    let last = 0;
    let firstFrame = true;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const start = performance.now();

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2) * quality;
      canvas.width = Math.max(1, Math.round(box.width * ratio));
      canvas.height = Math.max(1, Math.round(box.height * ratio));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u('uRes'), canvas.width, canvas.height);
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(frame);
      if (frameGap && now - last < frameGap) return;
      last = now;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      gl.uniform1f(u('uTime'), (now - start) / 1000);
      gl.uniform2f(u('uPointer'), pointer.x, pointer.y);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (firstFrame) {
        firstFrame = false;
        setLive(true);
      }
    };
    const wake = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    io.observe(canvas);
    document.addEventListener('visibilitychange', wake);
    window.addEventListener('pointermove', onMove, { passive: true });
    resize();
    wake();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', wake);
      window.removeEventListener('pointermove', onMove);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);

  return (
    <div className={`orb${live ? ' is-live' : ''}`} aria-hidden="true">
      <div className="orb__core">
        <img className="orb__poster" src={artwork.orb} alt="" {...{ fetchpriority: "high" }} decoding="async" />
        <canvas ref={canvasRef} className="orb__canvas" />
      </div>
      <svg className="orb__orbits" viewBox="-100 -100 200 200" focusable="false">
        <ellipse rx="86" ry="30" transform="rotate(-18)" />
        <ellipse rx="70" ry="88" transform="rotate(24)" className="is-faint" />
        <ellipse rx="96" ry="56" transform="rotate(8)" className="is-dashed" />
      </svg>
      <ul className="orb__labels">
        {labels.map((label, i) => (
          <li key={label} style={{ '--i': i } as CSSProperties}>
            <span className="orb__dot" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
