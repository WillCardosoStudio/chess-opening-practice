// Scandinavian Defense: you play Black.
// Format: see italian-game.js or plan.md.

export default {
  id: "scandinavian-defense",
  name: "Scandinavian Defense",
  side: "black",
  description:
    "Black challenges e4 on move one with ...d5. The queen comes out early, but Black gets a solid, easy setup with the light-squared bishop outside the pawns.",
  variations: [
    {
      name: "Main Line (8.Nd5)",
      moves: [
        { move: "e4", why: "White takes space in the center." },
        {
          move: "d5",
          why: "The Scandinavian: Black attacks e4 immediately, so White has to decide what to do in the center on move two.",
        },
        { move: "exd5", why: "White takes the pawn. This is by far the most common reply." },
        {
          move: "Qxd5",
          why: "Takes the pawn back straight away. The queen will be attacked, but Black has opened the position for easy development.",
          mistakes: {
            Nf6: "...Nf6 is the Modern Scandinavian, a good opening in its own right. These lines practice taking back with the queen.",
          },
        },
        { move: "Nc3", why: "White develops and attacks the queen, gaining time." },
        {
          move: "Qa5",
          why: "The classic retreat: the queen is active here, is hard to chase, and will pin the knight on c3 once White's d-pawn moves.",
          mistakes: {
            Qd6: "...Qd6 is a respectable alternative, but it leads to different setups. These lines use the classic ...Qa5.",
            "Qe5+": "The check doesn't achieve anything: White blocks with Be2, then gains more time on the queen with Nf3 and d4.",
          },
        },
        { move: "d4", why: "White takes the center and opens the dark-squared bishop." },
        { move: "Nf6", why: "Develops and controls e4 and d5." },
        { move: "Nf3", why: "White develops and controls e5." },
        {
          move: "c6",
          why: "A key move in this setup: it controls d5 and b5, and gives the queen a way back to c7 or d8.",
        },
        { move: "Bc4", why: "White develops the bishop actively, aiming at f7." },
        {
          move: "Bf5",
          why: "Gets the light-squared bishop outside the pawn chain before playing ...e6, just like in the Caro-Kann.",
          mistakes: {
            e6: "...e6 shuts the light-squared bishop in behind the pawns. Bring it out with ...Bf5 first.",
          },
        },
        {
          move: "Bd2",
          why: "White unpins the knight and lines the bishop up with the queen on a5: moving the knight will now uncover an attack on it.",
        },
        {
          move: "e6",
          why: "Now that the bishop is out, Black blocks the c4 bishop's diagonal and opens the dark-squared bishop.",
        },
        {
          move: "Nd5",
          why: "White uncovers the bishop's attack on the queen, while the knight heads for f6.",
        },
        {
          move: "Qd8",
          why: "Gets the queen out of the bishop's attack and keeps an eye on d5 and f6.",
          mistakes: {
            exd5: "Taking the knight loses the queen: White plays Bxa5.",
            cxd5: "Taking the knight loses the queen: White plays Bxa5.",
          },
        },
        { move: "Nxf6+", why: "White trades knights with check before the knight can be taken." },
        {
          move: "gxf6",
          why: "The most popular recapture: the pawn controls e5, and the open g-file is useful for a rook. Taking with the queen is also playable.",
        },
        { move: "Bb3", why: "White moves the bishop to safety before ...b5 can attack it, and frees the c-pawn." },
        { move: "Nd7", why: "Develops the last knight and clears the way for queenside castling." },
        { move: "Qe2", why: "White prepares to castle queenside." },
        {
          move: "Qc7",
          why: "Clears d8 so Black can castle queenside. Black's king will be safe there, and the g-file is ready for a rook.",
        },
      ],
    },
    {
      name: "Main Line (8.Qe2)",
      moves: [
        { move: "e4" },
        { move: "d5" },
        { move: "exd5" },
        { move: "Qxd5" },
        { move: "Nc3" },
        { move: "Qa5" },
        { move: "d4" },
        { move: "Nf6" },
        { move: "Nf3" },
        { move: "c6" },
        { move: "Bc4" },
        { move: "Bf5" },
        { move: "Bd2" },
        { move: "e6" },
        {
          move: "Qe2",
          why: "White prepares to castle queenside, and keeps Nd5 ideas in reserve.",
        },
        {
          move: "Bb4",
          why: "Develops with pressure on the c3 knight, and stands between White's d2 bishop and the queen, which takes the sting out of Nd5.",
          mistakes: {
            Bxc2: "Too greedy: White answers with d5, blasting the center open while Black's king is still stuck there.",
          },
        },
        { move: "O-O-O", why: "White castles and puts a rook on the d-file." },
        { move: "Nbd7", why: "Develops the last knight. It supports f6 and controls e5." },
        { move: "a3", why: "White asks the bishop what it wants to do." },
        { move: "Bxc3", why: "Trades the bishop for the knight, so White no longer has Nd5." },
        { move: "Bxc3", why: "White takes back, gaining the bishop pair and attacking the queen." },
        {
          move: "Qc7",
          why: "The queen steps back to its best square, controlling e5. Black is solid with no weaknesses, and ready to castle.",
        },
      ],
    },
    {
      name: "3.Nf3",
      moves: [
        { move: "e4" },
        { move: "d5" },
        { move: "exd5" },
        { move: "Qxd5" },
        {
          move: "Nf3",
          why: "White develops without attacking the queen yet, keeping the c-pawn free to play c4.",
        },
        {
          move: "Bg4",
          why: "Develops and pins the knight to White's queen. With no knight attacking it, Black's queen can stay in the center for now.",
        },
        { move: "Be2", why: "White develops and breaks the pin." },
        { move: "Nc6", why: "Develops quickly, controls d4, and clears the way for queenside castling." },
        { move: "d4", why: "White takes the center." },
        {
          move: "O-O-O",
          why: "Gets the king safe and brings the rook to the d-file, adding to the pressure on d4.",
          mistakes: {
            Bxf3: "Too early: after Bxf3 White's bishop attacks the queen, and ...Qxd4 fails to Bxc6+, winning the queen.",
          },
        },
        { move: "c4", why: "White gains space and attacks the queen." },
        { move: "Qf5", why: "The queen stays active and defends the bishop on g4." },
        { move: "Be3", why: "White defends the d4 pawn." },
        {
          move: "Bxf3",
          why: "Removes the knight, one of the defenders of d4. This starts a short tactic.",
          mistakes: {
            Nxd4: "Right idea, wrong order: Nxd4 attacks the queen and uncovers White's attack on the g4 bishop, so White comes out a piece ahead. Take on f3 first.",
          },
        },
        { move: "Bxf3", why: "White takes back and keeps the pawns intact." },
        {
          move: "Nxd4",
          why: "Takes the pawn. It looks like it loses a knight, but Black has a check that wins the piece back.",
        },
        { move: "Bxd4", why: "White takes the knight." },
        {
          move: "Qe6+",
          why: "The point: White has to deal with the check, so there's no time to move the bishop on d4 out of the d-file.",
          mistakes: {
            Rxd4: "White just takes the rook with Qxd4. Check on e6 first.",
          },
        },
        { move: "Be2", why: "White blocks with the bishop. Blocking with the queen allows ...Qxe2+ and then ...Rxd4." },
        {
          move: "c5",
          why: "Attacks the bishop, which can't move away because the rook would take White's queen. Black wins the piece back.",
          mistakes: {
            Rxd4: "The queen still defends the bishop: Qxd4 wins a rook. Attack the pinned bishop with ...c5 instead.",
          },
        },
      ],
    },
  ],
};
