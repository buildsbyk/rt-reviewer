// Clusters and their topics: [id, display name]. A topic is playable once TOPIC[id] exists.
const TOPIC={};
const EXAM_CAP=120,PER_TOPIC=30;
const REG=[
{name:"Cluster 1",topics:[["abg","ABG"],["pft","PFT"],["ecg","ECG"],["polysom","Polysom"]]},
{name:"Cluster 2",topics:[["anaphy","Anaphy"],["assess","Patient Assessment"],["patho","Adult Patho"]]},
{name:"Cluster 3",topics:[["o2","O2 Therapy"],["aerosol","Aerosol Therapy"],["humidity","Humidity Therapy"],["expansion","Lung Expansion Therapy/ACT"],["mechvent","Mech Vent"],["rehab","Pulmo Rehab"],["ethics","Ethics"]]},
{name:"Cluster 4",topics:[["np-rc","NeoPed RC"],["np-fetal","NeoPed Fetal Dev/Delivery"],["np-obs","NeoPed Obs/Parenchymal"],["np-chd","NeoPed CHD/SIDS/AOP"]]}];
// Topic shape: {lessons:[{title,pages:[{t,b:[html],k:[text]}],quiz:{n,make}|null}], exams:{basic,intermediate,expert}} where each exam is {n,make}|null
// make() returns questions: {stem(html),opts:[text],ans:text,exp(html)}
