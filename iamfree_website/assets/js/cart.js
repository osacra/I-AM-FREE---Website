// Carrinho de compras - Funcionalidades completas
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let appliedCoupon = null;

// Cupons disponíveis
const coupons = {
    'IAMFREE10': { discount: 0.10, description: '10% de desconto' },
    'WELCOME15': { discount: 0.15, description: '15% de desconto' },
    'FRETE20': { discount: 0.20, description: '20% de desconto' }
};

// Produtos recomendados
const recommendedProducts = [
    { id: 1, name: 'Camiseta Streetwear Black', price: 89.90, image: 'assets/images/product_1.jpg' },
    { id: 2, name: 'Camiseta Streetwear White', price: 89.90, image: 'assets/images/product_2.jpg' },
    { id: 3, name: 'Camiseta Distorted', price: 99.90, image: 'assets/images/product_3.jpg' },
    { id: 4, name: 'Camiseta Ski White', price: 94.90, image: 'assets/images/product_4.jpg' }
];

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initializeCart();
});

function initializeCart() {
    loadCart();
    setupEventListeners();
    loadRecommendedProducts();
    updateCartCount();
}

// Configurar event listeners
function setupEventListeners() {
    // Botão de limpar carrinho
    const clearCartBtn = document.getElementById('clearCart');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', function() {
            showConfirmModal(
                'Limpar Carrinho',
                'Tem certeza que deseja remover todos os itens do carrinho?',
                clearCart
            );
        });
    }

    // Botão de aplicar cupom
    const applyCouponBtn = document.getElementById('applyCoupon');
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', applyCoupon);
    }

    // Enter no campo de cupom
    const couponInput = document.getElementById('couponCode');
    if (couponInput) {
        couponInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                applyCoupon();
            }
        });
    }

    // Botão de checkout
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.length > 0) {
                proceedToCheckout();
            }
        });
    }
}

