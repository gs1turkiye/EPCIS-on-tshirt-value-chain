const assert = require('node:assert/strict');
const model = require('./custody.js');
for (const yieldPct of [88, 96]) {
  const {mass, share, events, record} = model(yieldPct);
  const yarn = events[2].outputQuantityList[0];
  const allocations = events.slice(3,5).flatMap(e => e.inputQuantityList);
  assert(allocations.every(q => q.epcClass === yarn.epcClass));
  assert.equal(allocations.reduce((sum,q)=>sum+q.quantity,0), yarn.quantity);
  assert.deepEqual(events[5].inputQuantityList, events.slice(3,5).flatMap(e=>e.outputQuantityList));
  assert.equal(events[5].outputQuantityList[0].quantity * 0.2, mass[5]);
  assert.equal(mass[5]+record.lots.reduce((sum,l)=>sum+l.lossKg,0),1000);
  assert.equal((100*share).toFixed(2), yieldPct===88 ? '28.21' : '30.00');
}
console.log('Both controlled blending examples passed');