// Carrinho de compras
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Produtos disponíveis
const products = {
    1: {
        id: 1,
        name: 'Camiseta Streetwear Black',
        price: 89.90,
        image: 'assets/images/product_1.jpg'
    },
    2: {
        id: 2,
        name: 'Camiseta Streetwear White',
        price: 89.90,
        image: 'assets/images/product_2.jpg'
    },
    3: {
        id: 3,
        name: 'Camiseta Distorted',
        price: 99.90,
        image: 'assets/images/product_3.jpg'
    },
    4: {
        id: 4,
        name: 'Camiseta Ski White',
        price: 94.90,
        image: 'assets/images/product_4.jpg'
    }
};

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    updateCartCount();
    setupEventListeners();
    setupScrollEffects();
    setupAnimations();
    setupSearch();
    setupNewsletter();
}

// Configurar event listeners
function setupEventListeners() {
    // Botões de adicionar ao carrinho
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productId = parseInt(this.getAttribute('data-product'));
            addToCart(productId);
            
            // Animação de clique
            this.classList.add('btn-click');
            setTimeout(() => {
                this.classList.remove('btn-click');
            }, 300);
        });
    });

    // Modal de pesquisa
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const searchModal = new bootstrap.Modal(document.getElementById('searchModal'));
            searchModal.show();
        });
    }

    // Smooth scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
}

// Adicionar produto ao carrinho
function addToCart(productId) {
    const product = products[productId];
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showCartNotification(product.name);
}

// Atualizar contador do carrinho
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Animação do badge
        if (totalItems > 0) {
            cartCount.style.display = 'inline-block';
            cartCount.classList.add('animate-bounce');
            setTimeout(() => {
                cartCount.classList.remove('animate-bounce');
            }, 500);
        } else {
            cartCount.style.display = 'none';
        }
    }
}

// Mostrar notificação de produto adicionado
function showCartNotification(productName) {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <div class="alert alert-success alert-dismissible fade show position-fixed" 
             style="top: 100px; right: 20px; z-index: 1050; min-width: 300px;">
            <i class="fas fa-check-circle me-2"></i>
            <strong>${productName}</strong> foi adicionado ao carrinho!
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remover após 3 segundos
    setTimeout(() => {
        const alert = notification.querySelector('.alert');
        if (alert) {
            alert.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 150);
        }
    }, 3000);
}

// Efeito de scroll na navbar
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Configurar efeitos de scroll
function setupScrollEffects() {
    // Intersection Observer para animações
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos com animação
    document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right').forEach(el => {
        observer.observe(el);
    });
}

// Configurar animações
function setupAnimations() {
    // Animação de entrada para cards de produtos
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // Animação de hover para botões
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Configurar funcionalidade de pesquisa
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchSubmit = document.getElementById('searchSubmit');
    const searchResults = document.getElementById('searchResults');

    if (searchInput && searchSubmit && searchResults) {
        // Pesquisa em tempo real
        searchInput.addEventListener('input', function() {
            const query = this.value.toLowerCase().trim();
            if (query.length > 2) {
                performSearch(query);
            } else {
                searchResults.innerHTML = '';
            }
        });

        // Pesquisa ao clicar no botão
        searchSubmit.addEventListener('click', function() {
            const query = searchInput.value.toLowerCase().trim();
            if (query) {
                performSearch(query);
            }
        });

        // Pesquisa ao pressionar Enter
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const query = this.value.toLowerCase().trim();
                if (query) {
                    performSearch(query);
                }
            }
        });
    }
}

