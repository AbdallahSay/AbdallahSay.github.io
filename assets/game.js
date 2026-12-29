// One wrong line in each: 0-based index of the line, and why it matters.
const cases = [
  { wrong: 1, note: 'أي حد عامل حساب يغيّر الرقم في اللينك ويشوف طلب غيره. هات الطلب برقمه وبصاحبه مع بعض.' },
  { scene: 'حساب إجمالي الطلب في JavaScript', rows: ['const price = 0.1;', 'const delivery = 0.2;', 'const total = price + delivery;', 'if (total === 0.3) pay();'], wrong: 3, note: 'الدفع عمره ما هيشتغل: 0.1 + 0.2 بيطلعوا 0.30000000000000004. احسب الفلوس بالقروش.' },
  { scene: 'تغيير سعر منتج واحد في SQL', rows: ['UPDATE Products', 'SET Price = 120', '-- WHERE Id = 7', 'SELECT @@ROWCOUNT;'], wrong: 2, note: 'الشرط بقى تعليق بسبب --، فكل المنتجات بقى سعرها 120. شغّل SELECT بنفس الشرط الأول.' },
];
const game = document.getElementById('game'), scene = game.querySelector('.scene'), rows = game.querySelector('.rows'), note = game.querySelector('.note'), next = game.querySelector('.next');
let now = 0;
const pen = '<svg class="pen" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M262 13C205 1 88 2 38 13 4 21 2 41 36 50c56 13 178 12 228-1 38-10 36-32-6-40C224 3 170 4 128 8"/></svg>';
rows.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b || rows.dataset.done) return;
  if ([...rows.children].indexOf(b) !== cases[now].wrong) { b.classList.add('fine'); note.textContent = 'دي سليمة. بص تاني.'; return; }
  rows.dataset.done = '1'; b.insertAdjacentHTML('beforeend', pen); b.classList.add('found'); note.textContent = cases[now].note;
  if (now < cases.length - 1) next.hidden = false;
});
next.addEventListener('click', () => {
  const c = cases[++now]; delete rows.dataset.done; next.hidden = true; note.textContent = ''; scene.textContent = c.scene;
  rows.innerHTML = c.rows.map((r) => `<button><code>${r}</code></button>`).join(''); rows.firstElementChild.focus({ preventScroll: true });
});
