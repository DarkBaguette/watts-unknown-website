// Global variables
let currentLang = 'en';

// Load interviews from JSON
async function loadInterviews() {
    try {
        const response = await fetch('data/interviews.json');
        const interviews = await response.json();
        displayInterviews(interviews);
    } catch (error) {
        console.error('Error loading interviews:', error);
        document.getElementById('interviews-grid').innerHTML = `
            <div class="loading">
                <p style="color: var(--teal);">Error loading interviews. Please try again later.</p>
            </div>
        `;
    }
}

// Display interviews
function displayInterviews(interviews) {
    const grid = document.getElementById('interviews-grid');
    
    if (interviews.length === 0) {
        grid.innerHTML = `
            <div class="loading">
                <p>No interviews available yet. Check back soon!</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = interviews.map(interview => `
        <div class="interview-card">
            <div class="interview-video">
                ${interview.videoUrl ? 
                    `<iframe src="${interview.videoUrl}" 
                             allowfullscreen 
                             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture">
                     </iframe>` :
                    `<div class="interview-video-placeholder">
                        <div class="play-icon"></div>
                     </div>`
                }
            </div>
            <div class="interview-content">
                <div class="interview-header">
                    <h3 class="interview-name">${interview.name}</h3>
                    <p class="interview-role">${interview.title}</p>
                    <p class="interview-company">
                        ${interview.companyUrl ? 
                            `<a href="${interview.companyUrl}" target="_blank">${interview.company}</a>` :
                            interview.company
                        }
                    </p>
                </div>
                
                <div class="interview-meta">
                    <span class="meta-item">📅 ${interview.date}</span>
                    <span class="meta-item">📍 ${interview.location}</span>
                    <span class="meta-item">🎙️ ${interview.episode}</span>
                </div>
                
                <p class="interview-description">${interview.description}</p>
                
                <div class="interview-topics">
                    ${interview.topics.map(topic => `<span class="topic-tag">${topic}</span>`).join('')}
                </div>
                
                <div class="interview-actions">
                    <a href="https://open.spotify.com/show/5HvKEb0A54kpjnOg5nNNV6?si=n_NlRrZmSAecuIDff3efGg" 
                       class="btn btn-primary btn-small" 
                       target="_blank">
                        <span data-en="Listen" data-fr="Écouter">Listen</span>
                    </a>
                    ${interview.companyUrl ? 
                        `<a href="${interview.companyUrl}" 
                            class="btn btn-secondary btn-small" 
                            target="_blank">
                            <span data-en="Visit Company" data-fr="Visiter">Visit Company</span>
                         </a>` : ''
                    }
                </div>
            </div>
        </div>
    `).join('');
}

// Language toggle functionality
function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'fr' : 'en';
    const langBtn = document.getElementById('lang-toggle');
    langBtn.textContent = currentLang === 'en' ? 'FR' : 'EN';
    
    // Update all translatable elements
    document.querySelectorAll('[data-en]').forEach(element => {
        if (element.hasAttribute(`data-${currentLang}`)) {
            element.textContent = element.getAttribute(`data-${currentLang}`);
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = currentLang;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadInterviews();
    
    // Language toggle button
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
        langBtn.addEventListener('click', toggleLanguage);
    }
    
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 100) {
            navbar.style.background = 'rgba(0, 0, 0, 0.95)';
            navbar.style.boxShadow = '0 5px 20px rgba(26, 153, 128, 0.2)';
        } else {
            navbar.style.background = 'rgba(0, 0, 0, 0.9)';
            navbar.style.boxShadow = 'none';
        }
    });
});




