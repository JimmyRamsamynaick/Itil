// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function() {
    // Navigation mobile
    initMobileNavigation();
    
    // Smooth scrolling pour les ancres
    initSmoothScrolling();
    
    // Animations au scroll
    initScrollAnimations();
    
    // Effets visuels
    initVisualEffects();
    
    // Simuler des données KPI dynamiques
    initKPIAnimations();
});

// Navigation mobile
function initMobileNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Fermer le menu mobile quand on clique sur un lien
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Smooth scrolling pour la navigation
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Compensation pour la navbar fixe
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animations au scroll
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Animations spéciales pour certains éléments
                if (entry.target.classList.contains('kpi-card')) {
                    animateKPICard(entry.target);
                }
                if (entry.target.classList.contains('timeline-item')) {
                    animateTimelineItem(entry.target);
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observer tous les éléments à animer
    document.querySelectorAll('.card, .criteria-card, .category-card, .kpi-card, .timeline-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Animation des cartes KPI
function animateKPICard(card) {
    const valueElement = card.querySelector('.kpi-value');
    if (valueElement) {
        const finalValue = valueElement.textContent;
        const isPercentage = finalValue.includes('%');
        const isTime = finalValue.includes('h');
        const isRating = finalValue.includes('/');
        
        let startValue = 0;
        let endValue = parseFloat(finalValue);
        
        if (isNaN(endValue)) return;
        
        const duration = 2000;
        const startTime = performance.now();
        
        function updateValue(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Fonction d'easing
            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            const currentValue = startValue + (endValue - startValue) * easeOutCubic;
            
            if (isPercentage) {
                valueElement.textContent = Math.round(currentValue) + '%';
            } else if (isTime) {
                valueElement.textContent = currentValue.toFixed(1) + 'h';
            } else if (isRating) {
                valueElement.textContent = currentValue.toFixed(1) + '/10';
            } else {
                valueElement.textContent = Math.round(currentValue);
            }
            
            if (progress < 1) {
                requestAnimationFrame(updateValue);
            }
        }
        
        requestAnimationFrame(updateValue);
    }
}

// Animation des éléments de timeline
function animateTimelineItem(item) {
    const marker = item.querySelector('.timeline-marker');
    const content = item.querySelector('.timeline-content');
    
    if (marker) {
        marker.style.transform = 'scale(0)';
        marker.style.transition = 'transform 0.5s ease';
        setTimeout(() => {
            marker.style.transform = 'scale(1)';
        }, 100);
    }
    
    if (content) {
        content.style.transform = 'translateX(-20px)';
        content.style.transition = 'transform 0.5s ease';
        setTimeout(() => {
            content.style.transform = 'translateX(0)';
        }, 300);
    }
}

// Effets visuels
function initVisualEffects() {
    // Effet parallax sur le hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
        
        // Effet sur la navbar
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (scrolled > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            }
        }
    });
    
    // Effet hover sur les cartes avec rotation 3D
    document.querySelectorAll('.card, .criteria-card, .category-card, .kpi-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) rotateX(5deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotateX(0deg)';
        });
        
        // Effet de suivi de la souris
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `translateY(-5px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
    });
}

// Initialiser les animations KPI
function initKPIAnimations() {
    // Simuler des mises à jour de données en temps réel
    setInterval(() => {
        updateRandomKPI();
    }, 10000); // Toutes les 10 secondes
}

// Mettre à jour aléatoirement un KPI
function updateRandomKPI() {
    const kpiCards = document.querySelectorAll('.kpi-card');
    if (kpiCards.length === 0) return;
    
    const randomCard = kpiCards[Math.floor(Math.random() * kpiCards.length)];
    const valueElement = randomCard.querySelector('.kpi-value');
    
    if (valueElement) {
        const currentValue = valueElement.textContent;
        const isPercentage = currentValue.includes('%');
        const isTime = currentValue.includes('h');
        const isRating = currentValue.includes('/');
        
        // Ajouter un effet de pulsation
        randomCard.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
            randomCard.style.animation = '';
        }, 500);
        
        // Optionnel : changer légèrement la valeur
        if (Math.random() < 0.3) { // 30% de chance
            let newValue;
            if (isPercentage) {
                const current = parseFloat(currentValue);
                newValue = Math.max(0, Math.min(100, current + (Math.random() - 0.5) * 2));
                valueElement.textContent = Math.round(newValue) + '%';
            } else if (isTime) {
                const current = parseFloat(currentValue);
                newValue = Math.max(0.1, current + (Math.random() - 0.5) * 0.4);
                valueElement.textContent = newValue.toFixed(1) + 'h';
            } else if (isRating) {
                const current = parseFloat(currentValue);
                newValue = Math.max(1, Math.min(10, current + (Math.random() - 0.5) * 0.2));
                valueElement.textContent = newValue.toFixed(1) + '/10';
            }
        }
    }
}

// Fonction utilitaire pour créer des notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Style pour la notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '100px',
        right: '20px',
        background: type === 'success' ? '#059669' : type === 'error' ? '#dc2626' : '#2563eb',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        zIndex: '9999',
        transform: 'translateX(100%)',
        transition: 'transform 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
    });
    
    document.body.appendChild(notification);
    
    // Animation d'entrée
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Suppression automatique
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 4000);
}

// Gestionnaire d'événements pour les interactions utilisateur
document.addEventListener('click', function(e) {
    // Exemple d'interaction : clic sur une carte de priorité
    if (e.target.classList.contains('priority')) {
        const priority = e.target.textContent;
        showNotification(`Priorité sélectionnée : ${priority}`, 'info');
    }
    
    // Clic sur les éléments de timeline
    if (e.target.closest('.timeline-item')) {
        const timelineItem = e.target.closest('.timeline-item');
        const step = timelineItem.querySelector('h4').textContent;
        console.log(`Étape sélectionnée : ${step}`);
    }
});

// Ajouter les styles CSS pour les animations
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
`;
document.head.appendChild(style);