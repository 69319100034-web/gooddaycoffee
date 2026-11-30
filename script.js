document.addEventListener('DOMContentLoaded', () => {
    // =========================================
    // 1. Sticky Navbar & Mobile Menu Toggle
    // =========================================
    const navbar = document.getElementById('navbar');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    hamburgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    });

    // ปิดเมนูมือถือเมื่อคลิกลิงก์
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
        });
    });

    // =========================================
    // 2. Promotion Modal & Copy Coupon Code
    // =========================================
    const claimPromoBtn = document.getElementById('claim-promo-btn');
    const promoModal = document.getElementById('promo-modal');
    const closePromoModal = document.getElementById('close-promo-modal');
    const copyCodeBtn = document.getElementById('copy-code-btn');
    const promoCodeText = document.getElementById('promo-code-text');
    const copyFeedback = document.getElementById('copy-feedback');

    claimPromoBtn.addEventListener('click', () => {
        promoModal.classList.add('active');
        copyFeedback.textContent = '';
    });

    closePromoModal.addEventListener('click', () => {
        promoModal.classList.remove('active');
    });

    copyCodeBtn.addEventListener('click', () => {
        const code = promoCodeText.textContent;
        navigator.clipboard.writeText(code).then(() => {
            copyFeedback.textContent = '✔ คัดลอกโค้ดส่วนลดเรียบร้อยแล้ว!';
        }).catch(() => {
            copyFeedback.textContent = 'โค้ดของคุณคือ: ' + code;
        });
    });

    // =========================================
    // 3. Interactive Shopping Cart (ตะกร้าสินค้า)
    // =========================================
    let cart = [];

    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const openCartBtn = document.getElementById('open-cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeCartModal = document.getElementById('close-cart-modal');
    const cartCountEl = document.getElementById('cart-count');
    const cartItemsListEl = document.getElementById('cart-items-list');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const clearCartBtn = document.getElementById('clear-cart-btn');
    const checkoutBtn = document.getElementById('checkout-btn');

    function updateCartUI() {
        const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

        cartCountEl.textContent = totalQty;
        cartTotalPriceEl.textContent = `${totalPrice}.-`;

        if (cart.length === 0) {
            cartItemsListEl.innerHTML = '<p class="empty-cart-msg">ยังไม่มีรายการสินค้าในตะกร้า</p>';
            return;
        }

        cartItemsListEl.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div>
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-sub">ราคา ${item.price}.- x ${item.qty} แก้ว</div>
                </div>
                <strong>${item.price * item.qty}.-</strong>
            </div>
        `).join('');
    }

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.getAttribute('data-name');
            const price = parseInt(btn.getAttribute('data-price'), 10);

            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.qty += 1;
            } else {
                cart.push({ name, price, qty: 1 });
            }

            updateCartUI();

            // เอฟเฟกต์แจ้งเตือนบนปุ่มชั่วคราว
            const originalText = btn.textContent;
            btn.textContent = '✔ เพิ่มแล้ว';
            setTimeout(() => {
                btn.textContent = originalText;
            }, 900);
        });
    });

    openCartBtn.addEventListener('click', () => {
        cartModal.classList.add('active');
    });

    closeCartModal.addEventListener('click', () => {
        cartModal.classList.remove('active');
    });

    clearCartBtn.addEventListener('click', () => {
        cart = [];
        updateCartUI();
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('กรุณาเลือกเมนูเครื่องดื่มก่อนยืนยันการสั่งซื้อครับ');
            return;
        }
        alert('ขอบคุณที่อุดหนุน Good Day Coffee! ทางร้านได้รับรายการสั่งซื้อของคุณเรียบร้อยแล้ว');
        cart = [];
        updateCartUI();
        cartModal.classList.remove('active');
    });

    // ปิด Modal เมื่อคลิกพื้นที่พื้นหลังด้านนอก
    window.addEventListener('click', (e) => {
        if (e.target === promoModal) {
            promoModal.classList.remove('active');
        }
        if (e.target === cartModal) {
            cartModal.classList.remove('active');
        }
    });
});