// Carregar carrinho
function loadCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const orderSummary = document.getElementById('orderSummary');
    const cartActions = document.getElementById('cartActions');

    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        if (orderSummary) orderSummary.style.display = 'none';
        if (cartActions) cartActions.style.display = 'none';
        return;
    }

    if (emptyCart) emptyCart.style.display = 'none';
    if (orderSummary) orderSummary.style.display = 'block';
    if (cartActions) cartActions.style.display = 'flex';

    let cartHTML = '';
    cart.forEach((item, index) => {
        cartHTML += `
            <div class="cart-item border-bottom p-3" data-index="${index}">
                <div class="row align-items-center">
                    <div class="col-md-2">
                        <img src="${item.image}" alt="${item.name}" class="img-fluid rounded" style="max-height: 80px; object-fit: cover;">
                    </div>
                    <div class="col-md-4">
                        <h6 class="mb-1">${item.name}</h6>
                        <small class="text-muted">Código: ${item.id}</small>
                    </div>
                    <div class="col-md-2">
                        <div class="input-group input-group-sm">
                            <button class="btn btn-outline-secondary quantity-btn" type="button" data-action="decrease" data-index="${index}">
                                <i class="fas fa-minus"></i>
                            </button>
                            <input type="number" class="form-control text-center quantity-input" value="${item.quantity}" min="1" max="10" data-index="${index}">
                            <button class="btn btn-outline-secondary quantity-btn" type="button" data-action="increase" data-index="${index}">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                    <div class="col-md-2 text-center">
                        <strong>R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</strong>
                    </div>
                    <div class="col-md-2 text-end">
                        <button class="btn btn-sm btn-outline-danger remove-item" data-index="${index}" title="Remover item">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = cartHTML;

    // Configurar event listeners para os itens
    setupItemEventListeners();
    updateOrderSummary();
}

// Configurar event listeners para itens do carrinho
function setupItemEventListeners() {
    // Botões de quantidade
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            const index = parseInt(this.getAttribute('data-index'));
            
            if (action === 'increase') {
                if (cart[index].quantity < 10) {
                    cart[index].quantity++;
                }
            } else if (action === 'decrease') {
                if (cart[index].quantity > 1) {
                    cart[index].quantity--;
                }
            }
            
            saveCart();
            loadCart();
        });
    });

    // Inputs de quantidade
    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', function() {
            const index = parseInt(this.getAttribute('data-index'));
            const newQuantity = parseInt(this.value);
            
            if (newQuantity >= 1 && newQuantity <= 10) {
                cart[index].quantity = newQuantity;
                saveCart();
                loadCart();
            } else {
                this.value = cart[index].quantity;
            }
        });
    });

    // Botões de remover
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            const itemName = cart[index].name;
            
            showConfirmModal(
                'Remover Item',
                `Tem certeza que deseja remover "${itemName}" do carrinho?`,
                () => removeItem(index)
            );
        });
    });
}

// Remover item do carrinho
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    loadCart();
    updateCartCount();
    showNotification('Item removido do carrinho!', 'info');
}

// Limpar carrinho
function clearCart() {
    cart = [];
    appliedCoupon = null;
    saveCart();
    loadCart();
    updateCartCount();
    showNotification('Carrinho limpo!', 'info');
}

// Salvar carrinho no localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Atualizar contador do carrinho
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const totalItemsCount = document.getElementById('totalItemsCount');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }
    
    if (totalItemsCount) {
        totalItemsCount.textContent = totalItems;
    }
}

// Atualizar resumo do pedido
function updateOrderSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let discount = 0;
    
    if (appliedCoupon) {
        discount = subtotal * appliedCoupon.discount;
    }
    
    const total = subtotal - discount;
    
    // Atualizar elementos
    const subtotalElements = document.querySelectorAll('#subtotal, #summarySubtotal');
    subtotalElements.forEach(el => {
        if (el) el.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    });
    
    const totalElement = document.getElementById('total');
    if (totalElement) {
        totalElement.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }
    
    // Mostrar desconto se aplicado
    updateDiscountDisplay(discount);
}

// Atualizar exibição do desconto
function updateDiscountDisplay(discount) {
    let discountElement = document.getElementById('discountRow');
    
    if (discount > 0) {
        if (!discountElement) {
            const summaryContainer = document.querySelector('#orderSummary .card-body');
            const totalRow = summaryContainer.querySelector('hr').nextElementSibling;
            
            discountElement = document.createElement('div');
            discountElement.id = 'discountRow';
            discountElement.className = 'd-flex justify-content-between mb-2 text-success';
            
            summaryContainer.insertBefore(discountElement, totalRow);
        }
        
        discountElement.innerHTML = `
            <span>Desconto (${appliedCoupon.description}):</span>
            <span>-R$ ${discount.toFixed(2).replace('.', ',')}</span>
        `;
    } else if (discountElement) {
        discountElement.remove();
    }
}

// Aplicar cupom
function applyCoupon() {
    const couponInput = document.getElementById('couponCode');
    const couponMessage = document.getElementById('couponMessage');
    const couponCode = couponInput.value.trim().toUpperCase();
    
    if (!couponCode) {
        showCouponMessage('Digite um código de cupom.', 'warning');
        return;
    }
    
    if (coupons[couponCode]) {
        if (appliedCoupon && appliedCoupon.code === couponCode) {
            showCouponMessage('Este cupom já está aplicado.', 'info');
            return;
        }
        
        appliedCoupon = {
            code: couponCode,
            ...coupons[couponCode]
        };
        
        updateOrderSummary();
        showCouponMessage(`Cupom aplicado! ${appliedCoupon.description}`, 'success');
        couponInput.value = '';
        
        // Desabilitar campo de cupom
        couponInput.disabled = true;
        document.getElementById('applyCoupon').textContent = 'Aplicado';
        document.getElementById('applyCoupon').disabled = true;
        
    } else {
        showCouponMessage('Cupom inválido ou expirado.', 'danger');
    }
}

// Mostrar mensagem do cupom
function showCouponMessage(message, type) {
    const couponMessage = document.getElementById('couponMessage');
    if (couponMessage) {
        couponMessage.innerHTML = `
            <small class="text-${type}">
                <i class="fas fa-${type === 'success' ? 'check' : type === 'danger' ? 'times' : 'info'}-circle me-1"></i>
                ${message}
            </small>
        `;
        
        setTimeout(() => {
            if (type !== 'success') {
                couponMessage.innerHTML = '';
            }
        }, 3000);
    }
}

// Carregar produtos recomendados
function loadRecommendedProducts() {
    const container = document.getElementById('recommendedProducts');
    if (!container) return;
    
    // Filtrar produtos que não estão no carrinho
    const cartProductIds = cart.map(item => item.id);
    const availableProducts = recommendedProducts.filter(product => 
        !cartProductIds.includes(product.id)
    );
    
    if (availableProducts.length === 0) {
        container.innerHTML = '<p class="text-muted text-center">Todos os produtos recomendados já estão no seu carrinho!</p>';
        return;
    }
    
    let html = '';
    availableProducts.slice(0, 2).forEach(product => {
        html += `
            <div class="col-12 mb-3">
                <div class="card">
                    <div class="row g-0">
                        <div class="col-4">
                            <img src="${product.image}" class="img-fluid rounded-start" alt="${product.name}" style="height: 80px; object-fit: cover;">
                        </div>
                        <div class="col-8">
                            <div class="card-body p-2">
                                <h6 class="card-title mb-1" style="font-size: 0.9rem;">${product.name}</h6>
                                <p class="card-text mb-2"><strong>R$ ${product.price.toFixed(2).replace('.', ',')}</strong></p>
                                <button class="btn btn-sm btn-dark add-recommended" data-product='${JSON.stringify(product)}'>
                                    <i class="fas fa-plus me-1"></i>Adicionar
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    
    // Configurar event listeners
    container.querySelectorAll('.add-recommended').forEach(btn => {
        btn.addEventListener('click', function() {
            const product = JSON.parse(this.getAttribute('data-product'));
            addRecommendedToCart(product);
        });
    });
}

// Adicionar produto recomendado ao carrinho
function addRecommendedToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    loadCart();
    loadRecommendedProducts();
    updateCartCount();
    showNotification(`${product.name} foi adicionado ao carrinho!`, 'success');
}

