const form = document.getElementById('comment-form');
const button = form.querySelector('button');
const formStatus = document.getElementById('form-status');

form.addEventListener('submit', async function (event) {
  event.preventDefault();
  button.disabled = true;
  formStatus.textContent = 'Posting...';

  try {
    const response = await fetch('/comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: document.getElementById('name').value,
        message: document.getElementById('message').value,
      }),
    });

    if (response.ok) {
      location.reload();
      return;
    }

    const data = await response.json();
    formStatus.textContent = data.error;
  } catch (err) {
    formStatus.textContent = "We couldn't reach the server. Please try again.";
  }

  button.disabled = false;
});