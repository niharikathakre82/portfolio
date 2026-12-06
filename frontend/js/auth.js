/**
 * Authentication JavaScript (Login & Registration)
 */

document.addEventListener('DOMContentLoaded', () => {
  // If already logged in, redirect away from auth pages
  redirectIfAuthenticated();

  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  // Password toggle
  const toggleBtn = document.getElementById('toggle-password');
  const passwordInput = document.getElementById('password');
  if (toggleBtn && passwordInput) {
    toggleBtn.addEventListener('click', () => {
      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.innerText = 'Hide';
      } else {
        passwordInput.type = 'password';
        toggleBtn.innerText = 'Show';
      }
    });
  }

  // Auto-generate slug on register page
  const nameInput = document.getElementById('full-name');
  const slugInput = document.getElementById('portfolio-slug');
  const previewText = document.getElementById('preview-text');

  if (nameInput && slugInput && previewText) {
    let slugManuallyEdited = false;

    slugInput.addEventListener('input', () => {
      slugManuallyEdited = true;
      previewText.innerText = slugify(slugInput.value) || 'your-name';
    });

    nameInput.addEventListener('input', () => {
      if (!slugManuallyEdited) {
        const generated = slugify(nameInput.value);
        slugInput.value = generated;
        previewText.innerText = generated || 'your-name';
      }
    });
  }

  // Login handler
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors();

      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;

      let hasError = false;
      if (!email) {
        showError('email-error', 'Email is required.');
        hasError = true;
      } else if (!validateEmail(email)) {
        showError('email-error', 'Please enter a valid email address.');
        hasError = true;
      }

      if (!password) {
        showError('password-error', 'Password is required.');
        hasError = true;
      }

      if (hasError) return;

      setLoading('login-btn-text', 'login-btn-spinner', true);

      try {
        const res = await publicFetch('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password })
        });

        if (res && res.success && res.data) {
          setToken(res.data.token);
          setUser({
            id: res.data.id,
            email: res.data.email,
            fullName: res.data.fullName,
            portfolioSlug: res.data.portfolioSlug
          });
          showToast('Login successful! Redirecting...', 'success');
          setTimeout(() => {
            window.location.href = 'dashboard.html';
          }, 800);
        } else {
          showToast(res.message || 'Login failed', 'error');
        }
      } catch (err) {
        showToast(err.message || 'Invalid credentials', 'error');
      } finally {
        setLoading('login-btn-text', 'login-btn-spinner', false);
      }
    });
  }

  // Register handler
  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors();

      const fullName = document.getElementById('full-name').value.trim();
      const slug = document.getElementById('portfolio-slug').value.trim();
      const email = document.getElementById('email').value.trim();
      const password = document.getElementById('password').value;
      const confirmPassword = document.getElementById('confirm-password').value;

      let hasError = false;
      if (!fullName) {
        showError('name-error', 'Full name is required.');
        hasError = true;
      }
      if (!slug) {
        showError('slug-error', 'Portfolio slug is required.');
        hasError = true;
      }
      if (!email) {
        showError('email-error', 'Email is required.');
        hasError = true;
      } else if (!validateEmail(email)) {
        showError('email-error', 'Please enter a valid email address.');
        hasError = true;
      }
      if (!password) {
        showError('password-error', 'Password is required.');
        hasError = true;
      } else if (password.length < 6) {
        showError('password-error', 'Password must be at least 6 characters.');
        hasError = true;
      }
      if (password !== confirmPassword) {
        showError('confirm-password-error', 'Passwords do not match.');
        hasError = true;
      }

      if (hasError) return;

      setLoading('register-btn-text', 'register-btn-spinner', true);

      try {
        const res = await publicFetch('/api/auth/register', {
          method: 'POST',
          body: JSON.stringify({
            fullName,
            portfolioSlug: slug,
            email,
            password
          })
        });

        if (res && res.success && res.data) {
          setToken(res.data.token);
          setUser({
            id: res.data.id,
            email: res.data.email,
            fullName: res.data.fullName,
            portfolioSlug: res.data.portfolioSlug
          });
          showToast('Account created successfully! Welcome aboard.', 'success');
          setTimeout(() => {
            window.location.href = 'dashboard.html';
          }, 800);
        } else {
          showToast(res.message || 'Registration failed', 'error');
        }
      } catch (err) {
        showToast(err.message || 'Registration error occurred', 'error');
      } finally {
        setLoading('register-btn-text', 'register-btn-spinner', false);
      }
    });
  }
});

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(elementId, message) {
  const elem = document.getElementById(elementId);
  if (elem) {
    elem.innerText = message;
    elem.classList.add('visible');
  }
}

function clearErrors() {
  document.querySelectorAll('.form-error').forEach(el => {
    el.innerText = '';
    el.classList.remove('visible');
  });
}

function setLoading(textId, spinnerId, isLoading) {
  const textElem = document.getElementById(textId);
  const spinnerElem = document.getElementById(spinnerId);
  if (textElem && spinnerElem) {
    if (isLoading) {
      textElem.style.display = 'none';
      spinnerElem.style.display = 'inline-block';
    } else {
      textElem.style.display = 'inline-block';
      spinnerElem.style.display = 'none';
    }
  }
}
