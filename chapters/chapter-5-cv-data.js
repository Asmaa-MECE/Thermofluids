/* ===== Chapter 5 (Mass and Energy Analysis of Control Volumes) question banks =====
   MCQ:     Q("question", ["A","B","C","D"], indexOfRightOption, "why it is right / why the others fail")
            (optional 5th argument: why = ["why A is wrong", ...] for per-option feedback)
   Problem: { title, statement, given:[eq...], steps:[S(...)...], answer:[eq...], note:"optional" }
            each equation is plain LaTeX (no $ signs needed)
   Math: $...$ inline, $$...$$ centred. r`...` lets you type backslashes normally. */

const r = String.raw;
const Q = (q, options, answer, explain, why) => ({ q, options, answer, explain, why });
/* Solution step: S("heading", [equations...], "optional text") */
const S = (h, eq, text) => ({ h, eq: eq || [], text: text || "" });

window.MCQS = [
  /* ---------------- Section 1: Conservation of mass and flow work ---------------- */
  Q(r`For a steady-flow system, the rate of mass entering the control volume is:`,
    [r`Greater than the rate leaving`, r`Less than the rate leaving`, r`Equal to the rate leaving`, r`Always zero`], 2,
    r`In steady flow the mass inside the CV does not change with time, so $\dot m_{in}=\dot m_{out}$.`),
  Q(r`For a single-stream steady-flow device, the mass conservation equation is:`,
    [r`$\rho_1A_1=\rho_2A_2$`, r`$\rho_1A_1V_1=\rho_2A_2V_2$`, r`$A_1V_1=\rho_2V_2$`, r`$\rho_1V_1=\rho_2V_2$`], 1,
    r`Mass flow rate is $\dot m=\rho AV$, and it is the same at inlet and exit. The other options drop a term, so their units do not match.`),
  Q(r`For incompressible steady flow through a single inlet and outlet:`,
    [r`$A_1V_1=A_2V_2$`, r`$A_1/V_1=A_2/V_2$`, r`$A_1=A_2$ regardless of velocity`, r`$V_1=0$`], 0,
    r`With constant density, $\rho$ cancels from $\rho A_1V_1=\rho A_2V_2$, leaving constant volume flow rate.`),
  Q(r`Flow work is defined as:`,
    [r`The work required to rotate a shaft`, r`The work required to push fluid into or out of a control volume`, r`The work produced by a turbine`, r`The work caused by elevation changes`], 1,
    r`Flow work (flow energy) is the work needed to push fluid across the control surface. Shaft work is a separate quantity.`),
  Q(r`The specific flow work is expressed as:`,
    [r`$Pv$`, r`$P/v$`, r`$u+Pv$`, r`$V^2/2$`], 0,
    r`$w_{flow}=Pv$ (kJ/kg). $u+Pv$ is the enthalpy $h$, and $V^2/2$ is kinetic energy.`),
  Q(r`The total energy of a flowing fluid per unit mass can be expressed as:`,
    [r`$u+V^2/2+gz$`, r`$h+V^2/2+gz$`, r`$Pv+ke$`, r`$u+gz$ only`], 1,
    r`$\theta=u+Pv+ke+pe=h+V^2/2+gz$. Option A is the energy of a non-flowing fluid (no flow work).`),
  Q(r`Why is enthalpy used in the energy analysis of flowing fluids?`,
    [r`It eliminates kinetic energy`, r`It automatically accounts for flow energy`, r`It eliminates potential energy`, r`It represents shaft work`], 1,
    r`Since $h=u+Pv$, using $h$ in place of $u$ builds the flow work $Pv$ into the energy carried by the stream.`),
  Q(r`Compared with a nonflowing fluid, a flowing fluid has an additional energy contribution associated with:`,
    [r`Chemical energy`, r`Nuclear energy`, r`Flow energy`, r`Electrical resistance`], 2,
    r`Pushing fluid across the boundary requires flow work, so a flowing fluid carries flow energy $Pv$ in addition to $u$, $ke$ and $pe$.`),

  /* ---------------- Section 2: Steady-flow energy equation ---------------- */
  Q(r`Under steady-state conditions, the rate of change of energy inside the control volume is:`,
    [r`Maximum`, r`Minimum`, r`Zero`, r`Equal to the heat transfer rate`], 2,
    r`Steady means nothing inside the CV changes with time, so $dE_{CV}/dt=0$.`),
  Q(r`In the steady-flow energy equation, $\dot Q$ represents:`,
    [r`Net heat transferred into the system`, r`Net work produced by the system`, r`Mass flow rate`, r`Internal energy`], 0,
    r`$\dot Q$ is the net heat transfer rate, positive into the CV. $\dot W$ is the work term and $\dot m$ is the mass flow rate.`),
  Q(r`In the steady-flow energy equation, $\dot W$ represents:`,
    [r`Net work produced by the system`, r`Heat entering the system`, r`Flow work only`, r`Potential energy`], 0,
    r`With the chapter's sign convention, $\dot W$ is net work produced by (out of) the CV. Flow work is already inside the enthalpy terms.`),
  Q(r`When changes in kinetic and potential energies are negligible, the steady-flow energy equation per unit mass becomes:`,
    [r`$q+w=h_2-h_1$`, r`$q-w=h_2-h_1$`, r`$q-w=h_1+h_2$`, r`$q=w$`], 1,
    r`From $q-w=h_2-h_1+\Delta ke+\Delta pe$ with $\Delta ke\approx\Delta pe\approx0$. The sign on $w$ is negative because $w$ is work out.`),
  Q(r`Under steady operation, the only forms of work a simple compressible system may involve are:`,
    [r`Boundary work and flow work`, r`Shaft work and electrical work`, r`Friction work and boundary work`, r`Potential work and kinetic work`], 1,
    r`Boundary work is zero for fixed-volume steady-flow devices, and flow work is already in $h$. Only shaft and electrical work remain.`),
  Q(r`Which of the following is a typical example of a steady-flow engineering device?`,
    [r`Inflating a balloon`, r`Charging a rigid tank`, r`A turbine operating continuously`, r`Filling a container that is initially empty`], 2,
    r`A continuously running turbine has constant conditions. The other three change the contents of the CV over time (unsteady).`),

  /* ---------------- Section 3: Nozzles and diffusers ---------------- */
  Q(r`The primary function of a nozzle is to:`,
    [r`Increase fluid pressure`, r`Increase fluid velocity`, r`Decrease fluid velocity`, r`Increase fluid density`], 1,
    r`A nozzle accelerates the fluid by dropping its pressure.`),
  Q(r`A nozzle increases fluid velocity mainly at the expense of:`,
    [r`Temperature only`, r`Pressure and enthalpy`, r`Potential energy only`, r`Mass flow rate`], 1,
    r`Kinetic energy gain $V_2^2/2-V_1^2/2$ comes from the drop in enthalpy ($h_1-h_2$), which goes along with the pressure drop. Mass flow rate stays constant.`),
  Q(r`A diffuser is designed to:`,
    [r`Increase velocity and decrease pressure`, r`Decrease velocity and increase pressure`, r`Increase both velocity and pressure`, r`Decrease both velocity and pressure`], 1,
    r`A diffuser is the opposite of a nozzle: it slows the fluid and raises its pressure.`),
  Q(r`For subsonic flow, the cross-sectional area of a nozzle:`,
    [r`Increases in the flow direction`, r`Decreases in the flow direction`, r`Remains constant`, r`First increases and then decreases`], 1,
    r`Subsonic nozzles are converging: the area shrinks to speed the flow up.`),
  Q(r`For supersonic flow, the cross-sectional area of a nozzle:`,
    [r`Decreases in the flow direction`, r`Increases in the flow direction`, r`Remains constant`, r`Becomes zero`], 1,
    r`Supersonic nozzles are diverging, the opposite of the subsonic case.`),
  Q(r`In an ideal nozzle, where heat transfer, work, and potential energy changes are negligible:`,
    [r`$h_1+V_1^2/2=h_2+V_2^2/2$`, r`$h_1=h_2$`, r`$V_1=V_2$`, r`$h_1+h_2=0$`], 0,
    r`With $q=w=\Delta pe=0$, the steady-flow equation reduces to conservation of stagnation enthalpy. $h_1=h_2$ would mean no velocity change.`),
  Q(r`In a nozzle, the fluid's enthalpy is mainly converted into:`,
    [r`Potential energy`, r`Kinetic energy`, r`Electrical energy`, r`Chemical energy`], 1,
    r`$h_1-h_2=(V_2^2-V_1^2)/2$: the enthalpy drop becomes kinetic energy.`),
  Q(r`In a diffuser, the decrease in kinetic energy is mainly converted into:`,
    [r`Internal energy and increased enthalpy`, r`Shaft work`, r`Electrical energy`, r`Mass flow rate`], 0,
    r`A diffuser has no work output, so the lost kinetic energy raises the enthalpy ($h_2=h_1+(V_1^2-V_2^2)/2$) and the temperature and pressure rise.`),

  /* ---------------- Section 4: Turbines and compressors ---------------- */
  Q(r`A turbine is a device that:`,
    [r`Consumes shaft work to increase pressure`, r`Produces shaft work from the fluid`, r`Reduces pressure without producing work`, r`Increases fluid velocity only`], 1,
    r`In a turbine the fluid expands and delivers shaft work to a rotating shaft.`),
  Q(r`As fluid passes through a turbine, its pressure and temperature generally:`,
    [r`Increase`, r`Remain constant`, r`Decrease`, r`Become zero`], 2,
    r`Expansion through the turbine lowers both pressure and temperature (enthalpy), since the work output comes from the fluid's enthalpy.`),
  Q(r`A compressor is a device that:`,
    [r`Produces work from the fluid`, r`Increases fluid pressure by adding work`, r`Reduces pressure without work`, r`Converts kinetic energy into potential energy`], 1,
    r`A compressor takes work input to raise the pressure of a gas.`),
  Q(r`The work supplied to a compressor is generally provided through:`,
    [r`A rotating shaft`, r`Heat transfer only`, r`Gravity`, r`A nozzle`], 0,
    r`Compressors are driven by a rotating shaft (e.g. from an electric motor or turbine).`),
  Q(r`In a typical insulated turbine or compressor, heat transfer is assumed negligible because:`,
    [r`The temperature is constant`, r`The device is insulated`, r`The fluid has no enthalpy`, r`The mass flow rate is zero`], 1,
    r`Insulation (and the short residence time of the fluid) makes the device approximately adiabatic, so $\dot Q\approx0$. Temperature is not constant, and the fluid certainly has enthalpy.`),
  Q(r`Which statement correctly distinguishes a turbine from a compressor?`,
    [r`Both produce shaft work`, r`Both consume shaft work`, r`A turbine produces work, while a compressor requires work input`, r`A turbine increases pressure, while a compressor decreases pressure`], 2,
    r`The turbine expands the fluid (work out, pressure falls). The compressor does the opposite (work in, pressure rises). Option D has them reversed.`),

  /* ---------------- Section 5: Throttling valves ---------------- */
  Q(r`A throttling valve primarily causes:`,
    [r`A significant pressure drop`, r`A significant pressure increase`, r`An increase in shaft work`, r`An increase in mass flow rate`], 0,
    r`Throttling devices (valves, porous plugs, capillary tubes) restrict the flow and cause a large pressure drop with no work.`),
  Q(r`A throttling valve is generally assumed to operate:`,
    [r`With large heat transfer`, r`Adiabatically`, r`With significant shaft work`, r`At constant pressure`], 1,
    r`The device is small, so there is little time and area for heat transfer ($q\approx0$). There is no shaft work, and the pressure clearly changes.`),
  Q(r`For a throttling process under negligible kinetic and potential energy changes:`,
    [r`$h_1=h_2$`, r`$h_1>h_2$ always`, r`$h_1<h_2$ always`, r`$h_1+h_2=0$`], 0,
    r`With $q=w=\Delta ke=\Delta pe=0$, the energy equation gives $h_2=h_1$.`),
  Q(r`A throttling device is also known as an:`,
    [r`Isothermal device`, r`Isobaric device`, r`Isenthalpic device`, r`Isentropic device`], 2,
    r`Because $h_1=h_2$, throttling is isenthalpic. Pressure drops, entropy increases, and temperature may change.`),
  Q(r`Which of the following applications commonly uses throttling devices?`,
    [r`Refrigeration and air conditioning`, r`Electric power generation using turbines`, r`Water pumping`, r`Steam expansion in turbines`], 0,
    r`Refrigerators and air conditioners use expansion valves or capillary tubes to drop the refrigerant pressure and temperature.`),
  Q(r`What is the main difference between a turbine and a throttling valve?`,
    [r`Both produce shaft work`, r`A turbine produces work, while a throttling valve does not`, r`A throttling valve increases pressure`, r`A turbine has no pressure change`], 1,
    r`Both reduce pressure, but only the turbine converts the enthalpy drop into shaft work. In the valve, $h_1=h_2$.`),

  /* ---------------- Section 6: Mixing chambers and heat exchangers ---------------- */
  Q(r`A mixing chamber is used to:`,
    [r`Separate two fluids`, r`Mix two or more fluid streams`, r`Increase fluid velocity only`, r`Reduce pressure without mixing`], 1,
    r`A mixing chamber is where two or more streams combine into one.`),
  Q(r`For an insulated mixing chamber with negligible kinetic and potential energy changes, the energy balance is:`,
    [r`$\sum\dot m_ih_i=\sum\dot m_eh_e$`, r`$\sum\dot m_i=0$`, r`$\sum h_i=\sum h_e$ regardless of mass flow rate`, r`$\dot Q=\dot W$`], 0,
    r`With $\dot Q=\dot W=\Delta ke=\Delta pe=0$, the energy carried in equals the energy carried out. Each enthalpy must be weighted by its mass flow rate (option C ignores that).`),
  Q(r`A mixing chamber does not necessarily need to be a separate physical component because:`,
    [r`Mixing occurs only in large tanks`, r`An ordinary T-elbow or Y-elbow can serve as a mixing chamber`, r`Mixing requires a compressor`, r`Mixing occurs only at constant pressure`], 1,
    r`The term describes the function, not the hardware: a T-elbow where two pipes join is a mixing chamber.`),
  Q(r`A heat exchanger is a device in which:`,
    [r`Two fluids mix and exchange mass`, r`Two moving fluids exchange heat without mixing`, r`One fluid produces shaft work`, r`Fluid pressure is reduced through a valve`], 1,
    r`In a heat exchanger the two streams stay separate (usually in tubes) while energy passes from the hot to the cold stream. Mixing is the job of a mixing chamber.`),
  Q(r`When analyzing an entire heat exchanger as one control volume, the mass balance should consider:`,
    [r`Only one inlet and one outlet`, r`Two separate fluid streams`, r`No mass entering or leaving`, r`Only the hot-fluid stream`], 1,
    r`There are two streams, and each is conserved separately: $\dot m_1=\dot m_2$ and $\dot m_3=\dot m_4$.`),
  Q(r`When analyzing one stream of a heat exchanger separately, the energy balance includes:`,
    [r`Shaft work only`, r`Heat transfer`, r`No energy transfer`, r`Chemical energy only`], 1,
    r`Taking one stream as the CV makes the heat exchanged with the other stream appear as a $\dot Q$ term across its boundary.`),

  /* ---------------- Section 7: Pipe flow and unsteady-flow processes ---------------- */
  Q(r`Flow through pipes and ducts usually satisfies:`,
    [r`Steady-flow conditions`, r`Unsteady-flow conditions only`, r`Closed-system conditions`, r`Zero mass flow`], 0,
    r`Pipe and duct flow is typically steady, so the steady-flow equations apply.`),
  Q(r`Unlike steady-flow processes, unsteady-flow processes:`,
    [r`Continue indefinitely under constant conditions`, r`Start and end over a finite time period`, r`Have no mass transfer`, r`Always have constant internal energy`], 1,
    r`Unsteady (transient) processes, such as charging or discharging a tank, run for a finite time while the CV contents change.`),
  Q(r`Which of the following is an example of an unsteady-flow process?`,
    [r`A turbine operating continuously`, r`A compressor operating at steady conditions`, r`Charging a rigid vessel from a supply line`, r`Flow through a pipe under steady conditions`], 2,
    r`Charging a vessel changes the mass and state inside the CV with time. The other options are steady.`),
  Q(r`The uniform-state assumption means:`,
    [r`Fluid properties do not change with time`, r`Fluid properties do not change over the control volume at a given instant`, r`Fluid properties change across the control volume`, r`The mass inside the control volume is always constant`], 1,
    r`Uniform state: at any instant the state is the same throughout the CV (it may still change with time). Option A describes steady state instead.`),
  Q(r`The uniform-flow assumption at inlets and exits means:`,
    [r`Fluid properties are uniform across the cross section and do not change with time`, r`Fluid properties change continuously across the cross section`, r`Velocity is always zero`, r`Pressure is always zero`], 0,
    r`Uniform flow: at each inlet or exit, properties are uniform over the cross section and constant in time, so a single value of $h$ can be used.`),
  Q(r`During the charging of an insulated rigid tank with no work interaction and one inlet, the mass balance gives:`,
    [r`$m_i=m_1$`, r`$m_i=m_2$`, r`$m_i=0$`, r`$m_2=0$`], 1,
    r`Mass balance: $m_i-m_e=m_2-m_1$. With an initially evacuated tank and no exit, $m_i=m_2$ (the tank starts empty in the lecture's setup).`),
  Q(r`During the charging of an insulated rigid tank, the energy balance under the lecture's assumptions gives:`,
    [r`$m_ih_i=m_2u_2$`, r`$m_iu_i=m_2h_2$`, r`$m_ih_i=0$`, r`$m_2u_2=0$`], 0,
    r`With $Q=W=0$, no exit, negligible $ke$ and $pe$, and an initially empty tank ($m_1u_1=0$): $m_ih_i=m_2u_2$. The inlet stream carries enthalpy $h$, while the stored energy is internal energy $u$.`),
  Q(r`During the charging of an insulated rigid tank, the final temperature of the air in the tank is generally:`,
    [r`Lower than the inlet temperature`, r`Equal to the inlet temperature`, r`Higher than the inlet temperature`, r`Always zero`], 2,
    r`From $m_ih_i=m_2u_2$ we get $u_2=h_i=u_i+P_iv_i>u_i$, so the flow work raises the energy of the air and $T_2>T_i$.`),
  Q(r`During the discharging of a pressurized tank under the lecture's assumptions, the energy balance gives:`,
    [r`$m_eh_e=m_1u_1$`, r`$m_eu_e=m_1h_1$`, r`$m_1u_1=0$`, r`$m_eh_e=0$`], 0,
    r`Leaving mass carries enthalpy $h_e$ out of the tank, and the tank's initial internal energy is $m_1u_1$. Under the lecture's assumptions (adiabatic, no work, tank emptied) this gives $m_eh_e=m_1u_1$.`),
  Q(r`If the exit temperature changes during the discharge of a pressurized tank, the average exit enthalpy can be approximated by:`,
    [r`$h_{avg}=h_1-h_2$`, r`$h_{avg}=(h_1+h_2)/2$`, r`$h_{avg}=h_1\times h_2$`, r`$h_{avg}=h_1/h_2$`], 1,
    r`The exit enthalpy varies between its initial value $h_1$ and final value $h_2$, so the arithmetic mean $(h_1+h_2)/2$ is a reasonable estimate.`)
];

