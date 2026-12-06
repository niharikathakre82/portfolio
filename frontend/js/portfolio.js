/**
 * Public Portfolio Showcase JavaScript
 * Unauthenticated recruiter-facing portfolio renderer
 * Modern Light Theme Implementation
 */

document.addEventListener('DOMContentLoaded', async () => {
  // Parse slug from URL parameters: ?user=slug or ?slug=slug
  const urlParams = new URLSearchParams(window.location.search);
  let slug = urlParams.get('user') || urlParams.get('slug');

  // Also support clean path format: /portfolio/{slug}
  if (!slug) {
    const pathParts = window.location.pathname.split('/').filter(Boolean);
    const portfolioIdx = pathParts.indexOf('portfolio');
    if (portfolioIdx !== -1 && pathParts.length > portfolioIdx + 1) {
      const candidate = pathParts[portfolioIdx + 1];
      if (!candidate.endsWith('.html')) {
        slug = candidate;
      }
    }
  }

  if (!slug) {
    // If no slug in URL, see if logged in user has a slug
    if (typeof getUser === 'function') {
      const user = getUser();
      if (user && user.portfolioSlug) {
        slug = user.portfolioSlug;
      }
    }
  }

  if (!slug) {
    showNotFound();
    return;
  }

  // Setup mobile navigation toggle
  setupMobileNav();

  // Setup Share button
  setupShareButton();

  // Setup smooth scrolling for anchor links
  setupSmoothScrolling();

  // Load and render portfolio
  await loadPublicPortfolio(slug);
});

/**
 * Configure mobile hamburger navigation drawer
 */
function setupMobileNav() {
  const menuToggle = document.getElementById('portfolio-menu-toggle');
  const mobileMenu = document.getElementById('portfolio-mobile-menu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
    });

    // Close mobile menu on clicking any navigation link
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
      });
    });

    // Close on clicking outside
    document.addEventListener('click', (e) => {
      if (!menuToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('active');
      }
    });
  }
}

/**
 * Configure portfolio link sharing & clipboard copy
 */
function setupShareButton() {
  const shareBtn = document.getElementById('share-portfolio-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const heroName = document.getElementById('hero-name');
      const ownerName = heroName ? heroName.innerText : 'Professional';
      const shareData = {
        title: `${ownerName} | Professional Portfolio`,
        text: `Explore ${ownerName}'s verified skills, projects, and professional credentials on SkillFolio:`,
        url: window.location.href
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (e) {
          // User canceled or share failed; proceed to fallback copy
        }
      }

      // Fallback: Copy URL to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        if (typeof showToast === 'function') {
          showToast('Portfolio URL copied to clipboard!', 'success');
        } else {
          alert('Portfolio URL copied to clipboard!');
        }
      } catch (err) {
        if (typeof showToast === 'function') {
          showToast('Failed to copy link', 'error');
        } else {
          alert('Unable to copy link to clipboard');
        }
      }
    });
  }
}

/**
 * Configure smooth scrolling for in-page anchors
 */
function setupSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
}

/**
 * Fetch and render complete public portfolio data
 */
async function loadPublicPortfolio(slug) {
  const loading = document.getElementById('portfolio-loading');
  const content = document.getElementById('portfolio-content');
  const notFound = document.getElementById('portfolio-not-found');

  loading.style.display = 'flex';
  content.style.display = 'none';
  notFound.style.display = 'none';

  try {
    const res = await publicFetch(`/api/public/portfolio/${encodeURIComponent(slug)}`);

    if (!res || !res.success || !res.data) {
      showNotFound();
      return;
    }

    const data = res.data;
    const profile = data.profile || {};
    const skills = data.skills || [];
    const projects = data.projects || [];
    const education = data.education || [];
    const achievements = data.achievements || [];

    // Document Title
    document.title = `${profile.fullName || 'Professional'} | SkillFolio`;

    // 1. Navigation Brand
    const navName = document.getElementById('nav-portfolio-name');
    if (navName) {
      navName.innerText = profile.fullName || 'Portfolio';
    }

    // 2. Profile Header Card
    renderHero(profile, education);

    // 3. About & Contact/Academic Details Section
    renderAbout(profile, { skills, projects, education, achievements });

    // 4. Skills Section
    renderSkills(skills);

    // 5. Projects Section
    renderProjects(projects);

    // 6. Education Section
    renderEducation(education);

    // 7. Achievements Section
    renderAchievements(achievements);

    // 8. Contact Section
    renderContact(profile);

    // 9. Footer
    renderFooter(profile);

    // Transition view
    loading.style.display = 'none';
    content.style.display = 'flex';
  } catch (err) {
    showNotFound();
  }
}

