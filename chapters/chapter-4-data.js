/* ===== Chapter 4 (Energy Analysis of Closed Systems) question banks =====
   MCQ:     Q("question", ["A","B","C","D"], indexOfRightOption, "why it is right / why the others fail")
   Problem: { title, statement, image:"optional", given:[eq...], steps:[S(...)...], answer:[eq...], note:"optional" }
            each equation is plain LaTeX (no $ signs needed)
   Math: $...$ inline. r`...` lets you type backslashes normally.
   Use \lt and \gt instead of < and > inside MCQ text. */

const r = String.raw;
const Q = (q, options, answer, explain, why) => ({ q, options, answer, explain, why });
const S = (h, eq, text) => ({ h, eq: eq || [], text: text || "" });
window.MCQS = [
  /* ---- Section 1: moving boundary work ---- */
  Q(r`Which two conditions are necessary for mechanical work to occur at a system boundary?`,
    [r`Heat transfer and temperature change`, r`A force must act on the boundary, and the boundary must move`, r`Pressure and temperature must remain constant`, r`Mass must cross the system boundary`], 1,
    r`Mechanical work needs a force on the boundary and movement of that boundary. Without either one there is no work.`),
  Q(r`The mathematical expression for moving boundary work is:`,
    [r`$W_b=\int V\,dP$`, r`$W_b=\int P\,dV$`, r`$W_b=\int T\,dS$`, r`$W_b=\int m\,dT$`], 1,
    r`$\delta W_b=F\,ds=PA\,ds=P\,dV$, so $W_b=\int P\,dV$.`),
  Q(r`On a pressure-volume (P–V) diagram, the area under the process curve represents:`,
    [r`Heat transfer`, r`Internal energy`, r`Boundary work`, r`Specific heat`], 2,
    r`$\int P\,dV$ is the area under the process curve on a P–V diagram.`),
  Q(r`Moving boundary work is described as path-dependent because:`,
    [r`It depends only on the initial temperature`, r`It depends on the path followed between the two states`, r`It is always zero during expansion`, r`It depends only on the final pressure`], 1,
    r`Different paths between the same two states enclose different areas, so the work differs.`),
  Q(r`For a complete cycle, the net boundary work is represented by:`,
    [r`The area above the P–V diagram`, r`The area enclosed by the cycle on the P–V diagram`, r`The initial system volume`, r`The final system pressure`], 1,
    r`Net work is expansion work minus compression work, which is the enclosed area.`),
  Q(r`The cycle work shown by the enclosed area on a P–V diagram assumes that the process is:`,
    [r`Adiabatic`, r`Isothermal`, r`Quasi-equilibrium`, r`Constant volume`], 2,
    r`Quasi-equilibrium means the pressure is well defined at every point of the path.`),
  Q(r`The boundary work during a constant-volume process is:`,
    [r`Positive`, r`Negative`, r`Zero`, r`Equal to heat transfer`], 2,
    r`$dV=0$, so $\int P\,dV=0$.`),
  Q(r`For a constant-pressure process, boundary work is expressed as:`,
    [r`$W_b=P(V_2-V_1)$`, r`$W_b=V(P_2-P_1)$`, r`$W_b=mRT$`, r`$W_b=0$`], 0,
    r`$P$ is constant and comes out of the integral.`),
  Q(r`Which expression represents boundary work for an isothermal ideal-gas process?`,
    [r`$W_b=P(V_2-V_1)$`, r`$W_b=mRT\ln(V_2/V_1)$`, r`$W_b=C_v(T_2-T_1)$`, r`$W_b=\frac{1}{2}k(x_2^2-x_1^2)$`], 1,
    r`Put $P=mRT/V$ into $\int P\,dV$ with $T$ constant.`),
  Q(r`A polytropic process is described by which relationship?`,
    [r`$PV=C$`, r`$P/V=C$`, r`$PV^n=C$`, r`$P+V=C$`], 2,
    r`A polytropic process follows $PV^n=C$.`),
  Q(r`For a polytropic process where $n\ne1$, the boundary work is:`,
    [r`$\frac{P_2V_2-P_1V_1}{1-n}$`, r`$P(V_2-V_1)$`, r`$mRT\ln(V_2/V_1)$`, r`$\frac{1}{2}k(x_2^2-x_1^2)$`], 0,
    r`Integrating $P=C/V^n$ gives $(P_2V_2-P_1V_1)/(1-n)$.`),
  Q(r`When the polytropic exponent $n=1$, the boundary work expression becomes:`,
    [r`$P(V_2-V_1)$`, r`$mRT\ln(V_2/V_1)$`, r`Zero`, r`$C_v(T_2-T_1)$`], 1,
    r`With $n=1$, $PV=C$ and the integral is a logarithm: $P_1V_1\ln(V_2/V_1)$, which is $mRT\ln(V_2/V_1)$ for an ideal gas.`),
  Q(r`The spring force acting on a piston is related to displacement by:`,
    [r`$F=k/x$`, r`$F=kx$`, r`$F=x/k$`, r`$F=kx^2$`], 1,
    r`A linear spring follows $F=kx$.`),
  Q(r`The work associated with a spring whose force increases linearly with displacement is:`,
    [r`$W_s=k(x_2-x_1)$`, r`$W_s=\frac{1}{2}k(x_2^2-x_1^2)$`, r`$W_s=P(V_2-V_1)$`, r`$W_s=mRT\ln(V_2/V_1)$`], 1,
    r`$W_s=\int_{x_1}^{x_2}kx\,dx=\tfrac12 k(x_2^2-x_1^2)$.`),
  /* ---- Section 2: first law ---- */
  Q(r`The first law of thermodynamics is based on the principle of:`,
    [r`Conservation of mass only`, r`Conservation of momentum`, r`Conservation of energy`, r`Conservation of volume`], 2,
    r`The first law is conservation of energy.`),
  Q(r`According to the first law, energy:`,
    [r`Can be created but cannot be destroyed`, r`Can be destroyed but cannot be created`, r`Can neither be created nor destroyed, but can change forms`, r`Is always conserved in the form of internal energy only`], 2,
    r`Energy only changes form or crosses the boundary.`),
  Q(r`A closed system is characterized by:`,
    [r`No energy transfer across its boundary`, r`No mass crossing its boundary`, r`Constant pressure`, r`Constant temperature`], 1,
    r`A closed system has fixed mass. Heat and work can still cross.`),
  Q(r`The general energy balance for a system is:`,
    [r`$E_{in}+E_{out}=\Delta E_{sys}$`, r`$E_{in}-E_{out}=\Delta E_{sys}$`, r`$E_{out}-E_{in}=0$`, r`$E_{in}=E_{out}=0$`], 1,
    r`What comes in minus what goes out equals the change stored.`),
  Q(r`According to the sign convention used in the lecture, heat transferred into a system is:`,
    [r`Negative`, r`Positive`, r`Always zero`, r`Independent of direction`], 1,
    r`Heat into the system is positive.`),
  Q(r`Work done by the system is considered:`,
    [r`Negative`, r`Positive`, r`Zero`, r`Equal to heat transfer`], 1,
    r`Work done by the system (out) is positive.`),
  Q(r`Work done on the system is considered:`,
    [r`Positive`, r`Negative`, r`Always zero`, r`Equal to the change in kinetic energy`], 1,
    r`Work done on the system is negative in this convention.`),
  Q(r`The total energy of a system consists of:`,
    [r`Internal energy, kinetic energy, and potential energy`, r`Heat, pressure, and volume`, r`Enthalpy, temperature, and pressure only`, r`Work, mass, and specific heat`], 0,
    r`$E=U+KE+PE$.`),
  Q(r`The change in total energy can be expressed as:`,
    [r`$\Delta E=\Delta U+\Delta KE+\Delta PE$`, r`$\Delta E=\Delta U-\Delta KE-\Delta PE$`, r`$\Delta E=Q+W$`, r`$\Delta E=\Delta KE$`], 0,
    r`The total change is the sum of the three changes.`),
  Q(r`When changes in kinetic and potential energy are negligible, the change in total energy of a closed system is approximately:`,
    [r`$m\Delta u$`, r`$m\Delta v$`, r`$m\Delta P$`, r`$m\Delta h$`], 0,
    r`With $\Delta KE=\Delta PE=0$, $\Delta E=\Delta U=m\,\Delta u$.`),
  Q(r`For a closed system, the mass-energy transfer terms in the energy balance are:`,
    [r`Always positive`, r`Always negative`, r`Zero`, r`Equal to boundary work`], 2,
    r`No mass crosses a closed system's boundary.`),
  Q(r`The commonly used first-law equation for a closed system is:`,
    [r`$Q+W=\Delta E$`, r`$Q-W=\Delta E$`, r`$W-Q=\Delta E$`, r`$Q-W=0$ for every process`], 1,
    r`$Q_{net,in}-W_{net,out}=\Delta E$.`),
  Q(r`The rate form of the first law is expressed in terms of:`,
    [r`Energy per unit mass`, r`Energy transfer per unit time`, r`Volume per unit mass`, r`Temperature per unit time`], 1,
    r`Rate form: $\dot Q-\dot W=dE/dt$, in kJ/s or kW.`),
  Q(r`The specific form of the first law is expressed as:`,
    [r`$q-w=\Delta e$`, r`$Q-W=\Delta E$`, r`$\dot Q-\dot W=\Delta E$`, r`$P\,dV=T\,dS$`], 0,
    r`Specific (per unit mass) quantities use lower-case letters.`),
  Q(r`For an adiabatic process:`,
    [r`Work transfer is zero`, r`Heat transfer is zero`, r`Internal energy is always constant`, r`Temperature is always constant`], 1,
    r`Adiabatic means $Q=0$. Work can still be done and temperature can change.`),
  Q(r`During a complete cycle, the system returns to its initial state. Therefore:`,
    [r`$\Delta E$ is positive`, r`$\Delta E$ is negative`, r`$\Delta E=0$`, r`Heat transfer must be zero`], 2,
    r`Energy is a property, so it returns to its first value after a cycle.`),
  Q(r`For a cyclic process, the first law leads to which relationship?`,
    [r`$Q=W$`, r`$Q=0$`, r`$W=0$`, r`$Q=-W$`], 0,
    r`$\Delta E=0$ gives $Q_{net}=W_{net}$.`),
  /* ---- Section 3: specific heats and ideal gases ---- */
  Q(r`Specific heat is defined as the energy required to:`,
    [r`Increase the pressure of a unit mass by one unit`, r`Raise the temperature of a unit mass by one degree`, r`Increase the volume of a system by one unit`, r`Change the phase of a substance`], 1,
    r`That is the definition of specific heat.`),
  Q(r`The constant-volume specific heat $C_v$ is defined as:`,
    [r`$\left(\frac{\partial h}{\partial T}\right)_p$`, r`$\left(\frac{\partial u}{\partial T}\right)_v$`, r`$\left(\frac{\partial P}{\partial V}\right)_T$`, r`$\left(\frac{\partial v}{\partial T}\right)_p$`], 1,
    r`$C_v$ is the change of $u$ with $T$ at constant volume.`),
  Q(r`The constant-pressure specific heat $C_p$ is defined as:`,
    [r`$\left(\frac{\partial u}{\partial T}\right)_v$`, r`$\left(\frac{\partial h}{\partial T}\right)_p$`, r`$\left(\frac{\partial P}{\partial T}\right)_v$`, r`$\left(\frac{\partial V}{\partial P}\right)_T$`], 1,
    r`$C_p$ is the change of $h$ with $T$ at constant pressure.`),
  Q(r`According to the lecture, the relationship between the specific heats is:`,
    [r`$C_p\lt C_v$`, r`$C_p=C_v$ for all substances`, r`$C_p\gt C_v$`, r`$C_p=0$`], 2,
    r`At constant pressure some energy also does expansion work, so $C_p\gt C_v$.`),
  Q(r`Enthalpy is defined by:`,
    [r`$h=u-Pv$`, r`$h=u+Pv$`, r`$h=C_pT$ for every substance`, r`$h=u+RT^2$`], 1,
    r`$h=u+Pv$.`),
  Q(r`For an ideal gas, internal energy is a function of:`,
    [r`Pressure only`, r`Volume only`, r`Temperature only`, r`Pressure and volume independently`], 2,
    r`For an ideal gas $u=u(T)$.`),
  Q(r`For an ideal gas, the constant-volume specific heat can be expressed as:`,
    [r`$C_v=du/dT$`, r`$C_v=dh/dT$`, r`$C_v=dP/dV$`, r`$C_v=dV/dT$`], 0,
    r`Since $u$ depends only on $T$, the partial derivative becomes $du/dT$.`),
  Q(r`For an ideal gas, enthalpy is a function of:`,
    [r`Pressure only`, r`Temperature only`, r`Volume only`, r`Pressure and volume independently`], 1,
    r`$h=u+RT$, so it depends on $T$ only.`),
  Q(r`The change in internal energy of an ideal gas is determined from:`,
    [r`$\Delta u=\int_{T_1}^{T_2}C_v(T)\,dT$`, r`$\Delta u=\int_{P_1}^{P_2}C_p\,dP$`, r`$\Delta u=P(V_2-V_1)$`, r`$\Delta u=mRT$`], 0,
    r`Integrate $du=C_v(T)\,dT$.`),
  Q(r`The change in enthalpy of an ideal gas is determined from:`,
    [r`$\Delta h=\int_{T_1}^{T_2}C_p(T)\,dT$`, r`$\Delta h=\int_{V_1}^{V_2}C_v\,dV$`, r`$\Delta h=P(V_2-V_1)$`, r`$\Delta h=C_v\Delta P$`], 0,
    r`Integrate $dh=C_p(T)\,dT$.`),
  Q(r`In the lecture, the temperature-dependent polynomial model for $C_p$ is:`,
    [r`$C_p=a+bT+cT^2+dT^3$`, r`$C_p=aT+b/T$`, r`$C_p=a+bP+cV$`, r`$C_p=aT^2+bT$`], 1,
    r`The lecture uses a third-degree polynomial.`),
  Q(r`Which statement correctly describes the second method for determining changes in internal energy and enthalpy?`,
    [r`It uses a reference temperature of 100 K`, r`It uses tabulated values referenced to $T_0=0\,K$`, r`It assumes specific heats are always zero`, r`It requires constant pressure and constant volume simultaneously`], 1,
    r`The tables list $u$ and $h$ measured from $T_0=0$ K.`),
  Q(r`In the average-specific-heat method, the specific heat is evaluated at:`,
    [r`The initial temperature only`, r`The final temperature only`, r`The average temperature $(T_1+T_2)/2$`, r`Absolute zero`], 2,
    r`Use $T_{avg}=(T_1+T_2)/2$.`),
  Q(r`Mayer's relation for an ideal gas is:`,
    [r`$C_p+C_v=R$`, r`$C_p-C_v=R$`, r`$C_v-C_p=R$`, r`$C_p/C_v=R$`], 1,
    r`$h=u+RT$ gives $dh=du+R\,dT$, so $C_p-C_v=R$.`),
  Q(r`The specific heat ratio is defined as:`,
    [r`$k=C_v/C_p$`, r`$k=C_p/C_v$`, r`$k=C_p-C_v$`, r`$k=C_p+C_v$`], 1,
    r`$k=C_p/C_v$.`),
  Q(r`According to the lecture, the specific heat ratio for diatomic gases such as air is approximately:`,
    [r`1.0`, r`1.2`, r`1.4`, r`1.667`], 2,
    r`$k\approx1.4$ for diatomic gases and about 1.667 for monatomic (noble) gases.`),
  /* ---- Section 4: solids and liquids (questions added to complete the bank) ---- */
  Q(r`For an incompressible substance:`,
    [r`$C_p\gt C_v$`, r`$C_p=C_v=C$`, r`$C_p-C_v=R$`, r`$C_p=0$`], 1,
    r`Its specific volume is constant, so there is only one specific heat. $C_p-C_v=R$ is for ideal gases.`),
  Q(r`The enthalpy change of an incompressible substance is:`,
    [r`$\Delta h=C\,\Delta T$ always`, r`$\Delta h=C\,\Delta T+v\,\Delta P$`, r`$\Delta h=P\,\Delta v$`, r`$\Delta h=R\,\Delta T$`], 1,
    r`$h=u+Pv$ with $dv=0$ gives $\Delta h=\Delta u+v\,\Delta P$.`),
  Q(r`For a liquid heated or compressed at constant temperature, the enthalpy change is approximately:`,
    [r`$C\,\Delta T$`, r`$v\,\Delta P$`, r`Zero for any pressure change`, r`$mRT\ln(V_2/V_1)$`], 1,
    r`$\Delta T=0$ removes the $C\,\Delta T$ term and leaves $v\,\Delta P$.`)
];

