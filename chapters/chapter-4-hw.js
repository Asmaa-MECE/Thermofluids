/* HW 4 for Energy Analysis of Closed Systems. Reuses problemCard() from chapter.js. */
(function () {
  const R = String.raw;
  const step = (h, eq, text) => ({ h, eq: eq || [], text: text || "" });
  const IMG = "img/ch4/";

  const HW = [
    { num: "4-9", title: "Boundary work of steam",
      statement: R`5 kg of saturated water vapour at 150 kPa is heated at constant pressure to 200°C. Calculate the work done by the steam.`,
      given: [R`m=5\ \text{kg}`, R`P=150\ \text{kPa}`, R`x_1=1`, R`T_2=200^\circ\text{C}`],
      steps: [
        step("State 1: saturated vapour", [R`v_1=v_g=1.1594\ \text{m}^3\text{/kg}`]),
        step("State 2: superheated vapour", [R`v_2=1.4444\ \text{m}^3\text{/kg}`]),
        step("Constant-pressure work", [R`W_b=mP(v_2-v_1)=5(150)(1.4444-1.1594)=214\ \text{kJ}`])
      ],
      answer: [R`W_{b,out}=214\ \text{kJ}`] },

    { num: "4-17", title: "Polytropic compression of nitrogen", image: IMG + "hw4-17.jpg",
      statement: R`5 kg of nitrogen at 100 kPa and 250 K is compressed slowly with $PV^{1.4}$ constant until it reaches 450 K. Calculate the work input.`,
      given: [R`m=5\ \text{kg}`, R`R=0.2968\ \text{kJ/kg·K}`, R`T_1=250\ \text{K}`, R`T_2=450\ \text{K}`, R`n=1.4`],
      steps: [
        step("Polytropic work with the ideal-gas law", [R`W_b=\frac{P_2V_2-P_1V_1}{1-n}=\frac{mR(T_2-T_1)}{1-n}`]),
        step("Substitute", [R`W_b=\frac{5(0.2968)(450-250)}{1-1.4}=-742\ \text{kJ}`], "Negative: work is done on the gas.")
      ],
      answer: [R`W_{in}=742\ \text{kJ}`] },

    { num: "4-38", title: "Paddle wheel and resistor", image: IMG + "hw4-38.jpg",
      statement: R`An insulated piston–cylinder holds 5 L of saturated liquid water at a constant 175 kPa. A paddle wheel does 400 kJ of work while a current of 8 A flows for 45 min through a resistor. Half of the liquid evaporates. Find the source voltage.`,
      given: [R`V_1=5\ \text{L}`, R`P=175\ \text{kPa}`, R`W_{pw}=400\ \text{kJ}`, R`I=8\ \text{A}`, R`\Delta t=2700\ \text{s}`, R`x_2=0.5`],
      steps: [
        step("State 1 and mass", [R`v_1=v_f=0.001057,\ h_1=h_f=487.01`, R`m=\frac{0.005}{0.001057}=4.730\ \text{kg}`]),
        step("State 2", [R`h_2=h_f+x_2h_{fg}=487.01+0.5(2213.1)=1593.56\ \text{kJ/kg}`]),
        step("Energy balance", [R`W_e+W_{pw}=m(h_2-h_1)`, R`W_e=4.730(1593.56-487.01)-400=4834\ \text{kJ}`], "Q = 0, and constant pressure puts the boundary work inside ΔH."),
        step("Voltage", [R`V=\frac{W_e}{I\,\Delta t}=\frac{4834\times10^3}{8(2700)}=224\ \text{V}`])
      ],
      answer: [R`V=224\ \text{V}`] },

    { num: "4-40", title: "Spring-loaded steam cylinder", image: IMG + "hw4-40.jpg",
      statement: R`Steam at 75 kPa and 8% quality is in a spring-loaded piston–cylinder with a volume of 2 m³. It is heated until the volume is 5 m³ and the pressure is 225 kPa. Find the heat transferred and the work produced.`,
      given: [R`P_1=75\ \text{kPa}`, R`x_1=0.08`, R`V_1=2\ \text{m}^3`, R`P_2=225\ \text{kPa}`, R`V_2=5\ \text{m}^3`],
      steps: [
        step("Work (linear spring)", [R`W_{out}=\frac{P_1+P_2}{2}(V_2-V_1)=150(3)=450\ \text{kJ}`]),
        step("State 1", [R`v_1=0.001037+0.08(2.2172-0.001037)=0.17833\ \text{m}^3\text{/kg}`, R`u_1=384.36+0.08(2111.8)=553.30\ \text{kJ/kg}`, R`m=\frac{2}{0.17833}=11.215\ \text{kg}`]),
        step("State 2: saturated mixture at 225 kPa", [R`v_2=\frac{5}{11.215}=0.4458\ \text{m}^3\text{/kg}`, R`v_f=0.001064,\ v_g=0.7933\ \text{m}^3\text{/kg}`, R`x_2=\frac{0.4458-0.001064}{0.7933-0.001064}=0.5614`, R`u_2=520.47+0.5614(2012.7)=1650.4\ \text{kJ/kg}`]),
        step("Heat transfer", [R`Q_{in}=W_{out}+m(u_2-u_1)`, R`Q_{in}=450+11.215(1650.4-553.30)=12{,}754\ \text{kJ}`])
      ],
      answer: [R`W_{out}=450\ \text{kJ}`, R`Q_{in}\approx12{,}754\ \text{kJ}`],
      note: "Check your handwritten copy: it uses v_g = 0.8022 at 225 kPa. The steam-table value is 0.7933 m³/kg, which changes Q from 12,612 to about 12,754 kJ." },

    { num: "4-55", title: "Δu of hydrogen, three ways",
      statement: R`Find $\Delta u$ of hydrogen in kJ/kg as it is heated from 200 K to 800 K using (a) the specific-heat polynomial, (b) $c_v$ at the average temperature and (c) $c_v$ at room temperature.`,
      given: [R`T_1=200\ \text{K}`, R`T_2=800\ \text{K}`, R`M=2.016`, R`a=29.11`, R`b=-0.1916\times10^{-2}`, R`c=0.4003\times10^{-5}`, R`d=-0.8704\times10^{-9}`],
      steps: [
        step("(a) Integrate", [R`\Delta\bar u=\int_{T_1}^{T_2}(\bar c_p-R_u)\,dT`, R`\Delta\bar u=(a-R_u)\Delta T+\frac b2(T_2^2-T_1^2)+\frac c3(T_2^3-T_1^3)+\frac d4(T_2^4-T_1^4)`, R`\Delta\bar u=12{,}487\ \text{kJ/kmol}`, R`\Delta u=\frac{12{,}487}{2.016}=6194\ \text{kJ/kg}`]),
        step("(b) Average temperature, 500 K", [R`c_{v,avg}=10.389\ \text{kJ/kg·K}`, R`\Delta u=10.389(600)=6233\ \text{kJ/kg}`]),
        step("(c) Room temperature, 300 K", [R`c_v=10.183\ \text{kJ/kg·K}`, R`\Delta u=10.183(600)=6110\ \text{kJ/kg}`])
      ],
      answer: [R`(a)\ 6194\ \text{kJ/kg}`, R`(b)\ 6233\ \text{kJ/kg}`, R`(c)\ 6110\ \text{kJ/kg}`] },

    { num: "4-72", title: "Resistance heating of air", image: IMG + "hw4-72.jpg",
      statement: R`15 kg of air in a piston–cylinder is heated from 25°C to 95°C by a resistance heater at a constant 300 kPa. A heat loss of 60 kJ occurs. Find the electric energy supplied in kWh.`,
      given: [R`m=15\ \text{kg}`, R`T_1=298\ \text{K}`, R`T_2=368\ \text{K}`, R`Q_{out}=60\ \text{kJ}`],
      steps: [
        step("Energy balance", [R`W_{e,in}-Q_{out}-W_{b,out}=\Delta U`, R`W_{e,in}=m(h_2-h_1)+Q_{out}`], "ΔU + W_b = ΔH at constant pressure."),
        step("Air table", [R`h_1=298.18,\ h_2=368.65\ \text{kJ/kg}`]),
        step("Electric energy", [R`W_{e,in}=15(368.65-298.18)+60=1117\ \text{kJ}`, R`W_{e,in}=\frac{1117}{3600}=0.310\ \text{kWh}`])
      ],
      answer: [R`W_{e,in}=0.310\ \text{kWh}`] },

    { num: "4-74", title: "Polytropic compression: work and heat",
      statement: R`2.2 kg of nitrogen at 100 kPa and 25°C is compressed slowly with $PV^{1.3}$ constant until the volume is halved. Find the work done and the heat transfer.`,
      given: [R`m=2.2\ \text{kg}`, R`P_1=100\ \text{kPa}`, R`T_1=298\ \text{K}`, R`n=1.3`, R`V_2=V_1/2`, R`R=0.2968`, R`c_v=0.743`],
      steps: [
        step("Final pressure and temperature", [R`P_2=P_1\left(\frac{V_1}{V_2}\right)^{1.3}=100(2)^{1.3}=246.2\ \text{kPa}`, R`T_2=T_1\left(\frac{V_1}{V_2}\right)^{0.3}=298(2)^{0.3}=366.9\ \text{K}`]),
        step("Work input", [R`W_{b,in}=-\frac{mR(T_2-T_1)}{1-n}=-\frac{2.2(0.2968)(366.9-298)}{1-1.3}=149.9\ \text{kJ}`]),
        step("Heat transfer", [R`W_{b,in}-Q_{out}=mc_v(T_2-T_1)`, R`Q_{out}=149.9-2.2(0.743)(366.9-298)=37.3\ \text{kJ}`])
      ],
      answer: [R`W_{b,in}=149.9\ \text{kJ}`, R`Q_{out}=37.3\ \text{kJ}`],
      note: "Check your handwritten copy: P₂ is written as 262.2 kPa, but 100 × 2^1.3 = 246.2 kPa. Your T₂ and work are still correct." }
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
  if (location.hash === "#summary") showTab("summary");
})();