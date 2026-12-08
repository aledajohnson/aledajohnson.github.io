document.querySelectorAll('[data-open-dialog]').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById(button.dataset.openDialog).showModal();
  });
});

const order = document.getElementById('values-order');
const ticket = document.getElementById('wack-ticket');

order?.addEventListener('submit', () => {
  ticket.textContent = 'Your order · ' + new FormData(order).get('principle');
});

document.querySelectorAll('[data-private-form]').forEach(form => {
  const dialog = form.closest('dialog');
  const field = form.querySelector('textarea');
  const result = dialog.querySelector('.activity-result');

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (field.required && !field.value.trim()) {
      field.value = '';
      form.reportValidity();
      return;
    }

    form.reset();
    form.hidden = true;
    result.hidden = false;
    result.focus();

    if (ticket) {
      order.reset();
      ticket.textContent = 'Your order is empty.';
    }
  });

  dialog.addEventListener('close', () => {
    form.reset();
    form.hidden = false;
    result.hidden = true;
  });
});
