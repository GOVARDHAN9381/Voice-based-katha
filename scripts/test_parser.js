const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

const s1 = html.split('<script>')[1].split('</script>')[0];
const mod = { exports: {} };
const fn = new Function('module', 'exports', s1);
fn(mod, mod.exports);
const BKP = mod.exports;

let pass = 0;
let fail = 0;

console.log('Running test suite (' + BKP.CASES.length + ' cases)...\n');

BKP.CASES.forEach((c, i) => {
  const r = BKP.parseTranscript(c.t, BKP.SEED_CUSTOMERS);
  const got = {
    intent: r.intent,
    customer: r.customer && r.customer.name || null,
    item: r.item && r.item.canonical || null,
    qty: r.qty,
    unit: r.unit,
    amount: r.amount,
    type: r.type
  };

  let ok = true;
  for (const k in c.e) {
    if (got[k] !== c.e[k]) {
      ok = false;
      break;
    }
  }

  if (ok) {
    pass++;
    console.log(`[PASS] Case ${i + 1}: "${c.t}"`);
  } else {
    fail++;
    console.error(`[FAIL] Case ${i + 1}: "${c.t}"`);
    console.error('  Expected:', c.e);
    console.error('  Got:     ', got);
  }
});

console.log(`\n========================================`);
console.log(`Summary: ${pass} / ${BKP.CASES.length} passed (${fail} failed)`);
console.log(`========================================`);

if (fail > 0) {
  process.exit(1);
}
