/**
 * Skills CRUD Management JavaScript
 */

let skillsRecords = [];
let currentFilter = 'ALL'; // ALL, TECHNICAL, PROFESSIONAL

document.addEventListener('DOMContentLoaded', async () => {
  requireAuth();
  await loadSkills();

  const addBtn = document.getElementById('add-skill-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => openSkillModal());
  }

  const form = document.getElementById('skill-form');
  if (form) {
    form.addEventListener('submit', handleSaveSkill);
  }

  // Filter Buttons
  const filterAll = document.getElementById('filter-all-btn');
  const filterTech = document.getElementById('filter-tech-btn');
  const filterProf = document.getElementById('filter-prof-btn');

  if (filterAll) {
    filterAll.addEventListener('click', () => setFilter('ALL', filterAll));
  }
  if (filterTech) {
    filterTech.addEventListener('click', () => setFilter('TECHNICAL', filterTech));
  }
  if (filterProf) {
    filterProf.addEventListener('click', () => setFilter('PROFESSIONAL', filterProf));
  }
});

function setFilter(filter, activeBtn) {
  currentFilter = filter;
  document.querySelectorAll('#filter-all-btn, #filter-tech-btn, #filter-prof-btn').forEach(btn => {
    btn.classList.remove('btn-primary');
    btn.classList.add('btn-secondary');
  });
  activeBtn.classList.remove('btn-secondary');
  activeBtn.classList.add('btn-primary');

  renderSkillsList();
}

async function loadSkills() {
  const loading = document.getElementById('skills-loading');
  const empty = document.getElementById('skills-empty');
  const list = document.getElementById('skills-list');

  loading.style.display = 'block';
  empty.style.display = 'none';
  list.style.display = 'none';

  try {
    const res = await apiFetch('/api/skills');
    skillsRecords = (res && res.data) ? res.data : [];

    loading.style.display = 'none';
    if (skillsRecords.length === 0) {
      empty.style.display = 'block';
    } else {
      renderSkillsList();
      list.style.display = 'grid';
    }

    refreshUserChip();
  } catch (err) {
    loading.style.display = 'none';
    showToast(err.message || 'Error loading skills', 'error');
  }
}

function renderSkillsList() {
  const list = document.getElementById('skills-list');
  const empty = document.getElementById('skills-empty');
  list.innerHTML = '';

  const filtered = skillsRecords.filter(item => {
    if (currentFilter === 'ALL') return true;
    return item.category === currentFilter;
  });

  if (filtered.length === 0 && skillsRecords.length > 0) {
    list.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); padding: 2rem;">No skills found in this category.</div>`;
    list.style.display = 'grid';
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'data-card';

    const categoryBadge = item.category === 'TECHNICAL'
      ? `<span class="badge badge-primary">Technical</span>`
      : `<span class="badge badge-secondary">Professional</span>`;

    const proficiencyColors = {
      BEGINNER: 'badge-neutral',
      INTERMEDIATE: 'badge-warning',
      ADVANCED: 'badge-success',
      EXPERT: 'badge-primary'
    };

    const profBadgeClass = proficiencyColors[item.proficiency] || 'badge-neutral';
    const profBadge = `<span class="badge ${profBadgeClass}">${escapeHtml(item.proficiency)}</span>`;

    card.innerHTML = `
      <div class="data-card-header">
        <h4 class="data-card-title">${escapeHtml(item.name)}</h4>
        ${categoryBadge}
      </div>
      <div class="data-card-body">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 0.5rem;">
          <span style="font-size: 0.825rem; color: var(--text-muted);">Proficiency:</span>
          ${profBadge}
        </div>
      </div>
      <div class="data-card-footer">
        <button class="btn btn-secondary btn-sm" onclick="editSkill(${item.id})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteSkillPrompt(${item.id})">Delete</button>
      </div>
    `;

    list.appendChild(card);
  });
}

function openSkillModal(isEdit = false) {
  const form = document.getElementById('skill-form');
  const title = document.getElementById('skill-modal-title');
  if (!isEdit) {
    form.reset();
    document.getElementById('skill-id').value = '';
    title.innerText = 'Add Skill';
  } else {
    title.innerText = 'Edit Skill';
  }
  openModal('skill-modal');
}

function editSkill(id) {
  const item = skillsRecords.find(s => s.id === id);
  if (!item) return;

  document.getElementById('skill-id').value = item.id;
  document.getElementById('skill-name').value = item.name;
  document.getElementById('skill-category').value = item.category;
  document.getElementById('skill-proficiency').value = item.proficiency;

  openSkillModal(true);
}

async function handleSaveSkill(e) {
  e.preventDefault();

  const id = document.getElementById('skill-id').value;
  const name = document.getElementById('skill-name').value.trim();
  const category = document.getElementById('skill-category').value;
  const proficiency = document.getElementById('skill-proficiency').value;

  if (!name) {
    showToast('Skill name is required', 'warning');
    return;
  }

  const payload = { name, category, proficiency };

  try {
    if (id) {
      await apiFetch(`/api/skills/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload)
      });
      showToast('Skill updated successfully', 'success');
    } else {
      await apiFetch('/api/skills', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      showToast('Skill added successfully', 'success');
    }

    closeModal('skill-modal');
    await loadSkills();
  } catch (err) {
    showToast(err.message || 'Failed to save skill', 'error');
  }
}

function deleteSkillPrompt(id) {
  confirmAction(
    'Delete Skill',
    'Are you sure you want to remove this skill from your portfolio?',
    async () => {
      try {
        await apiFetch(`/api/skills/${id}`, { method: 'DELETE' });
        showToast('Skill removed', 'success');
        await loadSkills();
      } catch (err) {
        showToast(err.message || 'Failed to delete skill', 'error');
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
