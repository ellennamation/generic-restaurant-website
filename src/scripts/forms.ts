type Field = HTMLInputElement | HTMLTextAreaElement;

const isValid = (f: Field) => {
  const v = f.value.trim();
  if (f.type === 'tel') return v.replace(/\D/g, '').length >= 10;
  if (f.type === 'email') return /^\S+@\S+\.\S+$/.test(v);
  return v.length > 0 && f.validity.valid;
};
const message = (f: Field) => f.dataset.error
  ?? (f.type === 'tel' ? 'Enter a phone number with at least 10 digits.'
    : f.type === 'email' ? 'Enter an email address, like name@example.com.'
    : f.id === 'name' ? 'Enter your name.' : 'Fill in this field.');

/** Checks each visible field that has a matching "<id>-error" element and focuses the first problem.
    Set data-error on a field to change its message. */
export function validate(form: HTMLFormElement) {
  let first: Field | null = null;
  for (const field of form.querySelectorAll<Field>('input[id], textarea[id]')) {
    const error = document.getElementById(`${field.id}-error`);
    if (!error || !field.offsetParent) continue;
    const mark = () => {
      const ok = isValid(field);
      error.textContent = ok ? '' : message(field);
      if (ok) field.removeAttribute('aria-invalid'); else field.setAttribute('aria-invalid', 'true');
      return ok;
    };
    if (!mark()) { first ??= field; field.oninput = mark; }
  }
  first?.focus();
  return !first;
}

/** Swaps a valid form for its thank-you panel. A live site would send the data here. */
export function demoForm(formId: string, doneId: string, onDone?: (done: HTMLElement) => void) {
  const form = document.getElementById(formId) as HTMLFormElement, done = document.getElementById(doneId)!;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(form)) return;
    onDone?.(done);
    form.hidden = true; done.hidden = false;
    done.focus({ preventScroll: true }); done.scrollIntoView({ block: 'center' });
  });
}
