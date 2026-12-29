// A copy button on every block of code. Without JavaScript the text can still be selected.
document.querySelectorAll('.text pre').forEach((pre) => {
  if (!navigator.clipboard) return;
  const box = document.createElement('div'), b = document.createElement('button'); box.className = 'copy-box'; b.type = 'button'; b.className = 'copy'; b.textContent = 'انسخ';
  pre.replaceWith(box); box.append(pre, b);
  b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(pre.innerText.trim()); b.textContent = 'اتنسخ'; } catch { b.textContent = 'انسخه بإيدك'; } setTimeout(() => { b.textContent = 'انسخ'; }, 1600); });
});

// Check lists can be ticked; nothing is kept or sent.
document.querySelectorAll('.task-list-item').forEach((li) => {
  const box = li.querySelector('input'), label = document.createElement('label'), text = document.createElement('span'); if (!box) return;
  box.disabled = false; box.remove(); text.append(...li.childNodes); label.append(box, text); li.append(label);
});
