// ABG lessons: original study notes. Draft, pending review by a licensed RT.
const TBL='<table class="lt"><tr>';
const row=(a,t)=>'<tr>'+a.map(x=>'<'+t+'>'+x+'</'+t+'>').join('')+'</tr>';
const table=(h,rs)=>'<table class="lt">'+row(h,'th')+rs.map(r=>row(r,'td')).join('')+'</table>';
const CLUSTERS=[
{id:"c1",title:"Reading the ABG",sum:"What the numbers mean and how the body keeps pH steady.",quiz:"basic",lessons:[
 {t:"What an ABG measures",b:[
  "<p>An arterial blood gas (ABG) is a lab test on a sample of arterial blood. Four numbers do most of the work, and each answers a different question.</p>",
  table(["Value","Normal","What it tells you"],[["pH","7.35 to 7.45","Is the blood acidic or alkaline?"],["PaCO₂","35 to 45 mmHg","How well the lungs are ventilating"],["HCO₃⁻","22 to 26 mEq/L","The metabolic (kidney) side of acid-base"],["PaO₂","80 to 100 mmHg","Oxygen dissolved in arterial blood"]]),
  "<p>A pH below 7.35 is acidemia and above 7.45 is alkalemia. Acidosis and alkalosis name the process pushing the pH, while acidemia and alkalemia describe the blood itself.</p>"],
  k:["pH shows the overall balance.","PaCO₂ reflects the lungs and HCO₃⁻ reflects the metabolic side.","PaO₂ is about oxygen, not acid-base."]},
 {t:"Keeping pH near 7.40",b:[
  "<p>Cells make acid all day. Carbon dioxide from metabolism is the largest source. Other acids come from protein metabolism, and illness can add more, such as ketoacids or lactic acid.</p>",
  "<p>The body defends pH in three layers:</p><p><b>1. Buffers</b> react within seconds. Bicarbonate is the main buffer in blood.<br><b>2. Lungs</b> change how much CO₂ is blown off within minutes.<br><b>3. Kidneys</b> adjust acid excretion and bicarbonate over hours to days.</p>",
  "<p>The bicarbonate buffer works like this:<br><b>CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻</b></p>",
  "<p>The Henderson-Hasselbalch equation links it to pH:<br><b>pH = 6.1 + log( HCO₃⁻ ÷ (0.03 × PaCO₂) )</b></p><p>With normal values, 24 ÷ (0.03 × 40) = 20, so the ratio of bicarbonate to dissolved CO₂ is about 20 to 1. The pH depends on that ratio, so when one side moves, the body moves the other side the same way to restore it.</p>"],
  k:["Buffers are fastest, lungs are next, kidneys are slowest.","Normal pH needs a bicarbonate to CO₂ ratio near 20 to 1."]},
 {t:"The four simple disorders",b:[
  "<p>Every simple disorder starts with one abnormal value, either PaCO₂ or HCO₃⁻.</p>",
  table(["Disorder","Abnormal value","Typical causes"],[["Respiratory acidosis","PaCO₂ high","Underventilation: sedatives or opioids, weak breathing muscles, COPD"],["Respiratory alkalosis","PaCO₂ low","Overventilation: anxiety, pain, hypoxemia, pulmonary embolism"],["Metabolic acidosis","HCO₃⁻ low","Diabetic ketoacidosis, lactic acidosis, severe diarrhea, kidney failure"],["Metabolic alkalosis","HCO₃⁻ high","Vomiting, diuretics, too much bicarbonate"]]),
  "<p>Respiratory means the lungs are driving the change through PaCO₂. Metabolic means anything else, usually through bicarbonate.</p>"],
  k:["Respiratory problems start with PaCO₂.","Metabolic problems start with HCO₃⁻.","The next cluster shows how to tell which one is primary."]}
]},
{id:"c2",title:"Interpretation and compensation",planned:true},
{id:"c3",title:"Oxygenation and ventilation",planned:true},
{id:"c4",title:"Causes, treatment and the anion gap",planned:true},
{id:"c5",title:"Sampling and measurement errors",planned:true},
{id:"c6",title:"Control of breathing",planned:true}];
