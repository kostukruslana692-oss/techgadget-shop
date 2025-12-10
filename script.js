// Текущая активная страница в навигации
document.addEventListener('DOMContentLoaded', function() {
    highlightCurrentPage();
    loadFeaturedProducts();
    loadCartFromStorage();  // ← Добавили здесь!
    
    // Для страницы каталога
    if (document.getElementById('catalog-container')) {
        loadCatalogProducts();
        setupFilters();
    }
    
    // Для формы заказа
    if (document.getElementById('orderForm')) {
        setupOrderForm();
    }
    
    // Для страницы "О нас"
    if (document.getElementById('section-nav')) {
        setupSectionNavigation();
    }
});

// Подсветка текущей страницы в навигации
function highlightCurrentPage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Данные товаров
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro",
        category: "smartphone",
        price: 89990,
        image: "assets/images (3).jpg",
        description: "Новый флагман от Apple",
        stock: 15
    },
    {
        id: 2,
        name: "Samsung Galaxy S24",
        category: "smartphone",
        price: 74990,
        image: "assets/images (2).jpg",
        description: "Инновационный смартфон Samsung",
        stock: 8
    },
    {
        id: 3,
        name: "MacBook Pro M3",
        category: "laptop",
        price: 159990,
        image: "assets/images (1).jpg",
        description: "Мощный ноутбук для профессионалов",
        stock: 5
    },
    {
        id: 4,
        name: "iPad Pro 12.9",
        category: "tablet",
        price: 89990,
        image: "assets/images.jpg",
        description: "Профессиональный планшет",
        stock: 12
    },
    {
        id: 5,
        name: "Apple Watch Series 9",
        category: "watch",
        price: 39990,
        image: "assets/535c0b11875fdcbf5289a1e17f9bc167.avif",
        description: "Умные часы нового поколения",
        stock: 20
    },
    {
        id: 6,
        name: "Sony WH-1000XM5",
        category: "headphones",
        price: 29990,
        image: "assets/sony-wh-1000xm5-black.jpg",
        description: "Беспроводные наушники с шумоподавлением",
        stock: 18
    },
    {
        id: 7,
        name: "Dell XPS 13",
        category: "laptop",
        price: 119990,
        image: "assets/7145968876.jpg",
        description: "Ультрабук премиум-класса",
        stock: 7
    },
    {
        id: 8,
        name: "Google Pixel 8 Pro",
        category: "smartphone",
        price: 79990,
        image: "assets/h8ocklbspyya79rdoihkcd6z33l0b3t7.jpg",
        description: "Смартфон с лучшей камерой",
        stock: 10
    },
    {
        id: 9,
        name: "Samsung Galaxy Tab S9",
        category: "tablet",
        price: 69990,
        image: "assets/24377-34ru-galaxy-tab-s9-fe-plus-sm-x610-sm-x610nzaeser-538513194.jpg",
        description: "Мощный Android планшет",
        stock: 9
    },
    {
        id: 10,
        name: "AirPods Pro 2",
        category: "headphones",
        price: 24990,
        image: "assets/04d8c9d5bfa406d680ffeda1cff20420.avif",
        description: "Беспроводные наушники Apple",
        stock: 25
    },
    {
        id: 11,
        name: "Microsoft Surface Pro 9",
        category: "tablet",
        price: 129990,
        image: "assets/orig.webp",
        description: "Планшет-трансформер Windows",
        stock: 6
    },
    {
        id: 12,
        name: "Garmin Fenix 7",
        category: "watch",
        price: 59990,
        image: "assets/umnye-chasy-garmin-fenix-7-pro-sapphire-solar-titanovyj-ugolno-seryj-dlc-s-chernym-remeshkom.jpg",
        description: "Спортивные умные часы",
        stock: 14
    }
];

