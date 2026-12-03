export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
export const byText = (selector, text, root = document) => $$(selector, root).find(el => el.textContent.trim().replace(/\s+/g, ' ').includes(text));
export const primaryClass = 'inline-flex min-h-11 items-center justify-center rounded bg-light-primary px-tf-md py-tf-sm text-label-lg text-light-on-primary';
export function element(tag, text = '', className = '') {
  const item = document.createElement(tag);
  item.textContent = text;
  item.className = className;
  return item;
}
export function bind(control, handler) {
  if (!control) return;
  control.addEventListener('click', event => {
    event.preventDefault();
    handler(event);
  });
}
export function announce(message) {
  let toast = $('.teamfolio-toast');
  if (!toast) {
    toast = element('div', '', 'teamfolio-toast');
    toast.setAttribute('role', 'status');
    document.body.append(toast);
  }
  clearTimeout(announce.timer);
  toast.hidden = false;
  toast.textContent = message;
  announce.timer = setTimeout(() => { toast.hidden = true; }, 4500);
}
export function dialog(title, content) {
  const popup = element('dialog', '', 'teamfolio-dialog');
  const heading = element('h2', title);
  heading.id = 'teamfolio-dialog-title';
  popup.setAttribute('aria-labelledby', heading.id);
  const form = element('form');
  form.method = 'dialog';
  const close = element('button', 'Close', primaryClass);
  close.type = 'submit';
  form.append(close);
  popup.append(heading, typeof content === 'string' ? element('p', content) : content, form);
  popup.addEventListener('close', () => popup.remove(), { once: true });
  document.body.append(popup);
  popup.showModal();
}
export function downloadFile(name, text, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const anchor = element('a');
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function validate(fields) {
  return [...fields].every(field => field.reportValidity());
}
export function activate(form, control, handler) {
  const submit = () => {
    if (validate(form.querySelectorAll('input, select, textarea'))) handler();
  };
  bind(control, submit);
  form.addEventListener('submit', event => { event.preventDefault(); submit(); });
}
