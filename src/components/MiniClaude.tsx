// Clawd coiffé des couettes de Miku, dessiné en pixels.
const COULEURS: Record<string, string> = {
  t: "#39C5BB", // cheveux
  s: "#2A9D96", // cheveux à l'ombre
  c: "#8CE8E0", // reflets
  n: "#2D3748", // attaches
  r: "#E8508A", // rubans
};

const CHEVEUX = [
  "..................nnn..............nnn..................",
  ".................nrrn..............nrrn.................",
  "................nrrnttttttttttttttttnrrn................",
  "...............nrrnttttttttttttttttttnrrn...............",
  "..............nrrntttttcccccctccttttttnrrn..............",
  "..............nrnttttttttttttttttttttttnrn..............",
  "..............nrnttttttttttttttttttttttnrn..............",
  "..............nrntttt..sttttttttt..ttttnrn..............",
  "..............nnnts.....stttttttt....stnnn..............",
  "..............ttts.......sttttttt.....sttt..............",
  "............ssttts........sttttt......stttss............",
  "...........ssstts..........stttt.......sttsss...........",
  "...........ssstts...........stt........sttsss...........",
  "...........sssss.............s..........sssss...........",
];

const COUETTE = [
  "...............",
  "...........tttt",
  ".........tttttt",
  "........ttcctt.",
  ".......ttcctt..",
  ".......ttcttt..",
  "......ttctttt..",
  "......tttttt...",
  ".....tttttts...",
  ".....tttttss...",
  "....tttttts....",
  "....tttttss....",
  "...ttttttss....",
  "...tttttss.....",
  "..ttttttss.....",
  "..ttttttss.....",
  ".ttttttsss.....",
  ".ttttttsss.....",
  "tttttttsss.....",
  "ttttttssss.....",
  "ttttttssss.....",
  "ttttttsssss....",
  "tt.tttssssss...",
  ".t.ttssss......",
  "....ttsss......",
  ".....ttsss.....",
  ".......ttsss...",
];

// un tracé par couleur, plus léger qu'un rectangle par pixel
function traces(dessin: string[], debut = 0) {
  const parCouleur: Record<string, string> = {};
  dessin.forEach((ligne, y) => [...ligne].forEach((code, x) => {
    if (code !== ".") parCouleur[code] = `${parCouleur[code] ?? ""}M${x} ${y + debut}h1v1h-1z`;
  }));
  return Object.entries(parCouleur).map(([code, d]) => <path key={code} d={d} fill={COULEURS[code]} />);
}

const cheveux = traces(CHEVEUX);
// en trois morceaux, décalés par pixels entiers pour onduler sans déformer le dessin
// (ils se chevauchent d'une ligne pour ne pas laisser voir de jointure)
const couette = <>
  {traces(COUETTE.slice(0, 10))}
  <g className="couette-milieu">{traces(COUETTE.slice(9, 20), 9)}</g>
  <g className="couette-pointe">{traces(COUETTE.slice(19), 19)}</g>
</>;

export default function MiniClaude({ className = "" }: { className?: string }) {
  return (
    <svg className={`mini-claude ${className}`} viewBox="2 0 52 27" shapeRendering="crispEdges" aria-hidden="true">
      <g transform="translate(2 0)" className="couette">{couette}</g>
      <g transform="translate(54 0) scale(-1 1)" className="couette droite">{couette}</g>
      {/* corps, bras et pattes : les proportions du vrai Clawd */}
      <path fill="#D97757" d="M16 6h24v8h4v4h-4v4h-2v4h-2v-4h-2v4h-2v-4h-8v4h-2v-4h-2v4h-2v-4h-2v-4h-4v-4h4z" />
      <path fill="#F7A8B8" d="M18 15h3v1h-3zM35 15h3v1h-3z" />
      <path className="oeil" fill="#2D3748" d="M20 10h2v4h-2z" />
      <path className="oeil" fill="#2D3748" d="M34 10h2v4h-2z" />
      {cheveux}
    </svg>
  );
}