// Загрузка популярных товаров на главной
function loadFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;
    
    const featured = products.slice(0, 4);
    
    featured.forEach(product => {
        const col = document.createElement('div');
        col.className = 'col-md-3 col-sm-6 mb-4 fade-in';
        col.innerHTML = `
            <div class="product-card">
                <div class="position-relative">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}">
                    <span class="stock-badge badge ${product.stock > 5 ? 'bg-success' : 'bg-warning'}">
                        ${product.stock > 5 ? 'В наличии' : 'Мало'}
                    </span>
                </div>
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${product.description}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="price">${product.price.toLocaleString()} ₽</span>
                        <button class="btn btn-sm btn-primary" onclick="addToCart(${product.id})">
                            <i class="bi bi-cart-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}

// Загрузка всех товаров в каталог
function loadCatalogProducts(filterCategory = 'all') {
    const container = document.getElementById('catalog-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    const filteredProducts = filterCategory === 'all' 
        ? products 
        : products.filter(p => p.category === filterCategory);
    
    filteredProducts.forEach(product => {
        const col = document.createElement('div');
        col.className = 'col-md-4 col-lg-3 mb-4 fade-in';
        col.innerHTML = `
            <div class="product-card h-100">
                <div class="position-relative">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}">
                    <span class="stock-badge badge ${product.stock > 5 ? 'bg-success' : 'bg-warning'}">
                        ${product.stock} шт.
                    </span>
                </div>
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text flex-grow-1">${product.description}</p>
                    <div class="mt-auto">
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="price">${product.price.toLocaleString()} ₽</span>
                            <button class="btn btn-primary" onclick="addToCart(${product.id})">
                                В корзину
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}

// Настройка фильтров для каталога
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Удаляем активный класс у всех кнопок
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Добавляем активный класс текущей кнопке
            this.classList.add('active');
            
            // Загружаем товары по выбранной категории
            const category = this.dataset.category;
            loadCatalogProducts(category);
        });
    });
}

// Настройка внутренней навигации для страницы "О нас"
function setupSectionNavigation() {
    const sections = document.querySelectorAll('.content-section');
    const navLinks = document.querySelectorAll('.section-nav .nav-link');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.3
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
}

// Настройка формы заказа
function setupOrderForm() {
    const form = document.getElementById('orderForm');
    const totalPriceEl = document.getElementById('totalPrice');
    
    // Рассчет общей стоимости
    function calculateTotal() {
        const price = parseInt(document.getElementById('productPrice').value) || 0;
        const quantity = parseInt(document.getElementById('productQuantity').value) || 1;
        return price * quantity;
    }
    
    // Обновление отображения общей стоимости
    function updateTotal() {
        if (totalPriceEl) {
            totalPriceEl.textContent = calculateTotal().toLocaleString() + ' ₽';
        }
    }
    
    // Обновление цены при выборе товара
    document.getElementById('productSelect').addEventListener('change', function() {
        const selectedId = parseInt(this.value);
        const product = products.find(p => p.id === selectedId);
        
        if (product) {
            document.getElementById('productPrice').value = product.price;
            document.getElementById('maxQuantity').textContent = product.stock;
            document.getElementById('productQuantity').max = product.stock;
            document.getElementById('productQuantity').value = 1;
        }
        
        updateTotal();
    });
    
    // Обновление при изменении количества
    document.getElementById('productQuantity').addEventListener('input', updateTotal);
    
    // Отправка формы
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Проверка заполнения полей
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('is-invalid');
                isValid = false;
            } else {
                field.classList.remove('is-invalid');
            }
        });
        
        if (!isValid) {
            alert('Пожалуйста, заполните все обязательные поля');
            return;
        }
        
        // Сбор данных формы
        const formData = {
            customerName: document.getElementById('customerName').value,
            customerEmail: document.getElementById('customerEmail').value,
            customerPhone: document.getElementById('customerPhone').value,
            productId: document.getElementById('productSelect').value,
            productName: document.getElementById('productSelect').selectedOptions[0].text,
            quantity: document.getElementById('productQuantity').value,
            totalPrice: calculateTotal(),
            deliveryType: document.querySelector('input[name="deliveryType"]:checked').value,
            orderDate: new Date().toISOString()
        };
        
        // Имитация отправки на сервер
        console.log('Отправка данных на сервер:', formData);
        
        // Показ сообщения об успехе
        alert(`Заказ оформлен! Номер заказа: #${Math.floor(Math.random() * 10000)}\nОбщая сумма: ${formData.totalPrice.toLocaleString()} ₽\nС вами свяжутся в течение 30 минут.`);
        
        // Сброс формы
        form.reset();
        updateTotal();
    });
}

