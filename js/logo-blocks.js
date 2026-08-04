/* Animación de ensamblaje en varias etapas: los mismos 57 bloques reales
   (color exacto leído de img/logo.png) se arman en distintas formas para
   mostrar que de los mismos elementos salen distintas soluciones, y 
   terminan formando el logo real. */

const BLOCK_COLORS = ["rgb(162,227,232)", "rgb(162,227,232)", "rgb(107,68,244)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(163,228,232)", "rgb(162,227,232)", "rgb(163,228,233)", "rgb(162,228,233)", "rgb(163,228,233)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(163,228,233)", "rgb(162,227,232)", "rgb(163,228,232)", "rgb(162,227,232)", "rgb(108,68,245)", "rgb(162,228,233)", "rgb(163,228,233)", "rgb(163,228,233)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(108,68,244)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(163,228,233)", "rgb(162,227,232)", "rgb(163,228,232)", "rgb(162,228,232)", "rgb(163,228,233)", "rgb(163,228,232)", "rgb(163,228,233)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(162,227,232)", "rgb(163,228,232)", "rgb(162,227,232)", "rgb(163,228,232)", "rgb(163,228,232)", "rgb(162,228,232)", "rgb(108,68,244)", "rgb(162,228,232)", "rgb(162,227,232)", "rgb(163,228,232)"];
const BLOCK_SIZE = {"w": 32.4, "h": 32.4};
const SHAPE_SEQUENCE = [
  [{"x": 117.6, "y": 274.4}, {"x": 196.0, "y": 156.8}, {"x": 156.8, "y": 235.2}, {"x": 352.8, "y": 78.4}, {"x": 196.0, "y": 274.4}, {"x": 313.6, "y": 0.0}, {"x": 313.6, "y": 117.6}, {"x": 0.0, "y": 196.0}, {"x": 39.2, "y": 235.2}, {"x": 78.4, "y": 196.0}, {"x": 39.2, "y": 117.6}, {"x": 78.4, "y": 313.6}, {"x": 274.4, "y": 156.8}, {"x": 235.2, "y": 78.4}, {"x": 274.4, "y": 39.2}, {"x": 235.2, "y": 196.0}, {"x": 156.8, "y": 196.0}, {"x": 196.0, "y": 235.2}, {"x": 156.8, "y": 313.6}, {"x": 117.6, "y": 235.2}, {"x": 196.0, "y": 117.6}, {"x": 313.6, "y": 78.4}, {"x": 352.8, "y": 39.2}, {"x": 78.4, "y": 156.8}, {"x": 0.0, "y": 156.8}, {"x": 78.4, "y": 274.4}, {"x": 39.2, "y": 196.0}, {"x": 235.2, "y": 39.2}, {"x": 274.4, "y": 0.0}, {"x": 235.2, "y": 156.8}, {"x": 274.4, "y": 117.6}, {"x": 156.8, "y": 274.4}, {"x": 117.6, "y": 196.0}, {"x": 196.0, "y": 78.4}, {"x": 156.8, "y": 156.8}, {"x": 117.6, "y": 313.6}, {"x": 196.0, "y": 196.0}, {"x": 352.8, "y": 0.0}, {"x": 313.6, "y": 39.2}, {"x": 0.0, "y": 117.6}, {"x": 39.2, "y": 156.8}, {"x": 0.0, "y": 235.2}, {"x": 39.2, "y": 274.4}, {"x": 78.4, "y": 235.2}, {"x": 274.4, "y": 78.4}, {"x": 235.2, "y": 235.2}, {"x": 274.4, "y": 196.0}, {"x": 235.2, "y": 117.6}, {"x": 117.6, "y": 274.4}, {"x": 117.6, "y": 274.4}, {"x": 117.6, "y": 274.4}, {"x": 117.6, "y": 274.4}, {"x": 117.6, "y": 274.4}, {"x": 117.6, "y": 274.4}, {"x": 117.6, "y": 274.4}, {"x": 117.6, "y": 274.4}, {"x": 117.6, "y": 274.4}],
  [{"x": 117.6, "y": 156.8}, {"x": 156.8, "y": 117.6}, {"x": 117.6, "y": 274.4}, {"x": 156.8, "y": 235.2}, {"x": 352.8, "y": 78.4}, {"x": 313.6, "y": 0.0}, {"x": 39.2, "y": 235.2}, {"x": 0.0, "y": 313.6}, {"x": 274.4, "y": 156.8}, {"x": 235.2, "y": 78.4}, {"x": 274.4, "y": 39.2}, {"x": 274.4, "y": 274.4}, {"x": 235.2, "y": 196.0}, {"x": 235.2, "y": 313.6}, {"x": 156.8, "y": 196.0}, {"x": 117.6, "y": 117.6}, {"x": 196.0, "y": 0.0}, {"x": 156.8, "y": 313.6}, {"x": 117.6, "y": 235.2}, {"x": 313.6, "y": 78.4}, {"x": 352.8, "y": 39.2}, {"x": 0.0, "y": 274.4}, {"x": 235.2, "y": 39.2}, {"x": 39.2, "y": 313.6}, {"x": 274.4, "y": 0.0}, {"x": 235.2, "y": 156.8}, {"x": 274.4, "y": 117.6}, {"x": 235.2, "y": 274.4}, {"x": 274.4, "y": 235.2}, {"x": 156.8, "y": 274.4}, {"x": 117.6, "y": 196.0}, {"x": 156.8, "y": 156.8}, {"x": 117.6, "y": 313.6}, {"x": 352.8, "y": 0.0}, {"x": 313.6, "y": 39.2}, {"x": 0.0, "y": 235.2}, {"x": 39.2, "y": 274.4}, {"x": 274.4, "y": 78.4}, {"x": 235.2, "y": 0.0}, {"x": 235.2, "y": 235.2}, {"x": 274.4, "y": 196.0}, {"x": 235.2, "y": 117.6}, {"x": 274.4, "y": 313.6}, {"x": 117.6, "y": 156.8}, {"x": 117.6, "y": 156.8}, {"x": 117.6, "y": 156.8}, {"x": 117.6, "y": 156.8}, {"x": 117.6, "y": 156.8}, {"x": 117.6, "y": 156.8}, {"x": 117.6, "y": 156.8}, {"x": 117.6, "y": 156.8}, {"x": 117.6, "y": 156.8}, {"x": 117.6, "y": 156.8}, {"x": 117.6, "y": 156.8}, {"x": 117.6, "y": 156.8}, {"x": 117.6, "y": 156.8}, {"x": 117.6, "y": 156.8}],
  [{"x": 78.4, "y": 0.0}, {"x": 117.6, "y": 0.0}, {"x": 156.8, "y": 0.0}, {"x": 196.0, "y": 0.0}, {"x": 274.4, "y": 0.0}, {"x": 39.2, "y": 39.2}, {"x": 78.4, "y": 39.2}, {"x": 117.6, "y": 39.2}, {"x": 156.8, "y": 39.2}, {"x": 196.0, "y": 39.2}, {"x": 274.4, "y": 39.2}, {"x": 0.0, "y": 78.4}, {"x": 39.2, "y": 78.4}, {"x": 78.4, "y": 78.4}, {"x": 117.6, "y": 78.4}, {"x": 156.8, "y": 78.4}, {"x": 196.0, "y": 78.4}, {"x": 235.2, "y": 78.4}, {"x": 274.4, "y": 78.4}, {"x": 313.6, "y": 78.4}, {"x": 0.0, "y": 117.6}, {"x": 39.2, "y": 117.6}, {"x": 78.4, "y": 117.6}, {"x": 117.6, "y": 117.6}, {"x": 156.8, "y": 117.6}, {"x": 196.0, "y": 117.6}, {"x": 235.2, "y": 117.6}, {"x": 274.4, "y": 117.6}, {"x": 313.6, "y": 117.6}, {"x": 0.0, "y": 156.8}, {"x": 39.2, "y": 156.8}, {"x": 78.4, "y": 156.8}, {"x": 117.6, "y": 156.8}, {"x": 156.8, "y": 156.8}, {"x": 196.0, "y": 156.8}, {"x": 235.2, "y": 156.8}, {"x": 274.4, "y": 156.8}, {"x": 313.6, "y": 156.8}, {"x": 0.0, "y": 196.0}, {"x": 39.2, "y": 196.0}, {"x": 78.4, "y": 196.0}, {"x": 117.6, "y": 196.0}, {"x": 156.8, "y": 196.0}, {"x": 196.0, "y": 196.0}, {"x": 235.2, "y": 196.0}, {"x": 39.2, "y": 235.2}, {"x": 78.4, "y": 235.2}, {"x": 117.6, "y": 235.2}, {"x": 156.8, "y": 235.2}, {"x": 196.0, "y": 235.2}, {"x": 235.2, "y": 235.2}, {"x": 274.4, "y": 235.2}, {"x": 78.4, "y": 274.4}, {"x": 117.6, "y": 274.4}, {"x": 196.0, "y": 274.4}, {"x": 235.2, "y": 274.4}, {"x": 274.4, "y": 274.4}]
];

