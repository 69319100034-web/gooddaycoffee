document.addEventListener('DOMContentLoaded', () => {
    // 1. จัดการเมนูบนมือถือ (Mobile Hamburger Menu)
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const navItems = document.querySelectorAll('.nav-links a');

    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // ปิดเมนูมือถืออัตโนมัติเมื่อคลิกลิงก์
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 2. เพิ่มเงาให้ Sticky Navbar เมื่อเลื่อนหน้าจอลง
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. จัดการหน้าต่าง Popup (Modal) เมื่อกดปุ่มสั่งซื้อหรือรับโปรโมชั่น
    const orderButtons = document.querySelectorAll('.order-btn');
    const orderModal = document.getElementById('orderModal');
    const closeModal = document.getElementById('closeModal');
    const selectedMenuText = document.getElementById('selectedMenuText');

    orderButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const menuName = btn.getAttribute('data-menu');
            selectedMenuText.textContent = `รายการที่เลือก: ${menuName}`;
            orderModal.classList.add('active');
        });
    });

    // ปิด Modal เมื่อกดปุ่ม X
    closeModal.addEventListener('click', () => {
        orderModal.classList.remove('active');
    });

    // ปิด Modal เมื่อคลิกพื้นที่ว่างด้านนอกกล่อง
    orderModal.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            orderModal.classList.remove('active');
        }
    });
});