// Корзина (упрощенная версия)
let cart = [];

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartCounter();
        showNotification(`${product.name} добавлен в корзину!`);
    }
}

function updateCartCounter() {
    const counter = document.getElementById('cartCounter');
    if (counter) {
        counter.textContent = cart.length;
        counter.style.display = cart.length > 0 ? 'inline' : 'none';
    }
}

function showNotification(message) {
    // Создаем уведомление
    const notification = document.createElement('div');
    notification.className = 'alert alert-success position-fixed';
    notification.style.cssText = `
        top: 20px;
        right: 20px;
        z-index: 1050;
        min-width: 250px;
    `;
    notification.innerHTML = `
        <i class="bi bi-check-circle me-2"></i>
        ${message}
    `;}
    
// Сохранение корзины в localStorage
function saveCartToStorage() {
    try {
        const cartData = cart.map(item => item.id);
        localStorage.setItem('techgadget_cart', JSON.stringify(cartData));
        console.log('Корзина сохранена:', cartData);
    } catch (error) {
        console.error('Ошибка сохранения корзины:', error);
    }
}

// Загрузка корзины из localStorage
function loadCartFromStorage() {
    try {
        const savedCart = localStorage.getItem('techgadget_cart');
        if (savedCart) {
            const cartIds = JSON.parse(savedCart);
            // Очищаем текущую корзину
            cart.length = 0;
            // Загружаем товары
            cartIds.forEach(id => {
                const product = products.find(p => p.id === id);
                if (product) {
                    cart.push(product);
                }
            });
            console.log('Корзина загружена:', cart.length, 'товаров');
            updateCartCounter();
        }
    } catch (error) {
        console.error('Ошибка загрузки корзины:', error);
        cart = []; // Сбрасываем корзину при ошибке
    }
}

// Добавление товара в корзину
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Проверяем, есть ли товар в наличии
        if (product.stock <= 0) {
            showNotification(`${product.name} - нет в наличии`, 'warning');
            return;
        }
        
        // Проверяем количество в корзине
        const itemsInCart = cart.filter(item => item.id === productId).length;
        if (itemsInCart >= product.stock) {
            showNotification(`Нельзя добавить больше ${product.stock} шт. товара "${product.name}"`, 'warning');
            return;
        }
        
        cart.push(product);
        updateCartCounter();
        saveCartToStorage();
        
        // Анимация кнопки
        const button = event?.target?.closest('button');
        if (button) {
            button.classList.add('bounce');
            setTimeout(() => button.classList.remove('bounce'), 300);
        }
        
        showNotification(`${product.name} добавлен в корзину!`);
        
        // Если мы на странице корзины, обновляем её
        if (window.location.pathname.includes('order.html')) {
            updateCart();
        }
    }
}

// Обновление счетчика корзины
function updateCartCounter() {
    const counters = document.querySelectorAll('#cartCounter');
    counters.forEach(counter => {
        if (counter) {
            const count = cart.length;
            counter.textContent = count;
            counter.style.display = count > 0 ? 'inline' : 'none';
            
            // Анимация при изменении
            if (count > 0) {
                counter.classList.add('bounce');
                setTimeout(() => counter.classList.remove('bounce'), 300);
            }
        }
    });
}

