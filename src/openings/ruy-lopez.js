// Ruy Lopez (Spanish Opening): you play White.
// Format: see italian-game.js or plan.md.

export default {
  id: "ruy-lopez",
  name: "Ruy Lopez",
  side: "white",
  description:
    "White attacks the knight that defends e5, building slow, long-lasting pressure on Black's center.",
  variations: [
    {
      name: "Closed (Morphy Defense)",
      moves: [
        { move: "e4", why: "Takes space in the center and opens lines for the queen and the light-squared bishop." },
        { move: "e5", why: "Black claims an equal share of the center." },
        {
          move: "Nf3",
          why: "Develops toward the center and attacks the e5 pawn.",
          mistakes: {
            Qh5: "Bringing the queen out this early lets Black develop pieces while attacking it (...Nc6, ...g6, ...Nf6), so Black gains time.",
          },
        },
        { move: "Nc6", why: "Defends e5 while developing." },
        {
          move: "Bb5",
          why: "Attacks the knight that defends e5. The threat isn't immediate, but it puts long-term pressure on Black's center.",
          mistakes: {
            Bc4: "Bc4 is the Italian Game, a fine opening too, but this is Ruy Lopez practice. The Ruy bishop goes to b5 to pressure the knight on c6.",
          },
        },
        {
          move: "a6",
          why: "The Morphy Defense: Black asks the bishop right away whether it wants to take on c6 or retreat.",
        },
        {
          move: "Ba4",
          why: "Keeps the bishop and the pressure on the knight on c6. Taking on c6 isn't a real threat yet, because after Bxc6 dxc6 Nxe5, Black wins the pawn back with ...Qd4.",
          mistakes: {
            Bxc6: "Bxc6 is the Exchange Variation, a real opening, but it gives up a bishop for a knight, leaving Black with both bishops. The main line keeps the bishop with Ba4.",
          },
        },
        { move: "Nf6", why: "Develops and counterattacks the e4 pawn." },
        {
          move: "O-O",
          why: "Castles instead of defending e4. If Black takes it with ...Nxe4, White gets it back with Re1 or d4 and opens the center with Black's king still in the middle.",
        },
        {
          move: "Be7",
          why: "The Closed Ruy Lopez: Black calmly develops and prepares to castle, leaving e4 alone.",
        },
        {
          move: "Re1",
          why: "Defends e4 with the rook, so now Bxc6 followed by Nxe5 really is a threat.",
        },
        {
          move: "b5",
          why: "Chases the bishop away so it stops pressuring c6 and the e5 pawn behind it.",
        },
        {
          move: "Bb3",
          why: "Retreats to b3, where the bishop aims at f7, the weak point next to Black's king.",
        },
        {
          move: "d6",
          why: "Firmly defends e5, so Black no longer depends on the knight on c6.",
        },
        {
          move: "c3",
          why: "Prepares d4 to build a big center, and makes a retreat square on c2 for the bishop.",
        },
        { move: "O-O", why: "Black castles to safety." },
        {
          move: "h3",
          why: "Stops ...Bg4, which would pin the knight and weaken White's control of d4. Now White is ready for d4.",
          mistakes: {
            d4: "d4 straight away allows ...Bg4, pinning the knight on f3 and putting pressure on d4. White first plays h3 to stop that.",
          },
        },
      ],
    },
    {
      name: "Open Variation",
      moves: [
        { move: "e4" },
        { move: "e5" },
        { move: "Nf3" },
        { move: "Nc6" },
        { move: "Bb5" },
        { move: "a6" },
        { move: "Ba4" },
        { move: "Nf6" },
        { move: "O-O" },
        {
          move: "Nxe4",
          why: "The Open Variation: Black grabs the pawn, planning to give it back on their own terms in exchange for active pieces.",
        },
        {
          move: "d4",
          why: "Opens the center while Black's king is still uncastled. Getting the pawn back can wait.",
          mistakes: {
            Re1: "Re1 wins the pawn back, but after ...Nc5 Black is comfortable. d4 opens the center first, while Black's king is still in the middle.",
          },
        },
        {
          move: "b5",
          why: "Pushes the bishop away so it can't take on c6 and win the e5 pawn.",
        },
        { move: "Bb3", why: "Retreats the bishop to b3, where it aims at d5 and f7." },
        {
          move: "d5",
          why: "Supports the knight on e4 with a pawn and claims the center.",
        },
        {
          move: "dxe5",
          why: "Wins back the pawn. The pawn on e5 gains space and keeps Black's knight from returning to f6.",
        },
        {
          move: "Be6",
          why: "Defends the d5 pawn and finishes developing the light-squared bishop.",
        },
        {
          move: "c3",
          why: "Makes a retreat square on c2 for the bishop, so it can stay aimed at Black's kingside if it gets chased. White plans Nbd2 next to challenge the strong knight on e4.",
        },
      ],
    },
    {
      name: "Berlin Defense",
      moves: [
        { move: "e4" },
        { move: "e5" },
        { move: "Nf3" },
        { move: "Nc6" },
        { move: "Bb5" },
        {
          move: "Nf6",
          why: "The Berlin Defense: Black develops and counterattacks e4 straight away, instead of ...a6.",
        },
        {
          move: "O-O",
          why: "Castles instead of defending e4, just like against ...a6: if Black takes, White opens the center.",
        },
        {
          move: "Nxe4",
          why: "Black takes the pawn. White will win it back, but Black gets an easy, solid position.",
        },
        {
          move: "d4",
          why: "Opens the center straight away, so Black can't keep the extra pawn and develop normally.",
        },
        {
          move: "Nd6",
          why: "Retreats the knight and attacks the bishop on b5 at the same time.",
        },
        {
          move: "Bxc6",
          why: "Trades the bishop before it's chased, and gives Black doubled c-pawns.",
        },
        {
          move: "dxc6",
          why: "Takes back with the d-pawn, opening the d-file and the diagonal for the light-squared bishop.",
        },
        {
          move: "dxe5",
          why: "Wins the pawn back and attacks the knight on d6.",
        },
        {
          move: "Nf5",
          why: "The knight moves to f5, where it keeps an eye on d4 and e3.",
        },
        {
          move: "Qxd8+",
          why: "Trades queens. This leads to the famous Berlin endgame: Black's king must take back and loses the right to castle, while White has an extra pawn on the kingside (four against three).",
        },
        {
          move: "Kxd8",
          why: "Forced: Black recaptures with the king, which is fine with the queens off.",
        },
        {
          move: "Nc3",
          why: "Develops, and gets ready to bring the rooks to the center. White's plan is to use the extra kingside pawn and play against Black's uncastled king.",
        },
      ],
    },
  ],
};
