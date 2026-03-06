document.addEventListener('DOMContentLoaded', function() {
    // 初始化 AOS 动画
    AOS.init({
        duration: 1000,
        once: true
    });

    // 导航栏滚动效果
    const nav = document.querySelector('.nav-wrapper');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            nav.style.boxShadow = 'none';
        } else {
            nav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }

        if (currentScroll > lastScroll && currentScroll > 100) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
    });

    // 视差滚动效果
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        document.querySelector('.products-hero').style.backgroundPositionY = 
            `${scrolled * 0.5}px`;
    });

    // 分类筛选功能
    const categoryBtns = document.querySelectorAll('.category-btn');
    const productCards = document.querySelectorAll('.product-card');

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // 移除所有按钮的active类
            categoryBtns.forEach(b => b.classList.remove('active'));
            // 添加当前按钮的active类
            btn.classList.add('active');

            const category = btn.dataset.category;

            productCards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 作品详情弹窗
    const modal = document.getElementById('productModal');
    const viewDetailBtns = document.querySelectorAll('.view-detail');
    const closeModal = document.querySelector('.close-modal');

    viewDetailBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            const card = this.closest('.product-card');
            const productData = {
                title: card.querySelector('h3').textContent,
                image: card.querySelector('img').src,
                size: card.querySelector('p').textContent.split('|')[1].trim(),
                desc: '这是一件精美的苏绣作品，采用传统双面绣工艺制作，正反两面皆可欣赏。作品以精湛的针法展现了独特的艺术魅力。',
                technique: '双面绣',
                year: '2024'
            };

            // 填充模态框内容
            document.querySelector('#modalMainImage').src = productData.image;
            document.querySelector('.product-info h2').textContent = productData.title;
            document.querySelector('.product-desc').textContent = productData.desc;
            document.querySelector('.size').textContent = productData.size;
            document.querySelector('.technique').textContent = productData.technique;
            document.querySelector('.year').textContent = productData.year;

            // 显示模态框
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // 缩略图切换
    const thumbs = document.querySelectorAll('.thumb');
    const mainImage = document.getElementById('modalMainImage');

    thumbs.forEach(thumb => {
        thumb.addEventListener('click', function() {
            mainImage.src = this.src;
            thumbs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
}); 