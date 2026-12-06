/**
 * Dashboard JavaScript - Overview, Statistics & Public Link Sharing
 */

document.addEventListener('DOMContentLoaded', async () => {
  requireAuth();
  await loadDashboard();

  // Copy Link functionality
  const copyBtn = document.getElementById('copy-link-btn');
  const linkInput = document.getElementById('public-link-input');

  if (copyBtn && linkInput) {
    copyBtn.addEventListener('click', async () => {
      const url = linkInput.value;
      if (!url || url.includes('Loading')) return;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url);
        } else {
          linkInput.select();
          document.execCommand('copy');
        }
        showToast('Portfolio link copied to clipboard!', 'success');
      } catch (e) {
        // Fallback selection
        linkInput.select();
        document.execCommand('copy');
        showToast('Link copied to clipboard!', 'success');
      }
    });
  }
});

async function loadDashboard() {
  try {
    const res = await apiFetch('/api/dashboard');
    if (!res || !res.success || !res.data) {
      showToast('Failed to load dashboard data', 'error');
      return;
    }

    const data = res.data;
    const profile = data.profile;
    const user = getUser();

    // Populate Sidebar User Chip
    const avatarLetter = (profile && profile.fullName) ? profile.fullName.charAt(0).toUpperCase() : 'U';
    const sidebarAvatar = document.getElementById('sidebar-user-avatar');
    const sidebarName = document.getElementById('sidebar-user-name');
    const sidebarEmail = document.getElementById('sidebar-user-email');

    if (sidebarAvatar) {
      if (profile && profile.profilePhoto) {
        sidebarAvatar.innerHTML = `<img src="${escapeHtml(profile.profilePhoto)}" alt="Avatar">`;
      } else {
        sidebarAvatar.innerText = avatarLetter;
      }
    }

    if (sidebarName) sidebarName.innerText = (profile && profile.fullName) ? profile.fullName : (user ? user.fullName : 'User');
    if (sidebarEmail) sidebarEmail.innerText = (user && user.email) ? user.email : '';

    // Welcome Message
    const welcomeHeading = document.getElementById('welcome-heading');
    if (welcomeHeading) {
      welcomeHeading.innerText = data.welcomeMessage || 'Welcome back!';
    }

    // Public Portfolio URL
    const slug = data.portfolioSlug || (profile ? profile.portfolioSlug : '');
    const origin = window.location.origin;
    // Derive base URL path
    let basePath = window.location.pathname.substring(0, window.location.pathname.lastIndexOf('/') + 1);
    if (!basePath.endsWith('/')) basePath += '/';
    const publicUrl = `${origin}${basePath}portfolio.html?user=${slug}`;

    const linkInput = document.getElementById('public-link-input');
    const topbarPublicLink = document.getElementById('topbar-public-link');
    const sidebarPublicLink = document.getElementById('sidebar-view-public-btn');
    const bannerViewBtn = document.getElementById('banner-view-portfolio-btn');

    if (linkInput) linkInput.value = publicUrl;
    if (topbarPublicLink) topbarPublicLink.href = publicUrl;
    if (sidebarPublicLink) sidebarPublicLink.href = publicUrl;
    if (bannerViewBtn) bannerViewBtn.href = publicUrl;

    // Stats
    const completionElem = document.getElementById('stat-completion');
    const skillsElem = document.getElementById('stat-skills');
    const projectsElem = document.getElementById('stat-projects');
    const educationElem = document.getElementById('stat-education');
    const achievementsElem = document.getElementById('stat-achievements');

    if (completionElem) completionElem.innerText = `${data.profileCompletionPercentage}%`;
    if (skillsElem) skillsElem.innerText = data.totalSkills;
    if (projectsElem) projectsElem.innerText = data.totalProjects;
    if (educationElem) educationElem.innerText = data.totalEducation;
    if (achievementsElem) achievementsElem.innerText = data.totalAchievements;

    // Profile Snapshot
    if (profile) {
      const snapAvatar = document.getElementById('snapshot-avatar');
      const snapName = document.getElementById('snapshot-name');
      const snapHeadline = document.getElementById('snapshot-headline');
      const snapSlug = document.getElementById('snapshot-slug');
      const snapBio = document.getElementById('snapshot-bio');

      if (snapAvatar) {
        if (profile.profilePhoto) {
          snapAvatar.innerHTML = `<img src="${escapeHtml(profile.profilePhoto)}" alt="Avatar">`;
        } else {
          snapAvatar.innerText = avatarLetter;
        }
      }
      if (snapName) snapName.innerText = profile.fullName;
      if (snapHeadline) snapHeadline.innerText = profile.headline || 'No headline set yet';
      if (snapSlug) snapSlug.innerText = `@${profile.portfolioSlug}`;
      if (snapBio) snapBio.innerText = profile.bio || 'No bio added yet. Tell recruiters about yourself.';
    }
  } catch (err) {
    showToast(err.message || 'Error loading dashboard', 'error');
  }
}
