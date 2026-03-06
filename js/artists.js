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
        document.querySelector('.artists-hero').style.backgroundPositionY = 
            `${scrolled * 0.5}px`;
    });

    // 作品轮播
    const worksContainer = document.querySelector('.works-container');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const workItems = document.querySelectorAll('.work-item');
    let currentIndex = 0;

    // 更新轮播位置
    function updateSlider() {
        worksContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    // 上一张
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });

    // 下一张
    nextBtn.addEventListener('click', () => {
        if (currentIndex < workItems.length - 1) {
            currentIndex++;
            updateSlider();
        }
    });

    // 自动轮播
    function startAutoSlide() {
        return setInterval(() => {
            if (currentIndex < workItems.length - 1) {
                currentIndex++;
            } else {
                currentIndex = 0;
            }
            updateSlider();
        }, 5000);
    }

    let autoSlideInterval = startAutoSlide();

    // 鼠标悬停时暂停自动轮播
    worksContainer.addEventListener('mouseenter', () => {
        clearInterval(autoSlideInterval);
    });

    worksContainer.addEventListener('mouseleave', () => {
        autoSlideInterval = startAutoSlide();
    });
}); 