/**
 * Render Profile Header Card
 */
function renderHero(profile, educationList = []) {
  const avatarImg = document.getElementById('avatar-img');
  const avatarInitial = document.getElementById('avatar-initial');
  const heroName = document.getElementById('hero-name');
  const heroHeadline = document.getElementById('hero-headline');
  const heroCollege = document.getElementById('hero-college');
  const heroChips = document.getElementById('hero-chips');
  const heroSocial = document.getElementById('hero-social-links');
  const statusRow = document.getElementById('hero-status-badges');

  const latestEducation = Array.isArray(educationList) && educationList.length > 0 ? educationList[0] : null;

  if (heroName) heroName.innerText = profile.fullName || 'Professional';

  const qualificationText = latestEducation
    ? [latestEducation.degree, latestEducation.fieldOfStudy].filter(Boolean).join(' in ')
    : '';

  if (heroHeadline) {
    const headlineText = (profile.headline && profile.headline.trim()) || qualificationText;
    if (headlineText) {
      heroHeadline.innerText = headlineText;
      heroHeadline.style.display = 'block';
    } else {
      heroHeadline.style.display = 'none';
    }
  }

  if (heroCollege) {
    if (latestEducation && latestEducation.institution) {
      heroCollege.innerHTML = `<span>🎓</span> ${escapeHtml(latestEducation.institution)}`;
      heroCollege.style.display = 'flex';
    } else {
      heroCollege.style.display = 'none';
    }
  }

  if (statusRow) {
    let statusHtml = `<span class="profile-status-pill">Public Portfolio</span>`;
    if (profile.location && profile.location.trim()) {
      statusHtml += `<span class="portfolio-meta-chip" style="padding: 0.25rem 0.7rem; font-size: 0.78rem;"><span class="chip-icon">📍</span> ${escapeHtml(profile.location)}</span>`;
    }
    statusRow.innerHTML = statusHtml;
  }

  // Profile Image or Initial (never leave empty src="")
  if (profile.profilePhoto && profile.profilePhoto.trim()) {
    avatarImg.src = profile.profilePhoto;
    avatarImg.style.display = 'block';
    avatarInitial.style.display = 'none';
    avatarImg.onerror = () => {
      avatarImg.removeAttribute('src');
      avatarImg.style.display = 'none';
      avatarInitial.innerText = profile.fullName ? profile.fullName.charAt(0).toUpperCase() : 'U';
      avatarInitial.style.display = 'inline-block';
    };
  } else {
    avatarImg.removeAttribute('src');
    avatarInitial.innerText = profile.fullName ? profile.fullName.charAt(0).toUpperCase() : 'U';
    avatarImg.style.display = 'none';
    avatarInitial.style.display = 'inline-block';
  }

  // Meta Chips (Email, Phone, Qualification if not already in headline)
  if (heroChips) {
    let chipsHtml = '';
    if (profile.email) {
      chipsHtml += `<div class="portfolio-meta-chip"><span class="chip-icon">✉️</span> ${escapeHtml(profile.email)}</div>`;
    }
    if (profile.phone) {
      chipsHtml += `<div class="portfolio-meta-chip"><span class="chip-icon">📞</span> ${escapeHtml(profile.phone)}</div>`;
    }
    if (qualificationText && profile.headline && profile.headline.trim() !== qualificationText) {
      chipsHtml += `<div class="portfolio-meta-chip"><span class="chip-icon">📘</span> ${escapeHtml(qualificationText)}</div>`;
    }
    heroChips.innerHTML = chipsHtml;
    heroChips.style.display = chipsHtml ? 'flex' : 'none';
  }

  // Social and Action Buttons
  if (heroSocial) {
    let actionsHtml = '';
    if (profile.githubUrl) {
      actionsHtml += `
        <a href="${escapeHtml(profile.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn-pf btn-pf-secondary">
          <span>🐙</span> GitHub
        </a>
      `;
    }
    if (profile.linkedinUrl) {
      actionsHtml += `
        <a href="${escapeHtml(profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn-pf btn-pf-primary">
          <span>💼</span> LinkedIn
        </a>
      `;
    }
    if (profile.email) {
      actionsHtml += `
        <a href="mailto:${escapeHtml(profile.email)}" class="btn-pf btn-pf-outline">
          <span>✉️</span> Contact via Email
        </a>
      `;
    }
    heroSocial.innerHTML = actionsHtml;
    heroSocial.style.display = actionsHtml ? 'flex' : 'none';
  }
}

