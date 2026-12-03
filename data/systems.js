// Terminal info follows Aiden's own channel description (R, C, G, Y, W, O/B).
export const systems = {
  furnace: {
    label: "Furnace + A/C",
    topName: "Thermostat",
    bottomName: "Furnace control board",
    bottom: ["G", "C", "W", "Y", "R"],
    modes: [
      {
        id: "cool",
        label: "Cooling",
        on: ["R", "Y", "G", "C"],
        status:
          "Cooling: R connects to Y and G. The outdoor condenser starts and the indoor blower runs.",
      },
      {
        id: "heat",
        label: "Heating",
        on: ["R", "W", "C"],
        status:
          "Heating: R connects to W. The furnace fires up, then the blower moves the warm air.",
      },
      {
        id: "fan",
        label: "Fan only",
        on: ["R", "G", "C"],
        status:
          "Fan only: R connects to G, so just the blower runs with no heating or cooling.",
      },
      {
        id: "idle",
        label: "Idle",
        on: [],
        status:
          "Idle: the 24V circuit is waiting. No terminal is calling for anything.",
      },
    ],
    terminals: [
      {
        id: "R",
        to: "R",
        color: "#ff5a4d",
        name: "R: 24V power",
        text: "The 24V supply from the transformer. It powers the thermostat's control circuit.",
      },
      {
        id: "Y",
        to: "Y",
        color: "#ffd23f",
        name: "Y: cooling",
        text: "Calls for cooling. The signal also continues to the outdoor condenser's Y terminal.",
      },
      {
        id: "G",
        to: "G",
        color: "#3ddc84",
        name: "G: fan",
        text: "Turns the indoor blower fan on.",
      },
      {
        id: "W",
        to: "W",
        color: "#cfd8e3",
        name: "W: heating",
        text: "Calls for heat from the gas furnace.",
      },
      {
        id: "C",
        to: "C",
        color: "#4aa8ff",
        name: "C: common",
        text: "The common wire. It completes the 24V circuit and also runs to the outdoor condenser.",
      },
    ],
  },
  heatpump: {
    label: "Heat pump",
    topName: "Heat pump thermostat",
    bottomName: "Indoor air handler",
    bottom: ["C", "O/B", "G", "R", "Aux", "Y"],
    modes: [
      {
        id: "cool",
        label: "Cooling",
        on: ["R", "Y", "G", "O/B", "C"],
        status:
          "Cooling: Y starts the outdoor unit and O/B sets the reversing valve to cooling (on O-type systems).",
      },
      {
        id: "heat",
        label: "Heating",
        on: ["R", "Y", "G", "C"],
        status:
          "Heating: Y runs the heat pump and the reversing valve stays in heating position.",
      },
      {
        id: "aux",
        label: "Aux heat",
        on: ["R", "Y", "G", "Aux", "C"],
        status:
          "Aux heat: the electric resistance heat joins in when the heat pump alone can't keep up.",
      },
      {
        id: "idle",
        label: "Idle",
        on: [],
        status:
          "Idle: the 24V circuit is waiting. No terminal is calling for anything.",
      },
    ],
    terminals: [
      {
        id: "R",
        to: "R",
        color: "#ff5a4d",
        name: "R: 24V power",
        text: "The 24V supply that powers the control circuit.",
      },
      {
        id: "Y",
        to: "Y",
        color: "#ffd23f",
        name: "Y: compressor",
        text: "Calls for the outdoor heat pump to run.",
      },
      {
        id: "G",
        to: "G",
        color: "#3ddc84",
        name: "G: fan",
        text: "Turns the indoor blower fan on.",
      },
      {
        id: "O/B",
        to: "O/B",
        color: "#ff9a3c",
        name: "O/B: reversing valve",
        text: "Controls the reversing valve, which switches refrigerant flow between heating and cooling so the indoor and outdoor coils swap roles.",
      },
      {
        id: "Aux",
        to: "Aux",
        color: "#cfd8e3",
        name: "Aux/E: electric heat",
        text: "Brings on the auxiliary electric resistance heat in the air handler.",
      },
      {
        id: "C",
        to: "C",
        color: "#4aa8ff",
        name: "C: common",
        text: "The common wire that completes the 24V circuit.",
      },
    ],
  },
};
