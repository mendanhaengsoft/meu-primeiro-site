// Animações e interatividade do site

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling para links de navegação
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class de todos os links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Adiciona active class ao link clicado
            this.classList.add('active');
            
            // Smooth scroll para a seção
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Efeito de parallax no fundo
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('body::before');
        const speed = scrolled * 0.5;
        
        // Aplica transformação de parallax via CSS custom property
        document.documentElement.style.setProperty('--scroll-offset', `${speed}px`);
    });

    // Animação dos elementos flutuantes com movimento do mouse
    const floatingElements = document.querySelectorAll('.floating-element');
    
    document.addEventListener('mousemove', function(e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        floatingElements.forEach((element, index) => {
            const speed = (index + 1) * 0.02;
            const x = (mouseX - 0.5) * 50 * speed;
            const y = (mouseY - 0.5) * 50 * speed;
            
            element.style.transform = `translate(${x}px, ${y}px)`;
        });
    });

    // Efeito de digitação no título
    const greeting = document.querySelector('.greeting');
    const originalText = greeting.textContent;
    greeting.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < originalText.length) {
            greeting.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Inicia o efeito após um pequeno delay
    setTimeout(typeWriter, 500);

    // Animação de contadores nas estatísticas
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounter = (element, target, duration = 2000) => {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                if (target === '∞') {
                    element.textContent = '∞';
                    clearInterval(timer);
                } else if (target.includes('%')) {
                    element.textContent = Math.floor(start) + '%';
                } else {
                    element.textContent = Math.floor(start).toString().padStart(2, '0');
                }
            }
        }, 16);
    };

    // Observer para iniciar animações quando elementos entram na viewport
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumber = entry.target;
                const originalValue = statNumber.textContent;
                
                if (originalValue === '01') {
                    animateCounter(statNumber, '01');
                } else if (originalValue === '∞') {
                    animateCounter(statNumber, '∞');
                } else if (originalValue === '100%') {
                    animateCounter(statNumber, '100%');
                }
                
                observer.unobserve(entry.target);
            }
        });
    });

    statNumbers.forEach(stat => {
        observer.observe(stat);
    });

    // Efeito de partículas no fundo
    const createParticle = () => {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: fixed;
            width: 2px;
            height: 2px;
            background: rgba(0, 212, 255, 0.6);
            border-radius: 50%;
            pointer-events: none;
            z-index: -1;
            left: ${Math.random() * 100}vw;
            top: 100vh;
            animation: particleFloat ${3 + Math.random() * 4}s linear forwards;
        `;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 7000);
    };

    // CSS para animação das partículas
    const particleStyle = document.createElement('style');
    particleStyle.textContent = `
        @keyframes particleFloat {
            to {
                transform: translateY(-100vh) translateX(${Math.random() * 200 - 100}px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(particleStyle);

    // Cria partículas periodicamente
    setInterval(createParticle, 300);

    // Efeito de hover nos botões
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        button.addEventListener('click', function(e) {
            // Efeito de ripple
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // CSS para animação de ripple
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // Mudança dinâmica do fundo
    let backgroundIndex = 1;
    const backgrounds = ['tech-bg-1.jpg', 'tech-bg-2.jpg', 'tech-bg-3.jpg'];
    
    setInterval(() => {
        backgroundIndex = (backgroundIndex + 1) % backgrounds.length;
        document.body.style.setProperty('--bg-image', `url('${backgrounds[backgroundIndex]}')`);
    }, 15000);
});

// Função para mostrar mensagem de boas-vindas
function showWelcomeMessage() {
    const message = document.createElement('div');
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 212, 255, 0.9);
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        font-family: 'Roboto', sans-serif;
        font-weight: 500;
        box-shadow: 0 4px 20px rgba(0, 212, 255, 0.3);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    message.textContent = '🚀 Bem-vindo à sua jornada tech!';
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        message.style.transform = 'translateX(100%)';
        setTimeout(() => {
            message.remove();
        }, 300);
    }, 3000);
}

// Mostra mensagem de boas-vindas após carregamento
window.addEventListener('load', () => {
    setTimeout(showWelcomeMessage, 1000);
});