/**
 * Render About Me Section (Below Profile Header) & Contact/Academic Details Card
 */
function renderAbout(profile, stats) {
  const aboutSection = document.getElementById('about');
  const aboutFullText = document.getElementById('about-full-text');
  const detailsContainer = document.getElementById('about-highlights-list');

  const hasBio = Boolean(profile.bio && profile.bio.trim().length > 0);

  if (aboutFullText && aboutSection) {
    if (hasBio) {
      const paragraphs = profile.bio.split(/\r?\n/).filter(p => p.trim().length > 0);
      aboutFullText.innerHTML = paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('');
      aboutSection.style.display = 'block';
    } else {
      aboutFullText.innerHTML = '';
      aboutSection.style.display = 'none';
    }
  }

  if (detailsContainer) {
    const latestEdu = stats.education && stats.education.length > 0 ? stats.education[0] : null;
    const details = [];

    if (profile.email) {
      details.push({
        icon: '✉️',
        label: 'Email Address',
        val: profile.email,
        href: `mailto:${profile.email}`
      });
    }

    if (profile.phone) {
      details.push({
        icon: '📞',
        label: 'Phone Number',
        val: profile.phone,
        href: `tel:${profile.phone}`
      });
    }

    if (profile.location) {
      details.push({
        icon: '📍',
        label: 'Location',
        val: profile.location
      });
    }

    if (latestEdu && latestEdu.institution) {
      details.push({
        icon: '🏛️',
        label: 'College / University',
        val: latestEdu.institution
      });
    }

    if (latestEdu && (latestEdu.degree || latestEdu.fieldOfStudy)) {
      const courseStr = [latestEdu.degree, latestEdu.fieldOfStudy].filter(Boolean).join(' — ');
      details.push({
        icon: '🎓',
        label: 'Course / Qualification',
        val: courseStr
      });
    }

    if (latestEdu && (latestEdu.startYear || latestEdu.grade)) {
      const years = latestEdu.startYear ? `${latestEdu.startYear} – ${latestEdu.endYear || 'Present'}` : '';
      const academicMeta = [years, latestEdu.grade ? `Grade: ${latestEdu.grade}` : ''].filter(Boolean).join(' · ');
      details.push({
        icon: '📅',
        label: 'Academic Period & Grade',
        val: academicMeta
      });
    }

    if (profile.portfolioSlug) {
      details.push({
        icon: '🔗',
        label: 'Portfolio Slug',
        val: `/portfolio/${profile.portfolioSlug}`
      });
    }

    details.push({
      icon: '📊',
      label: 'Portfolio Summary',
      val: `${stats.skills.length} Skills · ${stats.projects.length} Projects · ${stats.achievements.length} Honors`
    });

    detailsContainer.innerHTML = details.map(d => {
      const valueMarkup = d.href
        ? `<a href="${escapeHtml(d.href)}">${escapeHtml(d.val)}</a>`
        : `<p>${escapeHtml(d.val)}</p>`;
      return `
        <div class="highlight-item">
          <div class="highlight-icon">${d.icon}</div>
          <div class="highlight-content">
            <h5>${escapeHtml(d.label)}</h5>
            ${valueMarkup}
          </div>
        </div>
      `;
    }).join('');
  }
}

/**
 * Render Skills with Proficiency Pills
 */
function renderSkills(skills) {
  const techList = document.getElementById('technical-skills-list');
  const profList = document.getElementById('professional-skills-list');

  if (!techList || !profList) return;

  const techSkills = skills.filter(s => s.category === 'TECHNICAL');
  const profSkills = skills.filter(s => s.category !== 'TECHNICAL');

  if (techSkills.length === 0) {
    techList.innerHTML = `<span style="color: var(--pf-text-muted); font-size: 0.9rem;">No technical skills listed yet.</span>`;
  } else {
    techList.innerHTML = techSkills.map(s => {
      const profLevel = (s.proficiency || 'Intermediate').toLowerCase();
      return `
        <div class="skill-pill-item technical">
          <span>${escapeHtml(s.name)}</span>
          <span class="skill-proficiency-badge ${profLevel}">${escapeHtml(s.proficiency || 'Intermediate')}</span>
        </div>
      `;
    }).join('');
  }

  if (profSkills.length === 0) {
    profList.innerHTML = `<span style="color: var(--pf-text-muted); font-size: 0.9rem;">No professional skills listed yet.</span>`;
  } else {
    profList.innerHTML = profSkills.map(s => {
      const profLevel = (s.proficiency || 'Intermediate').toLowerCase();
      return `
        <div class="skill-pill-item professional">
          <span>${escapeHtml(s.name)}</span>
          <span class="skill-proficiency-badge ${profLevel}">${escapeHtml(s.proficiency || 'Intermediate')}</span>
        </div>
      `;
    }).join('');
  }
}

