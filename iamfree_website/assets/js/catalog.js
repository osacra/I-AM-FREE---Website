// Produtos do catálogo
const catalogProducts = {
    1: { id: 1, name: 'Coffe T-Shirt', price: 89.90, image: 'assets/images/instagram_modelo_1.jpeg', category: 'camisetas' },
    2: { id: 2, name: 'Body Rosa Neon', price: 89.90, image: 'assets/images/instagram_model_2.jpeg', category: 'camisetas' },
    3: { id: 3, name: 'Moletom Preto Floral', price: 99.90, image: 'assets/images/instagram_model_3.jpeg', category: 'moletons' },
    4: { id: 4, name: 'Conjunto Preto Cropped', price: 94.90, image: 'assets/images/instagram_model_4.jpeg', category: 'camisetas' },
    5: { id: 5, name: 'T-Shirt Be Bald', price: 89.90, image: 'assets/images/instagram_model_6.jpeg', category: 'camisetas' },
    6: { id: 6, name: 'T-Shirt "Is Summer Time"', price: 89.90, image: 'assets/images/tshirtpreta.jpg', category: 'camisetas' },
    7: { id: 7, name: 'Manga Longa Cactus', price: 99.90, image: 'assets/images/mangalonga.jpg', category: 'moletons' },
    8: { id: 8, name: 'Moletom Love RK', price: 94.90, image: 'assets/images/moletomlove.jpg', category: 'camisetas' },
    9: { id: 9, name: 'Vestido Florido', price: 109.90, image: 'assets/images/product_dress_floral.jpg', category: 'camisetas' },
    10: { id: 10, name: 'T-Shirt RK', price: 49.90, image: 'assets/images/instagram_model_1.jpeg', category: 'acessorios' },
    11: { id: 11, name: 'T-Shirt Borboletas', price: 99.90, image: 'assets/images/instagram_model_7.jpeg', category: 'camisetas' },
    12: { id: 12, name: 'CaLça Skinny', price: 159.90, image: 'assets/images/product_jeans_skinny.jpg', category: 'moletons' },
    13: { id: 13, name: 'Cropped Beje', price: 119.90, image: 'assets/images/product_blouse_boho.jpg', category: 'camisetas' },
    14: { id: 14, name: 'Moletom I AM FREE', price: 149.90, image: 'assets/images/product_hoodie_comfort.jpg', category: 'moletons' },
    15: { id: 15, name: 'T-Shirt Gola Alta', price: 39.90, image: 'assets/images/golaalta.webp', category: 'acessorios' },
    16: { id: 16, name: 'Jaqueta Manga Longa', price: 89.90, image: 'assets/images/Jaqueta.webp', category: 'camisetas' }
};


// Variáveis globais
let currentFilter = 'all';
let currentSort = 'name';

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initializeCatalog();
});

function initializeCatalog() {
    setupFilters();
    setupSort();
    setupProductModal();
    setupAnimations();
    updateCartCount();
}

// Configurar filtros
function setupFilters() {
    const filterButtons = document.querySelectorAll('[data-filter]');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover classe active de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Adicionar classe active ao botão clicado
            this.classList.add('active');
            
            // Aplicar filtro
            const filter = this.getAttribute('data-filter');
            currentFilter = filter;
            applyFilters();
            
            // Animação do botão
            this.classList.add('btn-click');
            setTimeout(() => {
                this.classList.remove('btn-click');
            }, 300);
        });
    });
}

// Configurar ordenação
function setupSort() {
    const sortSelect = document.getElementById('sortSelect');
    
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            currentSort = this.value;
            applySort();
        });
    }
}

// Aplicar filtros
function applyFilters() {
    const productItems = document.querySelectorAll('.product-item');
    
    productItems.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (currentFilter === 'all' || category === currentFilter) {
            item.style.display = 'block';
            item.classList.add('fade-in-up');
        } else {
            item.style.display = 'none';
            item.classList.remove('fade-in-up');
        }
    });
    
    // Reordenar após filtrar
    setTimeout(() => {
        applySort();
    }, 100);
}

// Aplicar ordenação
function applySort() {
    const container = document.getElementById('productsContainer');
    const items = Array.from(container.querySelectorAll('.product-item:not([style*="display: none"])'));
    
    items.sort((a, b) => {
        switch (currentSort) {
            case 'name':
                const nameA = a.getAttribute('data-name').toLowerCase();
                const nameB = b.getAttribute('data-name').toLowerCase();
                return nameA.localeCompare(nameB);
                
            case 'price-low':
                const priceA = parseFloat(a.getAttribute('data-price'));
                const priceB = parseFloat(b.getAttribute('data-price'));
                return priceA - priceB;
                
            case 'price-high':
                const priceHighA = parseFloat(a.getAttribute('data-price'));
                const priceHighB = parseFloat(b.getAttribute('data-price'));
                return priceHighB - priceHighA;
                
            case 'newest':
                // Para demonstração, vamos usar o ID do produto
                const idA = parseInt(a.querySelector('[data-product]').getAttribute('data-product'));
                const idB = parseInt(b.querySelector('[data-product]').getAttribute('data-product'));
                return idB - idA;
                
            default:
                return 0;
        }
    });
    
    // Reordenar elementos no DOM
    items.forEach(item => {
        container.appendChild(item);
    });
    
    // Reaplicar animações
    items.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
}

