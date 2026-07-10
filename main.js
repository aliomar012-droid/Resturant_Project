document.addEventListener('DOMContentLoaded', () => {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const cartCountElement = document.getElementById('cart-count');
    const cartIconContainer = document.querySelector('.cart-icon-container');
    
    const cartModal = document.getElementById('cart-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const cartItemsList = document.getElementById('cart-items-list');
    const emptyCartMsg = document.getElementById('empty-cart-msg');
    
    let currentCount = 0;
    let orderedItems = []; 

    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            currentCount++;
            
            const card = e.target.closest('.menu-card');
            const imgToFly = card.querySelector('.product-img');
            
            const itemTitle = card.querySelector('h3').textContent;
            const itemPrice = card.querySelector('.price').textContent;
            
            // إضافة الوجبة مع إعطائها ميز فريد (Timestamp) علشان نعرف نمسحها لو تكررت
            orderedItems.push({ 
                id: Date.now() + Math.random(), 
                title: itemTitle, 
                price: itemPrice 
            });
            
            flyToCartAnimation(imgToFly, cartIconContainer, () => {
                cartCountElement.textContent = currentCount;
                
                cartIconContainer.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    cartIconContainer.style.transform = 'scale(1)';
                }, 200);
            });
        });
    });

    // دالة لتحديث وعرض العناصر جوه السلة
    function renderCart() {
        cartItemsList.innerHTML = '';
        
        if (orderedItems.length === 0) {
            emptyCartMsg.style.display = 'block';
        } else {
            emptyCartMsg.style.display = 'none';
            
            orderedItems.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `
                    <div>🍔 ${item.title} - <span style="color: #fff; font-weight: bold;">${item.price}</span></div>
                    <button class="delete-item-btn" data-id="${item.id}">🗑️</button>
                `;
                cartItemsList.appendChild(li);
            });

            // ربط أزرار المسح بالـ Logic بتاعها
            const deleteButtons = cartItemsList.querySelectorAll('.delete-item-btn');
            deleteButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const itemId = parseFloat(e.target.getAttribute('data-id'));
                    
                    // حذف الوجبة من المصفوفة
                    orderedItems = orderedItems.filter(item => item.id !== itemId);
                    
                    // تحديث العداد الإجمالي
                    currentCount--;
                    cartCountElement.textContent = currentCount;
                    
                    // إعادة رسم السلة فوراً عشان الوجبة تختفي
                    renderCart();
                });
            });
        }
    }

    // فتح النافذة
    cartIconContainer.addEventListener('click', () => {
        renderCart();
        cartModal.style.display = 'flex';
    });

    // قفل النافذة
    closeModalBtn.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
    });

    function flyToCartAnimation(imgElement, targetElement, callback) {
        const imgClone = imgElement.cloneNode();
        const imgRect = imgElement.getBoundingClientRect();
        const targetRect = targetElement.getBoundingClientRect();
        
        Object.assign(imgClone.style, {
            position: 'fixed',
            top: `${imgRect.top}px`,
            left: `${imgRect.left}px`,
            width: `${imgRect.width}px`,
            height: `${imgRect.height}px`,
            borderRadius: '8px',
            opacity: '0.8',
            pointerEvents: 'none',
            zIndex: '9999',
            transition: 'all 0.8s cubic-bezier(0.42, 0, 0.58, 1)'
        });
        
        document.body.appendChild(imgClone);
        
        requestAnimationFrame(() => {
            Object.assign(imgClone.style, {
                top: `${targetRect.top + (targetRect.height / 2) - 20}px`,
                left: `${targetRect.left + (targetRect.width / 2) - 20}px`,
                width: '40px',
                height: '40px',
                opacity: '0.2',
                transform: 'rotate(360deg)'
            });
        });
        
        imgClone.addEventListener('transitionend', () => {
            imgClone.remove();
            if (typeof callback === 'function') {
                callback();
            }
        });
    }
});