// Показать уведомление
function showNotification(message, type = 'success') {
    // Удаляем старые уведомления
    const oldNotifications = document.querySelectorAll('.custom-notification');
    oldNotifications.forEach(n => n.remove());
    
    // Создаем новое уведомление
    const notification = document.createElement('div');
    notification.className = `custom-notification alert alert-${type} position-fixed`;
    notification.style.cssText = `
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        border-radius: 8px;
        border: none;
    `;
    
    const icons = {
        success: 'bi-check-circle-fill',
        warning: 'bi-exclamation-triangle-fill',
        info: 'bi-info-circle-fill',
        danger: 'bi-x-circle-fill'
    };
    
    notification.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="bi ${icons[type] || 'bi-info-circle'} me-3 fs-5"></i>
            <div class="flex-grow-1">
                <div class="fw-medium">${message}</div>
            </div>
            <button type="button" class="btn-close btn-close-sm" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Автоматическое удаление через 3 секунды
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 4000);
}

// Инициализация корзины при загрузке страницы
function initCart() {
    loadCartFromStorage();
    
    // Обновляем счетчик на всех страницах
    updateCartCounter();
    
    // Если мы на странице корзины, загружаем товары
    if (window.location.pathname.includes('order.html') && typeof loadCartItems === 'function') {
        loadCartItems();
        updateCartSummary();
    }
}

// Добавьте вызов initCart в DOMContentLoaded
// В начале script.js в функции document.addEventListener('DOMContentLoaded', ...) добавьте:
// initCart();

// Инициализация счетчика корзины при загрузке
updateCartCounter();

// ========== ФУНКЦИИ ДЛЯ УПРАВЛЕНИЯ КОРЗИНОЙ ==========

// Получить количество конкретного товара в корзине
function getProductQuantity(productId) {
    return cart.filter(item => item.id === productId).length;
}

// Увеличить количество товара
function increaseQuantity(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Проверяем наличие на складе
    const currentQuantity = getProductQuantity(productId);
    if (currentQuantity >= product.stock) {
        showNotification(`Максимальное количество: ${product.stock} шт.`, 'warning');
        return;
    }
    
    // Добавляем товар
    cart.push(product);
    saveCartToStorage();
    updateCartCounter();
    
    // Обновляем интерфейс корзины
    updateCartDisplay();
    
    // Показываем уведомление
    showNotification(`Количество "${product.name}" увеличено`);
}

// Уменьшить количество товара
function decreaseQuantity(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Находим первый товар с таким ID
    const index = cart.findIndex(item => item.id === productId);
    if (index === -1) return;
    
    // Удаляем один экземпляр
    cart.splice(index, 1);
    saveCartToStorage();
    updateCartCounter();
    
    // Обновляем интерфейс корзины
    updateCartDisplay();
    
    // Показываем уведомление
    if (getProductQuantity(productId) === 0) {
        showNotification(`"${product.name}" удален из корзины`);
    } else {
        showNotification(`Количество "${product.name}" уменьшено`);
    }
}

// Удалить все экземпляры товара
function removeProductFromCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const initialCount = cart.length;
    cart = cart.filter(item => item.id !== productId);
    
    if (cart.length < initialCount) {
        saveCartToStorage();
        updateCartCounter();
        updateCartDisplay();
        showNotification(`"${product.name}" удален из корзины`);
    }
}

// Обновить отображение корзины (если мы на странице корзины)
function updateCartDisplay() {
    // Проверяем, находимся ли мы на странице корзины
    if (!window.location.pathname.includes('order.html')) return;
    
    // Вызываем функции из order.html, если они существуют
    if (typeof loadCartItems === 'function') {
        loadCartItems();
    }
    if (typeof updateCartSummary === 'function') {
        updateCartSummary();
    }
    if (typeof loadRecommendedProducts === 'function') {
        loadRecommendedProducts();
    }
}

// Рассчитать итоговую сумму корзины
function calculateCartTotal() {
    let total = 0;
    cart.forEach(item => {
        total += item.price;
    });
    return total;
}

// Группировать товары в корзине по ID с количеством
function getGroupedCart() {
    const grouped = {};
    cart.forEach(item => {
        if (!grouped[item.id]) {
            grouped[item.id] = {
                ...item,
                quantity: 1
            };
        } else {
            grouped[item.id].quantity += 1;
        }
    });
    return Object.values(grouped);
}

