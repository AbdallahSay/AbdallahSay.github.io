const cases = [
  { scene: null, wrong: 0, note: 'الساعة 3 العصر، و10 الصبح فات. الزرار شغال والاختبار ناجح، والزبون هيحجز معاد مش موجود.' },
  { scene: 'فاتورة طلب أكل، بعد ما اتطبعت.', rows: ['2 كشري كبير: <b>90 جنيه</b>', '1 طاجن مكرونة: <b>70 جنيه</b>', 'التوصيل: <b>20 جنيه</b>', 'الإجمالي: <b>170 جنيه</b>'], wrong: 3, note: '90 و70 و20 يبقوا 180. الـ AI بيكتب الرقم اللي شكله معقول، فلازم حد يجمع.' },
  { scene: 'بوست كتبه الـ AI لمطعم.', rows: ['افتتاح فرع الدقي يوم الجمعة', 'من 12 الضهر لـ 12 بالليل', 'وجبة الغدا بـ 120 جنيه', '50 زبون جرّبوا الفرع وحبّوه'], wrong: 3, note: 'الفرع لسه ما افتتحش. الـ 50 زبون دول من خيال الـ AI، والبوست كان هينزل بيهم.' },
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
  rows.innerHTML = c.rows.map((r) => `<button>${r}</button>`).join(''); rows.firstElementChild.focus({ preventScroll: true });
});
