/**
 * Projects CRUD Management JavaScript
 */

let projectRecords = [];

document.addEventListener('DOMContentLoaded', async () => {
  requireAuth();
  await loadProjects();

  const addBtn = document.getElementById('add-project-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => openProjectModal());
  }

  const form = document.getElementById('project-form');
  if (form) {
    form.addEventListener('submit', handleSaveProject);
  }

  // Handle project image upload
  const fileInput = document.getElementById('project-file-input');
  const urlInput = document.getElementById('project-image');
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        showToast('Please upload a valid image file', 'warning');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        showToast('File size must be under 5MB', 'warning');
        return;
      }

      const reader = new FileReader();
      reader.onload = (evt) => {
        urlInput.value = evt.target.result;
        updateImagePreview(evt.target.result);
      };
      reader.readAsDataURL(file);
    });
  }

  if (urlInput) {
    urlInput.addEventListener('input', () => {
      updateImagePreview(urlInput.value);
    });
  }
});

function updateImagePreview(imgSrc) {
  const container = document.getElementById('project-image-preview');
  const img = document.getElementById('project-img-elem');
  if (container && img) {
    if (imgSrc) {
      img.src = imgSrc;
      container.style.display = 'block';
    } else {
      img.src = '';
      container.style.display = 'none';
    }
  }
}

async function loadProjects() {
  const loading = document.getElementById('projects-loading');
  const empty = document.getElementById('projects-empty');
  const list = document.getElementById('projects-list');

  loading.style.display = 'block';
  empty.style.display = 'none';
  list.style.display = 'none';

  try {
    const res = await apiFetch('/api/projects');
    projectRecords = (res && res.data) ? res.data : [];

    loading.style.display = 'none';
    if (projectRecords.length === 0) {
      empty.style.display = 'block';
    } else {
      renderProjectsList();
      list.style.display = 'grid';
    }

    refreshUserChip();
  } catch (err) {
    loading.style.display = 'none';
    showToast(err.message || 'Error loading projects', 'error');
  }
}

function renderProjectsList() {
  const list = document.getElementById('projects-list');
  list.innerHTML = '';

  projectRecords.forEach(item => {
    const card = document.createElement('div');
    card.className = 'data-card';

    // Tech tags
    const techArray = item.technologies ? item.technologies.split(',').map(t => t.trim()) : [];
    const techTagsHtml = techArray.map(t => `<span class="badge badge-neutral">${escapeHtml(t)}</span>`).join(' ');

    // Image
    const imgHtml = item.projectImage
      ? `<div style="height: 140px; overflow: hidden; border-radius: var(--radius-md); margin-bottom: 1rem; background: var(--bg-subtle);">
           <img src="${escapeHtml(item.projectImage)}" alt="Project" style="width: 100%; height: 100%; object-fit: cover;">
         </div>`
      : '';

    // Links
    let linksHtml = '';
    if (item.liveUrl) {
      linksHtml += `<a href="${escapeHtml(item.liveUrl)}" target="_blank" class="btn btn-outline btn-sm">Live Demo ↗</a> `;
    }
    if (item.githubUrl) {
      linksHtml += `<a href="${escapeHtml(item.githubUrl)}" target="_blank" class="btn btn-secondary btn-sm">GitHub ↗</a> `;
    }

    card.innerHTML = `
      ${imgHtml}
      <div class="data-card-header">
        <h4 class="data-card-title">${escapeHtml(item.title)}</h4>
      </div>
      <div class="data-card-body">
        <p style="font-size: 0.875rem; color: var(--text-muted); margin-bottom: 0.85rem;">
          ${escapeHtml(item.description)}
        </p>
        <div style="display: flex; flex-wrap: wrap; gap: 0.35rem; margin-bottom: 0.75rem;">
          ${techTagsHtml}
        </div>
        <div>${linksHtml}</div>
      </div>
      <div class="data-card-footer">
        <button class="btn btn-secondary btn-sm" onclick="editProject(${item.id})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteProjectPrompt(${item.id})">Delete</button>
      </div>
    `;

    list.appendChild(card);
  });
}

function openProjectModal(isEdit = false) {
  const form = document.getElementById('project-form');
  const title = document.getElementById('project-modal-title');
  if (!isEdit) {
    form.reset();
    document.getElementById('project-id').value = '';
    updateImagePreview('');
    title.innerText = 'Add Project';
  } else {
    title.innerText = 'Edit Project';
  }
  openModal('project-modal');
}

function editProject(id) {
  const item = projectRecords.find(p => p.id === id);
  if (!item) return;

  document.getElementById('project-id').value = item.id;
  document.getElementById('project-title').value = item.title;
  document.getElementById('project-desc').value = item.description;
  document.getElementById('project-tech').value = item.technologies;
  document.getElementById('project-image').value = item.projectImage || '';
  document.getElementById('project-live').value = item.liveUrl || '';
  document.getElementById('project-github').value = item.githubUrl || '';

  updateImagePreview(item.projectImage || '');
  openProjectModal(true);
}

async function handleSaveProject(e) {
  e.preventDefault();

  const id = document.getElementById('project-id').value;
  const title = document.getElementById('project-title').value.trim();
  const description = document.getElementById('project-desc').value.trim();
  const technologies = document.getElementById('project-tech').value.trim();
  const projectImage = document.getElementById('project-image').value.trim();
  const liveUrl = document.getElementById('project-live').value.trim();
  const githubUrl = document.getElementById('project-github').value.trim();

  if (!title || !description || !technologies) {
    showToast('Please fill in title, description, and technologies', 'warning');
    return;
  }

  const payload = {
    title,
    description,
    technologies,
    projectImage,
    liveUrl,
    githubUrl
  };

  try {
    if (id) {
      await apiFetch(`/api/projects/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload)
      });
      showToast('Project updated successfully', 'success');
    } else {
      await apiFetch('/api/projects', {
        method: 'POST',
        body: JSON.stringify(payload)
      });
      showToast('Project added successfully', 'success');
    }

    closeModal('project-modal');
    await loadProjects();
  } catch (err) {
    showToast(err.message || 'Failed to save project', 'error');
  }
}

function deleteProjectPrompt(id) {
  confirmAction(
    'Delete Project',
    'Are you sure you want to delete this project from your portfolio?',
    async () => {
      try {
        await apiFetch(`/api/projects/${id}`, { method: 'DELETE' });
        showToast('Project deleted', 'success');
        await loadProjects();
      } catch (err) {
        showToast(err.message || 'Failed to delete project', 'error');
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