// Получить общее количество товаров в корзине
function getTotalItemsCount() {
    return cart.length;
}

// Проверить, пуста ли корзина
function isCartEmpty() {
    return cart.length === 0;
}
// ========== ФУНКЦИИ ДЛЯ УПРАВЛЕНИЯ КОРЗИНОЙ ==========

// Сохранение корзины в localStorage
function saveCartToStorage() {
    try {
        const cartData = cart.map(item => item.id);
        localStorage.setItem('techgadget_cart', JSON.stringify(cartData));
        console.log('Корзина сохранена:', cartData);
    } catch (error) {
        console.error('Ошибка сохранения корзины:', error);
    }
}

// Загрузка корзины из localStorage
function loadCartFromStorage() {
    try {
        const savedCart = localStorage.getItem('techgadget_cart');
        if (savedCart) {
            const cartIds = JSON.parse(savedCart);
            // Очищаем текущую корзину
            cart.length = 0;
            // Загружаем товары
            cartIds.forEach(id => {
                const product = products.find(p => p.id === id);
                if (product) {
                    cart.push(product);
                }
            });
            console.log('Корзина загружена:', cart.length, 'товаров');
            updateCartCounter();
        }
    } catch (error) {
        console.error('Ошибка загрузки корзины:', error);
        cart = []; // Сбрасываем корзину при ошибке
    }
}

// Показать уведомление
function showNotification(message, type = 'success') {
    // Удаляем старые уведомления
    const oldNotifications = document.querySelectorAll('.custom-notification');
    oldNotifications.forEach(n => n.remove());
    
    // Создаем новое уведомление
    const notification = document.createElement('div');
    notification.className = `custom-notification alert alert-${type} position-fixed`;
    notification.style.cssText = `
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        border-radius: 8px;
        border: none;
    `;
    
    const icons = {
        success: 'bi-check-circle-fill',
        warning: 'bi-exclamation-triangle-fill',
        info: 'bi-info-circle-fill',
        danger: 'bi-x-circle-fill'
    };
    
    notification.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="bi ${icons[type] || 'bi-info-circle'} me-3 fs-5"></i>
            <div class="flex-grow-1">
                <div class="fw-medium">${message}</div>
            </div>
            <button type="button" class="btn-close btn-close-sm" onclick="this.parentElement.parentElement.remove()"></button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Автоматическое удаление через 4 секунды
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 4000);
}

// Обновление счетчика корзины
function updateCartCounter() {
    const counters = document.querySelectorAll('#cartCounter');
    counters.forEach(counter => {
        if (counter) {
            const count = cart.length;
            counter.textContent = count;
            counter.style.display = count > 0 ? 'inline' : 'none';
            
            // Анимация при изменении
            if (count > 0) {
                counter.classList.add('bounce');
                setTimeout(() => counter.classList.remove('bounce'), 300);
            }
        }
    });
}

