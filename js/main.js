// let index=0;
// setInterval(()=>{
//   const slides=document.querySelectorAll(".slide");
//   slides.forEach(s=>s.classList.remove("active"));
//   index=(index+1)%slides.length;
//   slides[index].classList.add("active");
// },4000);


// // 全局登录状态
// let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
// let cartCount = 0;
// // 获取元素
// const loginBtn = document.getElementById('loginBtn');
// const loginModal = document.getElementById('loginModal');
// const cancelBtn = document.getElementById('cancelBtn');
// const errorTip = document.getElementById('errorTip');
// const loginStatus = document.getElementById('loginStatus');
// const usernameInput = document.getElementById('username');
// const passwordInput = document.getElementById('password');

// // 点击登录按钮显示弹窗（已登录则提示）
// loginBtn.addEventListener('click', function() {
//     if (isLoggedIn) {
//         loginStatus.textContent = "你已登录，无需重复登录！";
//         return;
//     }
//     loginModal.style.display = 'flex';
//     // 清空上次的错误提示和输入内容
//     errorTip.style.display = 'none';
//     usernameInput.value = '';
//     passwordInput.value = '';
// });

// // 取消按钮关闭弹窗
// cancelBtn.addEventListener('click', function() {
//     loginModal.style.display = 'none';
//     errorTip.style.display = 'none'; // 关闭弹窗时清空错误提示
// });

// // 点击遮罩层关闭弹窗
// loginModal.addEventListener('click', function(e) {
//     if (e.target === loginModal) {
//         loginModal.style.display = 'none';
//         errorTip.style.display = 'none';
//     }
// });

// // 智能登录函数（修复后唯一的login函数）
// function login() {
//     // 1. 获取输入值并去除首尾空格
//     const username = usernameInput.value.trim();
//     const password = passwordInput.value.trim();

//     // 2. 表单验证（智能校验）
//     if (!username) {
//         showError("请输入用户名！");
//         return;
//     }
//     if (!password) {
//         showError("请输入密码！");
//         return;
//     }
//     if (password.length < 6) {
//         showError("密码长度不能少于6位！");
//         return;
//     }

//     // 3. 登录成功逻辑（正确更新全局状态）
//     isLoggedIn = true;
//     // 新增代码（仅加这一行）
// localStorage.setItem('isLoggedIn', 'true');
//     loginModal.style.display = "none";
//     // 友好的登录成功提示
//     loginStatus.textContent = `欢迎你，${username}！登录成功`;
//     alert("Login Success");
    
//     // 可选：3秒后清空登录提示
//     setTimeout(() => {
//         loginStatus.textContent = '';
//     }, 3000);
// }

// // 错误提示辅助函数
// function showError(message) {
//     errorTip.textContent = message;
//     errorTip.style.display = 'block';
//     // 5秒后自动隐藏错误提示
//     setTimeout(() => {
//         errorTip.style.display = 'none';
//     }, 5000);
// }

// 轮播逻辑（完全保留）
let index=0;
setInterval(()=>{
  const slides=document.querySelectorAll(".slide");
  slides.forEach(s=>s.classList.remove("active"));
  index=(index+1)%slides.length;
  slides[index].classList.add("active");
},4000);


// 全局登录状态（保留持久化逻辑）
let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
let cartCount = 0;
// 获取元素（新增弹窗动态内容相关元素）
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const cancelBtn = document.getElementById('cancelBtn');
const errorTip = document.getElementById('errorTip');
const loginStatus = document.getElementById('loginStatus');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
// 新增：获取弹窗内需要动态切换的元素（需确保HTML里有这些id）
const modalTitle = document.getElementById('modalTitle') || null;
const loginForm = document.getElementById('loginForm') || null;
const loggedInTip = document.getElementById('loggedInTip') || null;
const btnGroup = document.getElementById('btnGroup') || null;

// 重构登录按钮点击逻辑（核心：根据登录状态切换弹窗内容）
loginBtn.addEventListener('click', function() {
    if (isLoggedIn) {
        // 已登录：显示专属弹窗内容
        showLoggedInModal();
        loginStatus.textContent = "你已登录，无需重复登录！";
        return;
    }
    // 未登录：显示登录表单弹窗
    loginModal.style.display = 'flex';
    // 重置未登录弹窗内容
    resetLoginFormModal();
    // 清空上次的错误提示和输入内容
    errorTip.style.display = 'none';
    usernameInput.value = '';
    passwordInput.value = '';
});

