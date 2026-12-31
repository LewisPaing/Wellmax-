const form = document.querySelector('#project-form');
if (form) {
  const recipient = 'wellmaxadvertisingmedia@gmail.com';
  const submit = form.querySelector('[type="submit"]');
  const copy = document.querySelector('#copy-enquiry');
  const status = document.querySelector('#enquiry-status');
  const fallback = document.querySelector('#enquiry-fallback');
  const prepared = document.querySelector('#enquiry-text');
  function getEnquiry() {
    const data = new FormData(form);
    const value = name => String(data.get(name) || '').trim();
    const subject = `Project enquiry — ${value('company') || value('name')}`;
    const body = [
      `Name: ${value('name')}`,
      `Company / brand: ${value('company') || 'Not provided'}`,
      `Email: ${value('email')}`,
      `Service: ${value('service')}`,
      `Approximate budget: ${value('budget') || 'Not provided'}`, '',
      'Project details:', value('message')
    ].join('\n');
    return { subject, body };
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const {subject, body} = getEnquiry();
    location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  copy.addEventListener('click', async () => {
    if (!form.reportValidity()) return;
    const {subject, body} = getEnquiry();
    prepared.value = `To: ${recipient}\nSubject: ${subject}\n\n${body}`;
    status.hidden = false;
    try {
      await navigator.clipboard.writeText(prepared.value);
      fallback.hidden = true;
      status.textContent = 'Enquiry copied. Paste it into an email to WellMax.';
    } catch {
      fallback.hidden = false;
      status.textContent = 'Copy the prepared enquiry below and email it to WellMax.';
      prepared.focus();
      prepared.select();
    }
  });
  form.addEventListener('input', () => {
    fallback.hidden = true;
    status.hidden = true;
    prepared.value = '';
  });
  submit.disabled = false;
  copy.disabled = false;
}
