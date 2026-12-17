// app.js - the "UI glue": read inputs, call calc.js, show results.
import { calcTip, splitBill } from './calc.js';

const form = document.getElementById('form');
const result = document.getElementById('result');
const error = document.getElementById('error');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // do not reload the page
  error.textContent = '';
  result.textContent = '';
  try {
    const bill = Number(document.getElementById('bill').value);
    const percent = Number(document.getElementById('percent').value);
    const people = Number(document.getElementById('people').value);

    const tip = calcTip(bill, percent);
    const perPerson = splitBill(bill + tip, people);
    result.textContent = `Tip: ${tip.toFixed(2)} | Each person pays: ${perPerson.toFixed(2)}`;
  } catch (e) {
    error.textContent = e.message; // validation errors from calc.js
  }
});

// Show which build is live, so learners can SEE a deploy or rollback.
// version.json is created by `npm run build` (it does not exist in src/).
fetch('./version.json')
  .then((r) => r.json())
  .then((v) => {
    const sha = v.commit === 'local' ? 'local' : v.commit.slice(0, 7);
    document.getElementById('build-info').textContent =
      `Build info: package v${v.version} | commit ${sha} | built ${v.builtAt}`;
  })
  .catch(() => {
    document.getElementById('build-info').textContent = 'Build info: not available (run npm run build)';
  });