/**
 * Render Projects Showcase
 */
function renderProjects(projects) {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  if (projects.length === 0) {
    grid.innerHTML = `
      <div class="section-empty-state" style="grid-column: 1 / -1;">
        <span style="font-size: 2rem; display: block; margin-bottom: 0.5rem;">📂</span>
        No projects published yet. Check back soon for new case studies and implementations.
      </div>
    `;
    return;
  }

  grid.innerHTML = projects.map(p => {
    const techArray = p.technologies ? p.technologies.split(',').map(t => t.trim()).filter(Boolean) : [];
    const techBadges = techArray.map(t => `<span class="project-tech-tag">${escapeHtml(t)}</span>`).join('');

    const imgHtml = p.projectImage
      ? `<div class="project-img-wrapper">
           <img src="${escapeHtml(p.projectImage)}" alt="${escapeHtml(p.title)}" onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\\'project-placeholder-img\\\'><span class=\\\'icon\\\'>💻</span><span>Project Showcase</span></div>';">
         </div>`
      : `<div class="project-img-wrapper">
           <div class="project-placeholder-img">
             <span class="icon">💻</span>
             <span style="font-size: 0.85rem; font-weight: 600;">Project Showcase</span>
           </div>
         </div>`;

    let linksHtml = '';
    if (p.liveUrl) {
      linksHtml += `
        <a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn-pf btn-pf-primary btn-pf-sm">
          Live Demo ↗
        </a>
      `;
    }
    if (p.githubUrl) {
      linksHtml += `
        <a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn-pf btn-pf-secondary btn-pf-sm">
          <span>🐙</span> GitHub ↗
        </a>
      `;
    }

    return `
      <article class="portfolio-project-card">
        ${imgHtml}
        <div class="project-card-content">
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.description || '')}</p>
          <div class="project-tech-tags">${techBadges}</div>
          <div class="project-card-links">${linksHtml}</div>
        </div>
      </article>
    `;
  }).join('');
}

/**
 * Render Education Timeline
 */