// 新增：已登录时显示弹窗的函数
function showLoggedInModal() {
    if (!loginModal || !modalTitle || !loginForm || !loggedInTip || !btnGroup) return;
    
    // 切换弹窗内容为已登录状态
    modalTitle.textContent = 'Welcome!'; // 标题改为欢迎
    loginForm.style.display = 'none'; // 隐藏登录表单
    loggedInTip.style.display = 'block'; // 显示已登录提示
    // 替换按钮为仅关闭按钮
    btnGroup.innerHTML = `
        <button class="btn btn-cancel" onclick="closeModal()" style="padding: 6px 15px; margin: 0 3px; cursor: pointer; border: none; border-radius: 4px; font-size: 12px; background: #6c757d; color: white;">Close</button>
    `;
    // 显示弹窗
    loginModal.style.display = 'flex';
}

// 新增：重置为未登录弹窗（显示表单）
function resetLoginFormModal() {
    if (!modalTitle || !loginForm || !loggedInTip || !btnGroup) return;
    
    modalTitle.textContent = 'User Login'; // 恢复登录标题
    loginForm.style.display = 'block'; // 显示登录表单
    loggedInTip.style.display = 'none'; // 隐藏已登录提示
    // 恢复登录/取消按钮
    btnGroup.innerHTML = `
        <button class="btn btn-login" onclick="login()" style="padding: 6px 15px; margin: 0 3px; cursor: pointer; border: none; border-radius: 4px; font-size: 12px; background: #007bff; color: white;">Confirm</button>
        <button class="btn btn-cancel" id="cancelBtn" onclick="closeModal()" style="padding: 6px 15px; margin: 0 3px; cursor: pointer; border: none; border-radius: 4px; font-size: 12px; background: #6c757d; color: white;">Cancel</button>
    `;
    // 重新绑定取消按钮事件（因为innerHTML替换了元素）
    const newCancelBtn = document.getElementById('cancelBtn');
    if (newCancelBtn) newCancelBtn.addEventListener('click', closeModal);
}

// 新增：统一关闭弹窗函数
function closeModal() {
    loginModal.style.display = 'none';
    errorTip.style.display = 'none';
}

// 取消按钮关闭弹窗（保留原有，兼容新逻辑）
cancelBtn.addEventListener('click', closeModal);

// 点击遮罩层关闭弹窗（保留原有）
loginModal.addEventListener('click', function(e) {
    if (e.target === loginModal) {
        closeModal(); // 改用统一关闭函数
    }
});

// 智能登录函数（保留原有，仅优化弹窗关闭逻辑）
function login() {
    // 1. 获取输入值并去除首尾空格
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // 2. 表单验证（智能校验）
    if (!username) {
        showError("请输入用户名！");
        return;
    }
    if (!password) {
        showError("请输入密码！");
        return;
    }
    if (password.length < 6) {
        showError("密码长度不能少于6位！");
        return;
    }

    // 3. 登录成功逻辑（正确更新全局状态）
    isLoggedIn = true;
    localStorage.setItem('isLoggedIn', 'true'); // 保留持久化
    loginModal.style.display = "none";
    // 友好的登录成功提示
    loginStatus.textContent = `欢迎你，${username}！登录成功`;
    alert("Login Success");
    
    // 可选：3秒后清空登录提示
    setTimeout(() => {
        loginStatus.textContent = '';
    }, 3000);
}

// 错误提示辅助函数（保留原有）
function showError(message) {
    errorTip.textContent = message;
    errorTip.style.display = 'block';
    // 5秒后自动隐藏错误提示
    setTimeout(() => {
        errorTip.style.display = 'none';
    }, 5000);
}

// 商品详情页跳转
function goDetail(name, price){
    localStorage.setItem("productName", name);
    localStorage.setItem("productPrice", price);
    window.location.href="product.html";
}

// 加载商品详情
function loadProduct(){
    let name = localStorage.getItem("productName");
    let price = localStorage.getItem("productPrice");

    document.getElementById("productName").innerText=name;
    document.getElementById("productPrice").innerText="Price: $" + price;

    let carbon = (price * 0.05).toFixed(2);
    document.getElementById("esgContribution").innerText=
        "This purchase reduces carbon emission by " + carbon + " kg";
}

// 加入购物车（正确识别登录状态）
function addToCart(){
     isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if(!isLoggedIn){
        alert("Please login first");
        window.location.href="index.html";
    }else{
        cartCount++;
        alert("Added to Cart");
    }

    
}