// French Defense: you play Black.
// Format: see italian-game.js or plan.md.

export default {
  id: "french-defense",
  name: "French Defense",
  side: "black",
  description:
    "Black builds a solid pawn chain with ...e6 and ...d5, then attacks White's center with ...c5 and sometimes ...f6.",
  variations: [
    {
      name: "Advance (3.e5)",
      moves: [
        { move: "e4", why: "White takes space in the center." },
        {
          move: "e6",
          why: "The French: Black prepares ...d5 to challenge e4, with the e6 pawn supporting it.",
        },
        { move: "d4", why: "White builds a full pawn center." },
        {
          move: "d5",
          why: "Attacks e4 straight away. This is the point of ...e6.",
        },
        {
          move: "e5",
          why: "The Advance Variation: White gains space and cramps Black's kingside (the knight can't go to f6).",
        },
        {
          move: "c5",
          why: "Attacks the base of White's pawn chain at d4. In the French, Black usually attacks the chain at its base.",
          mistakes: {
            Nc6: "...Nc6 is natural, but the most important move in the Advance French is ...c5, which attacks d4, the base of White's chain.",
          },
        },
        { move: "c3", why: "White supports d4 with a pawn." },
        { move: "Nc6", why: "Develops and adds a second attacker to d4." },
        { move: "Nf3", why: "White defends d4 a second time." },
        {
          move: "Qb6",
          why: "Adds a third attacker on d4 and also hits b2, so White's dark-squared bishop can't easily come out.",
        },
        {
          move: "a3",
          why: "Prepares b4 to grab space on the queenside and push Black's c-pawn away from d4. It also takes the b4 square away from Black's pieces.",
        },
        {
          move: "c4",
          why: "Closes the queenside and stops b4 (which could now be met by ...cxb3 en passant). Black's pieces get the squares on the queenside.",
        },
        { move: "Nbd2", why: "White develops, controlling b3 and c4." },
        {
          move: "Na5",
          why: "The knight heads for b3, a strong square that White can no longer control with a pawn.",
        },
      ],
    },
    {
      name: "Exchange (3.exd5)",
      moves: [
        { move: "e4" },
        { move: "e6" },
        { move: "d4" },
        { move: "d5" },
        {
          move: "exd5",
          why: "The Exchange Variation: White trades pawns in the center, leading to a calm position where both sides' pawns mirror each other.",
        },
        {
          move: "exd5",
          why: "Takes back with the e-pawn. This opens the line for the light-squared bishop, usually Black's problem piece in the French.",
        },
        { move: "Nf3", why: "White develops." },
        { move: "Nf6", why: "Develops and controls e4." },
        { move: "Bd3", why: "White develops toward Black's kingside." },
        {
          move: "Bd6",
          why: "Copies White's setup: an active bishop that controls the e5 square.",
        },
        { move: "O-O", why: "White castles to safety." },
        { move: "O-O", why: "Castles to safety." },
        { move: "Bg5", why: "White pins the knight on f6." },
        {
          move: "Bg4",
          why: "Pins White's knight back. In symmetrical positions, Black can often just copy White.",
        },
        { move: "Nbd2", why: "White develops the last minor piece." },
        { move: "Nbd7", why: "Develops the last minor piece." },
        { move: "c3", why: "White supports d4 and makes room for the queen on c2 or b3." },
        {
          move: "c6",
          why: "Supports d5 and makes room for the queen. The position is equal and calm.",
        },
      ],
    },
    {
      name: "Classical: Steinitz (3.Nc3 Nf6 4.e5)",
      moves: [
        { move: "e4" },
        { move: "e6" },
        { move: "d4" },
        { move: "d5" },
        { move: "Nc3", why: "White develops and defends e4." },
        {
          move: "Nf6",
          why: "The Classical: develops and attacks e4 a second time.",
        },
        {
          move: "e5",
          why: "The Steinitz Variation: White gains space and kicks the knight.",
        },
        {
          move: "Nfd7",
          why: "The knight retreats to d7, where it can support ...c5 and later attack e5.",
        },
        {
          move: "f4",
          why: "Supports the e5 pawn so the chain stays strong, and prepares f5 one day.",
        },
        {
          move: "c5",
          why: "Attacks the base of White's chain at d4, Black's standard plan.",
        },
        { move: "Nf3", why: "White supports d4." },
        { move: "Nc6", why: "Develops and adds pressure on d4." },
        { move: "Be3", why: "White adds another defender to d4." },
        {
          move: "a6",
          why: "Prepares ...b5 to gain space on the queenside, and keeps White's pieces off b5.",
        },
        { move: "Qd2", why: "White prepares to castle queenside." },
        { move: "b5", why: "Gains queenside space, where Black will attack." },
        { move: "dxc5", why: "White takes, to use d4 for a piece." },
        {
          move: "Bxc5",
          why: "Takes back, developing the bishop to a strong diagonal.",
        },
        { move: "Bxc5", why: "White trades off Black's best bishop (the one not blocked by Black's own pawns)." },
        {
          move: "Nxc5",
          why: "Takes back with the knight, which is strong on c5 and eyes the e4 and d3 squares.",
        },
      ],
    },
  ],
};
