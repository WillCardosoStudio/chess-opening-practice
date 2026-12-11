// Caro-Kann Defense: you play Black.
// Format: see italian-game.js or plan.md.

export default {
  id: "caro-kann-defense",
  name: "Caro-Kann Defense",
  side: "black",
  description:
    "Black prepares ...d5 with ...c6. Solid like the French, but the light-squared bishop gets out before ...e6.",
  variations: [
    {
      name: "Advance (3.e5)",
      moves: [
        { move: "e4", why: "White takes space in the center." },
        {
          move: "c6",
          why: "The Caro-Kann: Black prepares ...d5, supported by the c-pawn instead of the e-pawn.",
        },
        { move: "d4", why: "White builds a full pawn center." },
        { move: "d5", why: "Attacks e4 straight away. This is the point of ...c6." },
        {
          move: "e5",
          why: "The Advance Variation: White gains space and closes the center.",
        },
        {
          move: "Bf5",
          why: "Develops the light-squared bishop outside the pawn chain before playing ...e6. This is the big advantage of the Caro-Kann over the French.",
          mistakes: {
            e6: "...e6 shuts the light-squared bishop in behind the pawns. In the Caro-Kann the bishop comes out first, with ...Bf5.",
          },
        },
        { move: "Nf3", why: "White develops." },
        { move: "e6", why: "Now that the bishop is out, Black supports d5 and opens the dark-squared bishop." },
        {
          move: "Be2",
          why: "The Short Variation: a quiet setup, developing and getting ready to castle.",
        },
        {
          move: "c5",
          why: "Attacks the base of White's chain at d4. Black has spent two moves on the c-pawn, but White's setup is slow.",
        },
        { move: "Be3", why: "White defends d4." },
        { move: "cxd4", why: "Opens the c-file and takes White's central pawn." },
        { move: "Nxd4", why: "White takes back, and now attacks the bishop on f5." },
        {
          move: "Ne7",
          why: "Defends the bishop on f5 and develops. The knight can go to c6 or g6 later.",
        },
      ],
    },
    {
      name: "Classical (3.Nc3 dxe4)",
      moves: [
        { move: "e4" },
        { move: "c6" },
        { move: "d4" },
        { move: "d5" },
        { move: "Nc3", why: "White develops and defends e4." },
        {
          move: "dxe4",
          why: "Takes the pawn, so the light-squared bishop can come out to f5 and attack the knight that takes back.",
        },
        { move: "Nxe4", why: "White takes back with the knight, which now stands in the center." },
        {
          move: "Bf5",
          why: "The Classical: develops the bishop and attacks the knight at the same time, so White has to spend a move on it.",
        },
        { move: "Ng3", why: "White moves the knight and attacks the bishop." },
        { move: "Bg6", why: "Keeps the bishop on its good diagonal." },
        {
          move: "h4",
          why: "White threatens h5, trapping the bishop on g6.",
        },
        {
          move: "h6",
          why: "Gives the bishop a retreat square on h7, so h5 won't trap it.",
        },
        { move: "Nf3", why: "White develops." },
        { move: "Nd7", why: "Develops and controls e5, stopping Ne5 from attacking the bishop." },
        { move: "h5", why: "White gains space on the kingside and pushes the bishop back." },
        { move: "Bh7", why: "The only good retreat." },
        { move: "Bd3", why: "White offers to trade off Black's active light-squared bishop." },
        {
          move: "Bxd3",
          why: "Trades. Otherwise White would take on h7 and wreck Black's kingside.",
        },
        { move: "Qxd3", why: "White recaptures, with a lead in development." },
        {
          move: "e6",
          why: "Supports the center and opens the dark-squared bishop. Black is solid with no weaknesses.",
        },
      ],
    },
    {
      name: "Exchange (3.exd5)",
      moves: [
        { move: "e4" },
        { move: "c6" },
        { move: "d4" },
        { move: "d5" },
        {
          move: "exd5",
          why: "The Exchange Variation: White trades pawns in the center.",
        },
        {
          move: "cxd5",
          why: "Takes back with the c-pawn, keeping a pawn in the center and opening the c-file.",
        },
        { move: "Bd3", why: "White develops, controlling f5 so Black's bishop can't come out there." },
        { move: "Nc6", why: "Develops and puts pressure on d4." },
        { move: "c3", why: "White supports d4 with a pawn." },
        { move: "Nf6", why: "Develops and controls e4." },
        { move: "Bf4", why: "White develops the dark-squared bishop actively." },
        {
          move: "Bg4",
          why: "Develops the light-squared bishop actively, before ...e6 would shut it in behind the pawns.",
        },
        { move: "Qb3", why: "White attacks the b7 pawn and d5." },
        {
          move: "Qd7",
          why: "Defends b7 along the seventh rank and protects the bishop on g4.",
        },
      ],
    },
  ],
};
