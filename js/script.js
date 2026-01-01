// js/script.js

// Smooth scroll on arrow click
document.querySelector('.scroll-indicator').addEventListener('click', function() {
    document.querySelector('.bento-section').scrollIntoView({ 
        behavior: 'smooth' 
    });
});

// Bento box interaction tracking
document.querySelectorAll('.bento-box').forEach(box => {
    box.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    box.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// Prevent video boxes from expanding too much on mobile
if (window.innerWidth <= 768) {
    document.querySelectorAll('.bento-box').forEach(box => {
        box.addEventListener('click', function(e) {
            if (!e.target.classList.contains('more-btn')) {
                this.classList.toggle('active');
            }
        });
    });
}