// Italian Game: you play White.
//
// Format (see plan.md, "Opening file format"):
//   move:     the move in standard notation (SAN), e.g. "e4", "Nf3", "O-O", "exd5"
//   why:      the idea behind the move (shown when you get it wrong)
//   mistakes: optional explanations for specific wrong moves you might play
//
// Variations are written out in full from move 1. Moves they share are merged
// automatically, so there's no need to write the moves as a tree. A shared move
// only needs its `why` (and `mistakes`) written in one of the variations.

export default {
  id: 'italian-game',
  name: 'Italian Game',
  side: 'white',
  description:
    "White develops quickly and points the bishop at f7, the weakest square in Black's position.",
  variations: [
    {
      name: 'Giuoco Piano (Pianissimo)',
      moves: [
        {
          move: 'e4',
          why: 'Takes space in the center and opens lines for the queen and the light-squared bishop.',
        },
        {
          move: 'e5',
          why: 'Black claims an equal share of the center and opens lines for their own queen and bishop.',
        },
        {
          move: 'Nf3',
          why: 'Develops a piece toward the center and attacks the e5 pawn straight away, so Black has to respond.',
          mistakes: {
            Qh5:
              'Bringing the queen out this early (hoping for a quick checkmate on f7) is a beginner\'s trick. Black simply defends with ...Nc6 and ...g6, then gains time by attacking the queen with ...Nf6 while developing.',
          },
        },
        {
          move: 'Nc6',
          why: 'Defends e5 while developing a piece. Black copies White: develop, and fight for the center.',
        },
        {
          move: 'Bc4',
          why: 'Develops the bishop to its most active square, aimed at f7, the weak point next to Black\'s king that only the king defends.',
          mistakes: {
            Bb5:
              'Bb5 is the Ruy Lopez, an excellent opening too, but this is Italian Game practice. The Italian bishop goes to c4 to aim straight at f7.',
          },
        },
        {
          move: 'Bc5',
          why: 'Black mirrors White: the bishop goes to an active square, aimed at f2, the weak point in White\'s camp.',
        },
        {
          move: 'c3',
          why: 'Prepares d4 to build a big pawn center, and gives the queen a path to b3 to add pressure to f7.',
        },
        {
          move: 'Nf6',
          why: 'Develops toward the center, attacks e4 and gets ready to castle.',
        },
        {
          move: 'd3',
          why: 'Calmly defends e4 and opens a line for the dark-squared bishop. White keeps d4 in reserve for later, when it\'s better prepared. This slow plan is called the Giuoco Pianissimo ("very quiet game").',
        },
        {
          move: 'd6',
          why: 'Black does the same: defends e5 and opens the line for the light-squared bishop.',
        },
        {
          move: 'O-O',
          why: 'Gets the king to safety and brings the rook toward the center.',
        },
        {
          move: 'O-O',
          why: 'Black also castles to safety.',
        },
        {
          move: 'Re1',
          why: 'Puts the rook behind the e4 pawn to support it, and makes room for a knight trip from b1 to d2, f1 and g3, which needs the f1 square to be empty.',
        },
        {
          move: 'a6',
          why: 'Makes room for the bishop to retreat to a7. There it stays on its strong diagonal aimed at f2, safe from being chased by White\'s pawns (b4 or d4).',
        },
        {
          move: 'Bb3',
          why: 'Moves the bishop before Black can chase it with ...b5 or trade it with ...Na5. On b3 it still aims at f7.',
        },
        {
          move: 'Ba7',
          why: 'Tucks the bishop away on a7, where White\'s pawn push d4 won\'t hit it, while it keeps aiming at f2.',
        },
        {
          move: 'h3',
          why: 'Stops ...Bg4, which would pin the knight on f3 to the queen, and stops ...Ng4 from attacking f2.',
          mistakes: {
            Bg5:
              'Bg5 pins the knight, but Black kicks it with ...h6 and the bishop has to either trade itself for the knight or retreat. White first makes the position safe with h3.',
          },
        },
        {
          move: 'h6',
          why: 'Black does the same: stops Bg5 pinning the knight, and stops Ng5 from attacking f7.',
        },
        {
          move: 'Nbd2',
          why: 'Starts the typical Italian knight trip: d2, then f1, then g3. From g3 the knight defends e4 and helps attack on the kingside (it can jump to f5).',
        },
      ],
    },
    {
      name: 'Two Knights Defense',
      moves: [
        // The first moves are the same as above, so their explanations aren't repeated.
        { move: 'e4' },
        { move: 'e5' },
        { move: 'Nf3' },
        { move: 'Nc6' },
        { move: 'Bc4' },
        {
          move: 'Nf6',
          why: 'Black develops the other knight and counterattacks e4 instead of copying White. This is sharper than ...Bc5.',
        },
        {
          move: 'Ng5',
          why: 'Attacks f7 a second time, together with the bishop. Black has no comfortable way to defend it, so the usual answer is to block the bishop\'s line.',
          mistakes: {
            Nc3:
              'Nc3 is solid and perfectly playable (it leads to a calm position with all four knights developed), but the book move Ng5 is the direct test: it attacks f7 twice and forces Black to act.',
          },
        },
        {
          move: 'd5',
          why: 'Blocks the bishop\'s line to f7 by putting a pawn in the way. Black is willing to give up this pawn for fast development.',
        },
        {
          move: 'exd5',
          why: 'Wins a pawn. Black has to be careful taking back, because ...Nxd5 would open the bishop\'s line to f7 again.',
        },
        {
          move: 'Na5',
          why: 'The main line. Black attacks the bishop on c4 instead of taking back on d5, because ...Nxd5 would allow dangerous attacks on f7.',
        },
        {
          move: 'Bb5+',
          why: 'Moves the bishop out of attack with check, which gains time before Black can kick it.',
        },
        {
          move: 'c6',
          why: 'Blocks the check and attacks the d5 pawn and the bishop at the same time.',
        },
        {
          move: 'dxc6',
          why: 'Takes on c6 instead of retreating, so White keeps the extra pawn.',
        },
        {
          move: 'bxc6',
          why: 'Recaptures and now attacks the bishop on b5. Black is a pawn down but will develop quickly and gain time chasing White\'s pieces.',
        },
        {
          move: 'Be2',
          why: 'The classical retreat. On e2 the bishop is safe, guards the kingside, and keeps White solid while holding the extra pawn.',
        },
        {
          move: 'h6',
          why: 'Kicks the knight on g5, gaining time.',
        },
        {
          move: 'Nf3',
          why: 'Retreats the knight to its natural square, where it helps defend the king.',
        },
        {
          move: 'e4',
          why: 'Kicks the knight again with a pawn, gaining more space and time. This activity is what Black gets in return for the pawn.',
        },
        {
          move: 'Ne5',
          why: 'Jumps to a strong central square. Black has no d-pawn left to chase it away, and from e5 the knight blocks Black\'s play in the center and eyes c6 and f7.',
        },
      ],
    },
  ],
};
