export const metadata = {
  title: "Thermostat terminal cheat sheet | Aiden's HVAC Studies",
};

const rows = [
  [
    "R / RH / RC",
    "24V power from the transformer. RH is the heating side and RC the cooling side; a jumper joins them on single-transformer systems.",
  ],
  ["C", "Common wire. Completes the 24V circuit."],
  [
    "Y",
    "Cooling call. Starts the outdoor compressor (on a heat pump, it runs the compressor for heating too).",
  ],
  ["G", "Fan. Turns the indoor blower on."],
  ["W", "Heat call on a gas furnace."],
  [
    "O/B",
    "Heat pump reversing valve. Energized in cooling on O-type systems; energized in heating on B-type systems.",
  ],
  ["E / Aux", "Emergency or auxiliary electric resistance heat."],
];

export default function CheatSheet() {
  return (
    <main className="wrap sec sheet">
      <h1 style={{ fontSize: "2.6rem" }}>Thermostat terminal cheat sheet</h1>
      <p className="small">
        From Aiden Joaquin Wang, @aidenhvacstudies. Print this page or save it
        as a PDF.
      </p>
      <table>
        <thead>
          <tr>
            <th>Terminal</th>
            <th>What it does</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([t, d]) => (
            <tr key={t}>
              <th scope="row">{t}</th>
              <td>{d}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="small">
        Always check the equipment&apos;s own wiring diagram. Terminal labels
        vary by manufacturer. HVAC and electrical work can be dangerous: turn
        off power before touching wires.
      </p>
      <p className="noprint">
        <a href="/">Back to the site</a> (Ctrl+P to print or save as PDF)
      </p>
    </main>
  );
}
