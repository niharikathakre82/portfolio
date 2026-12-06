/**
 * Profile Management JavaScript
 */

let currentPhotoData = null;

document.addEventListener('DOMContentLoaded', async () => {
  requireAuth();
  await loadProfile();

  const profileForm = document.getElementById('profile-form');
  const fileInput = document.getElementById('photo-file-input');
  const removePhotoBtn = document.getElementById('remove-photo-btn');
  const slugInput = document.getElementById('portfolio-slug');
  const slugHint = document.getElementById('slug-hint');

  if (slugInput && slugHint) {
    slugInput.addEventListener('input', () => {
      slugHint.innerText = slugInput.value.trim() || 'your-slug';
    });
  }

  // Handle image file selection
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        showToast('Please select a valid image file (PNG, JPG, WebP)', 'warning');
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        showToast('Image file size must be less than 5MB', 'warning');
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        currentPhotoData = event.target.result;
        updatePhotoPreview(currentPhotoData);
      };
      reader.readAsDataURL(file);
    });
  }

  // Handle remove photo
  if (removePhotoBtn) {
    removePhotoBtn.addEventListener('click', () => {
      currentPhotoData = '';
      if (fileInput) fileInput.value = '';
      updatePhotoPreview('');
    });
  }

  // Handle Profile Update Form Submission
  if (profileForm) {
    profileForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const fullName = document.getElementById('full-name').value.trim();
      const portfolioSlug = document.getElementById('portfolio-slug').value.trim();
      const headline = document.getElementById('headline').value.trim();
      const bio = document.getElementById('bio').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const location = document.getElementById('location').value.trim();
      const githubUrl = document.getElementById('github-url').value.trim();
      const linkedinUrl = document.getElementById('linkedin-url').value.trim();

      if (!fullName) {
        showToast('Full name is required', 'warning');
        return;
      }
      if (!portfolioSlug) {
        showToast('Portfolio slug is required', 'warning');
        return;
      }

      setLoading('save-btn-text', 'save-btn-spinner', true);

      try {
        const payload = {
          fullName,
          portfolioSlug,
          headline,
          bio,
          phone,
          location,
          profilePhoto: currentPhotoData,
          githubUrl,
          linkedinUrl
        };

        const res = await apiFetch('/api/profile', {
          method: 'PUT',
          body: JSON.stringify(payload)
        });

        if (res && res.success && res.data) {
          showToast('Profile updated successfully!', 'success');

          // Update cached user info
          const user = getUser();
          if (user) {
            user.fullName = res.data.fullName;
            user.portfolioSlug = res.data.portfolioSlug;
            setUser(user);
          }

          // Refresh sidebar user chip
          updateSidebarChip(res.data);
        } else {
          showToast(res.message || 'Failed to update profile', 'error');
        }
      } catch (err) {
        showToast(err.message || 'Error updating profile', 'error');
      } finally {
        setLoading('save-btn-text', 'save-btn-spinner', false);
      }
    });
  }
});

async function loadProfile() {
  try {
    const res = await apiFetch('/api/profile');
    if (!res || !res.success || !res.data) {
      showToast('Could not load profile details', 'error');
      return;
    }

    const p = res.data;
    document.getElementById('full-name').value = p.fullName || '';
    document.getElementById('portfolio-slug').value = p.portfolioSlug || '';
    document.getElementById('slug-hint').innerText = p.portfolioSlug || 'your-slug';
    document.getElementById('headline').value = p.headline || '';
    document.getElementById('bio').value = p.bio || '';
    document.getElementById('phone').value = p.phone || '';
    document.getElementById('location').value = p.location || '';
    document.getElementById('github-url').value = p.githubUrl || '';
    document.getElementById('linkedin-url').value = p.linkedinUrl || '';

    currentPhotoData = p.profilePhoto || '';
    updatePhotoPreview(currentPhotoData);
    updateSidebarChip(p);

    // Set topbar and sidebar public link
    const origin = window.location.origin;
    let basePath = window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/') + 1);
    if (!basePath.endsWith('/')) basePath += '/';
    const publicUrl = `${origin}${basePath}portfolio.html?user=${p.portfolioSlug}`;

    const topbarLink = document.getElementById('topbar-public-link');
    const sidebarLink = document.getElementById('sidebar-view-public-btn');
    if (topbarLink) topbarLink.href = publicUrl;
    if (sidebarLink) sidebarLink.href = publicUrl;
  } catch (err) {
    showToast(err.message || 'Error loading profile', 'error');
  }
}

function updatePhotoPreview(photoData) {
  const fallback = document.getElementById('photo-fallback');
  const img = document.getElementById('photo-img');
  const removeBtn = document.getElementById('remove-photo-btn');

  if (photoData) {
    img.src = photoData;
    img.style.display = 'block';
    fallback.style.display = 'none';
    if (removeBtn) removeBtn.style.display = 'inline-flex';
  } else {
    img.src = '';
    img.style.display = 'none';
    fallback.style.display = 'block';
    if (removeBtn) removeBtn.style.display = 'none';
  }
}

function updateSidebarChip(profile) {
  const avatarElem = document.getElementById('sidebar-user-avatar');
  const nameElem = document.getElementById('sidebar-user-name');
  const emailElem = document.getElementById('sidebar-user-email');
  const user = getUser();

  if (avatarElem) {
    if (profile.profilePhoto) {
      avatarElem.innerHTML = `<img src="${escapeHtml(profile.profilePhoto)}" alt="Avatar">`;
    } else {
      avatarElem.innerText = profile.fullName ? profile.fullName.charAt(0).toUpperCase() : 'U';
    }
  }
  if (nameElem) nameElem.innerText = profile.fullName || 'User';
  if (emailElem && user) emailElem.innerText = user.email || '';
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
