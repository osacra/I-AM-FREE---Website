// Carrinho de compras
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Produtos disponíveis
const products = {
    1: {
        id: 1,
        name: "Vestido Floral Verão",
        price: 189.90,
        image: "assets/images/product_dress_floral.jpg",
        category: "vestidos",
        description: "Vestido floral perfeito para o verão, com tecido leve e estampa delicada."
    },
    2: {
        id: 2,
        name: "Blusa Cropped Boho",
        price: 79.90,
        image: "assets/images/product_blouse_boho.jpg",
        category: "blusas",
        description: "Blusa cropped estilo boho chic, ideal para looks descontraídos."
    },
    3: {
        id: 3,
        name: "Calça Jeans Skinny Feminina",
        price: 149.90,
        image: "assets/images/product_jeans_skinny.jpg",
        category: "calcas",
        description: "Calça jeans skinny de cintura alta, modelagem que valoriza a silhueta."
    },
    4: {
        id: 4,
        name: "Moletom Feminino Conforto",
        price: 129.90,
        image: "assets/images/product_hoodie_comfort.jpg",
        category: "moletons",
        description: "Moletom feminino super confortável, perfeito para dias mais frios."
    },
    5: {
        id: 5,
        name: "Camiseta Feminina Estampada",
        price: 69.90,
        image: "assets/images/product_tshirt_print.jpg",
        category: "camisetas",
        description: "Camiseta feminina com estampa moderna e tecido de alta qualidade."
    },
    6: {
        id: 6,
        name: "Saia Midi Elegante",
        price: 119.90,
        image: "assets/images/product_skirt_midi.jpg",
        category: "saias",
        description: "Saia midi elegante, ideal para ocasiões especiais e looks sofisticados."
    },
    7: {
        id: 7,
        name: "Blazer Feminino Estruturado",
        price: 199.90,
        image: "assets/images/product_blazer_structured.jpg",
        category: "blazers",
        description: "Blazer feminino estruturado, perfeito para looks profissionais e elegantes."
    },
    8: {
        id: 8,
        name: "Shorts Jeans Feminino",
        price: 89.90,
        image: "assets/images/product_shorts_denim.jpg",
        category: "shorts",
        description: "Shorts jeans feminino com lavagem moderna e modelagem confortável."
    },
    9: {
        id: 9,
        name: "Top Cropped Fitness",
        price: 59.90,
        image: "assets/images/product_top_fitness.jpg",
        category: "fitness",
        description: "Top cropped para atividades físicas, com tecido que oferece suporte e conforto."
    },
    10: {
        id: 10,
        name: "Cardigan Feminino Longo",
        price: 159.90,
        image: "assets/images/product_cardigan_long.jpg",
        category: "cardigans",
        description: "Cardigan feminino longo, ideal para compor looks em camadas."
    },
    11: {
        id: 11,
        name: "Regata Feminina Básica",
        price: 49.90,
        image: "assets/images/product_tank_basic.jpg",
        category: "camisetas",
        description: "Regata feminina básica, essencial no guarda-roupa de toda mulher."
    },
    12: {
        id: 12,
        name: "Macaquinho Feminino",
        price: 179.90,
        image: "assets/images/product_jumpsuit.jpg",
        category: "macacoes",
        description: "Macaquinho feminino versátil, perfeito para diversas ocasiões."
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



// Sistema de Login e Cadastro
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Inicializar sistema de login
function initializeAuth() {
    setupAuthEventListeners();
    updateUserInterface();
}

// Configurar event listeners para autenticação
function setupAuthEventListeners() {
    // Botão de login no dropdown
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
            loginModal.show();
        });
    }

    // Botão de cadastro no dropdown
    const registerBtn = document.getElementById('registerBtn');
    if (registerBtn) {
        registerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const registerModal = new bootstrap.Modal(document.getElementById('registerModal'));
            registerModal.show();
        });
    }

    // Botão de logout
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }

    // Links para alternar entre modais
    const showRegisterModal = document.getElementById('showRegisterModal');
    if (showRegisterModal) {
        showRegisterModal.addEventListener('click', function(e) {
            e.preventDefault();
            const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
            const registerModal = new bootstrap.Modal(document.getElementById('registerModal'));
            loginModal.hide();
            setTimeout(() => registerModal.show(), 300);
        });
    }

    const showLoginModal = document.getElementById('showLoginModal');
    if (showLoginModal) {
        showLoginModal.addEventListener('click', function(e) {
            e.preventDefault();
            const registerModal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
            const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
            registerModal.hide();
            setTimeout(() => loginModal.show(), 300);
        });
    }

    // Formulário de login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }

    // Formulário de cadastro
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleRegister();
        });
    }
}

