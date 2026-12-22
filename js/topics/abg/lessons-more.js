// ABG lessons, clusters 2 to 6. Original study notes. Draft, pending review by a licensed RT.
const pp=s=>"<p>"+s+"</p>";
CLUSTERS.splice(1,5,
{id:"c2",title:"Interpretation and compensation",sum:"A step-by-step method for reading any simple ABG.",quiz:"intermediate",lessons:[
 {t:"The step-by-step method",b:[
  pp("Work in the same order every time."),
  pp("<b>Step 1: pH.</b> Below 7.35 is acidemia, above 7.45 is alkalemia, and between is normal."),
  pp("<b>Step 2: PaCO₂ against pH.</b> If they move in <b>opposite</b> directions, the problem is respiratory. If they move in the <b>same</b> direction, it is metabolic. If PaCO₂ is normal, check HCO₃⁻ instead."),
  pp("<b>Example A:</b> pH 7.52, PaCO₂ 30, HCO₃⁻ 24. pH is high and PaCO₂ is low, which are opposite, so this is respiratory alkalosis."),
  pp("<b>Example B:</b> pH 7.30, PaCO₂ 32, HCO₃⁻ 15. pH and PaCO₂ are both low, so this is metabolic acidosis.")],
  k:["Opposite directions mean respiratory.","Same direction means metabolic.","Always start with pH."]},
 {t:"Compensation",b:[
  pp("The body answers a problem in one system by adjusting the other. A metabolic problem makes the lungs change ventilation, and a respiratory problem makes the kidneys change bicarbonate. The compensating change moves in the <b>same direction</b> as the primary one, which pulls the pH back toward normal."),
  table(["State","What you see"],[["Uncompensated","pH abnormal, and only one of PaCO₂ or HCO₃⁻ is abnormal"],["Partially compensated","pH abnormal, and both PaCO₂ and HCO₃⁻ are abnormal"],["Fully compensated","pH normal, but PaCO₂ and HCO₃⁻ are both abnormal"]]),
  pp("In a fully compensated case, a pH below 7.40 points to an acidosis as the primary problem and above 7.40 to an alkalosis. Check which convention your review center teaches."),
  pp("<b>Speed:</b> the lungs start within minutes and finish in about a day. The kidneys take several days. This is why an acute problem is often uncompensated and a long-standing one, like chronic COPD, is often compensated.")],
  k:["Metabolic problems are compensated by the lungs.","Respiratory problems are compensated by the kidneys.","Normal pH with two abnormal values means full compensation."]},
 {t:"Worked examples",b:[
  pp("<b>pH 7.32, PaCO₂ 28, HCO₃⁻ 14.</b> pH is low and PaCO₂ is low, the same direction, so metabolic acidosis. Both values are abnormal and pH is still low, so it is partially compensated."),
  pp("<b>pH 7.38, PaCO₂ 58, HCO₃⁻ 34.</b> pH is normal, and both values are abnormal. pH is below 7.40, so the primary problem is respiratory acidosis, fully compensated."),
  pp("<b>pH 7.06, PaCO₂ 80, HCO₃⁻ 22.</b> pH is low and PaCO₂ is high, opposite directions, so respiratory acidosis. HCO₃⁻ is normal, so it is uncompensated, which fits an acute event.")],
  k:["Name the primary disorder first, then the compensation."]}
]},
{id:"c3",title:"Oxygenation and ventilation",sum:"PaO₂, hemoglobin and how much air actually reaches the alveoli.",lessons:[
 {t:"Assessing oxygenation",b:[
  pp("Normal PaO₂ on room air is 80 to 100 mmHg and SaO₂ is 95 to 100%. A common way to grade hypoxemia on room air:"),
  table(["PaO₂ (mmHg)","Degree"],[["80 to 100","Normal"],["60 to 79","Mild hypoxemia"],["40 to 59","Moderate hypoxemia"],["Below 40","Severe hypoxemia"]]),
  pp("These cutoffs vary between sources, so use the ones your review center teaches. On supplemental oxygen, compare the PaO₂ with what the FiO₂ should produce."),
  pp("<b>A-a gradient</b> is the difference between alveolar and arterial oxygen. On room air, PAO₂ = 0.21 × (760 − 47) − PaCO₂ ÷ 0.8. With PaCO₂ 40, PAO₂ is about 100, so a PaO₂ of 60 gives a gradient of 40, which is high. A high gradient points to a problem in the lung itself, such as V/Q mismatch or shunt. A normal gradient with low PaO₂ suggests hypoventilation."),
  pp("In chronic COPD, a lower oxygen target is often used, commonly an SpO₂ of 88 to 92%.")],
  k:["Hypoxemia is graded by PaO₂ on room air.","A high A-a gradient means the lung is the problem.","Follow the target range ordered for each patient."]},
 {t:"The oxyhemoglobin curve",b:[
  pp("The curve is S-shaped. Above a PaO₂ of about 60 mmHg it is flat, so saturation rises slowly. Below that it is steep, so a small drop in PaO₂ causes a large drop in saturation. P50, the PaO₂ at which hemoglobin is 50% saturated, is normally 26.6 mmHg."),
  table(["Shift right (releases O₂ more easily)","Shift left (holds O₂ tighter)"],[["Acidosis","Alkalosis"],["High PaCO₂","Low PaCO₂"],["Fever","Hypothermia"],["More 2,3-DPG","Less 2,3-DPG"],["","Fetal hemoglobin, carboxyhemoglobin"]]),
  pp("<b>Bohr effect:</b> in tissues, CO₂ and acid lower hemoglobin affinity, so oxygen is released where it is needed. <b>Haldane effect:</b> in the lungs, oxygen binding to hemoglobin helps release CO₂.")],
  k:["Right shift = lower affinity, higher P50.","Left shift = higher affinity, lower P50."]},
 {t:"Assessing ventilation",b:[
  pp("PaCO₂ is the number that reflects ventilation. When alveolar ventilation falls, PaCO₂ rises, and when it rises, PaCO₂ falls."),
  pp("<b>Minute ventilation</b> VE = VT × RR.<br><b>Alveolar ventilation</b> VA = (VT − VD) × RR. Dead space VD is estimated at about 1 mL per pound of ideal body weight."),
  pp("<b>Example:</b> VT 450 mL, RR 18, ideal weight 150 lb. VE = 450 × 18 = 8,100 mL, or 8.1 L/min. VD is about 150 mL, so VA = 300 × 18 = 5,400 mL, or 5.4 L/min.")],
  k:["Ventilation is reflected by PaCO₂, not PaO₂.","VA is what takes part in gas exchange, so VD is subtracted."]}
]},
{id:"c4",title:"Causes, treatment and the anion gap",sum:"Why each disorder happens and what is done about it.",lessons:[
 {t:"Respiratory acidosis and alkalosis",b:[
  pp("<b>Respiratory acidosis</b> (high PaCO₂) comes from underventilation. A useful split is <b>won't breathe</b>, such as anesthesia, sedatives, opioids or brain and spinal injury, and <b>can't breathe</b>, such as COPD, chest wall disorders, neuromuscular disease or obesity hypoventilation."),
  pp("Treatment aims at the cause: improve alveolar ventilation, give bronchodilators for airway obstruction, clear secretions, use non-invasive or mechanical ventilation when needed, and give oxygen carefully if it is low."),
  pp("<b>Respiratory alkalosis</b> (low PaCO₂) comes from overventilation: hypoxemia, pain, anxiety, pulmonary embolism, some brain conditions, or too much ventilation on a ventilator."),
  pp("Treatment is to remove the trigger. Give oxygen if hypoxemic, treat pain or anxiety, and on a ventilator reduce the rate or tidal volume, or add dead space. Rebreathing into a paper bag is no longer advised because it can lower oxygen.")],
  k:["Acidosis means too little ventilation, alkalosis too much.","Always treat the underlying cause."]},
 {t:"Metabolic acidosis and the anion gap",b:[
  pp("Metabolic acidosis means HCO₃⁻ below 22 with a low pH. The anion gap helps find the cause."),
  pp("<b>Anion gap = Na⁺ − (Cl⁻ + HCO₃⁻).</b> Normal is about 8 to 12 mEq/L, though lab ranges differ."),
  table(["Type","Examples"],[["High gap (an unmeasured acid has built up)","Lactic acidosis, ketoacidosis (diabetes, alcohol, starvation), methanol or ethylene glycol poisoning, kidney failure"],["Normal gap (bicarbonate is lost, chloride rises)","Severe diarrhea, renal tubular acidosis"]]),
  pp("<b>Example:</b> Na 140, Cl 104, HCO₃⁻ 12 gives a gap of 24, which is high. Na 140, Cl 116, HCO₃⁻ 14 gives a gap of 10, which is normal."),
  pp("Deep, rapid Kussmaul breathing is the lungs compensating, classically in diabetic ketoacidosis. Treatment targets the cause. IV bicarbonate is usually kept for severe acidosis, and the threshold depends on the protocol and physician.")],
  k:["High gap means a new acid is present.","Normal gap means bicarbonate was lost."]},
 {t:"Metabolic alkalosis",b:[
  pp("Metabolic alkalosis means HCO₃⁻ above 26 with a pH above 7.45. It comes from losing acid or gaining base."),
  table(["Cause","Examples"],[["Acid loss","Vomiting, nasogastric suction"],["Kidney","Diuretics"],["Base gain","Ingesting or receiving too much bicarbonate"]]),
  pp("The lungs compensate by hypoventilating, which is limited because falling oxygen drives breathing back up. Treatment restores fluid volume, potassium and chloride, and manages the cause, for example antiemetics for vomiting.")],
  k:["Compensation is hypoventilation, and it is limited.","Correct volume, potassium and chloride."]}
]},
{id:"c5",title:"Sampling and measurement errors",sum:"Getting a good sample and spotting a bad result.",lessons:[
 {t:"Collecting the sample",b:[
  pp("The radial artery is the most common site because it is easy to reach and the hand has a second supply from the ulnar artery. The brachial and femoral arteries are alternatives."),
  pp("<b>Modified Allen test:</b> the patient clenches a fist, you press on both radial and ulnar arteries, the patient opens the hand, which should look pale, then you release the ulnar artery. If color returns within about 5 to 15 seconds, depending on protocol, the test is positive and the radial artery is safe. If not, do not puncture that radial artery. Check the other wrist or choose another site."),
  pp("<b>Why do an ABG:</b> to assess ventilation, oxygenation and acid-base status, and to guide oxygen and ventilator settings."),
  pp("<b>Avoid or use caution with:</b> an abnormal Allen test, infection or injury at the site, an AV fistula or graft, and severe bleeding disorders.")],
  k:["Radial is preferred, after a positive Allen test.","A negative Allen test means do not use that radial artery."]},
 {t:"Errors and quality control",b:[
  pp("Errors happen before, during and after analysis."),
  table(["Problem","Effect on the result"],[["Air bubble in the sample","PaO₂ moves toward room air, PaCO₂ falls, pH rises"],["Venous blood mixed in","PaO₂ falls, PaCO₂ rises, pH falls"],["Delay before analysis","Cells keep using oxygen and making CO₂, so PaO₂ and pH fall and PaCO₂ rises"],["Too much liquid heparin","Dilutes the sample, so PaCO₂ and HCO₃⁻ read low"]]),
  pp("Analyze the sample promptly or chill it according to your protocol. Expel air bubbles right away and cap the syringe."),
  pp("<b>Analytic errors</b> come from the analyzer. Machines are calibrated and checked with control samples, and results are tracked on quality control charts. A random error is a single odd result, while a systematic error is a drift or bias across results. Laboratories also take part in outside proficiency testing."),
  pp("<b>Post-analytic errors</b> are mistakes after the result, such as entering the wrong FiO₂ or patient details.")],
  k:["Air, delay and venous blood are the classic pre-analytic errors.","Control charts separate random from systematic error."]}
]},
{id:"c6",title:"Control of breathing",sum:"How the brain and chemoreceptors set the breathing rate.",lessons:[
 {t:"The brainstem breathing centers",b:[
  pp("Breathing rhythm comes from the brainstem. In the medulla, the <b>dorsal respiratory group</b> is mainly inspiratory and drives the diaphragm and intercostal muscles. The <b>ventral respiratory group</b> has both inspiratory and expiratory neurons and is most active in forceful breathing."),
  pp("The pons fine-tunes the pattern, helping switch from inspiration to expiration. Experiments show that cutting below the medulla stops breathing, while cutting above the pons leaves a regular rhythm."),
  pp("Some ventral group neurons also signal the airway muscles through the vagus nerve and widen the glottis during inspiration.")],
  k:["The medulla sets the rhythm.","The pons smooths the pattern."]},
 {t:"Chemical control of breathing",b:[
  pp("<b>Central chemoreceptors</b> in the medulla respond to H⁺ in the cerebrospinal fluid. CO₂ crosses easily from blood into that fluid and produces H⁺, so a rise in PaCO₂ quickly increases ventilation."),
  pp("<b>Peripheral chemoreceptors</b> in the carotid and aortic bodies respond to low PaO₂, high PaCO₂ and low pH. They respond strongly once PaO₂ falls below about 60 mmHg."),
  pp("<b>Chronic hypercapnia:</b> when PaCO₂ rises slowly over years, as in severe COPD, the kidneys raise HCO₃⁻ and the pH returns near normal. The CO₂ stimulus is then weaker, and low oxygen plays a larger role. This is one reason oxygen for these patients is given to a target range instead of freely.")],
  k:["CO₂ acts through H⁺ in the CSF.","Low PaO₂ is sensed by the carotid and aortic bodies."]}
]}
);
