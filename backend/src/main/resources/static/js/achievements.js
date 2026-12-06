/**
 * Achievements & Certifications CRUD Management JavaScript
 */

let achievementRecords = [];

document.addEventListener('DOMContentLoaded', async () => {
  requireAuth();
  await loadAchievements();

  const addBtn = document.getElementById('add-achievement-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => openAchievementModal());
  }

  const form = document.getElementById('achievement-form');
  if (form) {
    form.addEventListener('submit', handleSaveAchievement);
  }

  // Handle certificate file upload
  const fileInput = document.getElementById('cert-file-input');
  const certInput = document.getElementById('achievement-cert');
  const fileStatus = document.getElementById('cert-file-status');
  if (fileInput && certInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        showToast('Certificate file must be under 5MB', 'warning');
        return;
      }

      const reader = new FileReader();
      reader.onload = (evt) => {
        certInput.value = evt.target.result;
        if (fileStatus) {
          fileStatus.innerText = `✓ File "${file.name}" attached successfully`;
          fileStatus.style.display = 'block';
        }
        showToast('Certificate file attached', 'info');
      };
      reader.readAsDataURL(file);
    });
  }
});

async function loadAchievements() {
  const loading = document.getElementById('achievements-loading');
  const empty = document.getElementById('achievements-empty');
  const list = document.getElementById('achievements-list');

  loading.style.display = 'block';
  empty.style.display = 'none';
  list.style.display = 'none';

  try {
    const res = await apiFetch('/api/achievements');
    achievementRecords = (res && res.data) ? res.data : [];

    loading.style.display = 'none';
    if (achievementRecords.length === 0) {
      empty.style.display = 'block';
    } else {
      renderAchievementsList();
      list.style.display = 'grid';
    }

    refreshUserChip();
  } catch (err) {
    loading.style.display = 'none';
    showToast(err.message || 'Error loading achievements', 'error');
  }
}

function renderAchievementsList() {
  const list = document.getElementById('achievements-list');
  list.innerHTML = '';

  achievementRecords.forEach(item => {
    const card = document.createElement('div');
    card.className = 'data-card';

    const orgText = item.organization ? `🏛️ ${escapeHtml(item.organization)}` : '';
    const dateText = item.achievementDate ? `📅 ${formatDate(item.achievementDate)}` : '';
    const certLink = item.certificateUrl
      ? `<a href="${escapeHtml(item.certificateUrl)}" target="_blank" class="btn btn-outline btn-sm">View Certificate ↗</a>`
      : '';

    card.innerHTML = `
      <div class="data-card-header">
        <div>
          <h4 class="data-card-title">${escapeHtml(item.title)}</h4>
          <div class="data-card-subtitle">${orgText}</div>
        </div>
      </div>
      <div class="data-card-body">
        <p style="font-size: 0.825rem; color: var(--text-muted); margin-bottom: 0.5rem;">${dateText}</p>
        <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 0.75rem;">
          ${escapeHtml(item.description || 'No description provided.')}
        </p>
        <div>${certLink}</div>
      </div>
      <div class="data-card-footer">
        <button class="btn btn-secondary btn-sm" onclick="editAchievement(${item.id})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteAchievementPrompt(${item.id})">Delete</button>
      </div>
    `;

    list.appendChild(card);
  });
}

function openAchievementModal(isEdit = false) {
  const form = document.getElementById('achievement-form');
  const title = document.getElementById('achievement-modal-title');
  const fileStatus = document.getElementById('cert-file-status');
  const fileInput = document.getElementById('cert-file-input');

  if (fileStatus) fileStatus.style.display = 'none';
  if (fileInput) fileInput.value = '';

  if (!isEdit) {
    form.reset();
    document.getElementById('achievement-id').value = '';
    title.innerText = 'Add Achievement / Certification';
  } else {
    title.innerText = 'Edit Achievement';
  }
  openModal('achievement-modal');
}

function editAchievement(id) {
  const item = achievementRecords.find(a => a.id === id);
  if (!item) return;

  document.getElementById('achievement-id').value = item.id;
  document.getElementById('achievement-title').value = item.title;
  document.getElementById('achievement-org').value = item.organization || '';
  document.getElementById('achievement-date').value = item.achievementDate || '';
  document.getElementById('achievement-desc').value = item.description || '';
  document.getElementById('achievement-cert').value = item.certificateUrl || '';

  openAchievementModal(true);
}

async function handleSaveAchievement(e) {
  e.preventDefault();

  const id = document.getElementById('achievement-id').value;
  const title = document.getElementById('achievement-title').value.trim();
  const organization = document.getElementById('achievement-org').value.trim();
  const achievementDate = document.getElementById('achievement-date').value;
  const description = document.getElementById('achievement-desc').value.trim();
  const certificateUrl = document.getElementById('achievement-cert').value.trim();

  if (!title) {
    showToast('Achievement title is required', 'warning');
    return;
  }

  const payload = {
    title,
    organization,
    achievementDate: achievementDate || null,
    description,
    certificateUrl
  };

  try {
    if (id) {
      await apiFetch(`/api/achievements/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload)
      });
      showToast('Achievement updated successfully', 'success');
    } else {
      await apiFetch('/api/achievements', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      showToast('Achievement added successfully', 'success');
    }

    closeModal('achievement-modal');
    await loadAchievements();
  } catch (err) {
    showToast(err.message || 'Failed to save achievement', 'error');
  }
}

function deleteAchievementPrompt(id) {
  confirmAction(
    'Delete Achievement',
    'Are you sure you want to remove this achievement from your portfolio?',
    async () => {
      try {
        await apiFetch(`/api/achievements/${id}`, { method: 'DELETE' });
        showToast('Achievement removed', 'success');
        await loadAchievements();
      } catch (err) {
        showToast(err.message || 'Failed to delete achievement', 'error');
      }
    }
  );
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

async function refreshUserChip() {
  const user = getUser();
  const nameElem = document.getElementById('sidebar-user-name');
  const emailElem = document.getElementById('sidebar-user-email');
  const topbarLink = document.getElementById('topbar-public-link');
  const sidebarLink = document.getElementById('sidebar-view-public-btn');

  if (nameElem && user) nameElem.innerText = user.fullName || 'User';
  if (emailElem && user) emailElem.innerText = user.email || '';

  if (user && user.portfolioSlug) {
    const origin = window.location.origin;
    let basePath = window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/') + 1);
    if (!basePath.endsWith('/')) basePath += '/';
    const publicUrl = `${origin}${basePath}portfolio.html?user=${user.portfolioSlug}`;
    if (topbarLink) topbarLink.href = publicUrl;
    if (sidebarLink) sidebarLink.href = publicUrl;
  }
}
