// Tab navigation logic for showing/hiding sections and highlighting active tab
const navLinks = document.querySelectorAll('.main-nav a');
const sections = {
	about: document.getElementById('about'),
	contact: document.getElementById('contact')
};

function showSection(sectionId) {
	Object.keys(sections).forEach(id => {
		if (sections[id]) sections[id].style.display = id === sectionId ? 'block' : 'none';
	});
}

navLinks.forEach(link => {
	link.addEventListener('click', function(e) {
		const href = this.getAttribute('href');
		// Only handle internal links (tabs)
		if (href && href.startsWith('#')) {
			e.preventDefault();
			const sectionId = href.replace('#', '');
			showSection(sectionId);
			navLinks.forEach(l => {
				if (l.getAttribute('href') && l.getAttribute('href').startsWith('#')) {
					l.classList.remove('active');
					l.removeAttribute('aria-current');
				}
			});
			this.classList.add('active');
			this.setAttribute('aria-current', 'page');
			
			// Smooth scroll to top
			window.scrollTo({ top: 0, behavior: 'smooth' });
		}
	});
});

// Show About Us by default
showSection('about');

// Scroll-to-top button
const scrollBtn = document.createElement('button');
scrollBtn.textContent = '↑';
scrollBtn.className = 'scroll-top-btn';
scrollBtn.setAttribute('aria-label', 'Scroll to top');
document.body.appendChild(scrollBtn);
scrollBtn.style.display = 'none';

window.addEventListener('scroll', () => {
	scrollBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
});

scrollBtn.addEventListener('click', () => {
	window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Image error handling
document.querySelectorAll('img').forEach(img => {
	img.addEventListener('error', function() {
		this.style.display = 'none';
		console.warn('Image failed to load:', this.src);
	});
});
