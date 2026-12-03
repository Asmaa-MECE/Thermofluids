/* ===== Chapter 6 (The Second Law) question banks =====
   MCQ:     Q("question", ["A","B","C","D"], indexOfRightOption, "why it is right / why the others fail")
            (optional 5th argument: why = ["why A is wrong", ...] for per-option feedback)
   Problem: { title, statement, given:[eq...], steps:[S(...)...], answer:[eq...], note:"optional" }
            each equation is plain LaTeX (no $ signs needed); add image: "img/ch6/x.jpg" if needed
   Math: $...$ inline, $$...$$ centred. r`...` lets you type backslashes normally. */

const r = String.raw;
const Q = (q, options, answer, explain, why) => ({ q, options, answer, explain, why });
/* Solution step: S("heading", [equations...], "optional text") */
const S = (h, eq, text) => ({ h, eq: eq || [], text: text || "" });

window.MCQS = [
  /* ---- Part A: fundamentals and reservoirs ---- */
  Q("What is the main purpose of the Second Law of Thermodynamics?",
    ["To determine the amount of energy in a system", "To determine the direction in which a process can occur", "To calculate the mass of a system", "To explain conservation of mass"], 1,
    "The Second Law tells us which way a process can go. Energy quantity is the First Law's job, and mass conservation is a separate principle."),
  Q("Which statement best describes the difference between the First and Second Laws?",
    ["The First Law determines direction, while the Second Law determines energy quantity.", "Both laws only describe energy conservation.", "The First Law concerns energy conservation, while the Second Law determines process direction and limitations.", "The Second Law replaces the First Law."], 2,
    "The First Law counts energy, the Second Law gives direction and limits. Option A swaps the two, B ignores the Second Law, and D is false because both laws always apply together."),
  Q("A thermal energy reservoir is a body that:",
    ["Cannot transfer heat", "Changes temperature whenever heat is transferred", "Can transfer heat without a change in its temperature", "Always absorbs heat"], 2,
    "A reservoir is so large that its temperature stays practically constant while it gives or takes heat. It can both give and take heat, so A, B and D are wrong."),
  Q("A thermal energy reservoir that supplies heat is called a:",
    ["Sink", "Source", "Refrigerator", "Heat pump"], 1,
    "A reservoir that supplies heat is a source. A sink absorbs heat, and refrigerators and heat pumps are devices, not reservoirs."),
  Q("A thermal energy reservoir that absorbs heat is called a:",
    ["Source", "Heat engine", "Sink", "Compressor"], 2,
    "A reservoir that absorbs heat is a sink. A source supplies heat, and a heat engine and a compressor are devices."),
  Q("Why is a large body of water sometimes considered a thermal energy reservoir?",
    ["It cannot exchange energy with its surroundings.", "Its temperature changes significantly after receiving a small amount of heat.", "It can exchange heat while its temperature remains nearly constant.", "It always operates at absolute zero."], 2,
    "Its huge thermal capacity keeps the temperature nearly constant while it exchanges heat. A lake obviously can exchange energy, and it is far from absolute zero."),

  /* ---- Part B: heat engines and Kelvin-Planck ---- */
  Q("The primary function of a heat engine is to:",
    ["Convert work completely into heat", "Convert part of the supplied heat into work", "Transfer heat from a cold reservoir to a hot reservoir without work", "Eliminate heat rejection"], 1,
    "A heat engine turns part of the heat it receives into work. Work to heat is easy and not an engine's goal, C describes an impossible device (Clausius), and heat rejection can never be eliminated."),
  Q("A typical heat engine operates between:",
    ["One thermal reservoir only", "Two reservoirs at the same temperature", "A high-temperature source and a low-temperature sink", "Two work-producing systems"], 2,
    "It needs a hot source to take heat from and a cold sink to reject heat to. One reservoir, or two at the same temperature, cannot produce net work."),
  Q("Which of the following represents the energy balance of a cyclic heat engine?",
    [r`$W_{net,out}=Q_L-Q_H$`, r`$W_{net,out}=Q_H-Q_L$`, r`$W_{net,out}=Q_H+Q_L$`, r`$W_{net,out}=0$`], 1,
    r`Over a cycle $\Delta U=0$, so net work equals heat in minus heat out: $W=Q_H-Q_L$. A gives a negative value, C adds the heats, and D would mean no output at all.`),
  Q("The thermal efficiency of a heat engine is defined as:",
    ["Heat rejected divided by heat supplied", "Net work output divided by heat supplied", "Heat supplied divided by net work output", "Net work output divided by heat rejected"], 1,
    "Efficiency is what you get (net work) over what you pay (heat supplied). The other options use the wrong quantities or are upside down."),
  Q("A heat engine receives 1000 kJ of heat and rejects 600 kJ. What is its net work output?",
    ["1600 kJ", "1000 kJ", "600 kJ", "400 kJ"], 3,
    "W = Q_H − Q_L = 1000 − 600 = 400 kJ. 1600 kJ wrongly adds the heats, and the others just copy the given numbers."),
  Q("For the heat engine in Question 11, the thermal efficiency is:",
    ["40%", "60%", "100%", "160%"], 0,
    "η = W/Q_H = 400/1000 = 0.40 = 40%. 60% is the fraction rejected, 100% is impossible, and no efficiency can exceed 100%."),
  Q("According to the Kelvin–Planck statement, it is impossible for a cyclic device to:",
    ["Reject heat to a low-temperature reservoir", "Produce work while receiving heat from a source", "Receive heat from a single reservoir and produce an equivalent net amount of work", "Operate between two thermal reservoirs"], 2,
    "Kelvin–Planck forbids a cycle that takes heat from ONE reservoir and converts it all into net work. Rejecting heat and using two reservoirs are exactly what real engines do."),
  Q("The Kelvin–Planck statement is mainly concerned with the limitations of:",
    ["Refrigerators", "Heat engines", "Heat exchangers", "Compressors"], 1,
    "Kelvin–Planck is the heat-engine statement. Refrigerators are covered by the Clausius statement."),
  Q("Why can a heat engine never have 100% thermal efficiency?",
    ["Because friction always exists", "Because the Second Law requires heat rejection", "Because the First Law is not satisfied", "Because the source temperature is always constant"], 1,
    "The cycle can only be completed by rejecting heat to a cold sink, by the Second Law. Friction is not the cause, because even ideal engines are limited. The First Law is satisfied.",
    ["Friction makes it worse, but even a frictionless engine is below 100%.", null, "The First Law is satisfied by any real engine.", "Source temperature has nothing to do with the limit."]),
  Q("The impossibility of a 100% efficient heat engine applies to:",
    ["Actual engines only", "Reversible engines only", "Idealized and actual heat engines", "Irreversible engines only"], 2,
    "It is a fundamental limit, so it holds for ideal (reversible) and real engines alike."),

  /* ---- Part C: refrigerators, heat pumps, Clausius ---- */
  Q("The main purpose of a refrigerator is to:",
    ["Transfer heat from a high-temperature region to a low-temperature region without work", "Transfer heat from a low-temperature region to a high-temperature region using work", "Convert all supplied work into useful heat", "Produce net work from a single reservoir"], 1,
    "A refrigerator pumps heat from cold to hot, and that needs work input. A happens by itself, C is not its goal, and D violates Kelvin–Planck."),
  Q("A heat pump is primarily designed to:",
    ["Cool a refrigerated space", "Supply heat to a warmer space", "Produce mechanical work", "Eliminate the need for energy input"], 1,
    "A heat pump's objective is delivering Q_H to the warm space. Cooling is the refrigerator's objective, and a heat pump consumes work rather than producing it."),
  Q("A refrigerator requires work input because:",
    ["Heat naturally flows from cold to hot", "Heat transfer from low to high temperature requires external assistance", "The First Law does not apply to refrigerators", "Its temperature must remain constant"], 1,
    "Heat flows from hot to cold by itself, so moving it the other way needs work. A is backwards, and the First Law applies to everything."),
  Q("The coefficient of performance (COP) of a refrigerator is:",
    [r`$Q_H/W_{net,in}$`, r`$W_{net,in}/Q_L$`, r`$Q_L/W_{net,in}$`, r`$Q_H/Q_L$`], 2,
    "COP_R = desired effect / cost = Q_L / W_in. Q_H/W_in is the heat-pump COP, and B is upside down."),
  Q("The coefficient of performance of a heat pump is:",
    [r`$Q_L/W_{net,in}$`, r`$Q_H/W_{net,in}$`, r`$W_{net,in}/Q_H$`, r`$Q_L/Q_H$`], 1,
    "COP_HP = Q_H / W_in because the desired effect is the heat delivered. Q_L/W_in is the refrigerator COP."),
  Q("Which relationship connects the COP of a refrigerator and a heat pump operating between the same reservoirs?",
    [r`$COP_{HP}=COP_R-1$`, r`$COP_{HP}=COP_R+1$`, r`$COP_{HP}=1/COP_R$`, r`$COP_{HP}=COP_R$`], 1,
    r`Since $Q_H=Q_L+W$, dividing by $W$ gives $COP_{HP}=COP_R+1$.`),
  Q("A refrigerator removes 300 kJ of heat using 100 kJ of work input. Its COP is:",
    ["0.33", "2", "3", "4"], 2,
    "COP_R = Q_L/W = 300/100 = 3. 0.33 is upside down, 2 would be Q_H−Q_L over W wrongly, and 4 is the heat-pump COP (400/100)."),
  Q("If a refrigerator has a COP of 4, its heat pump COP under the same operating conditions is:",
    ["3", "4", "5", "8"], 2,
    "COP_HP = COP_R + 1 = 5."),
  Q("According to the Clausius statement, it is impossible for a cyclic device to:",
    ["Transfer heat from a hot body to a cold body", "Transfer heat from a low-temperature body to a high-temperature body without any other effect", "Consume work while transferring heat", "Reject heat to the surroundings"], 1,
    "Clausius forbids moving heat from cold to hot with no other effect (no work input). Hot to cold happens naturally, and consuming work is how refrigerators do it."),
  Q("The Clausius statement is mainly related to:",
    ["Heat engines", "Refrigerators and heat pumps", "Turbines", "Boilers"], 1,
    "Clausius is the refrigerator and heat-pump statement; Kelvin–Planck is the heat-engine one."),
  Q("What is the relationship between the Kelvin–Planck and Clausius statements?",
    ["They contradict each other.", "They are independent laws.", "They are equivalent expressions of the Second Law.", "One applies only to ideal systems."], 2,
    "Violating one lets you build a device that violates the other, so they are equivalent."),

  /* ---- Part D: perpetual motion ---- */
  Q("A perpetual motion machine of the first kind (PMM1) violates:",
    ["The Second Law", "The First Law", "The Kelvin temperature scale", "The Carnot principle"], 1,
    "PMM1 creates energy, which breaks the First Law. PMM2 is the one that breaks the Second Law."),
  Q("A perpetual motion machine of the second kind (PMM2) violates:",
    ["The First Law", "Conservation of mass", "The Second Law", "The definition of temperature"], 2,
    "PMM2 conserves energy but breaks the Second Law, for example a single-reservoir engine with 100% efficiency."),
  Q("A machine that produces work without receiving an equivalent energy input is an example of:",
    ["PMM1", "PMM2", "A reversible engine", "A heat pump"], 0,
    "Work out with no matching energy in creates energy, so it is PMM1."),
  Q("A cyclic device that converts heat from a single reservoir completely into work would violate:",
    ["The First Law only", "The Kelvin–Planck statement", "The Clausius statement only", "The definition of a reservoir"], 1,
    "That is exactly what Kelvin–Planck forbids. The First Law is fine here since energy balances. (It would also violate Clausius indirectly, because the statements are equivalent.)"),

  /* ---- Part E: reversibility ---- */
  Q("A reversible process is a process that:",
    ["Occurs very quickly", "Can be reversed without leaving any change in the system and surroundings", "Always involves friction", "Must involve heat transfer"], 1,
    "Reversible means system and surroundings can both return to the original state with no trace. Speed and friction have nothing to do with it (friction makes a process irreversible)."),
  Q("Which of the following is a common cause of irreversibility?",
    ["Infinitesimal temperature difference", "Friction", "Quasi-static motion alone", "Perfect equilibrium"], 1,
    "Friction is one of the four classic irreversibilities. The other options are features of reversible or idealized processes."),
  Q("Heat transfer through a finite temperature difference is considered:",
    ["Reversible", "Irreversible", "Isothermal by definition", "Adiabatic by definition"], 1,
    "Only an infinitesimal ΔT is reversible. A finite ΔT is irreversible and reversing it needs a refrigerator and work."),
  Q("Which process is an example of irreversibility?",
    ["Gas mixing spontaneously", "Heat transfer through an infinitesimal temperature difference", "A frictionless process", "An ideal reversible cycle"], 0,
    "Spontaneous mixing is irreversible, since un-mixing needs work. The other three are reversible or ideal."),
  Q("Free expansion of a gas is considered irreversible because:",
    ["The gas does not change its volume.", "It occurs without resistance and cannot be reversed without leaving changes in the surroundings.", "It always occurs at constant temperature.", "It requires a heat engine."], 1,
    "Gas expanding into a vacuum does no boundary work, and restoring it needs work from the surroundings. The volume does change, and no engine is involved."),
  Q("An internally reversible process means that:",
    ["No irreversibility occurs outside the system boundaries.", "No irreversibility occurs within the system boundaries.", "No heat transfer occurs.", "The surroundings remain at absolute zero."], 1,
    "Internally reversible = nothing irreversible inside the boundary. Option A describes externally reversible."),
  Q("An externally reversible process means that:",
    ["No irreversibility occurs outside the system boundaries.", "No irreversibility occurs inside the system boundaries.", "The process must be adiabatic.", "The system must remain stationary."], 0,
    "Externally reversible = nothing irreversible in the surroundings. Option B describes internally reversible."),
  Q("A totally reversible process requires:",
    ["Internal reversibility only", "External reversibility only", "No irreversibility within the system or its surroundings", "Constant pressure throughout the process"], 2,
    "Totally reversible means both internally and externally reversible. One alone is not enough."),
  Q("Which statement about an adiabatic process is correct?",
    ["Every adiabatic process is reversible.", "Every adiabatic process is irreversible.", "An adiabatic process is not necessarily reversible.", "An adiabatic process must be isothermal."], 2,
    "Adiabatic only means Q = 0. Friction can still act, so it may be irreversible. Reversible adiabatic is a special case, and adiabatic does not mean isothermal."),

  /* ---- Part F: Carnot ---- */
  Q("The Carnot cycle consists of:",
    ["Two isothermal and two adiabatic reversible processes", "Two constant-pressure and two constant-volume processes", "Four irreversible processes", "Two isobaric and two isothermal processes"], 0,
    "Carnot = reversible isothermal expansion, reversible adiabatic expansion, reversible isothermal compression, reversible adiabatic compression."),
  Q("The Carnot cycle is important because it:",
    ["Represents the least efficient engine", "Provides the maximum possible efficiency between two specified temperature limits", "Eliminates the need for a low-temperature reservoir", "Converts all heat input into work"], 1,
    "It is the upper limit, so real engines are compared with it. It is the most efficient, still needs a cold sink, and cannot reach 100%."),
  Q("The reversed Carnot cycle is used as an ideal model for:",
    ["Heat engines only", "Refrigerators and heat pumps", "Boilers only", "Turbines only"], 1,
    "Running the cycle backwards uses work to move heat from cold to hot, which is a refrigerator or heat pump."),
  Q("According to the first Carnot principle:",
    ["All actual engines have the same efficiency.", "No heat engine is more efficient than a reversible engine operating between the same two reservoirs.", "A reversible engine has 100% efficiency.", "Heat engines do not need a sink."], 1,
    "The first principle sets the maximum: reversible is the best. Even a reversible engine is below 100%, and every engine needs a sink."),
  Q("According to the second Carnot principle:",
    ["All reversible heat engines operating between the same two reservoirs have the same thermal efficiency.", "All irreversible engines have the same efficiency.", "All engines have equal work output.", "Engine efficiency depends only on the working fluid."], 0,
    "The second principle says reversible engines between the same reservoirs have equal efficiency, whatever the working fluid. Option D is the opposite of the truth."),
  Q("The thermodynamic temperature scale is independent of:",
    ["The properties of the substance used to measure temperature", "The temperature of the hot reservoir", "The temperature of the cold reservoir", "The Second Law of Thermodynamics"], 0,
    "That is the point of the scale: it depends only on reversible heat ratios, not on any substance. It is based on the Second Law and the reservoir temperatures."),
  Q("The thermodynamic temperature scale discussed in the chapter is the:",
    ["Celsius scale", "Fahrenheit scale", "Kelvin scale", "Rankine scale"], 2,
    "The Kelvin scale is the thermodynamic scale. Rankine is its English-unit counterpart, but the chapter uses Kelvin."),
  Q("The maximum thermal efficiency of a reversible heat engine operating between two reservoirs is:",
    [r`$\eta_{th,rev}=1+\dfrac{T_L}{T_H}$`, r`$\eta_{th,rev}=1-\dfrac{T_L}{T_H}$`, r`$\eta_{th,rev}=\dfrac{T_H}{T_L}$`, r`$\eta_{th,rev}=\dfrac{T_L}{T_H}$`], 1,
    r`$\eta=1-Q_L/Q_H=1-T_L/T_H$ with absolute temperatures. A and C exceed 1, and D is the heat ratio, not the efficiency.`),
  Q(r`A reversible heat engine operates between $T_H=600\,K$ and $T_L=300\,K$. Its maximum thermal efficiency is:`,
    ["25%", "40%", "50%", "75%"], 2,
    "η = 1 − 300/600 = 0.5 = 50%. 25% and 75% come from mistakes with the ratio."),
  Q("A real irreversible heat engine operating between the same two temperature reservoirs as a reversible engine will have:",
    ["Higher thermal efficiency", "Equal thermal efficiency", "Lower thermal efficiency", "100% thermal efficiency"], 2,
    "Irreversibilities lower the efficiency, so real engines are below the Carnot value. Higher would violate the first Carnot principle, and 100% is impossible.")
];

