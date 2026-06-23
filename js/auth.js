(function () {
  'use strict';

  const API_URL = 'http://127.0.0.1:8000/api';

  const TOKEN_KEY = 'nkxus_auth_token';
  const USER_KEY = 'nkxus_auth_user';
  const REDIRECT_KEY = 'nkxus_after_login';

  function getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }

  function saveAuthentication(token, user) {
    localStorage.setItem(TOKEN_KEY, token);

    localStorage.setItem(
      USER_KEY,
      JSON.stringify(user || {})
    );
  }

  function clearAuthentication() {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }

  function getStoredUser() {
    const user = localStorage.getItem(USER_KEY);

    if (!user) {
      return null;
    }

    try {
      return JSON.parse(user);
    } catch (error) {
      return null;
    }
  }

  function getErrorMessage(data, fallback) {
    if (data && data.errors) {
      const messages = Object.values(data.errors).flat();

      if (messages.length > 0) {
        return messages.join(' ');
      }
    }

    if (data && data.message) {
      return data.message;
    }

    return fallback;
  }

  async function apiRequest(
    endpoint,
    {
      method = 'GET',
      body = null,
      authenticated = false
    } = {}
  ) {
    const headers = {
      Accept: 'application/json'
    };

    if (body !== null) {
      headers['Content-Type'] = 'application/json';
    }

    if (authenticated) {
      const token = getToken();

      if (!token) {
        throw new Error('Please sign in first.');
      }

      headers.Authorization = `Bearer ${token}`;
    }

    let response;

    try {
      response = await fetch(`${API_URL}${endpoint}`, {
        method,
        headers,
        body: body !== null
          ? JSON.stringify(body)
          : undefined
      });
    } catch (error) {
      console.error('Network error:', error);

      throw new Error(
        'Cannot connect to Laravel. Open http://127.0.0.1:8000/api/test and confirm the backend is running.'
      );
    }

    const responseText = await response.text();

    let data = {};

    if (responseText) {
      try {
        data = JSON.parse(responseText);
      } catch (error) {
        console.error(
          'Laravel returned non-JSON:',
          responseText
        );
      }
    }

    if (!response.ok) {
      if (response.status === 401) {
        clearAuthentication();
      }

      throw new Error(
        getErrorMessage(
          data,
          `Laravel returned HTTP ${response.status}.`
        )
      );
    }

    return data;
  }

  function showMessage(element, message, type = '') {
    if (!element) {
      return;
    }

    element.className = 'auth-message';

    if (type) {
      element.classList.add(type);
    }

    element.textContent = message;
  }

  function connectSignupForm() {
    const form = document.getElementById('registerForm');

    if (!form) {
      return;
    }

    const emailInput =
      document.getElementById('registerEmail');

    const passwordInput =
      document.getElementById('registerPassword');

    const button =
      document.getElementById('registerButton');

    const messageElement =
      document.getElementById('registerMessage');

    form.addEventListener('submit', async function (event) {
      event.preventDefault();

      const email = emailInput.value.trim();
      const password = passwordInput.value;

      if (!email) {
        showMessage(
          messageElement,
          'Please enter your email address.',
          'error'
        );

        return;
      }

      if (password.length < 8) {
        showMessage(
          messageElement,
          'Password must contain at least 8 characters.',
          'error'
        );

        return;
      }

      button.disabled = true;
      button.textContent = 'Creating Account...';

      showMessage(
        messageElement,
        'Creating your account...'
      );

      try {
        const data = await apiRequest('/register', {
          method: 'POST',
          body: {
            email,
            password
          }
        });

        showMessage(
          messageElement,
          data.message || 'Registration successful.',
          'success'
        );

        form.reset();

        window.setTimeout(function () {
          window.location.href = 'signin.html';
        }, 700);
      } catch (error) {
        showMessage(
          messageElement,
          error.message,
          'error'
        );
      } finally {
        button.disabled = false;
        button.textContent = 'Create Account';
      }
    });
  }

  function connectLoginForm() {
    const form = document.getElementById('loginForm');

    if (!form) {
      return;
    }

    const emailInput =
      document.getElementById('loginEmail');

    const passwordInput =
      document.getElementById('loginPassword');

    const button =
      document.getElementById('loginButton');

    const messageElement =
      document.getElementById('loginMessage');

    form.addEventListener('submit', async function (event) {
      event.preventDefault();

      const email = emailInput.value.trim();
      const password = passwordInput.value;

      if (!email) {
        showMessage(
          messageElement,
          'Please enter your email address.',
          'error'
        );

        return;
      }

      if (!password) {
        showMessage(
          messageElement,
          'Please enter your password.',
          'error'
        );

        return;
      }

      button.disabled = true;
      button.textContent = 'Signing In...';

      showMessage(
        messageElement,
        'Checking your account...'
      );

      try {
        const data = await apiRequest('/login', {
          method: 'POST',
          body: {
            email,
            password
          }
        });

        if (!data.token) {
          throw new Error(
            'Laravel did not return an authentication token.'
          );
        }

        saveAuthentication(data.token, data.user);

        showMessage(
          messageElement,
          'Login successful.',
          'success'
        );

        const redirectUrl =
          sessionStorage.getItem(REDIRECT_KEY);

        sessionStorage.removeItem(REDIRECT_KEY);

        window.setTimeout(function () {
          window.location.href =
            redirectUrl || 'index.html';
        }, 700);
      } catch (error) {
        showMessage(
          messageElement,
          error.message,
          'error'
        );
      } finally {
        button.disabled = false;
        button.textContent = 'Sign In';
      }
    });
  }

  async function logout() {
    try {
      if (getToken()) {
        await apiRequest('/logout', {
          method: 'POST',
          authenticated: true
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      clearAuthentication();
      window.location.href = 'signin.html';
    }
  }

  function connectLogoutButtons() {
    const buttons = document.querySelectorAll(
      '#logoutButton, [data-logout]'
    );

    buttons.forEach(function (button) {
      button.addEventListener('click', async function () {
        button.disabled = true;
        button.textContent = 'Logging out...';

        await logout();
      });
    });
  }

  function connectProtectedOrderActions() {
    document.addEventListener(
      'click',
      function (event) {
        const protectedElement = event.target.closest(
          '[data-requires-login]'
        );

        if (!protectedElement) {
          return;
        }

        if (getToken()) {
          return;
        }

        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        sessionStorage.setItem(
          REDIRECT_KEY,
          window.location.href
        );

        window.location.href = 'signin.html';
      },
      true
    );
  }

  function updateUserDetails(user = null) {
    const currentUser = user || getStoredUser();

    document
      .querySelectorAll('[data-auth-user-email]')
      .forEach(function (element) {
        element.textContent =
          currentUser?.email || '';
      });
  }

  function updateAuthenticationUI() {
    const loggedIn = Boolean(getToken());

    document
      .querySelectorAll('[data-auth-only]')
      .forEach(function (element) {
        element.style.display =
          loggedIn ? '' : 'none';
      });

    document
      .querySelectorAll('[data-guest-only]')
      .forEach(function (element) {
        element.style.display =
          loggedIn ? 'none' : '';
      });

    updateUserDetails();
  }

  async function protectCurrentPage() {
    if (!getToken()) {
      window.location.replace('signin.html');
      return;
    }

    try {
      const data = await apiRequest('/user', {
        authenticated: true
      });

      if (data.user) {
        localStorage.setItem(
          USER_KEY,
          JSON.stringify(data.user)
        );

        updateUserDetails(data.user);
      }
    } catch (error) {
      clearAuthentication();
      window.location.replace('signin.html');
    }
  }

  document.addEventListener(
    'DOMContentLoaded',
    function () {
      connectSignupForm();
      connectLoginForm();
      connectLogoutButtons();
      connectProtectedOrderActions();
      updateAuthenticationUI();

      if (
        document.body.dataset.authRequired === 'true'
      ) {
        protectCurrentPage();
      }
    }
  );

  window.NKXUSAuth = {
    getToken,
    logout,
    apiRequest
  };
})();