/* HW 5 for the Mass and Energy Analysis of Control Volumes chapter. Reuses problemCard() from chapter.js. */
(function () {
  const R = String.raw;
  const step = (h, eq, text) => ({ h, eq: eq || [], text: text || "" });

  const HW = [
    { num: "5-6", title: "Steady-flow mass and volume flow rates",
      statement: R`Air enters a 16-cm-diameter pipe steadily at 200 kPa and 20°C with a velocity of 5 m/s. Air is heated as it flows, and it leaves the pipe at 180 kPa and 40°C. Determine (a) the volume flow rate of air at the inlet, (b) the mass flow rate of air, and (c) the velocity and volume flow rate at the exit.`,
      given: [R`D=0.16\ \text{m}`, R`P_1=200\ \text{kPa}`, R`T_1=20^\circ\text{C}=293\ \text{K}`, R`V_1=5\ \text{m/s}`, R`P_2=180\ \text{kPa}`, R`T_2=40^\circ\text{C}=313\ \text{K}`, R`R=0.287\ \text{kPa·m}^3/\text{kg·K}`],
      steps: [
        step("Cross-sectional area", [R`A=\frac{\pi D^2}{4}=\frac{\pi(0.16)^2}{4}=0.0201\ \text{m}^2`]),
        step("Inlet volume flow rate (a)", [R`\dot V_1=AV_1=(0.0201)(5)=0.1005\ \text{m}^3/\text{s}`]),
        step("Mass flow rate (b)", [R`v_1=\frac{RT_1}{P_1}=\frac{(0.287)(293)}{200}=0.4205\ \text{m}^3/\text{kg}`, R`\dot m=\frac{AV_1}{v_1}=\frac{(0.0201)(5)}{0.4205}=0.239\ \text{kg/s}`], "Ideal-gas relation for air."),
        step("Exit specific volume (c)", [R`v_2=\frac{RT_2}{P_2}=\frac{(0.287)(313)}{180}=0.4991\ \text{m}^3/\text{kg}`]),
        step("Exit velocity and volume flow rate (c)", [R`V_2=\frac{\dot m\,v_2}{A}=\frac{(0.239)(0.4991)}{0.0201}=5.93\ \text{m/s}`, R`\dot V_2=AV_2=(0.0201)(5.93)=0.119\ \text{m}^3/\text{s}`], "Same area at inlet and exit, so mass conservation gives $\\dot m=AV_2/v_2$.")
      ],
      answer: [R`\dot V_1=0.10\ \text{m}^3/\text{s}`, R`\dot m=0.239\ \text{kg/s}`, R`V_2=5.93\ \text{m/s},\ \ \dot V_2=0.119\ \text{m}^3/\text{s}`],
      note: "The source sheet rounded the area to 0.02 m², which gave 0.238 kg/s and 5.95 m/s. Keeping the full area gives the values above." },

    { num: "5-36", title: "Adiabatic nozzle",
      statement: R`Refrigerant-134a at 700 kPa and 120°C enters an adiabatic nozzle steadily with a velocity of 20 m/s and leaves at 400 kPa and 30°C. Determine (a) the exit velocity and (b) the ratio of the inlet to exit area, $A_1/A_2$.`,
      given: [R`P_1=700\ \text{kPa}`, R`T_1=120^\circ\text{C}`, R`V_1=20\ \text{m/s}`, R`P_2=400\ \text{kPa}`, R`T_2=30^\circ\text{C}`, R`\dot Q=0,\ \dot W=0,\ \Delta pe\approx0`],
      steps: [
        step("Properties (R-134a tables)", [R`v_1=0.043358\ \text{m}^3/\text{kg},\quad h_1=358.92\ \text{kJ/kg}`, R`v_2=0.059292\ \text{m}^3/\text{kg},\quad h_2=275.99\ \text{kJ/kg}`]),
        step("Energy balance", [R`h_1+\frac{V_1^2}{2}=h_2+\frac{V_2^2}{2}`], "Adiabatic, no shaft work, negligible potential energy."),
        step("Exit velocity (a)", [R`V_2=\sqrt{2(h_1-h_2)(1000)+V_1^2}`, R`V_2=\sqrt{2(358.92-275.99)(1000)+20^2}=\sqrt{166\,260}=407.7\ \text{m/s}`], "The factor 1000 converts kJ/kg to m²/s²."),
        step("Mass balance (b)", [R`\dot m=\frac{A_1V_1}{v_1}=\frac{A_2V_2}{v_2}`, R`\frac{A_1}{A_2}=\frac{V_2}{V_1}\cdot\frac{v_1}{v_2}=\frac{407.7}{20}\cdot\frac{0.043358}{0.059292}=14.9`])
      ],
      answer: [R`V_2=407.7\ \text{m/s}`, R`\frac{A_1}{A_2}=14.9`],
      note: "The source sheet lists 409.75 m/s and 14.99, but its own numbers give 407.7 m/s and 14.9 (the square root of 166 260 is 407.7)." },

    { num: "5-38", title: "Diffuser: exit velocity and pressure",
      statement: R`Air at 80 kPa, 27°C, and 220 m/s enters a diffuser at a rate of 2.5 kg/s and leaves at 42°C. The exit area of the diffuser is 400 cm². The air is estimated to lose heat at a rate of 18 kJ/s during this process. Determine (a) the exit velocity and (b) the exit pressure of the air.`,
      given: [R`P_1=80\ \text{kPa}`, R`T_1=27^\circ\text{C}=300\ \text{K}`, R`V_1=220\ \text{m/s}`, R`\dot m=2.5\ \text{kg/s}`, R`T_2=42^\circ\text{C}=315\ \text{K}`, R`A_2=400\ \text{cm}^2=0.04\ \text{m}^2`, R`\dot Q=-18\ \text{kW}`, R`R=0.287\ \text{kJ/kg·K}`],
      steps: [
        step("Properties (air table)", [R`h_1=300.19\ \text{kJ/kg}\ (300\ \text{K}),\quad h_2=315.27\ \text{kJ/kg}\ (315\ \text{K})`]),
        step("Energy balance", [R`\dot Q=\dot m\left[h_2-h_1+\frac{V_2^2-V_1^2}{2}\right]`], "No shaft work, negligible potential energy. Heat is lost, so $\\dot Q$ is negative."),
        step("Exit velocity (a)", [R`\frac{V_2^2-V_1^2}{2}=h_1-h_2+\frac{\dot Q}{\dot m}=300.19-315.27+\frac{-18}{2.5}=-22.28\ \text{kJ/kg}`, R`V_2^2=220^2-2(22.28)(1000)=3840`, R`V_2=62.0\ \text{m/s}`], "Multiply by 1000 to convert kJ/kg to m²/s²."),
        step("Exit specific volume (b)", [R`v_2=\frac{A_2V_2}{\dot m}=\frac{(0.04)(61.97)}{2.5}=0.9915\ \text{m}^3/\text{kg}`]),
        step("Exit pressure (b)", [R`P_2=\frac{RT_2}{v_2}=\frac{(0.287)(315)}{0.9915}=91.2\ \text{kPa}`])
      ],
      answer: [R`V_2=62.0\ \text{m/s}`, R`P_2=91.2\ \text{kPa}`],
      note: "The source sheet's part (a) skipped the factor of 1000 and gave 219.9 m/s, then switched to the printed answer. This version works it through consistently. The textbook quotes 91.1 kPa; the small difference is rounding." },

    { num: "5-51", title: "Adiabatic turbine",
      statement: R`Steam enters an adiabatic turbine at 8 MPa and 500°C at a rate of 3 kg/s and leaves at 20 kPa. If the power output of the turbine is 2.5 MW, determine the temperature of the steam at the turbine exit. Neglect kinetic energy changes.`,
      given: [R`P_1=8\ \text{MPa}`, R`T_1=500^\circ\text{C}`, R`\dot m=3\ \text{kg/s}`, R`P_2=20\ \text{kPa}`, R`\dot W_{out}=2.5\ \text{MW}=2500\ \text{kW}`, R`\dot Q=0,\ \Delta ke\approx0`],
      steps: [
        step("Inlet enthalpy (steam tables)", [R`h_1=3399.5\ \text{kJ/kg}`]),
        step("Energy balance", [R`-\dot W_{out}=\dot m(h_2-h_1)`, R`h_2=h_1-\frac{\dot W_{out}}{\dot m}=3399.5-\frac{2500}{3}=2566.2\ \text{kJ/kg}`]),
        step("Exit state", [R`h_f=251.42,\ \ h_g=2608.9\ \text{kJ/kg}\ (20\ \text{kPa})`, R`h_f<h_2<h_g\ \Rightarrow\ \text{saturated mixture}`, R`x_2=\frac{h_2-h_f}{h_{fg}}=\frac{2566.2-251.42}{2357.5}=0.982`], "At 20 kPa the exit enthalpy lies between $h_f$ and $h_g$, so the temperature is the saturation temperature."),
        step("Exit temperature", [R`T_2=T_{sat@20\ \text{kPa}}=60.06^\circ\text{C}`])
      ],
      answer: [R`T_2\approx60.1^\circ\text{C}`] },

    { num: "5-53", title: "Adiabatic compressor",
      statement: R`Carbon dioxide enters an adiabatic compressor at 100 kPa and 300 K at a rate of 0.5 kg/s and leaves at 600 kPa and 450 K. Neglecting kinetic energy changes, determine (a) the volume flow rate of carbon dioxide at the compressor inlet and (b) the power input to the compressor.`,
      given: [R`P_1=100\ \text{kPa}`, R`T_1=300\ \text{K}`, R`\dot m=0.5\ \text{kg/s}`, R`P_2=600\ \text{kPa}`, R`T_2=450\ \text{K}`, R`\dot Q=0,\ \Delta ke\approx0`, R`R_{CO_2}=0.1889\ \text{kJ/kg·K}`, R`M=44.01\ \text{kg/kmol}`],
      steps: [
        step("Inlet specific volume (a)", [R`v_1=\frac{RT_1}{P_1}=\frac{(0.1889)(300)}{100}=0.5667\ \text{m}^3/\text{kg}`]),
        step("Inlet volume flow rate (a)", [R`\dot V_1=\dot m\,v_1=(0.5)(0.5667)=0.283\ \text{m}^3/\text{s}`]),
        step("Enthalpies (CO₂ table, per kmol)", [R`\bar h_1=9431\ \text{kJ/kmol}\ (300\ \text{K}),\quad \bar h_2=15\,483\ \text{kJ/kmol}\ (450\ \text{K})`]),
        step("Energy balance (b)", [R`\dot W_{in}=\dot m(h_2-h_1)=\dot m\,\frac{\bar h_2-\bar h_1}{M}`, R`\dot W_{in}=0.5\,\frac{15\,483-9431}{44.01}=68.8\ \text{kW}`], "Adiabatic, so all the work input goes into the enthalpy rise of the gas.")
      ],
      answer: [R`\dot V_1=0.283\ \text{m}^3/\text{s}`, R`\dot W_{in}=68.8\ \text{kW}`],
      note: "The source sheet's table values (9481 and 15 488 kJ/kmol) give 68.26 kW. The CO₂ table values above give 68.76 kW, which matches the textbook answer of 68.8 kW." },

    { num: "5-63", title: "Throttling valve and steam quality",
      statement: R`A saturated liquid-vapor mixture of water, called wet steam, in a steam line at 1500 kPa is throttled to 50 kPa and 100°C. What is the quality in the steam line?`,
      given: [R`P_1=1500\ \text{kPa}\ (\text{sat. mixture})`, R`P_2=50\ \text{kPa}`, R`T_2=100^\circ\text{C}`],
      steps: [
        step("Throttling process", [R`h_1=h_2`]),
        step("Exit state", [R`T_{sat@50\ \text{kPa}}=81.3^\circ\text{C}<100^\circ\text{C}\ \Rightarrow\ \text{superheated}`, R`h_2=2682.4\ \text{kJ/kg}`], "The exit temperature is above the saturation temperature at 50 kPa, so the tables for superheated steam are used."),
        step("Inlet properties", [R`h_1=2682.4\ \text{kJ/kg}`, R`h_f=844.55\ \text{kJ/kg},\quad h_{fg}=1946.4\ \text{kJ/kg}\ (1500\ \text{kPa})`]),
        step("Quality", [R`x_1=\frac{h_1-h_f}{h_{fg}}=\frac{2682.4-844.55}{1946.4}=0.944`])
      ],
      answer: [R`x_1=0.944\ (94.4\%)`] },

    { num: "5-74", title: "Mixing chamber",
      statement: R`A hot-water stream at 80°C enters a mixing chamber with a mass flow rate of 0.5 kg/s, where it is mixed with a stream of cold water at 20°C. If it is desired that the mixture leave the chamber at 42°C, determine the mass flow rate of the cold-water stream. Assume all the streams are at a pressure of 250 kPa.`,
      given: [R`T_1=80^\circ\text{C}`, R`\dot m_1=0.5\ \text{kg/s}`, R`T_2=20^\circ\text{C}`, R`T_3=42^\circ\text{C}`, R`P=250\ \text{kPa}`, R`\text{Find }\dot m_2`],
      steps: [
        step("Water state", [R`T_{sat@250\ \text{kPa}}=127.4^\circ\text{C}`], "All three streams are below 127.4°C, so they are compressed liquids. Use $h\\approx h_f$ at the same temperature."),
        step("Enthalpies", [R`h_1=335.02,\quad h_2=83.915,\quad h_3\approx175.9\ \text{kJ/kg}`]),
        step("Mass and energy balances", [R`\dot m_1+\dot m_2=\dot m_3`, R`\dot m_1h_1+\dot m_2h_2=\dot m_3h_3`], "Adiabatic, no work, negligible $\\Delta ke$ and $\\Delta pe$."),
        step("Solve for the cold stream", [R`\dot m_2=\dot m_1\frac{h_1-h_3}{h_3-h_2}=0.5\,\frac{335.02-175.9}{175.9-83.915}=0.865\ \text{kg/s}`], "Substitute $\\dot m_3=\\dot m_1+\\dot m_2$ into the energy balance first.")
      ],
      answer: [R`\dot m_2=0.865\ \text{kg/s}`] },

    { num: "5-81", title: "Heat exchanger (condenser)",
      statement: R`Refrigerant-134a at 1 MPa and 90°C is to be cooled to 1 MPa and 30°C in a condenser by air. The air enters at 100 kPa and 27°C with a volume flow rate of 600 m³/min and leaves at 95 kPa and 60°C. Determine the mass flow rate of the refrigerant.`,
      given: [R`P_1=P_2=1\ \text{MPa}`, R`T_1=90^\circ\text{C},\ T_2=30^\circ\text{C}`, R`P_3=100\ \text{kPa}`, R`T_3=27^\circ\text{C}=300\ \text{K}`, R`\dot V_3=600\ \text{m}^3/\text{min}`, R`P_4=95\ \text{kPa},\ T_4=60^\circ\text{C}`, R`R=0.287\ \text{kJ/kg·K}`],
      steps: [
        step("Air mass flow rate", [R`v_3=\frac{RT_3}{P_3}=\frac{(0.287)(300)}{100}=0.861\ \text{m}^3/\text{kg}`, R`\dot m_{air}=\frac{\dot V_3}{v_3}=\frac{600}{0.861}=696.9\ \text{kg/min}`]),
        step("Refrigerant enthalpies (R-134a tables)", [R`h_1=324.66\ \text{kJ/kg}\ (1\ \text{MPa},\ 90^\circ\text{C})`, R`h_2\approx h_{f@30^\circ\text{C}}=93.58\ \text{kJ/kg}`]),
        step("Energy balance, whole heat exchanger", [R`\dot m_Rh_1+\dot m_{air}h_3=\dot m_Rh_2+\dot m_{air}h_4`, R`\dot m_R(h_1-h_2)=\dot m_{air}\,c_p(T_4-T_3)`], "The streams do not mix, so each stream's mass flow is conserved. Air is treated with $c_p=1.005$ kJ/kg·K."),
        step("Refrigerant mass flow rate", [R`\dot m_R=\frac{(696.9)(1.005)(60-27)}{324.66-93.58}=100\ \text{kg/min}`])
      ],
      answer: [R`\dot m_R\approx100\ \text{kg/min}`] },

    { num: "5-115", title: "Filling an evacuated rigid bottle",
      statement: R`Consider a 35-L evacuated rigid bottle that is surrounded by the atmosphere at 100 kPa and 22°C. A valve at the neck of the bottle is now opened and atmospheric air is allowed to flow into the bottle. The air trapped in the bottle eventually reaches thermal equilibrium with the atmosphere as a result of heat transfer through the wall of the bottle. The valve remains open during the process so that the trapped air also reaches mechanical equilibrium with the atmosphere. Determine the net heat transfer through the wall of the bottle during this filling process.`,
      given: [R`V=35\ \text{L}=0.035\ \text{m}^3`, R`P_0=100\ \text{kPa}`, R`T_0=22^\circ\text{C}=295\ \text{K}`, R`m_1=0`, R`P_2=100\ \text{kPa},\ T_2=295\ \text{K}`, R`W=0,\ \Delta ke\approx\Delta pe\approx0`],
      steps: [
        step("Mass balance", [R`m_{in}-m_{out}=\Delta m_{CV}\ \Rightarrow\ m_{in}=m_2`], "Nothing leaves, and the bottle starts empty."),
        step("Energy balance", [R`Q_{in}+m_{in}h_{in}=m_2u_2`, R`Q_{in}=m_2(u_2-h_{in})`]),
        step("Ideal gas, with $T_2=T_{in}$", [R`u_2-h_{in}=c_vT-c_pT=-RT`, R`Q_{in}=-m_2RT=-P_2V`], "Using $c_p-c_v=R$ and $m_2RT=P_2V$."),
        step("Numbers", [R`Q_{in}=-(100)(0.035)=-3.50\ \text{kJ}`], "The negative sign means heat leaves the bottle.")
      ],
      answer: [R`Q=-3.50\ \text{kJ}\ (3.50\ \text{kJ lost from the bottle})`] },

    { num: "5-121", title: "Discharging a rigid container of R-134a",
      statement: R`An air-conditioning system is to be filled from a rigid container that initially contains 5 kg of liquid R-134a at 24°C. The valve connecting this container to the air-conditioning system is now opened until the mass in the container is 0.25 kg, at which time the valve is closed. During this time, only liquid R-134a flows from the container. Presuming that the process is isothermal while the valve is open, determine (a) the final quality of the R-134a in the container and (b) the total heat transfer.`,
      given: [R`m_1=5\ \text{kg}\ (\text{sat. liquid})`, R`m_2=0.25\ \text{kg}`, R`T=24^\circ\text{C}`, R`\text{rigid},\ \text{isothermal}`, R`\text{only liquid exits}`],
      steps: [
        step("Properties at 24°C (R-134a)", [R`v_f=0.0008261,\quad v_g=0.03183\ \text{m}^3/\text{kg}`, R`u_f=84.44,\quad u_g=158.65,\quad h_f=84.98\ \text{kJ/kg}`]),
        step("Container volume", [R`V=m_1v_f=(5)(0.0008261)=0.0041305\ \text{m}^3`]),
        step("Final specific volume", [R`v_2=\frac{V}{m_2}=\frac{0.0041305}{0.25}=0.016522\ \text{m}^3/\text{kg}`]),
        step("Final quality (a)", [R`x_2=\frac{v_2-v_f}{v_g-v_f}=\frac{0.016522-0.0008261}{0.03183-0.0008261}=0.506`]),
        step("Final internal energy", [R`u_2=u_f+x_2(u_g-u_f)=84.44+(0.506)(158.65-84.44)=122.0\ \text{kJ/kg}`]),
        step("Mass leaving", [R`m_e=m_1-m_2=5-0.25=4.75\ \text{kg}`], "Only saturated liquid leaves, so $h_e=h_f=84.98$ kJ/kg."),
        step("Energy balance (b)", [R`Q_{in}-m_eh_e=m_2u_2-m_1u_1`, R`Q_{in}=m_eh_e+m_2u_2-m_1u_1`, R`Q_{in}=(4.75)(84.98)+(0.25)(122.0)-(5)(84.44)=11.96\ \text{kJ}`], "Here $u_1=u_f$ because the container starts as saturated liquid.")
      ],
      answer: [R`x_2=0.506`, R`Q_{in}\approx12.0\ \text{kJ}\ (\text{into the container})`],
      note: "The source sheet reports 22.6 kJ, but substituting its own numbers into its own energy balance gives 11.96 kJ. Heat is still transferred into the container. Check this one against your textbook key." }
  ];

  const box = document.getElementById("hw-list");
  if (!box) return;
  box.innerHTML = "";   // clears the "No homework problems yet" placeholder
  HW.forEach(p => {
    const card = problemCard(p, 0);
    card.querySelector("h4").textContent = "Problem " + p.num + ": " + p.title;
    box.appendChild(card);
  });
  typeset(box);

  /* chapter.js only recognises its own four tabs for #hash links */
  if (location.hash === "#hw") showTab("hw");
})();