function renderEducation(educations) {
  const timeline = document.getElementById('education-timeline');
  if (!timeline) return;

  if (educations.length === 0) {
    timeline.innerHTML = `
      <div class="section-empty-state">
        <span style="font-size: 2rem; display: block; margin-bottom: 0.5rem;">🎓</span>
        No education records published yet.
      </div>
    `;
    return;
  }

  timeline.innerHTML = educations.map(e => {
    const endYearText = e.endYear ? e.endYear : 'Present';
    const gradeBadge = e.grade
      ? `<span class="timeline-grade-badge">★ ${escapeHtml(e.grade)}</span>`
      : '';

    return `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <div class="timeline-card-header">
            <h4>${escapeHtml(e.degree)} - ${escapeHtml(e.fieldOfStudy)}</h4>
            ${gradeBadge}
          </div>
          <div class="subtitle">🏛️ ${escapeHtml(e.institution)}</div>
          <div class="period">📅 ${e.startYear} – ${endYearText}</div>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Render Achievements & Certifications Cards
 */
function renderAchievements(achievements) {
  const grid = document.getElementById('achievements-grid');
  if (!grid) return;

  if (achievements.length === 0) {
    grid.innerHTML = `
      <div class="section-empty-state" style="grid-column: 1 / -1;">
        <span style="font-size: 2rem; display: block; margin-bottom: 0.5rem;">🏆</span>
        No achievements or credentials listed yet.
      </div>
    `;
    return;
  }

  grid.innerHTML = achievements.map(a => {
    const orgText = a.organization
      ? `<div class="achievement-org">🏛️ ${escapeHtml(a.organization)}</div>`
      : '';
    const dateText = a.achievementDate
      ? `<div class="achievement-date">📅 ${formatDate(a.achievementDate)}</div>`
      : '';
    const certLink = a.certificateUrl
      ? `<div class="achievement-footer">
           <a href="${escapeHtml(a.certificateUrl)}" target="_blank" rel="noopener noreferrer" class="btn-pf btn-pf-outline btn-pf-sm">
             View Certificate ↗
           </a>
         </div>`
      : '';

    return `
      <article class="achievement-card">
        <div class="achievement-header">
          <div class="achievement-icon">🏆</div>
          <div class="achievement-title-area">
            <h4>${escapeHtml(a.title)}</h4>
            ${orgText}
            ${dateText}
          </div>
        </div>
        <div class="achievement-body">
          ${escapeHtml(a.description || '')}
        </div>
        ${certLink}
      </article>
    `;
  }).join('');
}

/**
 * Render Contact Section Channels & CTAs
 */
function renderContact(profile) {
  const channelsList = document.getElementById('contact-channels-list');
  const ctaButtons = document.getElementById('contact-cta-buttons');

  if (channelsList) {
    let channelsHtml = '';
    if (profile.email) {
      channelsHtml += `
        <a href="mailto:${escapeHtml(profile.email)}" class="contact-channel-item">
          <div class="contact-channel-icon">✉️</div>
          <div class="contact-channel-details">
            <div class="label">Email Address</div>
            <div class="value">${escapeHtml(profile.email)}</div>
          </div>
        </a>
      `;
    }
    if (profile.phone) {
      channelsHtml += `
        <a href="tel:${escapeHtml(profile.phone)}" class="contact-channel-item">
          <div class="contact-channel-icon">📞</div>
          <div class="contact-channel-details">
            <div class="label">Phone / WhatsApp</div>
            <div class="value">${escapeHtml(profile.phone)}</div>
          </div>
        </a>
      `;
    }
    if (profile.location) {
      channelsHtml += `
        <div class="contact-channel-item" style="cursor: default;">
          <div class="contact-channel-icon">📍</div>
          <div class="contact-channel-details">
            <div class="label">Current Location</div>
            <div class="value">${escapeHtml(profile.location)}</div>
          </div>
        </div>
      `;
    }
    if (profile.linkedinUrl) {
      channelsHtml += `
        <a href="${escapeHtml(profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="contact-channel-item">
          <div class="contact-channel-icon" style="color: #0284c7; background-color: #e0f2fe;">💼</div>
          <div class="contact-channel-details">
            <div class="label">LinkedIn Network</div>
            <div class="value">${escapeHtml(profile.linkedinUrl)}</div>
          </div>
        </a>
      `;
    }
    if (profile.githubUrl) {
      channelsHtml += `
        <a href="${escapeHtml(profile.githubUrl)}" target="_blank" rel="noopener noreferrer" class="contact-channel-item">
          <div class="contact-channel-icon" style="color: #334155; background-color: #f1f5f9;">🐙</div>
          <div class="contact-channel-details">
            <div class="label">GitHub Repository</div>
            <div class="value">${escapeHtml(profile.githubUrl)}</div>
          </div>
        </a>
      `;
    }
    channelsList.innerHTML = channelsHtml || `<div class="section-empty-state">No direct contact channels listed.</div>`;
  }

  if (ctaButtons) {
    let ctaHtml = '';
    if (profile.email) {
      ctaHtml += `
        <a href="mailto:${escapeHtml(profile.email)}" class="btn-pf btn-pf-primary" style="flex: 1;">
          <span>✉️</span> Send an Email
        </a>
      `;
    }
    if (profile.linkedinUrl) {
      ctaHtml += `
        <a href="${escapeHtml(profile.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn-pf btn-pf-secondary" style="flex: 1;">
          <span>💼</span> Connect on LinkedIn
        </a>
      `;
    }
    ctaButtons.innerHTML = ctaHtml;
  }
}

/**
 * Render Footer Info
 */
function renderFooter(profile) {
  const footerYear = document.getElementById('current-year');
  const footerOwner = document.getElementById('footer-owner-name');

  if (footerYear) footerYear.innerText = new Date().getFullYear();
  if (footerOwner) footerOwner.innerText = profile.fullName || 'Portfolio Owner';
}

/**
 * Display 404 Not Found State
 */
function showNotFound() {
  const loading = document.getElementById('portfolio-loading');
  const content = document.getElementById('portfolio-content');
  const notFound = document.getElementById('portfolio-not-found');

  if (loading) loading.style.display = 'none';
  if (content) content.style.display = 'none';
  if (notFound) notFound.style.display = 'flex';
}

/**
 * Format ISO Date into clean human-readable date
 */
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