const IMG = "img/ch4/";
window.PROBLEMS = [
  { title: "Expansion against a spring (Ex. 4–4)",
    statement: r`A piston–cylinder holds 0.05 m³ of gas at 200 kPa. A linear spring (150 kN/m) touches the piston but exerts no force. Heat is added until the volume doubles. The piston area is 0.25 m². Find (a) the final pressure, (b) the total work done by the gas and (c) the work done against the spring.`,
    image: IMG + "ex4-4-spring.jpg",
    given: [r`V_1=0.05\ \text{m}^3`, r`P_1=200\ \text{kPa}`, r`k=150\ \text{kN/m}`, r`A=0.25\ \text{m}^2`, r`V_2=2V_1`],
    steps: [
      S("Spring displacement", [r`x=\frac{\Delta V}{A}=\frac{0.1-0.05}{0.25}=0.2\ \text{m}`]),
      S("Final pressure (a)", [r`F=kx=150(0.2)=30\ \text{kN}`, r`P_2=200+\frac{30}{0.25}=320\ \text{kPa}`], "The spring adds pressure that rises linearly."),
      S("Total work (b)", [r`W=\frac{200+320}{2}(0.1-0.05)=13\ \text{kJ}`], "Area of the trapezoid on the P–V diagram."),
      S("Spring part (c)", [r`W_{spring}=\tfrac12 k(x_2^2-x_1^2)=\tfrac12(150)(0.2)^2=3\ \text{kJ}`])
    ],
    answer: [r`P_2=320\ \text{kPa}`, r`W=13\ \text{kJ}`, r`W_{spring}=3\ \text{kJ}`] },

  { title: "Electric heating at constant pressure (Ex. 4–5)",
    statement: r`A piston–cylinder holds 25 g of saturated water vapour at a constant 300 kPa. A resistance heater draws 0.2 A from a 120 V source for 5 min, while 3.7 kJ of heat is lost. Show that $\Delta U + W_b = \Delta H$ and find the final temperature.`,
    given: [r`m=0.025\ \text{kg}`, r`P=300\ \text{kPa}`, r`V=120\ \text{V},\ I=0.2\ \text{A}`, r`\Delta t=300\ \text{s}`, r`Q_{out}=3.7\ \text{kJ}`],
    steps: [
      S("Combine boundary work with ΔU", [r`W_b=P(V_2-V_1)`, r`\Delta U+W_b=(U_2+P_2V_2)-(U_1+P_1V_1)=\Delta H`], "Valid only for a quasi-equilibrium constant-pressure process."),
      S("Electrical work", [r`W_e=VI\,\Delta t=(120)(0.2)(300)=7200\ \text{J}=7.2\ \text{kJ}`]),
      S("Energy balance", [r`W_{e,in}-Q_{out}=m(h_2-h_1)`, r`7.2-3.7=0.025(h_2-2724.9)`, r`h_2=2864.9\ \text{kJ/kg}`], "h₁ = h_g at 300 kPa."),
      S("Final state", [r`P_2=300\ \text{kPa},\ h_2=2864.9\ \Rightarrow\ T_2\approx200^\circ\text{C}`], "Superheated steam table.")
    ],
    answer: [r`T_2\approx200^\circ\text{C}`] },

  { title: "Unrestrained expansion of water (Ex. 4–6)",
    statement: r`A rigid tank is split into two equal parts. One side holds 5 kg of water at 200 kPa and 25°C; the other is evacuated. The partition is removed and heat exchange brings the water back to 25°C. Find (a) the tank volume, (b) the final pressure and (c) the heat transfer.`,
    image: IMG + "ex4-6-partition.jpg",
    given: [r`m=5\ \text{kg}`, r`P_1=200\ \text{kPa}`, r`T_1=T_2=25^\circ\text{C}`, r`v_1\approx v_f=0.001003\ \text{m}^3\text{/kg}`],
    steps: [
      S("Tank volume (a)", [r`V_1=mv_1\approx5(0.001)=0.005\ \text{m}^3`, r`V_{tank}=2V_1=0.01\ \text{m}^3`]),
      S("Final pressure (b)", [r`v_2=\frac{0.01}{5}=0.002\ \text{m}^3\text{/kg}`, r`P_2=P_{sat@25^\circ\text{C}}=3.17\ \text{kPa}`], "v_f < v₂ < v_g = 43.34, so it is a saturated mixture."),
      S("Quality and internal energy", [r`x_2=\frac{0.002-0.001}{43.34-0.001}=2.3\times10^{-5}`, r`u_2=104.83+x_2(2304.3)=104.88\ \text{kJ/kg}`]),
      S("Heat transfer (c)", [r`Q_{in}=m(u_2-u_1)=5(104.88-104.83)=0.25\ \text{kJ}`], "W = 0: the whole tank is the system and its boundary does not move.")
    ],
    answer: [r`V=0.01\ \text{m}^3`, r`P_2=3.17\ \text{kPa}`, r`Q_{in}=0.25\ \text{kJ}`] },

  { title: "Δu of air, three ways (Ex. 4–7)",
    statement: r`Air at 300 K and 200 kPa is heated at constant pressure to 600 K. Find $\Delta u$ using (a) the air table, (b) the specific-heat polynomial and (c) the average specific heat.`,
    given: [r`T_1=300\ \text{K}`, r`T_2=600\ \text{K}`, r`M=28.97\ \text{kg/kmol}`],
    steps: [
      S("Air table (a)", [r`\Delta u=u_{600}-u_{300}=434.78-214.07=220.71\ \text{kJ/kg}`]),
      S("Polynomial (b)", [r`\bar c_v=(a-R_u)+bT+cT^2+dT^3`, r`a=28.11,\ b=0.1967\times10^{-2}`, r`c=0.4802\times10^{-5},\ d=-1.966\times10^{-9}`, r`\Delta\bar u=\int_{300}^{600}\bar c_v\,dT=6447\ \text{kJ/kmol}`, r`\Delta u=\frac{6447}{28.97}=222.5\ \text{kJ/kg}`]),
      S("Average specific heat (c)", [r`T_{avg}=450\ \text{K},\ c_{v,avg}=0.733\ \text{kJ/kg·K}`, r`\Delta u=0.733(600-300)=220\ \text{kJ/kg}`])
    ],
    answer: [r`(a)\ 220.7\ \text{kJ/kg}`, r`(b)\ 222.5\ \text{kJ/kg}`, r`(c)\ 220\ \text{kJ/kg}`] },

  { title: "Stirring helium in a tank (Ex. 4–8)",
    statement: r`An insulated rigid tank holds 1.5 lbm of helium at 80°F and 50 psia. A 0.02 hp paddle wheel runs for 30 min. Find the final temperature and pressure.`,
    image: IMG + "ex4-8-stirring.jpg",
    given: [r`m=1.5\ \text{lbm}`, r`T_1=80^\circ\text{F}`, r`P_1=50\ \text{psia}`, r`\dot W_{sh}=0.02\ \text{hp}`, r`c_v=0.753\ \text{Btu/lbm·}^\circ\text{F}`],
    steps: [
      S("Shaft work", [r`W_{sh}=(0.02)(0.5\ \text{h})(2545)=25.45\ \text{Btu}`]),
      S("Final temperature", [r`W_{sh,in}=mc_v(T_2-T_1)`, r`25.45=1.5(0.753)(T_2-80)`, r`T_2=102.5^\circ\text{F}`], "Q = 0 and there is no boundary work."),
      S("Final pressure", [r`P_2=P_1\frac{T_2}{T_1}=50\left(\frac{562.5}{540}\right)=52.1\ \text{psia}`], "Constant volume. Use absolute temperature (R).")
    ],
    answer: [r`T_2=102.5^\circ\text{F}`, r`P_2=52.1\ \text{psia}`] },

  { title: "Nitrogen with a resistance heater (Ex. 4–9)",
    statement: r`A piston–cylinder holds 0.5 m³ of nitrogen at 400 kPa and 27°C. A heater draws 2 A from 120 V for 5 min. The gas expands at constant pressure and loses 2800 J of heat. Find the final temperature.`,
    given: [r`V_1=0.5\ \text{m}^3`, r`P=400\ \text{kPa}`, r`T_1=27^\circ\text{C}`, r`Q_{out}=2.8\ \text{kJ}`, r`R=0.297`, r`c_p=1.039\ \text{kJ/kg·K}`],
    steps: [
      S("Electrical work", [r`W_e=(120)(2)(300)=72\ \text{kJ}`]),
      S("Mass", [r`m=\frac{P_1V_1}{RT_1}=\frac{400(0.5)}{0.297(300)}=2.245\ \text{kg}`]),
      S("Energy balance", [r`W_{e,in}-Q_{out}=mc_p(T_2-T_1)`, r`72-2.8=2.245(1.039)(T_2-27)`], "Constant pressure, so boundary work is inside ΔH.")
    ],
    answer: [r`T_2=56.7^\circ\text{C}`] },

  { title: "Heating air with stops (Ex. 4–10)",
    statement: r`A piston rests on stops with 400 L of air at 150 kPa and 27°C. A pressure of 350 kPa is needed to move it. Air is heated until the volume doubles. Find the final temperature, the work done and the total heat transfer.`,
    image: IMG + "ex4-10-stops.jpg",
    given: [r`V_1=0.4\ \text{m}^3`, r`P_1=150\ \text{kPa}`, r`T_1=300\ \text{K}`, r`P_3=350\ \text{kPa}`, r`V_3=2V_1`],
    steps: [
      S("Final temperature", [r`T_3=T_1\frac{P_3V_3}{P_1V_1}=300\left(\frac{350}{150}\right)(2)=1400\ \text{K}`]),
      S("Work", [r`W_b=P_3(V_3-V_2)=350(0.8-0.4)=140\ \text{kJ}`], "No work from 1 to 2 (constant volume)."),
      S("Mass and internal energies", [r`m=\frac{150(0.4)}{0.287(300)}=0.697\ \text{kg}`, r`u_1=214.07,\ u_3=1113.52\ \text{kJ/kg}`]),
      S("Heat transfer", [r`Q_{in}=W_b+m(u_3-u_1)`, r`Q_{in}=140+0.697(1113.52-214.07)=767\ \text{kJ}`])
    ],
    answer: [r`T_3=1400\ \text{K}`, r`W_b=140\ \text{kJ}`, r`Q_{in}=767\ \text{kJ}`] },

  { title: "Enthalpy of compressed water (Ex. 4–11)",
    statement: r`Find the enthalpy of liquid water at 100°C and 15 MPa (a) from the compressed-liquid table, (b) as saturated liquid and (c) with the pressure correction.`,
    given: [r`T=100^\circ\text{C}`, r`P=15\ \text{MPa}`, r`P_{sat}=101.42\ \text{kPa}`, r`h_f=419.17\ \text{kJ/kg}`, r`v_f\approx0.001\ \text{m}^3\text{/kg}`],
    steps: [
      S("Table value (a)", [r`h=430.39\ \text{kJ/kg}`], "Compressed-liquid table, the reference value."),
      S("Saturated liquid (b)", [r`h\approx h_{f@100^\circ\text{C}}=419.17\ \text{kJ/kg}`], "About 2.6% error."),
      S("Corrected (c)", [r`h\approx h_f+v_f(P-P_{sat})`, r`h\approx419.17+0.001(15000-101.42)=434.07\ \text{kJ/kg}`], "About 1% error.")
    ],
    answer: [r`(a)\ 430.39`, r`(b)\ 419.17`, r`(c)\ 434.07\ \text{kJ/kg}`] },

  { title: "Iron block dropped in water (Ex. 4–12)",
    statement: r`A 50 kg iron block at 80°C is dropped into an insulated tank with 0.5 m³ of water at 25°C. Find the equilibrium temperature.`,
    image: IMG + "ex4-12-iron.jpg",
    given: [r`m_{iron}=50\ \text{kg}`, r`c_{iron}=0.45`, r`V_w=0.5\ \text{m}^3`, r`c_w=4.18\ \text{kJ/kg·}^\circ\text{C}`],
    steps: [
      S("Mass of water", [r`m_w=\frac{0.5}{0.001}=500\ \text{kg}`]),
      S("Energy balance", [r`\Delta U_{iron}+\Delta U_{water}=0`, r`50(0.45)(T_2-80)+500(4.18)(T_2-25)=0`], "Insulated, no work.")
    ],
    answer: [r`T_2=25.6^\circ\text{C}`] },

  { title: "Cooling carbon steel balls (Ex. 4–13)",
    statement: r`Steel balls 8 mm in diameter ($\rho=7833$ kg/m³, $c_p=0.465$ kJ/kg·°C) cool from 900°C to 100°C in air. At 2500 balls per hour, find the rate of heat transfer to the air.`,
    image: IMG + "ex4-13-balls.jpg",
    given: [r`D=0.008\ \text{m}`, r`T_1=900^\circ\text{C}`, r`T_2=100^\circ\text{C}`, r`\dot n=2500\ \text{balls/h}`],
    steps: [
      S("Mass of one ball", [r`m=\rho\frac{\pi D^3}{6}=7833\frac{\pi(0.008)^3}{6}=0.00210\ \text{kg}`]),
      S("Heat from one ball", [r`Q=mc(T_1-T_2)=0.00210(0.465)(800)=0.781\ \text{kJ}`]),
      S("Total rate", [r`\dot Q=2500(0.781)=1953\ \text{kJ/h}=542\ \text{W}`])
    ],
    answer: [r`\dot Q_{out}=542\ \text{W}`] },

  { title: "Isothermal compression of air (Problem 4–14)",
    statement: r`1.5 kg of air at 120 kPa and 24°C is compressed at constant temperature to 600 kPa. Find the work input.`,
    given: [r`m=1.5\ \text{kg}`, r`T=297\ \text{K}`, r`P_1=120\ \text{kPa}`, r`P_2=600\ \text{kPa}`, r`R=0.287`],
    steps: [
      S("Isothermal boundary work", [r`W_{b,out}=mRT\ln\frac{V_2}{V_1}=mRT\ln\frac{P_1}{P_2}`, r`W_{b,out}=1.5(0.287)(297)\ln\frac{120}{600}=-206\ \text{kJ}`], "The minus sign means work is done on the air.")
    ],
    answer: [r`W_{in}=206\ \text{kJ}`] },

  { title: "Three-process cycle (Problem 4–20)",
    statement: r`0.15 kg of air at 2 MPa and 350°C expands isothermally to 500 kPa, is compressed with $n=1.2$ back to 2 MPa, then compressed at constant pressure to the initial state. Find the work of each process and the net work.`,
    given: [r`m=0.15\ \text{kg}`, r`P_1=2000\ \text{kPa}`, r`T_1=623\ \text{K}`, r`P_2=500\ \text{kPa}`, r`n=1.2`],
    steps: [
      S("Volumes at 1 and 2", [r`V_1=\frac{mRT_1}{P_1}=0.01341\ \text{m}^3`, r`V_2=\frac{mRT_1}{P_2}=0.05364\ \text{m}^3`]),
      S("1–2 isothermal", [r`W_{12}=P_1V_1\ln\frac{V_2}{V_1}=37.18\ \text{kJ}`]),
      S("2–3 polytropic", [r`V_3=V_2\left(\frac{500}{2000}\right)^{1/1.2}=0.01690\ \text{m}^3`, r`W_{23}=\frac{P_3V_3-P_2V_2}{1-n}=-34.86\ \text{kJ}`]),
      S("3–1 constant pressure", [r`W_{31}=2000(0.01341-0.01690)=-6.97\ \text{kJ}`]),
      S("Net work", [r`W_{net}=37.18-34.86-6.97=-4.65\ \text{kJ}`])
    ],
    answer: [r`W_{12}=37.18\ \text{kJ}`, r`W_{23}=-34.86\ \text{kJ}`, r`W_{31}=-6.97\ \text{kJ}`, r`W_{net}=-4.65\ \text{kJ}`] },

  { title: "Water evaporating against a spring (Problem 4–24)",
    statement: r`A piston–cylinder holds 50 kg of water at 250 kPa and 25°C; the piston area is 0.1 m². Heat is added. At 0.2 m³ the piston reaches a 100 kN/m spring, and heating continues until the piston rises another 20 cm. Find the final pressure and temperature and the work done.`,
    image: IMG + "p4-24.jpg",
    given: [r`m=50\ \text{kg}`, r`P_1=250\ \text{kPa}`, r`A=0.1\ \text{m}^2`, r`k=100\ \text{kN/m}`, r`x=0.2\ \text{m}`],
    steps: [
      S("Final pressure", [r`P_3=P_2+\frac{kx}{A}=250+\frac{100(0.2)}{0.1}=450\ \text{kPa}`]),
      S("Volumes", [r`V_1=50(0.001003)=0.05\ \text{m}^3`, r`V_2=0.2\ \text{m}^3`, r`V_3=0.2+0.2(0.1)=0.22\ \text{m}^3`]),
      S("Final temperature", [r`v_3=\frac{0.22}{50}=0.0044\ \text{m}^3\text{/kg}`, r`T_3=T_{sat@450\ \text{kPa}}=147.9^\circ\text{C}`], "v_f < v₃ < v_g, so it is a saturated mixture."),
      S("Work = area under the path", [r`W=P_1(V_2-V_1)+\frac{P_2+P_3}{2}(V_3-V_2)`, r`W=250(0.15)+350(0.02)=44.5\ \text{kJ}`])
    ],
    answer: [r`P_3=450\ \text{kPa}`, r`T_3=147.9^\circ\text{C}`, r`W_{b,out}=44.5\ \text{kJ}`] },

  { title: "R-134a in a rigid tank (Problem 4–31)",
    statement: r`A 0.5 m³ rigid tank holds R-134a at 160 kPa and 40% quality. Heat is added until the pressure is 700 kPa. Find the mass and the heat transferred.`,
    given: [r`V=0.5\ \text{m}^3`, r`P_1=160\ \text{kPa}`, r`x_1=0.4`, r`P_2=700\ \text{kPa}`],
    steps: [
      S("State 1", [r`v_1=0.0007435+0.4(0.12355-0.0007435)=0.04987\ \text{m}^3\text{/kg}`, r`u_1=31.06+0.4(190.31)=107.19\ \text{kJ/kg}`]),
      S("State 2", [r`v_2=v_1\ \Rightarrow\ u_2=377.23\ \text{kJ/kg}`], "Superheated vapour at 700 kPa."),
      S("Mass", [r`m=\frac{V}{v_1}=\frac{0.5}{0.04987}=10.03\ \text{kg}`]),
      S("Heat transfer", [r`Q_{in}=m(u_2-u_1)=10.03(377.23-107.19)=2708\ \text{kJ}`], "Rigid tank: W = 0.")
    ],
    answer: [r`m=10.03\ \text{kg}`, r`Q_{in}=2708\ \text{kJ}`] },

  { title: "Insulated tank, free expansion (Problem 4–42)",
    statement: r`An insulated tank has a partition. One side holds 2.5 kg of compressed water at 60°C and 600 kPa; the other is evacuated. The partition is removed and the final pressure is 10 kPa. Find the final temperature and the tank volume.`,
    given: [r`m=2.5\ \text{kg}`, r`T_1=60^\circ\text{C}`, r`P_2=10\ \text{kPa}`, r`u_1\approx u_{f@60^\circ\text{C}}=251.16\ \text{kJ/kg}`],
    steps: [
      S("Energy balance", [r`Q=0,\ W=0\ \Rightarrow\ u_2=u_1`]),
      S("Quality at 10 kPa", [r`x_2=\frac{251.16-191.79}{2245.4}=0.02644`, r`T_2=T_{sat@10\ \text{kPa}}=45.81^\circ\text{C}`]),
      S("Tank volume", [r`v_2=0.001010+0.02644(14.670-0.001010)=0.3889\ \text{m}^3\text{/kg}`, r`V=mv_2=2.5(0.3889)=0.972\ \text{m}^3`])
    ],
    answer: [r`T_2=45.81^\circ\text{C}`, r`V=0.972\ \text{m}^3`] },

  { title: "Baseboard heater for a room (Problem 4–67)",
    statement: r`A sealed 4 m × 5 m × 6 m room is heated from 5°C to 25°C in 17 min by a resistance heater. There are no heat losses and the pressure is 100 kPa. Find the heater power, using constant specific heats at room temperature.`,
    given: [r`V=120\ \text{m}^3`, r`T_1=278\ \text{K}`, r`\Delta T=20\ \text{K}`, r`\Delta t=17\ \text{min}`, r`c_v=0.718\ \text{kJ/kg·K}`],
    steps: [
      S("Mass of air", [r`m=\frac{P_1V}{RT_1}=\frac{100(120)}{0.287(278)}=150.4\ \text{kg}`]),
      S("Power", [r`\dot W_e\,\Delta t=mc_v(T_2-T_1)`, r`\dot W_e=\frac{150.4(0.718)(20)}{17\times60}=2.12\ \text{kW}`], "Sealed room: constant volume, so use c_v.")
    ],
    answer: [r`\dot W_e=2.12\ \text{kW}`] },

  { title: "Air with stops, volume doubles (Problem 4–79)",
    statement: r`A piston on stops holds 3 kg of air at 200 kPa and 27°C. A pressure of 400 kPa is needed to move it. Heat is added until the volume doubles. Find the work done and the total heat transfer.`,
    given: [r`m=3\ \text{kg}`, r`P_1=200\ \text{kPa}`, r`T_1=300\ \text{K}`, r`P_3=400\ \text{kPa}`, r`V_3=2V_1`],
    steps: [
      S("Volumes and final temperature", [r`V_1=\frac{3(0.287)(300)}{200}=1.29\ \text{m}^3,\ V_3=2.58\ \text{m}^3`, r`T_3=300\left(\frac{400}{200}\right)(2)=1200\ \text{K}`]),
      S("Work", [r`W_b=400(2.58-1.29)=516\ \text{kJ}`]),
      S("Heat transfer", [r`u_1=214.07,\ u_3=933.33\ \text{kJ/kg}`, r`Q_{in}=m(u_3-u_1)+W_b=3(933.33-214.07)+516=2674\ \text{kJ}`])
    ],
    answer: [r`W_b=516\ \text{kJ}`, r`Q_{in}=2674\ \text{kJ}`] },

  { title: "Polytropic compression of helium (Problem 4–123)",
    statement: r`Helium at 100 kPa, 10°C and 0.2 m³ is compressed polytropically to 700 kPa and 290°C. Find the heat lost or gained.`,
    image: IMG + "p4-123.jpg",
    given: [r`P_1=100\ \text{kPa}`, r`T_1=283\ \text{K}`, r`V_1=0.2\ \text{m}^3`, r`P_2=700\ \text{kPa}`, r`T_2=563\ \text{K}`, r`R=2.0769`, r`c_v=3.1156`],
    steps: [
      S("Mass and final volume", [r`m=\frac{100(0.2)}{2.0769(283)}=0.03403\ \text{kg}`, r`V_2=V_1\frac{T_2P_1}{T_1P_2}=0.05684\ \text{m}^3`]),
      S("Exponent", [r`\frac{700}{100}=\left(\frac{0.2}{0.05684}\right)^n\ \Rightarrow\ n=1.547`]),
      S("Work input", [r`W_{b,in}=-\frac{mR(T_2-T_1)}{1-n}=36.19\ \text{kJ}`]),
      S("Heat transfer", [r`Q_{in}=mc_v(T_2-T_1)-W_{b,in}`, r`Q_{in}=0.03403(3.1156)(280)-36.19=-6.51\ \text{kJ}`])
    ],
    answer: [r`Q_{out}=6.51\ \text{kJ}`], note: "Negative Q in means heat is lost from the helium." }
];