window.PROBLEMS = [
  /* ---------------- Steady-flow devices ---------------- */
  { title: "Deceleration of air in a diffuser (Ex. 5-4)",
    statement: r`Air at 10°C and 80 kPa enters the diffuser of a jet engine steadily with a velocity of 200 m/s. The inlet area of the diffuser is 0.4 m². The air leaves the diffuser with a velocity that is very small compared with the inlet velocity. Determine (a) the mass flow rate of the air and (b) the temperature of the air leaving the diffuser.`,
    given: [r`T_1=10^\circ\text{C}=283\ \text{K}`, r`P_1=80\ \text{kPa}`, r`V_1=200\ \text{m/s}`, r`A_1=0.4\ \text{m}^2`, r`V_2\approx0`],
    steps: [
      S("Specific volume at the inlet", [r`v_1=\frac{RT_1}{P_1}=\frac{(0.287)(283)}{80}=1.015\ \text{m}^3/\text{kg}`], "Ideal-gas relation for air."),
      S("Mass flow rate (a)", [r`\dot m=\frac{V_1A_1}{v_1}=\frac{(200)(0.4)}{1.015}=78.8\ \text{kg/s}`]),
      S("Energy balance", [r`h_2=h_1+\frac{V_1^2-V_2^2}{2}\approx h_1+\frac{V_1^2}{2}`], "Steady flow with $\\dot Q=\\dot W=\\Delta pe=0$ and negligible exit kinetic energy."),
      S("Exit enthalpy and temperature (b)", [r`h_1=283.14\ \text{kJ/kg}\ (\text{air table at }283\ \text{K})`, r`h_2=283.14+\frac{(200)^2}{2(1000)}=283.14+20=303.14\ \text{kJ/kg}`, r`T_2\approx303\ \text{K}`], "Divide by 1000 to convert m²/s² to kJ/kg.")
    ],
    answer: [r`\dot m=78.8\ \text{kg/s}`, r`T_2=303\ \text{K}\ (\approx30^\circ\text{C})`] },

  { title: "Acceleration of steam in a nozzle (Ex. 5-5)",
    statement: r`Steam at 250 psia and 700°F steadily enters a nozzle with an inlet area of 0.2 ft² at a rate of 10 lbm/s. It leaves at 200 psia with a velocity of 900 ft/s. Heat is lost from the nozzle to the surroundings at a rate of 1.2 Btu/lbm. Determine (a) the inlet velocity and (b) the exit temperature of the steam.`,
    given: [r`\dot m=10\ \text{lbm/s}`, r`A_1=0.2\ \text{ft}^2`, r`P_1=250\ \text{psia},\ T_1=700^\circ\text{F}`, r`P_2=200\ \text{psia},\ V_2=900\ \text{ft/s}`, r`q_{out}=1.2\ \text{Btu/lbm}`],
    steps: [
      S("Inlet properties", [r`v_1=2.6883\ \text{ft}^3/\text{lbm}`, r`h_1=1371.4\ \text{Btu/lbm}`], "Superheated steam table."),
      S("Inlet velocity (a)", [r`V_1=\frac{\dot m\,v_1}{A_1}=\frac{(10)(2.6883)}{0.2}=134.4\ \text{ft/s}`]),
      S("Energy balance per unit mass", [r`h_2=h_1-q_{out}-\frac{V_2^2-V_1^2}{2}`, r`h_2=1371.4-1.2-\frac{(900)^2-(134.4)^2}{2(25{,}037)}=1354.4\ \text{Btu/lbm}`], "Use 1 Btu/lbm = 25,037 ft²/s²."),
      S("Exit temperature (b)", [r`P_2=200\ \text{psia},\ h_2=1354.4\ \text{Btu/lbm}\ \Rightarrow\ T_2=662^\circ\text{F}`], "Read from the superheated steam table.")
    ],
    answer: [r`V_1=134.4\ \text{ft/s}`, r`T_2=662^\circ\text{F}`],
    note: "The source PDF prints the inlet velocity as 1344 ft/s, which is a slip. (10)(2.6883)/0.2 = 134.4 ft/s, and the 1354.4 Btu/lbm exit enthalpy only works with 134.4." },

  { title: "Air in an adiabatic nozzle (Problem 5-31)",
    statement: r`Air at 600 kPa and 500 K enters an adiabatic nozzle that has an inlet-to-exit area ratio of 2:1 with a velocity of 120 m/s. The exit velocity is 380 m/s. Determine (a) the exit temperature and (b) the exit pressure of the air.`,
    given: [r`P_1=600\ \text{kPa},\ T_1=500\ \text{K}`, r`V_1=120\ \text{m/s},\ V_2=380\ \text{m/s}`, r`A_1/A_2=2`, r`\dot Q=0`],
    steps: [
      S("Inlet enthalpy", [r`h_1=503.02\ \text{kJ/kg}`], "Air table at 500 K."),
      S("Exit enthalpy", [r`h_2=h_1-\frac{V_2^2-V_1^2}{2}=503.02-\frac{(380)^2-(120)^2}{2(1000)}=438.02\ \text{kJ/kg}`]),
      S("Exit temperature (a)", [r`T_2\approx436.5\ \text{K}`], "Interpolate in the air table at $h=438.02$ kJ/kg."),
      S("Exit pressure (b)", [r`\dot m_1=\dot m_2\ \Rightarrow\ \frac{V_1A_1}{v_1}=\frac{V_2A_2}{v_2},\quad v=\frac{RT}{P}`, r`P_2=P_1\left(\frac{A_1}{A_2}\right)\left(\frac{V_1}{V_2}\right)\left(\frac{T_2}{T_1}\right)=600(2)\left(\frac{120}{380}\right)\left(\frac{436.5}{500}\right)=331\ \text{kPa}`])
    ],
    answer: [r`T_2\approx437\ \text{K}`, r`P_2=331\ \text{kPa}`] },

  { title: "Refrigerant-134a in a diffuser (Problem 5-37)",
    statement: r`Refrigerant-134a enters a diffuser steadily as saturated vapor at 600 kPa with a velocity of 160 m/s, and leaves at 700 kPa and 40°C. The refrigerant is gaining heat at a rate of 2 kJ/s as it passes through the diffuser. If the exit area is 1.8 times the inlet area, determine (a) the exit velocity and (b) the mass flow rate of the refrigerant.`,
    given: [r`P_1=600\ \text{kPa (sat. vapor)},\ V_1=160\ \text{m/s}`, r`P_2=700\ \text{kPa},\ T_2=40^\circ\text{C}`, r`\dot Q_{in}=2\ \text{kJ/s}`, r`A_2=1.8A_1`],
    steps: [
      S("Properties from the R-134a tables", [r`v_1=0.034335\ \text{m}^3/\text{kg},\ h_1=262.46\ \text{kJ/kg}`, r`v_2=0.031696\ \text{m}^3/\text{kg},\ h_2=278.59\ \text{kJ/kg}`]),
      S("Exit velocity (a)", [r`\dot m=\frac{V_1A_1}{v_1}=\frac{V_2A_2}{v_2}\ \Rightarrow\ V_2=V_1\left(\frac{v_2}{v_1}\right)\left(\frac{A_1}{A_2}\right)`, r`V_2=160\left(\frac{0.031696}{0.034335}\right)\left(\frac{1}{1.8}\right)=82.1\ \text{m/s}`]),
      S("Energy balance", [r`\dot Q_{in}=\dot m\left[(h_2-h_1)+\frac{V_2^2-V_1^2}{2}\right]`, r`2=\dot m\left[(278.59-262.46)+\frac{(82.1)^2-(160)^2}{2(1000)}\right]=\dot m(6.70)`]),
      S("Mass flow rate (b)", [r`\dot m=\frac{2}{6.70}=0.298\ \text{kg/s}`])
    ],
    answer: [r`V_2=82.1\ \text{m/s}`, r`\dot m=0.298\ \text{kg/s}`] },

  { title: "Compressing air with a compressor (Ex. 5-6)",
    statement: r`Air at 100 kPa and 280 K is compressed steadily to 600 kPa and 400 K. The mass flow rate of the air is 0.02 kg/s, and a heat loss of 16 kJ/kg occurs during the process. Assuming the changes in kinetic and potential energies are negligible, determine the necessary power input to the compressor.`,
    given: [r`T_1=280\ \text{K},\ T_2=400\ \text{K}`, r`\dot m=0.02\ \text{kg/s}`, r`q_{out}=16\ \text{kJ/kg}`, r`\Delta ke=\Delta pe=0`],
    steps: [
      S("Enthalpies from the air table", [r`h_1=280.13\ \text{kJ/kg}`, r`h_2=400.98\ \text{kJ/kg}`]),
      S("Energy balance on the compressor", [r`\dot W_{in}=\dot m\,q_{out}+\dot m\,(h_2-h_1)`]),
      S("Power input", [r`\dot W_{in}=0.02(16)+0.02(400.98-280.13)=0.32+2.417`])
    ],
    answer: [r`\dot W_{in}=2.74\ \text{kW}`] },

  { title: "Power generation by a steam turbine (Ex. 5-7)",
    statement: r`The power output of an adiabatic steam turbine is 5 MW. Steam enters at 2 MPa and 400°C with 50 m/s at an elevation of 10 m, and leaves at 15 kPa with a quality of 90%, 180 m/s, and an elevation of 6 m. Determine (a) the change in kinetic energy, (b) the change in potential energy, (c) the change in enthalpy, (d) the work done per unit mass, and (e) the mass flow rate of the steam.`,
    given: [r`\dot W_{out}=5\ \text{MW}`, r`P_1=2\ \text{MPa},\ T_1=400^\circ\text{C},\ V_1=50\ \text{m/s},\ z_1=10\ \text{m}`, r`P_2=15\ \text{kPa},\ x_2=0.90,\ V_2=180\ \text{m/s},\ z_2=6\ \text{m}`, r`\dot Q=0`],
    steps: [
      S("Enthalpies", [r`h_1=3248.4\ \text{kJ/kg}`, r`h_2=h_f+x_2h_{fg}=225.94+0.90(2372.3)=2361.01\ \text{kJ/kg}`]),
      S("Change in enthalpy (c)", [r`\Delta h=h_2-h_1=2361.01-3248.4=-887.39\ \text{kJ/kg}`]),
      S("Change in kinetic energy (a)", [r`\Delta ke=\frac{V_2^2-V_1^2}{2}=\frac{(180)^2-(50)^2}{2(1000)}=14.95\ \text{kJ/kg}`]),
      S("Change in potential energy (b)", [r`\Delta pe=g(z_2-z_1)=\frac{9.81(6-10)}{1000}=-0.04\ \text{kJ/kg}`]),
      S("Work per unit mass (d)", [r`w_{out}=-(\Delta h+\Delta ke+\Delta pe)=-(-887.39+14.95-0.04)=872.48\ \text{kJ/kg}`], "Adiabatic, so $q=0$."),
      S("Mass flow rate (e)", [r`\dot m=\frac{\dot W_{out}}{w_{out}}=\frac{5000}{872.48}=5.73\ \text{kg/s}`])
    ],
    answer: [r`\Delta ke=14.95\ \text{kJ/kg}`, r`\Delta pe\approx-0.04\ \text{kJ/kg}`, r`\Delta h=-887.39\ \text{kJ/kg}`, r`w_{out}=872.48\ \text{kJ/kg}`, r`\dot m=5.73\ \text{kg/s}`] },

  { title: "Steam turbine (Problem 5-48)",
    statement: r`Steam flows steadily through an adiabatic turbine at 12 kg/s. The inlet conditions are 4 MPa, 500°C and 80 m/s, and the exit conditions are 30 kPa, 92% quality and 50 m/s. Determine (a) the change in kinetic energy, (b) the power output, and (c) the turbine inlet area.`,
    given: [r`\dot m=12\ \text{kg/s}`, r`P_1=4\ \text{MPa},\ T_1=500^\circ\text{C},\ V_1=80\ \text{m/s}`, r`P_2=30\ \text{kPa},\ x_2=0.92,\ V_2=50\ \text{m/s}`, r`\dot Q=0`],
    steps: [
      S("Properties", [r`v_1=0.086442\ \text{m}^3/\text{kg},\ h_1=3446.0\ \text{kJ/kg}`, r`h_2=h_f+x_2h_{fg}=289.27+0.92(2335.3)=2437.7\ \text{kJ/kg}`]),
      S("Change in kinetic energy (a)", [r`\Delta ke=\frac{V_2^2-V_1^2}{2}=\frac{(50)^2-(80)^2}{2(1000)}=-1.95\ \text{kJ/kg}`]),
      S("Power output (b)", [r`\dot W_{out}=\dot m\left[(h_1-h_2)-\Delta ke\right]=12\left[(3446.0-2437.7)+1.95\right]`, r`\dot W_{out}\approx12{,}100\ \text{kW}=12.1\ \text{MW}`], "Adiabatic turbine, $\\Delta pe$ neglected."),
      S("Inlet area (c)", [r`A_1=\frac{\dot m\,v_1}{V_1}=\frac{(12)(0.086442)}{80}=0.0130\ \text{m}^2`])
    ],
    answer: [r`\Delta ke=-1.95\ \text{kJ/kg}`, r`\dot W_{out}=12.1\ \text{MW}`, r`A_1=0.0130\ \text{m}^2`] },

  { title: "Compressor in a gas-turbine plant (Problem 5-56)",
    statement: r`Air enters the compressor of a gas-turbine plant at 100 kPa and 25°C with a low velocity and exits at 1 MPa and 347°C with a velocity of 90 m/s. The compressor is cooled at a rate of 1500 kJ/min, and the power input to the compressor is 250 kW. Determine the mass flow rate of air through the compressor.`,
    given: [r`P_1=100\ \text{kPa},\ T_1=25^\circ\text{C},\ V_1\approx0`, r`P_2=1\ \text{MPa},\ T_2=347^\circ\text{C},\ V_2=90\ \text{m/s}`, r`\dot Q_{out}=1500\ \text{kJ/min}=25\ \text{kW}`, r`\dot W_{in}=250\ \text{kW}`],
    steps: [
      S("Enthalpies from the air table", [r`h_1=298.2\ \text{kJ/kg}`, r`h_2=628.07\ \text{kJ/kg}`]),
      S("Energy balance", [r`\dot W_{in}-\dot Q_{out}=\dot m\left[(h_2-h_1)+\frac{V_2^2}{2}\right]`]),
      S("Solve for the mass flow rate", [r`250-25=\dot m\left[(628.07-298.2)+\frac{(90)^2}{2(1000)}\right]=\dot m(333.92)`, r`\dot m=\frac{225}{333.92}=0.674\ \text{kg/s}`])
    ],
    answer: [r`\dot m\approx0.674\ \text{kg/s}`] },

  /* ---------------- Throttling, mixing, heat exchangers ---------------- */
  { title: "Expansion of R-134a in a refrigerator (Ex. 5-8)",
    statement: r`Refrigerant-134a enters the capillary tube of a refrigerator as saturated liquid at 0.8 MPa and is throttled to a pressure of 0.12 MPa. Determine the quality of the refrigerant at the exit of the tube and the temperature drop during this process.`,
    given: [r`P_1=0.8\ \text{MPa (sat. liquid)}`, r`P_2=0.12\ \text{MPa}`, r`h_1=95.48\ \text{kJ/kg}`],
    steps: [
      S("Throttling is isenthalpic", [r`h_2=h_1=95.48\ \text{kJ/kg}`], "Adiabatic, no work, negligible $\\Delta ke$ and $\\Delta pe$."),
      S("Properties at 0.12 MPa", [r`h_f=22.47\ \text{kJ/kg},\quad h_g=236.99\ \text{kJ/kg}`, r`T_{sat}=-22.32^\circ\text{C}`], "Since $h_f<h_2<h_g$, the exit is a saturated mixture."),
      S("Exit quality", [r`x_2=\frac{h_2-h_f}{h_g-h_f}=\frac{95.48-22.47}{236.99-22.47}=0.340`]),
      S("Temperature drop", [r`T_1=T_{sat@0.8\ \text{MPa}}=31.31^\circ\text{C}`, r`\Delta T=T_2-T_1=-22.32-31.31=-53.63^\circ\text{C}`])
    ],
    answer: [r`x_2=0.340`, r`\Delta T=-53.63^\circ\text{C}`], note: "The refrigerant temperature drops by 53.63°C." },

  { title: "Throttling steam through an insulated valve (Problem 5-65)",
    statement: r`Steam at 8 MPa and 350°C is throttled through a well-insulated valve to a pressure of 2 MPa. Determine the final temperature of the steam.`,
    given: [r`P_1=8\ \text{MPa},\ T_1=350^\circ\text{C}`, r`P_2=2\ \text{MPa}`],
    steps: [
      S("Throttling is isenthalpic", [r`h_2=h_1`], "$\\dot Q=\\dot W=\\Delta ke=\\Delta pe=0$ for the insulated valve."),
      S("Inlet enthalpy", [r`h_1=2988.1\ \text{kJ/kg}`], "Superheated steam table at 8 MPa and 350°C."),
      S("Exit temperature", [r`P_2=2\ \text{MPa},\ h_2=2988.1\ \text{kJ/kg}\ \Rightarrow\ T_2=285^\circ\text{C}`], "Interpolate in the 2 MPa superheated table between 250°C and 300°C.")
    ],
    answer: [r`T_2=285^\circ\text{C}`] },

  { title: "Mixing hot and cold water in a shower (Ex. 5-9)",
    statement: r`Consider an ordinary shower where hot water at 140°F is mixed with cold water at 50°F. If it is desired that a steady stream of warm water at 110°F be supplied, determine the ratio of the mass flow rates of the hot to cold water. Assume the heat losses from the mixing chamber to be negligible and the mixing to take place at a pressure of 20 psia.`,
    given: [r`T_{hot}=140^\circ\text{F},\ T_{cold}=50^\circ\text{F},\ T_{out}=110^\circ\text{F}`, r`P=20\ \text{psia}`, r`\dot Q=\dot W=0`],
    steps: [
      S("Mass balance", [r`\dot m_{hot}+\dot m_{cold}=\dot m_{out}`]),
      S("Energy balance", [r`\dot m_{hot}h_{hot}+\dot m_{cold}h_{cold}=\dot m_{out}h_{out}`], "Substitute $\\dot m_{out}$ from the mass balance and divide by $\\dot m_{cold}$."),
      S("Solve for the ratio", [r`y=\frac{\dot m_{hot}}{\dot m_{cold}}=\frac{h_{out}-h_{cold}}{h_{hot}-h_{out}}`]),
      S("Compressed-liquid approximation", [r`h\approx h_{f@T}`, r`h_{hot}=107.99,\ h_{cold}=18.07,\ h_{out}=78.02\ \text{Btu/lbm}`], "Use the saturated-liquid value at the same temperature."),
      S("Ratio", [r`y=\frac{78.02-18.07}{107.99-78.02}=2.00`])
    ],
    answer: [r`\dot m_{hot}/\dot m_{cold}=2.00`], note: "Two kilograms of hot water are needed for every kilogram of cold water." },

  { title: "Adiabatic open feedwater heater (Problem 5-76)",
    statement: r`Steam at 100 kPa and 160°C (0.2 kg/s) is mixed with water at 100 kPa and 50°C (10 kg/s) in an adiabatic mixing chamber. The mixture leaves at 100 kPa and 60°C through a pipe of 0.03 m diameter. Determine the outlet mass flow rate and the outlet velocity.`,
    given: [r`\dot m_1=0.2\ \text{kg/s (steam)}`, r`\dot m_2=10\ \text{kg/s (water)}`, r`P_3=100\ \text{kPa},\ T_3=60^\circ\text{C}`, r`D=0.03\ \text{m}`],
    steps: [
      S("Mass balance", [r`\dot m_{out}=\dot m_1+\dot m_2=0.2+10=10.2\ \text{kg/s}`]),
      S("Specific volume at the outlet", [r`v_3\approx v_{f@60^\circ\text{C}}=0.001017\ \text{m}^3/\text{kg}`], "Compressed liquid, so use the saturated-liquid value at the same temperature."),
      S("Pipe area", [r`A=\frac{\pi D^2}{4}=\frac{\pi(0.03)^2}{4}=7.07\times10^{-4}\ \text{m}^2`]),
      S("Outlet velocity", [r`V_{out}=\frac{\dot m\,v_3}{A}=\frac{(10.2)(0.001017)}{7.07\times10^{-4}}=14.7\ \text{m/s}`])
    ],
    answer: [r`\dot m_{out}=10.2\ \text{kg/s}`, r`V_{out}=14.7\ \text{m/s}`] },

  { title: "Cooling R-134a by water in a condenser (Ex. 5-10)",
    statement: r`Refrigerant-134a is to be cooled by water in a condenser. The refrigerant enters the condenser with a mass flow rate of 6 kg/min at 1 MPa and 70°C and leaves at 35°C. The cooling water enters at 300 kPa and 15°C and leaves at 25°C. Neglecting any pressure drops, determine (a) the mass flow rate of the cooling water required and (b) the heat transfer rate from the refrigerant to the water.`,
    given: [r`\dot m_R=6\ \text{kg/min}`, r`R\text{-}134a:\ 1\ \text{MPa},\ 70^\circ\text{C}\to35^\circ\text{C}`, r`\text{water}:\ 15^\circ\text{C}\to25^\circ\text{C}`],
    steps: [
      S("Enthalpies", [r`\text{water: }h_3=62.982,\ h_4=104.83\ \text{kJ/kg}`, r`R\text{-}134a:\ h_1=303.87,\ h_2=100.88\ \text{kJ/kg}`]),
      S("Energy balance on the whole heat exchanger (a)", [r`\dot m_w(h_4-h_3)=\dot m_R(h_1-h_2)`, r`\dot m_w=\frac{6(303.87-100.88)}{104.83-62.982}=29.1\ \text{kg/min}`], "Both streams are inside the control volume, so heat exchange with the surroundings is zero."),
      S("Heat transfer to the water (b)", [r`\dot Q=\dot m_w(h_4-h_3)=29.1(104.83-62.982)=1218\ \text{kJ/min}`, r`\dot Q=\frac{1218}{60}\approx20.3\ \text{kW}`], "Taking the water stream alone as the control volume.")
    ],
    answer: [r`\dot m_w=29.1\ \text{kg/min}`, r`\dot Q=1218\ \text{kJ/min}\ (\approx20.3\ \text{kW})`] },

  /* ---------------- Duct flow and unsteady flow ---------------- */
  { title: "Electric heating of air in a house (Ex. 5-11)",
    statement: r`The electric heating systems used in many houses consist of a simple duct with resistance wires. Air is heated as it flows over the resistance wires. Consider a 15-kW electric heating system. Air enters the heating section at 100 kPa and 17°C with a volume flow rate of 150 m³/min. If heat is lost from the air in the duct at a rate of 200 W, determine the exit temperature of air.`,
    given: [r`\dot W_{in}=15\ \text{kW}`, r`P_1=100\ \text{kPa},\ T_1=17^\circ\text{C}`, r`\dot V_1=150\ \text{m}^3/\text{min}`, r`\dot Q_{out}=0.2\ \text{kW}`],
    steps: [
      S("Specific volume", [r`v_1=\frac{RT_1}{P_1}=\frac{(0.287)(290)}{100}=0.832\ \text{m}^3/\text{kg}`]),
      S("Mass flow rate", [r`\dot m=\frac{\dot V_1}{v_1}=\frac{150/60}{0.832}\approx3.0\ \text{kg/s}`]),
      S("Energy balance", [r`\dot W_{in}-\dot Q_{out}=\dot m\,c_p\,(T_2-T_1)`], "Air is treated as an ideal gas with constant $c_p=1.005$ kJ/kg·K."),
      S("Exit temperature", [r`15-0.2=(3.0)(1.005)(T_2-17)`, r`T_2=21.9^\circ\text{C}`])
    ],
    answer: [r`T_2=21.9^\circ\text{C}`] },

  { title: "Hair dryer (Problem 5-108)",
    statement: r`A hair dryer is basically a duct in which a few layers of electric resistors are placed. A small fan pulls the air in and forces it through the resistors where it is heated. Air enters a 1200-W hair dryer at 100 kPa and 22°C and leaves at 47°C. The cross-sectional area of the hair dryer at the exit is 60 cm². Neglecting the power consumed by the fan and the heat losses through the walls of the hair dryer, determine (a) the volume flow rate of air at the inlet and (b) the velocity of the air at the exit.`,
    given: [r`\dot W_e=1200\ \text{W}`, r`P=100\ \text{kPa}`, r`T_1=22^\circ\text{C},\ T_2=47^\circ\text{C}`, r`A_2=60\ \text{cm}^2=0.006\ \text{m}^2`],
    steps: [
      S("Mass flow rate from the energy balance", [r`\dot W_e=\dot m\,c_p(T_2-T_1)\ \Rightarrow\ \dot m=\frac{1.2}{(1.005)(47-22)}=0.04776\ \text{kg/s}`]),
      S("Inlet volume flow rate (a)", [r`v_1=\frac{RT_1}{P}=\frac{(0.287)(295)}{100}=0.8467\ \text{m}^3/\text{kg}`, r`\dot V_1=\dot m\,v_1=(0.04776)(0.8467)=0.0404\ \text{m}^3/\text{s}`]),
      S("Exit velocity (b)", [r`v_2=\frac{RT_2}{P}=\frac{(0.287)(320)}{100}=0.9184\ \text{m}^3/\text{kg}`, r`V_2=\frac{\dot m\,v_2}{A_2}=\frac{(0.04776)(0.9184)}{0.006}=7.31\ \text{m/s}`])
    ],
    answer: [r`\dot V_1=0.0404\ \text{m}^3/\text{s}`, r`V_2=7.31\ \text{m/s}`] },

  { title: "Charging a rigid tank with steam (Ex. 5-12)",
    statement: r`A rigid, insulated tank that is initially evacuated is connected through a valve to a supply line that carries steam at 1 MPa and 300°C. Now the valve is opened, and steam is allowed to flow slowly into the tank until the pressure reaches 1 MPa, at which point the valve is closed. Determine the final temperature of the steam in the tank.`,
    given: [r`P_{line}=1\ \text{MPa},\ T_{line}=300^\circ\text{C}`, r`m_1=0\ (\text{evacuated})`, r`P_2=1\ \text{MPa}`, r`Q=W=0`],
    steps: [
      S("Mass balance", [r`m_{in}=m_2`], "No mass leaves and the tank starts empty."),
      S("Energy balance", [r`m_{in}h_{in}=m_2u_2`, r`u_2=h_{in}`], "The flow energy of the entering steam becomes internal energy of the stored steam."),
      S("Supply enthalpy", [r`h_{in}=3051.6\ \text{kJ/kg}\ (1\ \text{MPa},\ 300^\circ\text{C})`]),
      S("Final temperature", [r`P_2=1\ \text{MPa},\ u_2=3051.6\ \text{kJ/kg}\ \Rightarrow\ T_2=456.1^\circ\text{C}`], "Read from the superheated steam table.")
    ],
    answer: [r`T_2=456.1^\circ\text{C}`], note: "The final tank temperature is higher than the supply temperature (300°C) because of the flow work." },

  { title: "Discharge of heated air at constant temperature (Ex. 5-13)",
    statement: r`A rigid, insulated 8-m³ tank contains air at 600 kPa and 400 K. A valve is opened and air is allowed to escape until the pressure inside drops to 200 kPa. An electric heater inside the tank keeps the air temperature at 400 K. Determine the electrical energy supplied to the air during this process.`,
    given: [r`V=8\ \text{m}^3`, r`P_1=600\ \text{kPa},\ P_2=200\ \text{kPa}`, r`T=400\ \text{K (constant)}`, r`R=0.287\ \text{kJ/kg·K}`],
    steps: [
      S("Initial and final mass", [r`m_1=\frac{P_1V}{RT}=\frac{(600)(8)}{(0.287)(400)}=41.81\ \text{kg}`, r`m_2=\frac{P_2V}{RT}=\frac{(200)(8)}{(0.287)(400)}=13.94\ \text{kg}`]),
      S("Mass that escaped", [r`m_{out}=m_1-m_2=27.87\ \text{kg}`]),
      S("Properties at 400 K", [r`h=400.98\ \text{kJ/kg},\quad u=286.16\ \text{kJ/kg}`]),
      S("Energy balance", [r`W_{e,in}-m_{out}h_e=m_2u_2-m_1u_1`, r`W_{e,in}=m_{out}h+m_2u-m_1u`]),
      S("Electrical energy", [r`W_{e,in}=(27.87)(400.98)+(13.94)(286.16)-(41.81)(286.16)=3200\ \text{kJ}`, r`W_{e,in}=\frac{3200}{3600}=0.889\ \text{kWh}`])
    ],
    answer: [r`W_{e,in}=3200\ \text{kJ}=0.889\ \text{kWh}`] },

  { title: "Filling a tank with steam (Problem 5-114)",
    statement: r`A 2-m³ rigid insulated tank initially contains saturated water vapor at 1 MPa. The tank is connected by a valve to a supply line that carries steam at 400°C. The valve is opened and steam is allowed to flow into the tank until the pressure reaches 2 MPa, at which point the temperature inside is 300°C. Determine (a) the mass of the steam that has entered and (b) the pressure of the steam in the supply line.`,
    given: [r`V=2\ \text{m}^3`, r`\text{initial: sat. vapor at }1\ \text{MPa}`, r`\text{final: }2\ \text{MPa},\ 300^\circ\text{C}`, r`T_{line}=400^\circ\text{C}`],
    steps: [
      S("Initial and final states", [r`v_1=0.19436\ \text{m}^3/\text{kg},\ u_1=2582.8\ \text{kJ/kg}`, r`v_2=0.12551\ \text{m}^3/\text{kg},\ u_2=2773.2\ \text{kJ/kg}`]),
      S("Initial and final mass", [r`m_1=\frac{V}{v_1}=\frac{2}{0.19436}=10.29\ \text{kg}`, r`m_2=\frac{V}{v_2}=\frac{2}{0.12551}=15.94\ \text{kg}`]),
      S("Mass that entered (a)", [r`m_{in}=m_2-m_1=15.94-10.29=5.645\ \text{kg}`]),
      S("Energy balance", [r`m_{in}h_{in}=m_2u_2-m_1u_1`, r`h_{in}=\frac{(15.94)(2773.2)-(10.29)(2582.8)}{5.645}=3120.3\ \text{kJ/kg}`], "Insulated tank with no work, and no mass leaving."),
      S("Supply pressure (b)", [r`T_{in}=400^\circ\text{C},\ h_{in}=3120.3\ \text{kJ/kg}\ \Rightarrow\ P_{in}=8931\ \text{kPa}`], "Interpolate in the superheated table at 400°C.")
    ],
    answer: [r`m_{in}=5.645\ \text{kg}`, r`P_{supply}=8931\ \text{kPa}\ (8.931\ \text{MPa})`] },

  { title: "Draining saturated liquid water from a heated tank (Problem 5-125)",
    statement: r`A rigid 0.3-m³ tank is filled with saturated liquid water at 200°C. A valve at the bottom of the tank is opened, and liquid is withdrawn from the tank. Heat is transferred to the water such that the temperature in the tank remains constant. Determine the amount of heat that must be transferred by the time one-half of the total mass has been withdrawn.`,
    given: [r`V=0.3\ \text{m}^3`, r`T=200^\circ\text{C (constant), initially sat. liquid}`, r`m_{out}=\tfrac12m_1`],
    steps: [
      S("Properties at 200°C", [r`v_f=0.001157\ \text{m}^3/\text{kg},\ u_f=850.46\ \text{kJ/kg},\ h_f=852.26\ \text{kJ/kg}`, r`u_{fg}=1743.7\ \text{kJ/kg},\ v_g=0.12721\ \text{m}^3/\text{kg}`]),
      S("Initial and final mass", [r`m_1=\frac{V}{v_f}=\frac{0.3}{0.001157}=259.4\ \text{kg}`, r`m_{out}=m_2=\frac{m_1}{2}=129.7\ \text{kg}`]),
      S("Final state", [r`v_2=\frac{V}{m_2}=\frac{0.3}{129.7}=0.002313\ \text{m}^3/\text{kg}`, r`x_2=\frac{v_2-v_f}{v_g-v_f}=0.009171`, r`u_2=u_f+x_2u_{fg}=866.46\ \text{kJ/kg}`], "The tank is now a saturated mixture at 200°C."),
      S("Energy balance", [r`Q_{in}-m_{out}h_e=m_2u_2-m_1u_1`, r`Q_{in}=m_{out}h_e+m_2u_2-m_1u_1`], "The liquid leaving the bottom is saturated liquid, so $h_e=h_f$."),
      S("Heat transfer", [r`Q_{in}=(129.7)(852.26)+(129.7)(866.46)-(259.4)(850.46)\approx2308\ \text{kJ}`])
    ],
    answer: [r`Q_{in}=2308\ \text{kJ}`],
    note: "The source PDF labels 1743.7 kJ/kg as h_fg. At 200°C that value is u_fg, and it is the one that belongs in the u_2 calculation." }
];