// Prosseguir para checkout
function proceedToCheckout() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let discount = 0;
    
    if (appliedCoupon) {
        discount = subtotal * appliedCoupon.discount;
    }
    
    const total = subtotal - discount;
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    showConfirmModal(
        'Finalizar Compra',
        `
        <div class="checkout-summary">
            <h6>Resumo do Pedido:</h6>
            <ul class="list-unstyled">
                ${cart.map(item => `
                    <li class="d-flex justify-content-between">
                        <span>${item.name} (${item.quantity}x)</span>
                        <span>R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                    </li>
                `).join('')}
            </ul>
            <hr>
            <div class="d-flex justify-content-between">
                <strong>Total: R$ ${total.toFixed(2).replace('.', ',')}</strong>
            </div>
            <p class="mt-3 text-muted">
                <i class="fas fa-info-circle me-2"></i>
                Você será redirecionado para a página de pagamento.
            </p>
        </div>
        `,
        () => {
            // Simular redirecionamento para checkout
            showNotification('Redirecionando para pagamento...', 'info');
            setTimeout(() => {
                alert('Funcionalidade de pagamento será implementada em breve!');
            }, 1500);
        }
    );
}

// Mostrar modal de confirmação
function showConfirmModal(title, message, callback) {
    const modal = document.getElementById('confirmModal');
    const modalTitle = document.getElementById('confirmModalLabel');
    const modalBody = document.getElementById('confirmModalBody');
    const confirmBtn = document.getElementById('confirmAction');
    
    if (modal && modalTitle && modalBody && confirmBtn) {
        modalTitle.textContent = title;
        modalBody.innerHTML = message;
        
        // Remover event listeners anteriores
        const newConfirmBtn = confirmBtn.cloneNode(true);
        confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
        
        // Adicionar novo event listener
        newConfirmBtn.addEventListener('click', function() {
            callback();
            const bsModal = bootstrap.Modal.getInstance(modal);
            bsModal.hide();
        });
        
        const bsModal = new bootstrap.Modal(modal);
        bsModal.show();
    }
}

// Mostrar notificação
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `
        <div class="alert alert-${type === 'info' ? 'primary' : type} alert-dismissible fade show position-fixed" 
             style="top: 100px; right: 20px; z-index: 1050; min-width: 300px;">
            <i class="fas fa-${type === 'success' ? 'check' : type === 'danger' ? 'times' : 'info'}-circle me-2"></i>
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
    }, 3000);
}

// Função para adicionar produto ao carrinho (chamada de outras páginas)
function addToCart(productId, productData = null) {
    // Se productData não for fornecido, usar dados padrão
    if (!productData) {
        const defaultProducts = {
            1: { id: 1, name: 'Camiseta Streetwear Black', price: 89.90, image: 'assets/images/product_1.jpg' },
            2: { id: 2, name: 'Camiseta Streetwear White', price: 89.90, image: 'assets/images/product_2.jpg' },
            3: { id: 3, name: 'Camiseta Distorted', price: 99.90, image: 'assets/images/product_3.jpg' },
            4: { id: 4, name: 'Camiseta Ski White', price: 94.90, image: 'assets/images/product_4.jpg' }
        };
        productData = defaultProducts[productId];
    }
    
    if (!productData) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...productData,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartCount();
    
    if (window.location.pathname.includes('cart.html')) {
        loadCart();
        loadRecommendedProducts();
    }
}

// Exportar funções para uso global
window.cartApp = {
    cart,
    addToCart,
    removeItem,
    clearCart,
    updateCartCount,
    applyCoupon
};