// Добавление товара в корзину (используется в каталоге)
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Проверяем, есть ли товар в наличии
        if (product.stock <= 0) {
            showNotification(`${product.name} - нет в наличии`, 'warning');
            return;
        }
        
        // Проверяем количество в корзине
        const itemsInCart = cart.filter(item => item.id === productId).length;
        if (itemsInCart >= product.stock) {
            showNotification(`Нельзя добавить больше ${product.stock} шт. товара "${product.name}"`, 'warning');
            return;
        }
        
        cart.push(product);
        saveCartToStorage();
        updateCartCounter();
        
        // Анимация кнопки
        const button = event?.target?.closest('button');
        if (button) {
            button.classList.add('bounce');
            setTimeout(() => button.classList.remove('bounce'), 300);
        }
        
        showNotification(`${product.name} добавлен в корзину!`);
    }
}
// Удалить все экземпляры товара
function removeProductFromCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Сохраняем начальное количество для проверки
    const initialCount = cart.length;
    
    // Удаляем все экземпляры товара
    cart = cart.filter(item => item.id !== productId);
    
    if (cart.length < initialCount) {
        // Сохраняем изменения
        saveCartToStorage();
        updateCartCounter();
        
        // Обновляем отображение корзины МОМЕНТАЛЬНО
        updateCartDisplay();
        
        showNotification(`"${product.name}" удален из корзины`, 'success');
    }
}
// Функция для полного обновления отображения корзины
function updateCartDisplay() {
    // Проверяем, находимся ли мы на странице корзины
    if (!window.location.pathname.includes('order.html')) return;
    
    // Если есть функция loadCartItems из order.html, вызываем её
    if (typeof loadCartItems === 'function') {
        loadCartItems();
    }
    
    // Обновляем итоговую сумму
    updateCartSummary();
    
    // Обновляем рекомендуемые товары
    if (typeof loadRecommendedProducts === 'function') {
        loadRecommendedProducts();
    }
}
// Оформление заказа
function processOrder() {
    // Проверяем, не пуста ли корзина
    if (cart.length === 0) {
        showNotification('Ваша корзина пуста! Добавьте товары перед оформлением заказа.', 'warning');
        return;
    }
    
    // Собираем информацию о заказе
    const orderData = {
        orderNumber: 'ORD-' + Date.now().toString().slice(-8),
        orderDate: new Date().toLocaleString('ru-RU'),
        items: getGroupedCart(),
        total: calculateCartTotal(),
        totalItems: getTotalItemsCount()
    };
    
    // Сохраняем заказ в localStorage (для истории)
    saveOrderToHistory(orderData);
    
    // Показываем модальное окно
    showOrderSuccessModal(orderData);
    
    // Очищаем корзину
    clearCartAfterOrder();
}

// Сохранение заказа в историю
function saveOrderToHistory(orderData) {
    try {
        let orderHistory = JSON.parse(localStorage.getItem('techgadget_orders') || '[]');
        orderHistory.push(orderData);
        localStorage.setItem('techgadget_orders', JSON.stringify(orderHistory));
    } catch (error) {
        console.error('Ошибка сохранения истории заказов:', error);
    }
}

// Показать модальное окно успеха
function showOrderSuccessModal(orderData) {
    // Обновляем информацию в модальном окне
    document.getElementById('orderNumber').textContent = orderData.orderNumber;
    document.getElementById('orderTotal').textContent = orderData.total.toLocaleString() + ' ₽';
    
    // Показываем модальное окно
    const modal = new bootstrap.Modal(document.getElementById('successModal'));
    modal.show();
}

// Очистка корзины после заказа
function clearCartAfterOrder() {
    cart = [];
    saveCartToStorage();
    updateCartCounter();
    updateCartDisplay();
}

// Если вы хотите оставить форму, но изменить её поведение:
function setupOrderForm() {
    const form = document.getElementById('orderForm');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Вместо отправки формы показываем модальное окно
        processOrder();
        
        // Не сбрасываем форму, если хотим сохранить данные
        // form.reset();
    });
}
// Обновление итоговой суммы корзины
function updateCartSummary() {
    const totalPriceEl = document.getElementById('totalPrice');
    const totalItemsEl = document.getElementById('totalItems');
    const emptyCartEl = document.getElementById('emptyCart');
    const cartItemsEl = document.getElementById('cartItems');
    const orderButton = document.querySelector('[onclick="processOrder()"]');
    
    if (totalPriceEl) {
        const total = calculateCartTotal();
        totalPriceEl.textContent = total.toLocaleString() + ' ₽';
        
        // Показываем/скрываем элементы в зависимости от наличия товаров
        const isEmpty = cart.length === 0;
        
        if (emptyCartEl) emptyCartEl.style.display = isEmpty ? 'block' : 'none';
        if (cartItemsEl) cartItemsEl.style.display = isEmpty ? 'none' : 'block';
        if (orderButton) orderButton.disabled = isEmpty;
    }
    
    if (totalItemsEl) {
        totalItemsEl.textContent = getTotalItemsCount();
    }
}