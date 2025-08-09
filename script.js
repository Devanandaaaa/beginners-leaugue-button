// Simple click counter with localStorage persistence
const btn = document.getElementById('btn');
const countEl = document.getElementById('count');
const reset = document.getElementById('reset');

const STORAGE_KEY = 'clickCounter.count';

function readCount(){
  const v = localStorage.getItem(STORAGE_KEY);
  return v ? parseInt(v,10) : 0;
}
function writeCount(n){
  localStorage.setItem(STORAGE_KEY, String(n));
}
function updateUI(n){
  countEl.textContent = n;
  btn.textContent = n === 0 ? 'Click me!' : `Clicked ${n} time${n===1?'':'s'}`;
}

let count = readCount();
updateUI(count);

btn.addEventListener('click', () => {
  count += 1;
  writeCount(count);
  updateUI(count);
});

reset.addEventListener('click', () => {
  count = 0;
  writeCount(count);
  updateUI(count);
});
