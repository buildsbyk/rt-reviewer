// Registers ABG: old cluster notes become lessons, old lessons become pages.
TOPIC.abg={
 lessons:CLUSTERS.map((c,i)=>({title:c.title,pages:c.lessons,quiz:i<2?{n:8,make:()=>build(i?"intermediate":"basic",i?202:101).slice(0,8)}:null})),
 exams:{basic:{n:15,make:()=>build("basic")},intermediate:{n:30,make:()=>build("intermediate")},expert:{n:50,make:makeExpert}}};
