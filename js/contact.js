
(function () {
  'use strict';

  const SUPPORT_API_URL =
    'http://127.0.0.1:8000/api/support-tickets';

  const form =
    document.getElementById('contactForm');

  if (!form) {
    return;
  }

  const nameInput =
    document.getElementById('contactName');

  const emailInput =
    document.getElementById('contactEmail');

  const messageInput =
    document.getElementById('contactMessage');

  const submitButton =
    document.getElementById('contactSubmitButton');

  const responseMessage =
    document.getElementById('contactResponseMessage');

  function showMessage(message, type = '') {
    responseMessage.className =
      'contact-response-message';

    if (type) {
      responseMessage.classList.add(type);
    }

    responseMessage.textContent = message;
  }

  function getLaravelError(data) {
    if (data && data.errors) {
      const messages =
        Object.values(data.errors).flat();

      if (messages.length > 0) {
        return messages.join(' ');
      }
    }

    return data?.message ||
      'Unable to submit your message.';
  }

  form.addEventListener(
    'submit',
    async function (event) {
      event.preventDefault();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      if (!name || !email || !message) {
        showMessage(
          'Please complete all fields.',
          'error'
        );

        return;
      }

      submitButton.disabled = true;
      submitButton.textContent = 'Submitting...';

      showMessage('Submitting your message...');

      try {
        const response = await fetch(
          SUPPORT_API_URL,
          {
            method: 'POST',

            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json'
            },

            body: JSON.stringify({
              name,
              email,
              message
            })
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            getLaravelError(data)
          );
        }

        showMessage(
          data.message ||
            'Your message has been submitted successfully.',
          'success'
        );

        form.reset();
      } catch (error) {
        showMessage(
          error.message,
          'error'
        );
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = 'Contact Us';
      }
    }
  );
})();

