// Queen's Gambit: you play White.
// Format: see italian-game.js or plan.md.

export default {
  id: "queens-gambit",
  name: "Queen's Gambit",
  side: "white",
  description:
    "White offers the c-pawn to pull Black's d5 pawn away from the center. It isn't a real gambit: White can almost always win the pawn back.",
  variations: [
    {
      name: "Declined (Tartakower)",
      moves: [
        {
          move: "d4",
          why: "Takes the center with a pawn that is already protected by the queen.",
        },
        { move: "d5", why: "Black stops White from playing e4 too and claims the center." },
        {
          move: "c4",
          why: "The Queen's Gambit: attacks d5 from the side. If Black takes, White gets the center with e4 and wins the c4 pawn back later.",
          mistakes: {
            Bf4: "Bf4 is the London System, a good opening too, but here we play c4 for the Queen's Gambit.",
          },
        },
        {
          move: "e6",
          why: "The Queen's Gambit Declined: Black defends d5 with a pawn and keeps a strong foothold in the center.",
        },
        { move: "Nc3", why: "Develops and adds a second attacker to d5." },
        { move: "Nf6", why: "Develops and defends d5 again." },
        {
          move: "Bg5",
          why: "Pins the knight on f6 to the queen, so it defends d5 less well.",
        },
        { move: "Be7", why: "Breaks the pin by putting the bishop between the knight and the queen." },
        {
          move: "e3",
          why: "Opens the way for the light-squared bishop and firmly supports d4.",
        },
        { move: "O-O", why: "Black castles to safety." },
        { move: "Nf3", why: "Develops the knight and gets ready to castle." },
        {
          move: "h6",
          why: "Asks the bishop to decide: take the knight, or retreat.",
        },
        {
          move: "Bh4",
          why: "Keeps the pin. Taking on f6 would give up the bishop for a knight without being forced to, leaving Black with both bishops.",
        },
        {
          move: "b6",
          why: "The Tartakower: Black prepares ...Bb7 to put the light-squared bishop, usually the problem piece in the QGD, on the long diagonal.",
        },
        {
          move: "cxd5",
          why: "Trades pawns in the center now, before ...Bb7 is played. The trades that follow lead to a position where White has a clear plan.",
        },
        {
          move: "Nxd5",
          why: "Takes back with the knight to offer trades, which frees Black's position.",
        },
        { move: "Bxe7", why: "Black's knight has left f6, so the bishop on e7 now attacks White's bishop on h4. White trades first." },
        { move: "Qxe7", why: "Takes back with the queen." },
        { move: "Nxd5", why: "Trades the knights, forcing Black to recapture with a pawn." },
        {
          move: "exd5",
          why: "Recaptures. Black now has a pawn on d5 that may become a target, but also an open diagonal for the light-squared bishop.",
        },
        {
          move: "Rc1",
          why: "Puts the rook on the c-file, which has no White pawn on it, aiming at the c7 pawn and the c6 square, which Black's pawns no longer protect well.",
        },
      ],
    },
    {
      name: "Accepted",
      moves: [
        { move: "d4" },
        { move: "d5" },
        { move: "c4" },
        {
          move: "dxc4",
          why: "The Queen's Gambit Accepted: Black takes the pawn, giving up the center for now, planning to strike back with ...c5 and ...e6.",
        },
        {
          move: "Nf3",
          why: "Develops and stops ...e5. There's no hurry to win c4 back: Black can't hold the pawn safely.",
        },
        { move: "Nf6", why: "Develops and stops White from playing e4 easily." },
        {
          move: "e3",
          why: "Opens the line for the light-squared bishop, which will take back on c4.",
        },
        { move: "e6", why: "Opens the way for Black's dark-squared bishop and gets ready to castle." },
        { move: "Bxc4", why: "Wins the pawn back while developing the bishop." },
        { move: "c5", why: "Black's key pawn move: attacks d4 and fights for the center." },
        { move: "O-O", why: "Castles to safety before the center opens up." },
        {
          move: "a6",
          why: "Prepares ...b5 to chase the bishop, and stops a later Nb5.",
        },
        {
          move: "a4",
          why: "Stops ...b5, so Black can't gain queenside space while chasing the bishop.",
        },
        { move: "Nc6", why: "Develops and adds pressure on d4." },
        {
          move: "Qe2",
          why: "Gets the queen off the d-file, makes room for Rd1, and supports a later e4.",
        },
        {
          move: "cxd4",
          why: "Trades pawns in the center before White can play dxc5 or e4.",
        },
        {
          move: "Rd1",
          why: "Puts the rook on the d-file, where it adds pressure to Black's pawn on d4 and will later support the d-pawn's advance to d5.",
        },
        { move: "Be7", why: "Develops and prepares to castle." },
        {
          move: "exd4",
          why: "Recaptures. White gets an isolated d-pawn (no White pawns on the files next to it can protect it). It can become a weakness later, but it gives White space and active pieces now.",
        },
        { move: "O-O", why: "Black castles to safety." },
        {
          move: "Nc3",
          why: "Develops the last minor piece. White's pieces are aimed at the center, and the d-pawn may push to d5 to open the position.",
        },
      ],
    },
    {
      name: "Slav Defense",
      moves: [
        { move: "d4" },
        { move: "d5" },
        { move: "c4" },
        {
          move: "c6",
          why: "The Slav Defense: Black defends d5 with the c-pawn, which keeps the light-squared bishop's diagonal open (...e6 would block it).",
        },
        {
          move: "Nf3",
          why: "Develops and keeps options open. It also stops ...e5.",
        },
        { move: "Nf6", why: "Develops and defends d5." },
        { move: "Nc3", why: "Develops and attacks d5 again." },
        {
          move: "dxc4",
          why: "Now Black takes on c4, planning to hold the pawn with ...b5 if White isn't careful.",
        },
        {
          move: "a4",
          why: "Stops ...b5, so Black can't hold on to the c4 pawn.",
          mistakes: {
            e3: "After e3, Black holds the extra pawn with ...b5. a4 stops that first.",
          },
        },
        {
          move: "Bf5",
          why: "Develops the light-squared bishop outside the pawn chain before playing ...e6. This is the point of the Slav.",
        },
        { move: "e3", why: "Opens the line for the light-squared bishop to win back c4." },
        { move: "e6", why: "Opens the way for the dark-squared bishop and gets ready to castle." },
        { move: "Bxc4", why: "Wins the pawn back while developing the bishop." },
        {
          move: "Bb4",
          why: "Pins the knight on c3, making it harder for White to play e4.",
        },
        { move: "O-O", why: "Castles to safety." },
        { move: "O-O", why: "Black castles too." },
        {
          move: "Qe2",
          why: "Prepares e4 to take the center (and kick the f5 bishop), and makes room for a rook on d1.",
        },
      ],
    },
  ],
};
