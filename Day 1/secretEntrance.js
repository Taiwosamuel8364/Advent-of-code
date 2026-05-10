const rotations = [
  "L68",
  "L30",
  "R48",
  "L5",
  "R60",
  "L55",
  "L1",
  "L99",
  "R14",
  "L82",
  "R12",
  "L45",
  "R77",
  "L33",
  "R21",
  "L8",
  "R90",
  "R5",
  "L19",
  "R62",
  "L14",
  "R38",
  "L55",
  "R2",
  "L88",
  "R17",
  "L41",
  "L10",
  "R29",
  "L66",
  "R50",
  "L50",
  "R11",
  "L92",
  "R4",
  "L25",
  "R83",
  "L7",
  "R31",
  "L59",
  "L3",
  "R44",
  "L22",
  "R81",
  "L15",
  "R69",
  "L94",
  "R36",
  "L12",
  "R55",
  "R27",
  "L49",
  "R63",
  "L5",
  "R8",
  "L72",
  "R19",
  "L84",
  "R40",
  "L37",
  "L2",
  "R91",
  "L28",
  "R53",
  "L61",
  "R14",
  "L77",
  "R22",
  "L9",
  "R48",
  "R33",
  "L64",
  "R12",
  "L51",
  "R85",
  "L26",
  "R7",
  "L43",
  "R60",
  "L18",
  "L99",
  "R5",
  "L11",
  "R24",
  "L73",
  "R39",
  "L20",
  "R82",
  "L54",
  "R2",
  "R16",
  "L31",
  "R47",
  "L9",
  "R68",
  "L35",
  "R90",
  "L23",
  "R11",
  "L7",
];

var initialDail = 50;
var count = 0;

function secretEntrancePassword(rots) {
  for (i = 0; i < rots.length; i++) {
    const rotAngle = rots[i].split("")[0];
    const newDail = rots[i].slice(1);

    if (rotAngle == "R") {
      var value = (initialDail + (newDail % 100)) % 100;
      initialDail = value;
      if (value === 0) {
        count++;
      }
    } else if (rotAngle == "L") {
      var value = (initialDail - newDail + 100) % 100;
      initialDail = value;
      if (value === 0) {
        count++;
      }
    }
  }

  console.log(count);
}

// console.log((52 + 48) % 100);
secretEntrancePassword(rotations);