// Realizar pesquisa
function performSearch(query) {
    const searchResults = document.getElementById('searchResults');
    const results = Object.values(products).filter(product => 
        product.name.toLowerCase().includes(query)
    );

    if (results.length > 0) {
        searchResults.innerHTML = `
            <h6 class="mt-3 mb-3">Resultados da pesquisa:</h6>
            <div class="row">
                ${results.map(product => `
                    <div class="col-md-6 mb-3">
                        <div class="card">
                            <div class="row g-0">
                                <div class="col-4">
                                    <img src="${product.image}" class="img-fluid rounded-start" alt="${product.name}" style="height: 80px; object-fit: cover;">
                                </div>
                                <div class="col-8">
                                    <div class="card-body p-2">
                                        <h6 class="card-title mb-1" style="font-size: 0.9rem;">${product.name}</h6>
                                        <p class="card-text mb-1"><strong>R$ ${product.price.toFixed(2).replace('.', ',')}</strong></p>
                                        <button class="btn btn-sm btn-dark add-to-cart" data-product="${product.id}">
                                            <i class="fas fa-cart-plus"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        // Reconfigurar event listeners para novos botões
        searchResults.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const productId = parseInt(this.getAttribute('data-product'));
                addToCart(productId);
                
                // Fechar modal após adicionar
                const searchModal = bootstrap.Modal.getInstance(document.getElementById('searchModal'));
                searchModal.hide();
            });
        });
    } else {
        searchResults.innerHTML = `
            <div class="alert alert-info mt-3">
                <i class="fas fa-info-circle me-2"></i>
                Nenhum produto encontrado para "${query}".
            </div>
        `;
    }
}

// Configurar newsletter
function setupNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email && isValidEmail(email)) {
                // Simular envio
                showNewsletterSuccess();
                emailInput.value = '';
            } else {
                showNewsletterError();
            }
        });
    }
}

// Validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Mostrar sucesso da newsletter
function showNewsletterSuccess() {
    const notification = document.createElement('div');
    notification.className = 'newsletter-notification';
    notification.innerHTML = `
        <div class="alert alert-success alert-dismissible fade show position-fixed" 
             style="top: 100px; right: 20px; z-index: 1050; min-width: 300px;">
            <i class="fas fa-check-circle me-2"></i>
            <strong>Sucesso!</strong> Você foi inscrito na nossa newsletter.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        const alert = notification.querySelector('.alert');
        if (alert) {
            alert.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 150);
        }
    }, 4000);
}

// Mostrar erro da newsletter
function showNewsletterError() {
    const notification = document.createElement('div');
    notification.className = 'newsletter-notification';
    notification.innerHTML = `
        <div class="alert alert-danger alert-dismissible fade show position-fixed" 
             style="top: 100px; right: 20px; z-index: 1050; min-width: 300px;">
            <i class="fas fa-exclamation-circle me-2"></i>
            <strong>Erro!</strong> Por favor, insira um e-mail válido.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        const alert = notification.querySelector('.alert');
        if (alert) {
            alert.classList.remove('show');
            setTimeout(() => {
                notification.remove();
            }, 150);
        }
    }, 3000);
}

// Lazy loading para imagens
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Utilitários
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance monitoring
function trackPerformance() {
    if ('performance' in window) {
        window.addEventListener('load', () => {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`Page load time: ${loadTime}ms`);
        });
    }
}

// Inicializar tracking de performance
trackPerformance();

// Exportar funções para uso global
window.iamfreeApp = {
    addToCart,
    updateCartCount,
    cart,
    products
};

// CSS adicional para animações via JavaScript
const additionalStyles = `
    .animate-bounce {
        animation: bounce 0.5s ease-in-out;
    }
    
    @keyframes bounce {
        0%, 20%, 53%, 80%, 100% {
            transform: translate3d(0,0,0);
        }
        40%, 43% {
            transform: translate3d(0,-8px,0);
        }
        70% {
            transform: translate3d(0,-4px,0);
        }
        90% {
            transform: translate3d(0,-2px,0);
        }
    }
    
    .btn-click {
        animation: btnClick 0.3s ease;
    }
    
    @keyframes btnClick {
        0% { transform: scale(1); }
        50% { transform: scale(0.95); }
        100% { transform: scale(1); }
    }
    
    .lazy {
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    .loaded {
        opacity: 1;
    }
`;

// Adicionar estilos ao documento
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

