/* HW 6 for the Second Law chapter. Reuses problemCard() from chapter.js. */
(function () {
  const R = String.raw;
  const step = (h, eq, text) => ({ h, eq: eq || [], text: text || "" });

  const HW = [
    { num: "6-22", title: "Overall efficiency",
      statement: R`A steam power plant with a power output of 150 MW consumes coal at a rate of 60 tons/h. If the heating value of the coal is 30,000 kJ/kg, determine the overall efficiency of this plant.`,
      given: [R`\dot W_{out}=150\ \text{MW}`, R`\dot m=60\ \text{tons/h}`, R`HV=30{,}000\ \text{kJ/kg}`],
      steps: [
        step("Convert the coal rate to kg/s", [R`\dot m=60\left(\frac{1000}{3600}\right)=16.67\ \text{kg/s}`]),
        step("Heat input", [R`\dot Q_H=\dot m\times HV=16.67\times30{,}000=500{,}000\ \text{kW}=500\ \text{MW}`]),
        step("Efficiency", [R`\eta_{th}=\frac{\dot W_{out}}{\dot Q_H}=\frac{150}{500}\times100`])
      ],
      answer: [R`\eta_{th}=30\%`] },

    { num: "6-41", title: "Refrigerator power input",
      statement: R`A food freezer is to produce a 5-kW cooling effect, and its COP is 1.3. How many kW of power will this refrigerator require for operation?`,
      given: [R`\dot Q_L=5\ \text{kW}`, R`COP_R=1.3`],
      steps: [
        step("COP of a refrigerator", [R`COP_R=\frac{\dot Q_L}{\dot W_{in}}`], "Rearrange for the power input."),
        step("Power input", [R`\dot W_{in}=\frac{\dot Q_L}{COP_R}=\frac{5}{1.3}`])
      ],
      answer: [R`\dot W_{in}=3.85\ \text{kW}`] },

    { num: "6-45", title: "Heat pump COP",
      statement: R`Determine the COP of a heat pump that supplies energy to a house at a rate of 8000 kJ/h for each kW of electric power it draws. Also, determine the rate of energy absorption from the outdoor air.`,
      given: [R`\dot Q_H=8000\ \text{kJ/h}`, R`\dot W_{in}=1\ \text{kW}`],
      steps: [
        step("Convert the heat supplied to kW", [R`\dot Q_H=8000\left(\frac{1}{3600}\right)=2.22\ \text{kW}`]),
        step("COP of the heat pump", [R`COP_{HP}=\frac{\dot Q_H}{\dot W_{in}}=\frac{2.22}{1}=2.22`]),
        step("Heat absorbed from outdoor air", [R`\dot Q_L=\dot Q_H-\dot W_{in}=2.22-1=1.22\ \text{kW}`, R`\dot Q_L=1.22\times3600=4392\ \text{kJ/h}\approx4400\ \text{kJ/h}`], "Energy balance on the heat pump.")
      ],
      answer: [R`COP_{HP}=2.22`, R`\dot Q_L=4400\ \text{kJ/h}`] },

    { num: "6-49", title: "Cooling watermelons",
      statement: R`A household refrigerator that has a power input of 450 W and a COP of 1.5 is to cool 5 large watermelons, 10 kg each, to 8°C. If the watermelons are initially at 28°C, determine how long it will take for the refrigerator to cool them. The watermelons can be treated as water whose specific heat is 4.2 kJ/kg·°C. Is your answer realistic or optimistic? Explain.`,
      given: [R`\dot W_{in}=450\ \text{W}`, R`COP_R=1.5`, R`m=5\times10=50\ \text{kg}`, R`T_1=28^\circ\text{C}`, R`T_2=8^\circ\text{C}`, R`c=4.2\ \text{kJ/kg·}^\circ\text{C}`],
      steps: [
        step("Cooling rate of the refrigerator", [R`\dot Q_L=COP_R\,\dot W_{in}=1.5\times450=675\ \text{W}=0.675\ \text{kJ/s}`]),
        step("Heat that must be removed from the watermelons", [R`Q_L=mc(T_1-T_2)=50\times4.2\times(28-8)=4200\ \text{kJ}`]),
        step("Time required", [R`t=\frac{mc(T_1-T_2)}{\dot Q_L}=\frac{4200}{0.675}=6222.2\ \text{s}`, R`t=\frac{6222.2}{60}=103.7\ \text{min}`]),
        step("Realistic or optimistic?", [], "<b>Optimistic.</b> Actual cooling takes longer because of heat leakage through the refrigerator walls, cooling of other items inside, and slow heat transfer through the thick watermelons.")
      ],
      answer: [R`t\approx104\ \text{min}`], note: "The answer is optimistic: real cooling takes longer than this ideal estimate." },

    { num: "6-77", title: "Maximum thermal efficiency",
      statement: R`You are an engineer in an electric-generation station. You know that the flames in the boiler reach a temperature of 1200 K and that cooling water at 300 K is available from a nearby river. What is the maximum efficiency your plant will ever achieve?`,
      given: [R`T_H=1200\ \text{K}`, R`T_L=300\ \text{K}`],
      steps: [
        step("Carnot efficiency", [R`\eta_{th,max}=1-\frac{T_L}{T_H}=1-\frac{300}{1200}=1-0.25=0.75`], "The maximum possible efficiency is that of a reversible (Carnot) engine between the same temperatures.")
      ],
      answer: [R`\eta_{th,max}=75\%`] },

    { num: "6-101", title: "Carnot heat pump",
      statement: R`A heat pump operates on a Carnot heat pump cycle with a COP of 12.5. It keeps a space at 24°C by consuming 2.15 kW of power. Determine the temperature of the reservoir from which the heat is absorbed and the heating load provided by the heat pump.`,
      given: [R`COP_{HP}=12.5`, R`T_H=24^\circ\text{C}`, R`\dot W_{in}=2.15\ \text{kW}`],
      steps: [
        step("Convert to kelvin", [R`T_H=24+273=297\ \text{K}`]),
        step("Cold reservoir temperature", [R`COP_{HP}=\frac{T_H}{T_H-T_L}\ \Rightarrow\ T_L=T_H\left(1-\frac{1}{COP_{HP}}\right)`, R`T_L=297\left(1-\frac{1}{12.5}\right)=273.24\ \text{K}\approx273\ \text{K}`]),
        step("Heating load", [R`\dot Q_H=COP_{HP}\,\dot W_{in}=12.5\times2.15=26.875\ \text{kW}\approx26.9\ \text{kW}`])
      ],
      answer: [R`T_L=273\ \text{K}`, R`\dot Q_H=26.9\ \text{kW}`] }
  ];

  const box = document.getElementById("hw-list");
  if (!box) return;
  HW.forEach(p => {
    const card = problemCard(p, 0);
    card.querySelector("h4").textContent = "Problem " + p.num + ": " + p.title;
    box.appendChild(card);
  });
  typeset(box);

  /* chapter.js only recognises its own four tabs for #hash links */
  if (location.hash === "#hw") showTab("hw");
})();