window.PROBLEMS = [
  { title: "Net power of a heat engine (Ex. 6–1)",
    statement: r`Heat is transferred to a heat engine from a furnace at a rate of 80 MW. The rate of waste heat rejection to a nearby river is 50 MW. Determine (a) the net power output and (b) the thermal efficiency.`,
    given: [r`\dot Q_H = 80\ \text{MW}`, r`\dot Q_L = 50\ \text{MW}`],
    steps: [
      S("Net power output (a)", [r`\dot W_{net,out}=\dot Q_H-\dot Q_L=80-50=30\ \text{MW}`], "Energy balance for a heat engine."),
      S("Thermal efficiency (b)", [r`\eta_{th}=\frac{\dot W_{net,out}}{\dot Q_H}=\frac{30}{80}=0.375=37.5\%`])
    ],
    answer: [r`\dot W_{net,out}=30\ \text{MW}`, r`\eta_{th}=37.5\%`] },

  { title: "Fuel consumption of a car (Ex. 6–2)",
    statement: r`A car engine with a power output of 65 hp has a thermal efficiency of 24%. Determine the fuel consumption rate if the fuel has a heating value of 19,000 Btu/lbm. (1 hp = 2545 Btu/h)`,
    given: [r`\dot W=65\ \text{hp}`, r`\eta_{th}=0.24`, r`HV=19{,}000\ \text{Btu/lbm}`, r`1\ \text{hp}=2545\ \text{Btu/h}`],
    steps: [
      S("Convert the power", [r`\dot W_{net,out}=65(2545)=165{,}425\ \text{Btu/h}`]),
      S("Heat input rate", [r`\dot Q_H=\frac{\dot W_{net,out}}{\eta_{th}}=\frac{165{,}425}{0.24}=689{,}270\ \text{Btu/h}`]),
      S("Fuel consumption rate", [r`\dot m_{fuel}=\frac{\dot Q_H}{HV}=\frac{689{,}270\ \text{Btu/h}}{19{,}000\ \text{Btu/lbm}}=36.3\ \text{lbm/h}`], "The heating value is the energy released per unit mass of fuel.")
    ],
    answer: [r`\dot m_{fuel}=36.3\ \text{lbm/h}`] },

  { title: "Household refrigerator (Ex. 6–3)",
    statement: r`A household refrigerator with a COP of 1.2 removes heat from the refrigerated space at a rate of 60 kJ/min. Determine (a) the electric power consumed and (b) the rate of heat transfer to the kitchen air.`,
    given: [r`COP_R=1.2`, r`\dot Q_L=60\ \text{kJ/min}`],
    steps: [
      S("Power input (a)", [r`\dot W_{in}=\frac{\dot Q_L}{COP_R}=\frac{60}{1.2}=50\ \text{kJ/min}`, r`\dot W_{in}=\frac{50}{60}=0.833\ \text{kW}`], "Convert with 1 kW = 1 kJ/s = 60 kJ/min."),
      S("Heat rejected to the kitchen (b)", [r`\dot Q_H=\dot Q_L+\dot W_{in}=60+50=110\ \text{kJ/min}`])
    ],
    answer: [r`\dot W_{in}=0.833\ \text{kW}`, r`\dot Q_H=110\ \text{kJ/min}`] },

  { title: "Heating a house with a heat pump (Ex. 6–4)",
    statement: r`A heat pump maintains a house at 20°C. When the outdoor temperature drops to −2°C, the house loses heat at a rate of 80,000 kJ/h. The heat pump has a COP of 2.5. Determine (a) the power consumed by the heat pump and (b) the rate at which heat is absorbed from the outdoor air.`,
    given: [r`\dot Q_H=80{,}000\ \text{kJ/h}`, r`COP_{HP}=2.5`],
    steps: [
      S("Power input (a)", [r`\dot W_{in}=\frac{\dot Q_H}{COP_{HP}}=\frac{80{,}000}{2.5}=32{,}000\ \text{kJ/h}`, r`\dot W_{in}=\frac{32{,}000}{3600}=8.89\ \text{kW}`]),
      S("Heat absorbed from outdoor air (b)", [r`\dot Q_L=\dot Q_H-\dot W_{in}=80{,}000-32{,}000=48{,}000\ \text{kJ/h}`])
    ],
    answer: [r`\dot W_{in}=8.89\ \text{kW}`, r`\dot Q_L=48{,}000\ \text{kJ/h}`] },

  { title: "Carnot heat engine (Ex. 6–5)",
    statement: r`A Carnot heat engine receives 500 kJ of heat per cycle from a source at 652°C and rejects heat to a sink at 30°C. Determine (a) the thermal efficiency and (b) the heat rejected per cycle.`,
    given: [r`Q_H=500\ \text{kJ}`, r`T_H=652^\circ\text{C}`, r`T_L=30^\circ\text{C}`],
    steps: [
      S("Convert to kelvin", [r`T_H=652+273=925\ \text{K}`, r`T_L=30+273=303\ \text{K}`], "Carnot equations need absolute temperatures."),
      S("Carnot efficiency (a)", [r`\eta_{th}=1-\frac{T_L}{T_H}=1-\frac{303}{925}=0.672=67.2\%`]),
      S("Heat rejected (b)", [r`Q_L=Q_H\,\frac{T_L}{T_H}=500\left(\frac{303}{925}\right)=163.8\approx164\ \text{kJ}`])
    ],
    answer: [r`\eta_{th}=67.2\%`, r`Q_L\approx164\ \text{kJ/cycle}`] },

  { title: "Carnot refrigeration cycle in the dome (Ex. 6–6)",
    statement: r`A Carnot refrigeration cycle is executed in a closed system in the saturated liquid–vapor mixture region using 0.8 kg of refrigerant-134a. The maximum and minimum temperatures are 20°C and −8°C. The refrigerant is saturated liquid at the end of the heat rejection process, and the net work input is 15 kJ. Determine (a) the fraction of the mass that vaporizes during heat addition and (b) the pressure at the end of heat rejection.`,
    given: [r`m=0.8\ \text{kg}`, r`T_H=20^\circ\text{C}`, r`T_L=-8^\circ\text{C}`, r`W_{net,in}=15\ \text{kJ}`, r`h_{fg@-8^\circ\text{C}}=204.59\ \text{kJ/kg}`],
    steps: [
      S("Convert to kelvin", [r`T_H=293\ \text{K}`, r`T_L=265\ \text{K}`]),
      S("COP of the Carnot refrigerator", [r`COP_R=\frac{1}{T_H/T_L-1}=\frac{1}{293/265-1}=9.464`]),
      S("Heat absorbed", [r`Q_L=COP_R\,W_{net,in}=9.464(15)=142\ \text{kJ}`]),
      S("Mass that evaporates", [r`m_{evap}=\frac{Q_L}{h_{fg}}=\frac{142}{204.59}=0.694\ \text{kg}`]),
      S("Mass fraction (a)", [r`\frac{m_{evap}}{m_{total}}=\frac{0.694}{0.8}=0.868`]),
      S("Pressure at the end of heat rejection (b)", [r`P_4=P_{sat@20^\circ\text{C}}=572.1\ \text{kPa}`], "The refrigerant is saturated liquid there, so the pressure is the saturation pressure at 20°C (R-134a table).")
    ],
    answer: [r`\text{fraction vaporized}=0.868\ (86.8\%)`, r`P_4=572.1\ \text{kPa}`] },

  { title: "Carnot heat pump for a house (Ex. 6–7)",
    statement: r`A heat pump heats a house in winter. The house must be kept at 21°C and loses heat at a rate of 135,000 kJ/h when the outside temperature is −5°C. Determine the minimum power required to drive the heat pump.`,
    given: [r`T_H=21^\circ\text{C}`, r`T_L=-5^\circ\text{C}`, r`\dot Q_H=135{,}000\ \text{kJ/h}`],
    steps: [
      S("Convert to kelvin", [r`T_H=294\ \text{K}`, r`T_L=268\ \text{K}`]),
      S("Maximum COP", [r`COP_{HP,max}=\frac{1}{1-T_L/T_H}=\frac{1}{1-268/294}=11.3`], "Minimum power means maximum COP, which belongs to the reversible (Carnot) heat pump."),
      S("Minimum power", [r`\dot W_{min}=\frac{\dot Q_H}{COP_{HP}}=\frac{135{,}000}{11.3}=11{,}947\ \text{kJ/h}`, r`\dot W_{min}=\frac{11{,}947}{3600}=3.32\ \text{kW}`])
    ],
    answer: [r`\dot W_{min}=3.32\ \text{kW}`] },

  { title: "Steam power plant (Problem 6–19)",
    statement: r`A 600-MW steam power plant, cooled by a nearby river, has a thermal efficiency of 40%. Determine the rate of heat transfer to the river water. Will the actual heat transfer rate be higher or lower than this value? Why?`,
    given: [r`\dot W_{net,out}=600\ \text{MW}`, r`\eta_{th}=0.40`],
    steps: [
      S("Heat input rate", [r`\dot Q_H=\frac{\dot W_{net,out}}{\eta_{th}}=\frac{600}{0.40}=1500\ \text{MW}`]),
      S("Heat rejected", [r`\dot Q_L=\dot Q_H-\dot W_{net,out}=1500-600=900\ \text{MW}`]),
      S("Actual value", [], "The actual heat transfer to the river is <b>lower</b>. Some waste heat is lost to the surrounding air through pipes and other components before it reaches the river.")
    ],
    answer: [r`\dot Q_L=900\ \text{MW}`], note: "The actual rate to the river is lower than 900 MW because of heat losses to the surroundings." },

  { title: "COP of a food refrigerator (Problem 6–43)",
    statement: r`A food refrigerator provides a cooling effect of 15,000 kJ/h while rejecting 22,000 kJ/h of heat. Calculate the COP of this refrigerator.`,
    given: [r`\dot Q_L=15{,}000\ \text{kJ/h}`, r`\dot Q_H=22{,}000\ \text{kJ/h}`],
    steps: [
      S("Work input", [r`\dot W_{in}=\dot Q_H-\dot Q_L=22{,}000-15{,}000=7000\ \text{kJ/h}`]),
      S("COP", [r`COP_R=\frac{\dot Q_L}{\dot W_{in}}=\frac{15{,}000}{7000}=2.14`])
    ],
    answer: [r`COP_R=2.14`] },

  { title: "Air conditioner cooling a house (Problem 6–50)",
    statement: r`A man returns to his well-sealed house on a summer day and finds it at 35°C. He turns on the air conditioner, which cools the entire house to 20°C in 30 minutes. The COP of the system is 2.8. Determine the power drawn by the air conditioner. Assume the entire mass within the house is equivalent to 800 kg of air, with $c_v=0.72$ kJ/kg·°C and $c_p=1.0$ kJ/kg·°C.`,
    given: [r`m=800\ \text{kg}`, r`T_1=35^\circ\text{C}`, r`T_2=20^\circ\text{C}`, r`\Delta t=30\ \text{min}`, r`COP_R=2.8`, r`c_v=0.72\ \text{kJ/kg·}^\circ\text{C}`],
    steps: [
      S("Choose the specific heat", [], "The house is well sealed, so the mass and volume are constant: a constant-volume process. Use $c_v$, not $c_p$."),
      S("Heat removed from the house", [r`Q_L=mc_v(T_1-T_2)=(800)(0.72)(35-20)=8640\ \text{kJ}`]),
      S("Rate of heat removal", [r`\dot Q_L=\frac{Q_L}{\Delta t}=\frac{8640\ \text{kJ}}{30\times60\ \text{s}}=4.8\ \text{kW}`]),
      S("Power consumed", [r`\dot W_{in}=\frac{\dot Q_L}{COP_R}=\frac{4.8}{2.8}=1.71\ \text{kW}`])
    ],
    answer: [r`\dot W_{in}=1.71\ \text{kW}`] },

  { title: "Refrigerator using R-134a (Problem 6–58)",
    statement: r`Refrigerant-134a enters the evaporator coils of a household refrigerator at 100 kPa with a quality of 20% and leaves at 100 kPa and −26°C. The compressor consumes 600 W and the COP is 1.2. Determine (a) the mass flow rate of the refrigerant and (b) the rate of heat rejected to the kitchen air.`,
    given: [r`\dot W_{in}=0.600\ \text{kW}`, r`COP_R=1.2`, r`h_1=60.71\ \text{kJ/kg}`, r`h_2=234.75\ \text{kJ/kg}`],
    steps: [
      S("Refrigeration load", [r`\dot Q_L=COP_R\,\dot W_{in}=(1.2)(0.600)=0.72\ \text{kW}`]),
      S("Mass flow rate (a)", [r`\dot Q_L=\dot m\,(h_2-h_1)`, r`\dot m=\frac{0.72}{234.75-60.71}=\frac{0.72}{174.04}=0.00414\ \text{kg/s}`], "Energy balance on the evaporator."),
      S("Heat rejected (b)", [r`\dot Q_H=\dot Q_L+\dot W_{in}=0.72+0.600=1.32\ \text{kW}=1320\ \text{W}`])
    ],
    answer: [r`\dot m=0.00414\ \text{kg/s}`, r`\dot Q_H=1320\ \text{W}`] },

  { title: "Is the inventor's claim reasonable? (Problem 6–82)",
    statement: r`An inventor claims to have developed a heat engine that receives 700 kJ of heat from a source at 500 K and produces 300 kJ of net work while rejecting the waste heat to a sink at 290 K. Is this a reasonable claim? Why?`,
    given: [r`Q_H=700\ \text{kJ}`, r`W_{net}=300\ \text{kJ}`, r`T_H=500\ \text{K}`, r`T_L=290\ \text{K}`],
    steps: [
      S("Maximum possible efficiency (Carnot)", [r`\eta_{max}=1-\frac{T_L}{T_H}=1-\frac{290}{500}=0.42=42.0\%`]),
      S("Claimed efficiency", [r`\eta_{th}=\frac{W_{net}}{Q_H}=\frac{300}{700}=0.429=42.9\%`]),
      S("Compare", [r`42.9\%>42.0\%`], "The claimed efficiency is higher than the Carnot limit.")
    ],
    answer: [r`\eta_{th}=42.9\%>\eta_{max}=42.0\%`], note: "The claim is <b>not reasonable</b>. The engine would violate the Second Law (a PMM2)." },

  { title: "Carnot engine, lake at 60°F (Problem 6–84E)",
    statement: r`A heat engine operating on a Carnot cycle has a thermal efficiency of 75%. The waste heat is rejected to a nearby lake at 60°F at a rate of 800 Btu/min. Determine (a) the power output of the engine and (b) the temperature of the source.`,
    given: [r`\eta_{th}=0.75`, r`\dot Q_L=800\ \text{Btu/min}`, r`T_L=60^\circ\text{F}`, r`1\ \text{hp}\approx42.41\ \text{Btu/min}`],
    steps: [
      S("Heat input rate", [r`\eta_{th}=1-\frac{\dot Q_L}{\dot Q_H}\ \Rightarrow\ 0.75=1-\frac{800}{\dot Q_H}`, r`\dot Q_H=\frac{800}{0.25}=3200\ \text{Btu/min}`]),
      S("Net power output (a)", [r`\dot W_{net,out}=\dot Q_H-\dot Q_L=3200-800=2400\ \text{Btu/min}`, r`\dot W_{net,out}=\frac{2400}{42.41}=56.6\ \text{hp}`]),
      S("Sink temperature in rankine", [r`T_L=60+460=520\ \text{R}`]),
      S("Source temperature (b)", [r`T_H=\frac{\dot Q_H}{\dot Q_L}\,T_L=\frac{3200}{800}(520)=2080\ \text{R}`])
    ],
    answer: [r`\dot W_{net,out}=56.6\ \text{hp}`, r`T_H=2080\ \text{R}`] },

  { title: "Carnot refrigerator (Problem 6–103)",
    statement: r`A Carnot refrigerator absorbs heat from a space at 15°C at a rate of 16,000 kJ/h and rejects heat to a reservoir at 36°C. Determine (a) the COP, (b) the power input in kW, and (c) the rate of heat rejected to the high-temperature reservoir in kJ/h.`,
    given: [r`T_L=15^\circ\text{C}`, r`T_H=36^\circ\text{C}`, r`\dot Q_L=16{,}000\ \text{kJ/h}`],
    steps: [
      S("Convert to kelvin", [r`T_L=288\ \text{K}`, r`T_H=309\ \text{K}`]),
      S("COP (a)", [r`COP_R=\frac{T_L}{T_H-T_L}=\frac{288}{309-288}=\frac{288}{21}=13.71`]),
      S("Power input (b)", [r`\dot W_{in}=\frac{\dot Q_L}{COP_R}=\frac{16{,}000}{13.71}=1167\ \text{kJ/h}`, r`\dot W_{in}=\frac{1167}{3600}=0.324\ \text{kW}`]),
      S("Heat rejected (c)", [r`\dot Q_H=\dot Q_L+\dot W_{in}=16{,}000+1167=17{,}167\ \text{kJ/h}`])
    ],
    answer: [r`COP_R=13.71`, r`\dot W_{in}=0.324\ \text{kW}`, r`\dot Q_H=17{,}167\ \text{kJ/h}`] }
];
