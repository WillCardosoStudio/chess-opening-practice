// London System: you play White.
// Format: see italian-game.js or plan.md.

export default {
  id: "london-system",
  name: "London System",
  side: "white",
  description:
    "A solid setup White can play against almost anything: d4, Bf4, e3, c3, Nf3, Nbd2 and Bd3. Easy to learn, with clear plans.",
  variations: [
    {
      name: "Against ...d5 and ...e6",
      moves: [
        { move: "d4", why: "Takes the center with a pawn that is already protected by the queen." },
        { move: "d5", why: "Black claims the center and stops e4." },
        {
          move: "Bf4",
          why: "The London System: the dark-squared bishop comes out before e3, so it isn't shut in behind the pawns.",
          mistakes: {
            e3: "Playing e3 first shuts the dark-squared bishop in behind the pawns. In the London it goes to f4 before e3.",
            c4: "c4 is the Queen's Gambit, a good opening too, but in the London White plays Bf4.",
          },
        },
        { move: "Nf6", why: "Develops and controls e4." },
        {
          move: "e3",
          why: "Supports d4 and opens the way for the light-squared bishop.",
        },
        {
          move: "e6",
          why: "Black solidly supports d5 and opens the line for the dark-squared bishop.",
        },
        { move: "Nf3", why: "Develops and controls e5, a key square in the London." },
        {
          move: "Bd6",
          why: "Challenges White's strong bishop on f4.",
        },
        {
          move: "Bg3",
          why: "Keeps the bishop. If Black takes on g3, White recaptures with the h-pawn and gets an open h-file for the rook.",
          mistakes: {
            Bxd6: "Bxd6 trades off White's best minor piece and helps Black develop after ...Qxd6. Bg3 keeps it.",
          },
        },
        { move: "O-O", why: "Black castles to safety." },
        {
          move: "Bd3",
          why: "Develops the light-squared bishop toward Black's kingside, aiming at h7.",
        },
        { move: "c5", why: "Black's main pawn push: attacks d4 to fight for the center." },
        {
          move: "c3",
          why: "Supports d4 with a pawn, completing the London's pawn triangle (c3, d4, e3).",
        },
        { move: "Nc6", why: "Develops and adds pressure on d4." },
        {
          move: "Nbd2",
          why: "Develops the last knight. On d2 it supports e4 and can head to f3 if the other knight moves.",
        },
        { move: "b6", why: "Prepares ...Bb7 to develop the light-squared bishop." },
        {
          move: "Ne5",
          why: "Puts the knight on its dream square in the London, where it controls key squares and supports a kingside attack.",
        },
        { move: "Bb7", why: "Develops the bishop onto the long diagonal." },
        {
          move: "f4",
          why: "Supports the knight on e5 with a pawn and gets ready to attack on the kingside (this is called the Stonewall setup).",
        },
      ],
    },
    {
      name: "Against ...d5 and ...c5",
      moves: [
        { move: "d4" },
        { move: "d5" },
        { move: "Bf4" },
        { move: "Nf6" },
        { move: "e3" },
        {
          move: "c5",
          why: "Black hits d4 straight away, the most active way to meet the London.",
        },
        {
          move: "c3",
          why: "Supports d4 with a pawn, keeping a solid center. White's bishop on f4 is outside the pawn chain, so this has no downside.",
        },
        { move: "Nc6", why: "Develops and adds pressure on d4." },
        {
          move: "Nd2",
          why: "Develops so that if Black plays ...Qb6 to attack b2, White can answer Qb3. The knight also supports a later e4.",
          mistakes: {
            Nf3: "Nf3 is natural, but it allows ...Qb6, hitting b2. Nd2 first means White can meet ...Qb6 with Qb3.",
          },
        },
        { move: "e6", why: "Supports d5 and opens the way for the dark-squared bishop." },
        { move: "Ngf3", why: "Now the other knight comes to f3, controlling e5." },
        { move: "Bd6", why: "Challenges White's strong bishop on f4." },
        {
          move: "Bg3",
          why: "Keeps the bishop. If Black takes on g3, White gets an open h-file after hxg3.",
        },
        { move: "O-O", why: "Black castles to safety." },
        {
          move: "Bd3",
          why: "Develops the light-squared bishop toward Black's kingside, aiming at h7.",
        },
        { move: "b6", why: "Prepares ...Bb7 to develop the light-squared bishop." },
        {
          move: "Ne5",
          why: "Puts the knight on its dream square in the London, where it controls key squares and supports a kingside attack.",
        },
        { move: "Bb7", why: "Develops the bishop onto the long diagonal." },
        {
          move: "f4",
          why: "Supports the knight on e5 with a pawn and gets ready to attack on the kingside.",
        },
      ],
    },
    {
      name: "Against the King's Indian setup",
      moves: [
        { move: "d4" },
        {
          move: "Nf6",
          why: "Black develops first and keeps their options open, ready for a ...g6 and ...Bg7 setup.",
        },
        {
          move: "Bf4",
          why: "The same London setup: the bishop comes out before e3.",
        },
        {
          move: "g6",
          why: "Prepares ...Bg7, where the bishop will fight against White's center from a distance.",
        },
        { move: "e3", why: "Supports d4 and opens the way for the light-squared bishop." },
        { move: "Bg7", why: "Develops the bishop onto the long diagonal toward d4 and b2." },
        { move: "Nf3", why: "Develops and controls e5." },
        { move: "O-O", why: "Black castles to safety." },
        {
          move: "Be2",
          why: "Against ...g6 the bishop goes to e2 instead of d3, because there is no h7 pawn to aim at, and on d3 it could be hit if Black's e-pawn advances to e4.",
        },
        {
          move: "d6",
          why: "Prepares ...e5 to fight for the center, which would also attack the bishop on f4.",
        },
        {
          move: "h3",
          why: "Gives the bishop a safe retreat square on h2, so it can't be harassed by ...Nh5.",
        },
        { move: "c5", why: "Black attacks d4 from the side." },
        { move: "c3", why: "Supports d4 with a pawn, keeping the center solid." },
        { move: "Nc6", why: "Develops and adds pressure on d4." },
        { move: "O-O", why: "Castles. White has a safe, solid position with easy development." },
      ],
    },
  ],
};
