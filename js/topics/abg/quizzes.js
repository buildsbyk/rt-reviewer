// ABG lesson quizzes for Lessons 3 to 6 (8 questions each). Draft, pending RT review.
// Entry: [question, correct answer, [three wrong answers], explanation]
const LQ={
2:[
["What is the normal PaO₂ on room air?","80 to 100 mmHg",["35 to 45 mmHg","60 to 79 mmHg","100 to 150 mmHg"],"Normal PaO₂ on room air is 80 to 100 mmHg. 35 to 45 is the normal range for PaCO₂."],
["A patient breathing room air has a PaO₂ of 52 mmHg. Using the grading in the lesson, this is:","Moderate hypoxemia",["Mild hypoxemia","Severe hypoxemia","Normal oxygenation"],"40 to 59 mmHg is moderate hypoxemia in this grading. Cutoffs vary between sources."],
["Which of these shifts the oxyhemoglobin curve to the right?","Acidosis",["Alkalosis","Hypothermia","Fetal hemoglobin"],"Acidosis, high PaCO₂, fever and more 2,3-DPG shift the curve right. The others shift it left."],
["What is the normal P50?","26.6 mmHg",["40 mmHg","60 mmHg","75 mmHg"],"P50 is the PaO₂ at which hemoglobin is 50% saturated, normally 26.6 mmHg."],
["Which statement describes the Bohr effect?","CO₂ and acid lower hemoglobin's affinity for oxygen in the tissues",["Oxygen binding to hemoglobin helps release CO₂ in the lungs","Low PaO₂ stimulates the carotid bodies","Hemoglobin binds oxygen more tightly in warm tissues"],"The Bohr effect helps release oxygen where it is needed. The second option describes the Haldane effect."],
["VT is 500 mL, RR is 12 and ideal body weight is 160 lb. What is the alveolar ventilation?","4.08 L/min",["6.0 L/min","1.92 L/min","2.5 L/min"],"VD ≈ 160 mL, so VA = (500 − 160) × 12 = 4,080 mL/min. 6.0 L/min is the minute ventilation."],
["On room air, PaCO₂ is 40 and PaO₂ is 60 mmHg. What is the approximate A-a gradient?","About 40 mmHg",["About 10 mmHg","About 90 mmHg","About 5 mmHg"],"PAO₂ ≈ 0.21 × 713 − 40 ÷ 0.8 ≈ 100. 100 − 60 = 40, which is high and points to a lung problem."],
["A patient's PaCO₂ rises from 40 to 60 mmHg. What most likely happened to alveolar ventilation?","It decreased",["It increased","It did not change","Nothing can be concluded from PaCO₂"],"PaCO₂ and alveolar ventilation move in opposite directions, so a rising PaCO₂ means ventilation fell."]],
3:[
["Which is an example of a 'won't breathe' cause of respiratory acidosis?","Opioid overdose",["Pulmonary embolism","Anxiety","Diabetic ketoacidosis"],"Opioids depress the drive to breathe. Pulmonary embolism and anxiety tend to lower PaCO₂, and ketoacidosis is metabolic."],
["Which can cause respiratory alkalosis?","Pain",["Opioid overdose","Severe COPD with CO₂ retention","Kidney failure"],"Pain, anxiety and hypoxemia cause overventilation and a low PaCO₂."],
["Na⁺ 140, Cl⁻ 104, HCO₃⁻ 12. What is the anion gap?","24 mEq/L",["16 mEq/L","28 mEq/L","20 mEq/L"],"140 − (104 + 12) = 24 mEq/L, which is high."],
["Which causes a high anion gap metabolic acidosis?","Diabetic ketoacidosis",["Severe diarrhea","Renal tubular acidosis","Prolonged vomiting"],"Ketoacids are unmeasured acids. Diarrhea and renal tubular acidosis give a normal gap, and vomiting causes alkalosis."],
["Which causes a normal anion gap metabolic acidosis?","Severe diarrhea",["Lactic acidosis","Ketoacidosis","Methanol poisoning"],"Diarrhea loses bicarbonate, and chloride rises to replace it. The others add unmeasured acids."],
["Kussmaul breathing is best described as:","The lungs compensating for metabolic acidosis",["Respiratory failure from muscle fatigue","Compensation for metabolic alkalosis","A sign of respiratory alkalosis"],"Deep, rapid breathing blows off CO₂ to bring the pH up, classically in diabetic ketoacidosis."],
["Which is a common cause of metabolic alkalosis?","Prolonged vomiting",["Severe diarrhea","Lactic acidosis","Diabetic ketoacidosis"],"Vomiting loses stomach acid and chloride, raising the pH and HCO₃⁻."],
["On a ventilator, a patient has acute respiratory alkalosis from overventilation. What is the most appropriate change?","Reduce the rate or tidal volume",["Increase the PEEP","Raise the FiO₂","Increase the rate"],"Lowering alveolar ventilation raises PaCO₂. PEEP and FiO₂ do not correct a low PaCO₂."]],
4:[
["Which is the most common site for an arterial puncture?","Radial artery",["Brachial artery","Femoral artery","Dorsalis pedis artery"],"The radial artery is easy to reach and the hand has a second supply through the ulnar artery."],
["What does the modified Allen test check?","Collateral circulation through the ulnar artery",["Infection at the site","Blood pressure","Oxygen saturation"],"It confirms the hand will still get blood if the radial artery is punctured."],
["The modified Allen test is negative. What should you do?","Do not use that radial artery",["Proceed with the puncture","Apply heparin and proceed","Use a larger needle"],"Check the other wrist or choose another site."],
["What does an air bubble in the syringe do to the result?","PaO₂ moves toward room air and PaCO₂ falls",["PaO₂ falls and PaCO₂ rises","pH falls and PaCO₂ rises","PaCO₂ and HCO₃⁻ read low"],"Room air has a PO₂ near 150 and almost no CO₂, so the sample drifts toward those values."],
["Venous blood mixed into an arterial sample causes:","A lower PaO₂ and a higher PaCO₂",["A higher PaO₂ and a lower PaCO₂","A higher pH only","No change"],"Venous blood has less oxygen and more CO₂ than arterial blood."],
["Too much liquid heparin in the syringe causes:","PaCO₂ and HCO₃⁻ to read falsely low",["PaO₂ to read falsely high only","pH to read falsely high only","Only PaO₂ to change"],"The liquid dilutes the sample."],
["A sample sits at room temperature for a long delay before analysis. What happens?","PaO₂ and pH fall, and PaCO₂ rises",["PaO₂ and pH rise, and PaCO₂ falls","Only the pH changes","Nothing changes"],"Cells keep using oxygen and making CO₂ and acid."],
["On a quality control chart, which describes a systematic error?","A drift or bias across results",["A single odd result","A result that is always correct","A sudden random scatter only"],"A random error is a single odd result, while a systematic error shifts results in one direction."]],
5:[
["Where is the basic breathing rhythm generated?","The medulla",["The cerebral cortex","The cerebellum","The spinal cord"],"The medullary respiratory groups set the rhythm."],
["The dorsal respiratory group is mainly made up of:","Inspiratory neurons",["Expiratory neurons","Both in equal numbers","Cough reflex neurons"],"It drives the diaphragm and intercostal muscles."],
["What is the role of the pons?","To fine-tune the breathing pattern",["To generate the rhythm alone","To sense PaO₂","To contract the diaphragm directly"],"The pons helps switch from inspiration to expiration and smooths the pattern."],
["Central chemoreceptors respond to:","H⁺ in the cerebrospinal fluid",["Low PaO₂","Blood pressure","Lung stretch"],"CO₂ crosses into the cerebrospinal fluid and produces H⁺, which stimulates them."],
["Where are the peripheral chemoreceptors?","Carotid and aortic bodies",["Medulla","Pons","Alveoli"],"They sense PaO₂, PaCO₂ and pH in arterial blood."],
["The peripheral chemoreceptors respond strongly once PaO₂ falls below about:","60 mmHg",["100 mmHg","80 mmHg","40 mmHg"],"Their response rises steeply below about 60 mmHg."],
["What happens in chronic hypercapnia?","The kidneys raise HCO₃⁻ and the CSF pH returns near normal",["Central chemoreceptors become more sensitive to CO₂","The CSF pH stays low","PaO₂ stops affecting breathing"],"The weaker CO₂ stimulus means low oxygen plays a bigger role."],
["Why is oxygen given to a target range in severe COPD?","Too much can raise PaCO₂",["Oxygen is never given","High-flow oxygen is always safest","Oxygen lowers hemoglobin saturation"],"Titrating oxygen to the ordered target range avoids over-oxygenation."]]
};
Object.keys(LQ).forEach(i=>{const qs=LQ[i];TOPIC.abg.lessons[i].quiz={n:qs.length,make:()=>{const R=rng(300+Number(i));return shuffle(qs.map(([s,a,w,e])=>({stem:"<p>"+s+"</p>",ans:a,opts:shuffle([a,...w],R),exp:e})),R)}}});
