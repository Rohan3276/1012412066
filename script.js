let currentSlide = 0;
const totalSlides = 5;

// Update dynamic information
function updateDynamicInfo() {
    const now = new Date();
    
    // Update date
    document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Update time
    document.getElementById('currentTime').textContent = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    
    // Update time of day
    const hours = now.getHours();
    let timeOfDay;
    if (hours < 12) {
        timeOfDay = '🌅 Good Morning';
    } else if (hours < 17) {
        timeOfDay = '☀️ Good Afternoon';
    } else if (hours < 21) {
        timeOfDay = '🌆 Good Evening';
    } else {
        timeOfDay = '🌙 Good Night';
    }
    document.getElementById('timeOfDay').textContent = timeOfDay;
}

// Visit counter - increments with each page visit
function updateVisitCount() {
    let visits = parseInt(localStorage.getItem('visitCount') || '0');
    visits++;
    localStorage.setItem('visitCount', visits);
    document.getElementById('visitCount').textContent = visits + (visits === 1 ? ' visit' : ' visits');
}

// Carousel functionality
function moveCarousel(direction) {
    currentSlide += direction;
    
    if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    } else if (currentSlide >= totalSlides) {
        currentSlide = 0;
    }
    
    updateCarousel();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
}

function updateCarousel() {
    const inner = document.getElementById('carouselInner');
    inner.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // Update indicators
    document.querySelectorAll('.indicator').forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });
}

// Auto-advance carousel every 5 seconds
setInterval(() => {
    moveCarousel(1);
}, 5000);

// Initialize on page load
window.addEventListener('DOMContentLoaded', () => {
    updateDynamicInfo();
    updateVisitCount();
    
    // Update time every second
    setInterval(updateDynamicInfo, 1000);
});

// Keyboard navigation for carousel
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        moveCarousel(-1);
    } else if (e.key === 'ArrowRight') {
        moveCarousel(1);
    }
});