// There is no server yet, so forms are checked in the browser and never sent.
document.querySelector('form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.target;
  const password = form.elements['password'];
  const confirm = form.elements['confirm'];
  const status = form.querySelector('.status');
  if (confirm && password.value !== confirm.value) {
    status.textContent = 'The passwords do not match.';
    return;
  }
  form.reset();
  status.textContent = 'The form works. This is a demo, so nothing was sent or saved.';
});
