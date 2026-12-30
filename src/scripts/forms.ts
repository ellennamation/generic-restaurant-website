const messages: Record<string, string> = {
  name: 'Enter your name.',
  phone: 'Enter a phone number with at least 10 digits.',
  email: 'Enter an email address, like name@example.com.',
  message: 'Write a message.',
};

/** Checks each field that has a matching "<id>-error" element and focuses the first problem. */
export function validate(form: HTMLFormElement) {
  let first: HTMLElement | null = null;
  for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[id], textarea[id]')) {
    const error = document.getElementById(`${field.id}-error`);
    if (!error) continue;
    const value = field.value.trim();
    const check = () => {
      const v = field.value.trim();
      return field.type === 'tel' ? v.replace(/\D/g, '').length >= 10
        : field.type === 'email' ? /^\S+@\S+\.\S+$/.test(v) : v.length > 0;
    };
    const mark = (ok: boolean) => {
      error.textContent = ok ? '' : messages[field.id];
      if (ok) field.removeAttribute('aria-invalid'); else field.setAttribute('aria-invalid', 'true');
    };
    field.value = value;
    mark(check());
    if (!check()) { first ??= field; field.oninput = () => mark(check()); }
  }
  first?.focus();
  return !first;
}
