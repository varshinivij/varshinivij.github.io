// Small static neural net SVG — used as a decorative motif next to section titles.
// 3-layer mini network: 2-3-2 nodes with connecting edges.
export default function NeuralNetIcon() {
  const layers = [
    [{ x: 4, y: 6 }, { x: 4, y: 14 }],
    [{ x: 12, y: 3 }, { x: 12, y: 10 }, { x: 12, y: 17 }],
    [{ x: 20, y: 6 }, { x: 20, y: 14 }],
  ];

  const edges = [];
  for (let l = 0; l < layers.length - 1; l++) {
    for (const a of layers[l]) {
      for (const b of layers[l + 1]) {
        edges.push([a.x, a.y, b.x, b.y]);
      }
    }
  }

  return (
    <svg className="nn-icon" viewBox="0 0 24 20" aria-hidden="true" focusable="false">
      {edges.map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
      ))}
      {layers.flat().map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r="1.3" fill="currentColor" opacity="0.5" />
      ))}
    </svg>
  );
}