// Processar login
function handleLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    if (!email || !password) {
        showAuthNotification('Por favor, preencha todos os campos.', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showAuthNotification('Por favor, insira um e-mail válido.', 'error');
        return;
    }

    // Simular autenticação (em um sistema real, isso seria uma chamada para API)
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // Login bem-sucedido
        currentUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            loginTime: new Date().toISOString()
        };

        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        if (rememberMe) {
            localStorage.setItem('rememberUser', 'true');
        }

        updateUserInterface();
        
        const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        loginModal.hide();
        
        showAuthNotification(`Bem-vindo, ${user.name}!`, 'success');
        
        // Limpar formulário
        document.getElementById('loginForm').reset();
    } else {
        showAuthNotification('E-mail ou senha incorretos.', 'error');
    }
}

// Processar cadastro
function handleRegister() {
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const acceptTerms = document.getElementById('acceptTerms').checked;

    // Validações
    if (!name || !email || !password || !confirmPassword) {
        showAuthNotification('Por favor, preencha todos os campos.', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showAuthNotification('Por favor, insira um e-mail válido.', 'error');
        return;
    }

    if (password.length < 6) {
        showAuthNotification('A senha deve ter pelo menos 6 caracteres.', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showAuthNotification('As senhas não coincidem.', 'error');
        return;
    }

    if (!acceptTerms) {
        showAuthNotification('Você deve aceitar os termos de uso.', 'error');
        return;
    }

    // Verificar se usuário já existe
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const existingUser = users.find(u => u.email === email);

    if (existingUser) {
        showAuthNotification('Este e-mail já está cadastrado.', 'error');
        return;
    }

    // Criar novo usuário
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password, // Em um sistema real, isso seria hasheado
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // Fazer login automático
    currentUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        loginTime: new Date().toISOString()
    };

    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateUserInterface();

    const registerModal = bootstrap.Modal.getInstance(document.getElementById('registerModal'));
    registerModal.hide();

    showAuthNotification(`Cadastro realizado com sucesso! Bem-vindo, ${name}!`, 'success');

    // Limpar formulário
    document.getElementById('registerForm').reset();
}

// Fazer logout
function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    localStorage.removeItem('rememberUser');
    updateUserInterface();
    showAuthNotification('Você foi desconectado com sucesso.', 'info');
}

// Atualizar interface do usuário
function updateUserInterface() {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const profileBtn = document.getElementById('profileBtn');
    const ordersBtn = document.getElementById('ordersBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    if (currentUser) {
        // Usuário logado
        if (loginBtn) loginBtn.style.display = 'none';
        if (registerBtn) registerBtn.style.display = 'none';
        if (profileBtn) {
            profileBtn.style.display = 'block';
            profileBtn.innerHTML = `<i class="fas fa-user-circle me-2"></i>${currentUser.name}`;
        }
        if (ordersBtn) ordersBtn.style.display = 'block';
        if (logoutBtn) logoutBtn.style.display = 'block';
    } else {
        // Usuário não logado
        if (loginBtn) loginBtn.style.display = 'block';
        if (registerBtn) registerBtn.style.display = 'block';
        if (profileBtn) profileBtn.style.display = 'none';
        if (ordersBtn) ordersBtn.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'none';
    }
}

// Mostrar notificações de autenticação
function showAuthNotification(message, type = 'info') {
    const alertClass = type === 'success' ? 'alert-success' : 
                     type === 'error' ? 'alert-danger' : 'alert-info';
    const iconClass = type === 'success' ? 'fa-check-circle' : 
                     type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle';

    const notification = document.createElement('div');
    notification.className = 'auth-notification';
    notification.innerHTML = `
        <div class="alert ${alertClass} alert-dismissible fade show position-fixed" 
             style="top: 100px; right: 20px; z-index: 1050; min-width: 300px;">
            <i class="fas ${iconClass} me-2"></i>
            ${message}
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

// Verificar se usuário deve permanecer logado
function checkRememberUser() {
    const rememberUser = localStorage.getItem('rememberUser');
    if (rememberUser && currentUser) {
        updateUserInterface();
    }
}

// Atualizar a função de inicialização principal
const originalInitializeApp = initializeApp;
initializeApp = function() {
    originalInitializeApp();
    initializeAuth();
    checkRememberUser();
};

// Exportar funções de auth para uso global
window.iamfreeApp = {
    ...window.iamfreeApp,
    currentUser,
    login: handleLogin,
    register: handleRegister,
    logout,
    updateUserInterface
};

