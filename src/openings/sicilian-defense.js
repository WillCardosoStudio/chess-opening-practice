// Sicilian Defense: you play Black.
// Format: see italian-game.js or plan.md.

export default {
  id: "sicilian-defense",
  name: "Sicilian Defense",
  side: "black",
  description:
    "Black fights for the center from the side with ...c5, creating an unbalanced position with chances for both sides.",
  variations: [
    {
      name: "Najdorf: English Attack (6.Be3)",
      moves: [
        { move: "e4", why: "White takes space in the center." },
        {
          move: "c5",
          why: "The Sicilian: Black controls d4 from the side instead of copying White with ...e5. It leads to an unbalanced fight.",
        },
        { move: "Nf3", why: "White develops and prepares d4 to open the center." },
        {
          move: "d6",
          why: "Controls e5 and opens the line for the light-squared bishop. It also stops White from playing e5 easily.",
        },
        { move: "d4", why: "White opens the center, offering to trade the d-pawn for Black's c-pawn." },
        {
          move: "cxd4",
          why: "Takes the pawn. Trading a side pawn for White's center pawn gives Black an extra central pawn in the long run.",
        },
        { move: "Nxd4", why: "White recaptures with the knight, which now stands in the center." },
        {
          move: "Nf6",
          why: "Develops and attacks e4, forcing White to defend it before doing anything else.",
        },
        { move: "Nc3", why: "White defends e4 and develops." },
        {
          move: "a6",
          why: "The Najdorf: a flexible move that keeps White's pieces off b5 and prepares ...e5 or ...b5.",
          mistakes: {
            g6: "...g6 is the Dragon, a good opening too, but this is Najdorf practice. The Najdorf starts with ...a6.",
          },
        },
        {
          move: "Be3",
          why: "The English Attack: White plans f3, Qd2 and O-O-O, then attacks Black's king with pawns on the kingside.",
        },
        {
          move: "e5",
          why: "Kicks the knight out of the center and takes space. The d5 square becomes weak, so Black must control it.",
        },
        { move: "Nb3", why: "The knight retreats." },
        {
          move: "Be6",
          why: "Develops and controls d5, the key square for both sides in this structure.",
        },
        {
          move: "f3",
          why: "Supports e4 and stops ...Ng4, which would harass the bishop on e3. It also prepares g4.",
        },
        { move: "Be7", why: "Develops and prepares to castle." },
        { move: "Qd2", why: "Lines up the queen behind the bishop and prepares to castle queenside." },
        {
          move: "O-O",
          why: "Castles. With White castling on the other side, both sides will race to attack the enemy king.",
        },
        { move: "O-O-O", why: "White castles queenside, ready to push pawns on the kingside." },
        {
          move: "Nbd7",
          why: "Develops the last minor piece and prepares ...b5 to start Black's own attack on the queenside.",
        },
      ],
    },
    {
      name: "Najdorf: Classical (6.Be2)",
      moves: [
        { move: "e4" },
        { move: "c5" },
        { move: "Nf3" },
        { move: "d6" },
        { move: "d4" },
        { move: "cxd4" },
        { move: "Nxd4" },
        { move: "Nf6" },
        { move: "Nc3" },
        { move: "a6" },
        {
          move: "Be2",
          why: "A calmer setup: White develops and castles kingside, playing a slower positional game.",
        },
        {
          move: "e5",
          why: "Kicks the knight from the center and takes space. Black will have to keep control of the d5 square.",
        },
        { move: "Nb3", why: "The knight retreats." },
        { move: "Be7", why: "Develops and prepares to castle." },
        { move: "O-O", why: "White castles to safety." },
        { move: "O-O", why: "Castles to safety." },
        { move: "Be3", why: "White develops and controls the d4 and b6 squares." },
        {
          move: "Be6",
          why: "Develops and controls d5, the key square in this structure.",
        },
        { move: "Qd2", why: "White connects the rooks and prepares Rfd1 to put pressure on d6." },
        {
          move: "Nbd7",
          why: "Develops the last minor piece. It can go to b6 to control d5, or support ...d5 later.",
        },
      ],
    },
    {
      name: "Alapin (2.c3)",
      moves: [
        { move: "e4" },
        { move: "c5" },
        {
          move: "c3",
          why: "The Alapin: White prepares d4, so that if Black takes, White can recapture with a pawn and keep a big center.",
        },
        {
          move: "d5",
          why: "Strikes the center straight away. Without the c3 square, White can't attack the queen with Nc3 after ...Qxd5.",
          mistakes: {
            d6: "...d6 lets White build the big center the Alapin is aiming for with d4. ...d5 hits it immediately.",
          },
        },
        { move: "exd5", why: "White takes, since e4 was attacked." },
        {
          move: "Qxd5",
          why: "Takes back with the queen. It's safe on d5 because White's pawn on c3 stops the knight from attacking it from c3.",
        },
        { move: "d4", why: "White takes the center." },
        { move: "Nf6", why: "Develops and controls e4." },
        { move: "Nf3", why: "White develops." },
        {
          move: "Bg4",
          why: "Develops actively and pins the knight to the queen, putting pressure on d4.",
        },
        { move: "Be2", why: "White breaks the pin." },
        { move: "e6", why: "Opens the way for the dark-squared bishop and supports the queen." },
        { move: "O-O", why: "White castles to safety." },
        { move: "Nc6", why: "Develops and adds pressure on d4." },
        { move: "Be3", why: "White defends d4." },
        {
          move: "cxd4",
          why: "Trades pawns before White can play c4 to chase the queen, or take on c5.",
        },
        { move: "cxd4", why: "White takes back, getting an isolated d-pawn (a pawn with no White pawns on the files next to it)." },
        {
          move: "Be7",
          why: "Develops and prepares to castle. Black will aim at the isolated d4 pawn, which can't be defended by other pawns.",
        },
      ],
    },
  ],
};