function initLogoBlocksSequence() {
  const container = document.getElementById('hero-logo-blocks');
  if (!container) return;

  const maxX = Math.max(...SHAPE_SEQUENCE.flat().map(p => p.x)) + BLOCK_SIZE.w;
  const maxY = Math.max(...SHAPE_SEQUENCE.flat().map(p => p.y)) + BLOCK_SIZE.h;
  container.style.width = maxX + 'px';
  container.style.height = maxY + 'px';

  const cx = maxX / 2;
  const cy = maxY / 2;

  // crear los 57 bloques reales, dispersos al inicio
  const els = BLOCK_COLORS.map((color) => {
    const el = document.createElement('div');
    el.className = 'logo-block';
    el.style.width = BLOCK_SIZE.w + 'px';
    el.style.height = BLOCK_SIZE.h + 'px';
    el.style.background = color;
    el.style.left = '0px';
    el.style.top = '0px';

    const angle = Math.random() * Math.PI * 2;
    const dist = 220 + Math.random() * 180;
    const startX = cx + Math.cos(angle) * dist - BLOCK_SIZE.w / 2;
    const startY = cy + Math.sin(angle) * dist - BLOCK_SIZE.h / 2;
    const rot = (Math.random() - 0.5) * 200;

    el.style.transform = `translate(${startX}px, ${startY}px) rotate(${rot}deg) scale(0.3)`;
    el.style.opacity = '0';
    container.appendChild(el);
    return el;
  });

  function moveToShape(shapeIndex, stagger) {
    const shape = SHAPE_SEQUENCE[shapeIndex];
    els.forEach((el, i) => {
      const target = shape[i % shape.length];
      const delay = stagger ? Math.random() * 900 : i * 12;
      setTimeout(() => {
        el.style.transition = 'transform 1.7s cubic-bezier(0.22,1.1,0.32,1), opacity 0.6s ease';
        el.style.transform = `translate(${target.x}px, ${target.y}px) rotate(0deg) scale(1)`;
        el.style.opacity = '1';
      }, delay);
    });
  }

  // secuencia: dispersión -> checkmark -> flecha -> logo real (se queda ahí)
  // cada etapa espera a que la anterior termine antes de empezar (~3.3s por etapa)
  setTimeout(() => moveToShape(0, true), 400);    // ✓
  setTimeout(() => moveToShape(1, false), 3700);  // flecha de crecimiento
  setTimeout(() => moveToShape(2, false), 7000);  // logo real, forma final
}

document.addEventListener('DOMContentLoaded', initLogoBlocksSequence);
