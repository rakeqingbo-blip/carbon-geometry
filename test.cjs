const assert = require('node:assert/strict');
const {calculate}=require('./assets/geometry.js');
const base={shape:'tube',units:'mm',outer:20,wall:2,length:1000,quantity:1,density:1.6};
const near=(a,b)=>assert.ok(Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b)),`${a} != ${b}`);
let checks=0;
const tube=calculate(base);near(tube.innerMm,16);near(tube.areaMm2,Math.PI*36);near(tube.volumeCm3,Math.PI*36);near(tube.massG,Math.PI*57.6);checks+=4;
const sheet=calculate({shape:'sheet',units:'mm',width:100,length:200,thickness:2,quantity:10,density:1.6});near(sheet.areaMm2,20000);near(sheet.volumeCm3,40);near(sheet.massG,64);near(sheet.totalMassG,640);checks+=4;
const inches=calculate({...base,units:'in',outer:20/25.4,wall:2/25.4,length:1000/25.4});near(inches.volumeCm3,tube.volumeCm3);near(inches.totalMassG,tube.totalMassG);checks+=2;
const noDensity=calculate({...base,density:''});assert.equal(noDensity.massG,null);assert.equal(noDensity.totalMassG,null);checks+=2;
for(const patch of [{outer:0},{wall:0},{wall:10},{wall:11},{length:-1},{quantity:0},{quantity:1.5},{density:-1},{density:Infinity},{shape:'pipe'},{units:'cm'},{length:''},{outer:'bad'},{outer:1e308},{quantity:2**54}]){assert.throws(()=>calculate({...base,...patch}));checks++;}
for(const quantity of [2,10,100]){near(calculate({...base,quantity}).totalVolumeCm3,tube.volumeCm3*quantity);checks++;}
console.log(JSON.stringify({formulaAndValidationChecks:checks,result:'passed'}));
