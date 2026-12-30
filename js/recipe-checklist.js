for (const checkbox of document.querySelectorAll(
  '.recipe-content li > input[type="checkbox"][disabled], .recipe-content li > p > input[type="checkbox"][disabled]'
)) {
  const text = document.createElement('span');
  text.className = 'recipe-checklist-text';

  while (checkbox.nextSibling) {
    const node = checkbox.nextSibling;
    if (node instanceof Element && node.matches('ul, ol')) break;
    text.append(node);
  }

  if (text.firstChild instanceof Text) {
    text.firstChild.data = text.firstChild.data.trimStart();
  }

  checkbox.after(text);
  checkbox.setAttribute('aria-label', text.textContent.trim());
  checkbox.disabled = false;
}
