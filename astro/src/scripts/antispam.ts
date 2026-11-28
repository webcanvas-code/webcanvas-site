// Ochrona formularzy przed botami: podpisany znacznik czasu z contact.php.
// Token pobieramy zaraz po wczytaniu strony (serwer odrzuca wysyłkę szybszą niż 3 s
// i starszą niż 6 h) i dokładamy go do FormData przy wysyłce.

type Token = { t: number; s: string; at: number };
let token: Token | null = null;
let pending: Promise<Token | null> | null = null;

function fetchToken(): Promise<Token | null> {
  pending ??= fetch('/contact.php?token=1', { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => (d && d.t && d.s ? (token = { t: d.t, s: d.s, at: Date.now() }) : null))
    .catch(() => null)
    .finally(() => { pending = null; });
  return pending;
}

/** Wywołaj raz przy formularzu: pobiera token od razu i odświeża go, gdy jest stary. */
export function armForm(form: HTMLFormElement) {
  fetchToken();
  form.addEventListener('focusin', () => {
    if (!token || Date.now() - token.at > 60 * 60 * 1000) fetchToken();
  });
}

/** FormData formularza z tokenem. Gdy token nie przyszedł, dobiera go przed wysyłką. */
export async function protectedData(form: HTMLFormElement): Promise<FormData> {
  const fd = new FormData(form);
  let tk = token;
  if (!tk) {
    tk = await fetchToken();
    // serwer wymaga min. 3 s od wydania tokenu
    if (tk) await new Promise((r) => setTimeout(r, 3200));
  }
  if (tk) { fd.set('t', String(tk.t)); fd.set('s', tk.s); }
  return fd;
}