// Configurar modal de produto
function setupProductModal() {
    const productModal = document.getElementById('productModal');
    const modalButtons = document.querySelectorAll('[data-bs-target="#productModal"]');
    
    modalButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-product'));
            const product = catalogProducts[productId];
            
            if (product) {
                // Atualizar conteúdo do modal
                document.getElementById('modalProductImage').src = product.image;
                document.getElementById('modalProductImage').alt = product.name;
                document.getElementById('modalProductName').textContent = product.name;
                document.getElementById('modalProductPrice').textContent = `R$ ${product.price.toFixed(2).replace('.', ',')}`;
                
                // Configurar botão de adicionar ao carrinho
                const modalAddToCart = document.getElementById('modalAddToCart');
                modalAddToCart.setAttribute('data-product', productId);
                
                // Remover event listeners anteriores
                const newButton = modalAddToCart.cloneNode(true);
                modalAddToCart.parentNode.replaceChild(newButton, modalAddToCart);
                
                // Adicionar novo event listener
                newButton.addEventListener('click', function() {
                    const quantity = parseInt(document.getElementById('quantityInput').value);
                    const size = document.getElementById('sizeSelect').value;
                    
                    // Adicionar múltiplas quantidades
                    for (let i = 0; i < quantity; i++) {
                        addToCart(productId);
                    }
                    
                    // Fechar modal
                    const modal = bootstrap.Modal.getInstance(productModal);
                    modal.hide();
                    
                    // Mostrar notificação personalizada
                    showCartNotification(`${product.name} (${quantity}x, Tamanho ${size}) foi adicionado ao carrinho!`);
                });
            }
        });
    });
}

// Configurar animações
function setupAnimations() {
    // Intersection Observer para animações de entrada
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

    // Animação escalonada para produtos
    const productCards = document.querySelectorAll('.product-item');
    productCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

// Função de pesquisa específica para o catálogo
function performCatalogSearch(query) {
    const searchResults = document.getElementById('searchResults');
    const results = Object.values(catalogProducts).filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase())
    );

    if (results.length > 0) {
        searchResults.innerHTML = `
            <h6 class="mt-3 mb-3">Resultados da pesquisa (${results.length} produtos):</h6>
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
                                        <small class="text-muted">${getCategoryName(product.category)}</small>
                                        <div class="mt-2">
                                            <button class="btn btn-sm btn-dark add-to-cart me-1" data-product="${product.id}">
                                                <i class="fas fa-cart-plus"></i>
                                            </button>
                                            <button class="btn btn-sm btn-outline-dark" data-bs-toggle="modal" data-bs-target="#productModal" data-product="${product.id}">
                                                <i class="fas fa-eye"></i>
                                            </button>
                                        </div>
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
            });
        });

        // Reconfigurar botões de modal
        searchResults.querySelectorAll('[data-bs-target="#productModal"]').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-product'));
                const product = catalogProducts[productId];
                
                if (product) {
                    document.getElementById('modalProductImage').src = product.image;
                    document.getElementById('modalProductImage').alt = product.name;
                    document.getElementById('modalProductName').textContent = product.name;
                    document.getElementById('modalProductPrice').textContent = `R$ ${product.price.toFixed(2).replace('.', ',')}`;
                    
                    const modalAddToCart = document.getElementById('modalAddToCart');
                    modalAddToCart.setAttribute('data-product', productId);
                }
            });
        });
    } else {
        searchResults.innerHTML = `
            <div class="alert alert-info mt-3">
                <i class="fas fa-info-circle me-2"></i>
                Nenhum produto encontrado para "${query}".
                <div class="mt-2">
                    <small>Tente pesquisar por: camiseta, moletom, boné, mochila</small>
                </div>
            </div>
        `;
    }
}

// Obter nome da categoria
function getCategoryName(category) {
    const categories = {
        'camisetas': 'Camisetas',
        'moletons': 'Moletons',
        'acessorios': 'Acessórios'
    };
    return categories[category] || category;
}

// Função para atualizar contador do carrinho (sobrescreve a do script principal)
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        if (totalItems > 0) {
            cartCount.style.display = 'inline-block';
        } else {
            cartCount.style.display = 'none';
        }
    }
}

// Função para adicionar ao carrinho (usa os produtos do catálogo)
function addToCart(productId) {
    const product = catalogProducts[productId];
    if (!product) return;

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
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
    
    // Mostrar notificação
    showCartNotification(product.name);
}

// Mostrar notificação de produto adicionado
function showCartNotification(productName) {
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

// Configurar event listeners para botões de adicionar ao carrinho
document.addEventListener('DOMContentLoaded', function() {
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
});

// Sobrescrever função de pesquisa do script principal
if (typeof performSearch !== 'undefined') {
    window.performSearch = performCatalogSearch;
}

// Exportar funções para uso global
window.catalogApp = {
    catalogProducts,
    applyFilters,
    applySort,
    addToCart,
    updateCartCount
};

