/**
 * Education CRUD Management JavaScript
 */

let educationRecords = [];

document.addEventListener('DOMContentLoaded', async () => {
  requireAuth();
  await loadEducation();

  const addBtn = document.getElementById('add-education-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => openEducationModal());
  }

  const form = document.getElementById('education-form');
  if (form) {
    form.addEventListener('submit', handleSaveEducation);
  }
});

async function loadEducation() {
  const loading = document.getElementById('education-loading');
  const empty = document.getElementById('education-empty');
  const list = document.getElementById('education-list');

  loading.style.display = 'block';
  empty.style.display = 'none';
  list.style.display = 'none';

  try {
    const res = await apiFetch('/api/education');
    educationRecords = (res && res.data) ? res.data : [];

    loading.style.display = 'none';
    if (educationRecords.length === 0) {
      empty.style.display = 'block';
    } else {
      renderEducationList();
      list.style.display = 'grid';
    }

    // Refresh user chip
    refreshUserChip();
  } catch (err) {
    loading.style.display = 'none';
    showToast(err.message || 'Error loading education records', 'error');
  }
}

function renderEducationList() {
  const list = document.getElementById('education-list');
  list.innerHTML = '';

  educationRecords.forEach(item => {
    const card = document.createElement('div');
    card.className = 'data-card';

    const endYearText = item.endYear ? item.endYear : 'Present';
    const gradeBadge = item.grade ? `<span class="badge badge-success">${escapeHtml(item.grade)}</span>` : '';

    card.innerHTML = `
      <div class="data-card-header">
        <div>
          <h4 class="data-card-title">${escapeHtml(item.degree)}</h4>
          <div class="data-card-subtitle">${escapeHtml(item.fieldOfStudy)}</div>
        </div>
        ${gradeBadge}
      </div>
      <div class="data-card-body">
        <p style="font-weight: 600; color: var(--text-main); margin-bottom: 0.25rem;">
          🏛️ ${escapeHtml(item.institution)}
        </p>
        <p style="font-size: 0.85rem; color: var(--text-muted);">
          📅 ${item.startYear} - ${endYearText}
        </p>
      </div>
      <div class="data-card-footer">
        <button class="btn btn-secondary btn-sm" onclick="editEducation(${item.id})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteEducationPrompt(${item.id})">Delete</button>
      </div>
    `;

    list.appendChild(card);
  });
}

function openEducationModal(isEdit = false) {
  const form = document.getElementById('education-form');
  const title = document.getElementById('education-modal-title');
  if (!isEdit) {
    form.reset();
    document.getElementById('education-id').value = '';
    title.innerText = 'Add Education Record';
  } else {
    title.innerText = 'Edit Education Record';
  }
  openModal('education-modal');
}

function editEducation(id) {
  const item = educationRecords.find(e => e.id === id);
  if (!item) return;

  document.getElementById('education-id').value = item.id;
  document.getElementById('institution').value = item.institution;
  document.getElementById('degree').value = item.degree;
  document.getElementById('field-of-study').value = item.fieldOfStudy;
  document.getElementById('start-year').value = item.startYear;
  document.getElementById('end-year').value = item.endYear || '';
  document.getElementById('grade').value = item.grade || '';

  openEducationModal(true);
}

async function handleSaveEducation(e) {
  e.preventDefault();

  const id = document.getElementById('education-id').value;
  const institution = document.getElementById('institution').value.trim();
  const degree = document.getElementById('degree').value.trim();
  const fieldOfStudy = document.getElementById('field-of-study').value.trim();
  const startYear = parseInt(document.getElementById('start-year').value, 10);
  const endYearVal = document.getElementById('end-year').value.trim();
  const endYear = endYearVal ? parseInt(endYearVal, 10) : null;
  const grade = document.getElementById('grade').value.trim();

  if (!institution || !degree || !fieldOfStudy || isNaN(startYear)) {
    showToast('Please fill in all required fields', 'warning');
    return;
  }

  const payload = {
    institution,
    degree,
    fieldOfStudy,
    startYear,
    endYear,
    grade
  };

  try {
    let res;
    if (id) {
      // Update
      res = await apiFetch(`/api/education/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload)
      });
      showToast('Education record updated successfully', 'success');
    } else {
      // Create
      res = await apiFetch('/api/education', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      showToast('Education record added successfully', 'success');
    }

    closeModal('education-modal');
    await loadEducation();
  } catch (err) {
    showToast(err.message || 'Failed to save education record', 'error');
  }
}

function deleteEducationPrompt(id) {
  confirmAction(
    'Delete Education Record',
    'Are you sure you want to delete this educational qualification? This action cannot be undone.',
    async () => {
      try {
        await apiFetch(`/api/education/${id}`, { method: 'DELETE' });
        showToast('Education record deleted', 'success');
        await loadEducation();
      } catch (err) {
        showToast(err.message || 'Failed to delete education record', 'error');
      }
    }
  );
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
