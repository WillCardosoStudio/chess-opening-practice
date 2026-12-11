// Queen's Gambit Declined: you play Black (against 1.d4).
// Format: see italian-game.js or plan.md.

export default {
  id: "queens-gambit-declined",
  name: "Queen's Gambit Declined",
  side: "black",
  description:
    "Black's classical answer to 1.d4: hold the d5 pawn with ...e6, develop solidly, and reach an equal position.",
  variations: [
    {
      name: "Tartakower (4.Bg5)",
      moves: [
        { move: "d4", why: "White takes the center." },
        { move: "d5", why: "Claims an equal share of the center and stops e4." },
        { move: "c4", why: "The Queen's Gambit: White attacks d5 from the side." },
        {
          move: "e6",
          why: "Declines the gambit: defends d5 with a pawn and keeps a strong foothold in the center.",
          mistakes: {
            dxc4: "...dxc4 is the Queen's Gambit Accepted, a real opening, but this is QGD practice: hold the center with ...e6.",
          },
        },
        { move: "Nc3", why: "White develops and attacks d5 again." },
        { move: "Nf6", why: "Develops and defends d5." },
        { move: "Bg5", why: "White pins the knight on f6." },
        { move: "Be7", why: "Breaks the pin by putting the bishop between the knight and the queen." },
        { move: "e3", why: "White supports d4 and opens the light-squared bishop." },
        { move: "O-O", why: "Castles to safety." },
        { move: "Nf3", why: "White develops." },
        { move: "h6", why: "Asks the bishop to decide: take the knight, or retreat." },
        { move: "Bh4", why: "White keeps the pin." },
        {
          move: "b6",
          why: "The Tartakower: prepares ...Bb7 to solve Black's main problem in the QGD, the light-squared bishop.",
        },
        { move: "cxd5", why: "White trades pawns in the center before ...Bb7." },
        {
          move: "Nxd5",
          why: "Takes back with the knight, offering trades that free Black's position.",
        },
        { move: "Bxe7", why: "White trades bishops before Black can take on h4." },
        { move: "Qxe7", why: "Takes back with the queen." },
        { move: "Nxd5", why: "White trades knights." },
        {
          move: "exd5",
          why: "Takes back with the pawn. The light-squared bishop now has an open diagonal, and Black is solid.",
        },
      ],
    },
    {
      name: "Exchange (4.cxd5)",
      moves: [
        { move: "d4" },
        { move: "d5" },
        { move: "c4" },
        { move: "e6" },
        { move: "Nc3" },
        { move: "Nf6" },
        {
          move: "cxd5",
          why: "The Exchange Variation: White fixes the pawn structure, planning to push the queenside pawns later (the minority attack) to create weaknesses in Black's pawns.",
        },
        {
          move: "exd5",
          why: "Takes back with the e-pawn, which opens the line for the light-squared bishop.",
        },
        { move: "Bg5", why: "White pins the knight on f6." },
        { move: "Be7", why: "Breaks the pin." },
        { move: "e3", why: "White opens the light-squared bishop." },
        {
          move: "c6",
          why: "Supports d5 and makes room for the queen on c7 or b6. This pawn structure is called the Carlsbad.",
        },
        { move: "Bd3", why: "White develops toward Black's kingside." },
        {
          move: "Nbd7",
          why: "Develops. On d7 the knight can go to f8 and g6 to help defend the kingside.",
        },
        { move: "Qc2", why: "White lines up the queen behind the bishop, both aiming at h7." },
        { move: "O-O", why: "Castles to safety." },
        {
          move: "Nge2",
          why: "White keeps the f-pawn free to push f3 and e4 later.",
        },
        {
          move: "Re8",
          why: "Puts the rook on the e-file, which has no Black pawn on it, and makes room for ...Nf8, defending h7.",
        },
      ],
    },
    {
      name: "Catalan (3.Nf3 and g3)",
      moves: [
        { move: "d4" },
        { move: "d5" },
        { move: "c4" },
        { move: "e6" },
        { move: "Nf3", why: "White develops, keeping options open." },
        { move: "Nf6", why: "Develops and defends d5." },
        {
          move: "g3",
          why: "The Catalan: White's bishop will go to g2 to put long-range pressure on d5 and the queenside.",
        },
        { move: "Be7", why: "Develops and prepares to castle." },
        { move: "Bg2", why: "White's bishop takes the long diagonal." },
        { move: "O-O", why: "Castles to safety." },
        { move: "O-O", why: "White castles." },
        {
          move: "dxc4",
          why: "The Open Catalan: Black takes the pawn, forcing White to spend time winning it back.",
        },
        { move: "Qc2", why: "White prepares to win the pawn back on c4." },
        {
          move: "a6",
          why: "Prepares ...b5 so Black can gain time against White's queen when it takes on c4.",
        },
        { move: "Qxc4", why: "White wins the pawn back." },
        { move: "b5", why: "Attacks the queen, gaining time and queenside space." },
        { move: "Qc2", why: "The queen retreats." },
        {
          move: "Bb7",
          why: "Develops the bishop onto the long diagonal to oppose White's strong bishop on g2.",
        },
      ],
    },
  ],
};
