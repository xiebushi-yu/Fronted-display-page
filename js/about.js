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
        const currentScroll = window.scrollY;

        if (currentScroll <= 0) {
            nav.style.boxShadow = 'none';
        } else {
            nav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }

        if (currentScroll > lastScroll && currentScroll > 100) {          //鼠标向下滑动
            nav.style.transform = 'translateY(-100%)';                    //使用 transform 而不是 top 或 margin-top 实现动画，性能更好（不会触发回流，只会触发重绘）
        } else {                                                          //回流（Reflow）又称重排，是指浏览器重新计算网页中元素的位置和几何属性（如宽度、高度、位置等），并重新构建渲染树（Render Tree）的过程。
            nav.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
    });

    // 视差滚动效果
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        document.querySelector('.about-hero').style.backgroundPositionY = 
            `${scrolled * 0.5}px`;
    });
}); 