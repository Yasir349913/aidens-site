// Answer keys: c = index of correct option. Thermostat questions follow Aiden's Instagram quiz;
// the rest come from his "HVAC Knowledge Quiz" post. Ask Aiden to confirm the keys.
export const questions = [
  {
    q: "What does the R terminal represent?",
    a: [
      "24V power supply",
      "24V common",
      "Compressor control",
      "Indoor fan control",
    ],
    c: 0,
    why: "R is the 24V supply from the transformer.",
  },
  {
    q: "What does the C terminal represent?",
    a: [
      "Cooling control",
      "24V common",
      "Heating control",
      "Reversing valve control",
    ],
    c: 1,
    why: "C is the common wire. It completes the 24V circuit.",
  },
  {
    q: "What does the Y terminal typically control?",
    a: [
      "Indoor blower motor",
      "Gas furnace ignitor",
      "Outdoor AC compressor",
      "Auxiliary heat",
    ],
    c: 2,
    why: "Y calls for cooling, so the outdoor compressor runs.",
  },
  {
    q: "What does the G terminal control?",
    a: [
      "Outdoor condenser fan",
      "Gas valve",
      "Compressor",
      "Indoor blower fan",
    ],
    c: 3,
    why: "G is the fan terminal for the indoor blower.",
  },
  {
    q: "What does the W terminal typically activate?",
    a: [
      "Cooling operation",
      "Furnace heating operation",
      "Reversing valve",
      "Indoor fan operation",
    ],
    c: 1,
    why: "W calls for heat from the furnace.",
  },
  {
    q: "What does the compressor do?",
    a: [
      "Filters air",
      "Compresses refrigerant",
      "Controls humidity",
      "Distributes air",
    ],
    c: 1,
    why: "It squeezes refrigerant gas, raising its pressure and temperature.",
  },
  {
    q: "What does the contactor do?",
    a: [
      "Measures pressure",
      "Filters refrigerant",
      "Switches electrical power",
      "Controls airflow",
    ],
    c: 2,
    why: "A low-voltage signal closes the contactor, which switches high-voltage power to the outdoor unit.",
  },
  {
    q: "What does the capacitor do?",
    a: [
      "Helps motors start and run",
      "Filters refrigerant",
      "Measures temperature",
      "Controls pressure",
    ],
    c: 0,
    why: "It gives motors the electrical boost they need to start and keep running.",
  },
  {
    q: "What does the condenser coil do?",
    a: [
      "Absorbs indoor heat",
      "Stores electricity",
      "Controls the thermostat",
      "Releases heat outdoors",
    ],
    c: 3,
    why: "In cooling mode, the condenser rejects the heat collected inside.",
  },
  {
    q: "What does the condenser fan motor do?",
    a: [
      "Circulates refrigerant",
      "Moves air across the coil",
      "Controls the blower",
      "Measures voltage",
    ],
    c: 1,
    why: "Air moving across the coil carries the heat away.",
  },
];
