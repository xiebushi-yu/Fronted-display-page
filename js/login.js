document.addEventListener('DOMContentLoaded', function() {
    const signUpButton = document.getElementById('signUp');
    const signInButton = document.getElementById('signIn');
    const container = document.querySelector('.form-container');

    signUpButton.addEventListener('click', () => {
        container.classList.add('right-panel-active');
    });

    signInButton.addEventListener('click', () => {
        container.classList.remove('right-panel-active');
    });

    // 登录表单处理
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        
        if (username && password) {
            console.log('登录信息:', {username, password});
            alert('登录成功！');
            window.location.href = '../index.html';
        } else {
            alert('请填写完整的登录信息！');
        }
    });

    // 注册表单处理
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('registerUsername').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            alert('两次输入的密码不一致！');
            return;
        }

        if (username && password) {
            console.log('注册信息:', {username, password});
            alert('注册成功！');
            container.classList.remove('right-panel-active');
        } else {
            alert('请填写完整的注册信息！');
        }
    });
}); 