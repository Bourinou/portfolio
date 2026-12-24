// Petit Claude coiffé des couettes de Miku, dessiné en pixels.
const COULEURS: Record<string, string> = {
  o: "#D97757", // corps
  f: "#BD5D3F", // corps à l'ombre
  t: "#39C5BB", // cheveux
  s: "#2A9D96", // cheveux à l'ombre
  c: "#8CE8E0", // reflets
  n: "#2D3748", // yeux et attaches
  r: "#E8508A", // rubans
  j: "#F7A8B8", // joues
};

const CORPS = [
  "......tttttttttt......",
  "....ttttcccctttttt....",
  "....tttttttttttttt....",
  "....tttttttttttttt....",
  "....ttstttsstttstt....",
  "....tsotttootttost....",
  "....toooooooooooot....",
  "....ooonoooooonooo....",
  "..ooooonoooooonooooo..",
  "..ooooonoooooonooooo..",
  "....oojjoooooojjoo....",
  "....oooooossoooooo....",
  "....fffffottofffff....",
  "......o.o.tt.o.o......",
  "......o.o....o.o......",
];

const COUETTE = [
  "......nn",
  "...ttrrr",
  "..tttrrr",
  ".ttcttnn",
  ".tctttt.",
  "ttcttts.",
  "ttcttts.",
  "tctttts.",
  "tctttss.",
  "tcttts..",
  "ttttts..",
  "ttttss..",
  ".tttts..",
  ".tttss..",
  ".tt.ts..",
  "..t..s..",
];

// un tracé par couleur, plus léger qu'un rectangle par pixel
function traces(dessin: string[]) {
  const parCouleur: Record<string, string> = {};
  dessin.forEach((ligne, y) => [...ligne].forEach((code, x) => {
    if (code !== ".") parCouleur[code] = `${parCouleur[code] ?? ""}M${x} ${y}h1v1h-1z`;
  }));
  return Object.entries(parCouleur).map(([code, d]) => <path key={code} className={`pixels-${code}`} d={d} fill={COULEURS[code]} />);
}

const corps = traces(CORPS);
const couette = traces(COUETTE);

export default function MiniClaude({ className = "" }: { className?: string }) {
  return (
    <svg className={`mini-claude ${className}`} viewBox="0 0 30 18" shapeRendering="crispEdges" aria-hidden="true">
      <g transform="translate(0 1)"><g className="couette">{couette}</g></g>
      <g transform="translate(30 1) scale(-1 1)"><g className="couette">{couette}</g></g>
      <g transform="translate(4 2)" className="corps">{corps}</g>
    </svg>
  );
}
