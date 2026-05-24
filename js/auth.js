// 语林守护者 - 注册/登录逻辑

// 手机号正则验证
function validatePhone(phone) {
  const phoneRegex = /^1[3-9]\d{9}$/;
  return phoneRegex.test(phone);
}

// 手机号脱敏
function maskPhone(phone) {
  if (!phone || phone.length !== 11) return phone;
  return phone.substring(0, 3) + '****' + phone.substring(7);
}

// 表单错误提示
function showFormError(formId, message) {
  const errorEl = document.querySelector(`#${formId} .form-error`);
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.style.display = 'block';
  }
}

// 清除表单错误
function clearFormError(formId) {
  const errorEl = document.querySelector(`#${formId} .form-error`);
  if (errorEl) {
    errorEl.style.display = 'none';
  }
}

// 注册表单同意勾选处理
function handleAgreeCheckbox(checked) {
  const phoneInput = document.getElementById('registerPhone');
  const passwordInput = document.getElementById('registerPassword');
  const confirmPasswordInput = document.getElementById('registerConfirmPassword');
  const submitBtn = document.getElementById('registerSubmit');
  
  if (phoneInput && passwordInput && confirmPasswordInput && submitBtn) {
    phoneInput.disabled = !checked;
    passwordInput.disabled = !checked;
    confirmPasswordInput.disabled = !checked;
    submitBtn.disabled = !checked;
  }
}

// 登录处理
function handleLogin() {
  clearFormError('loginForm');
  
  const phone = document.getElementById('loginPhone').value.trim();
  const password = document.getElementById('loginPassword').value;
  
  // 验证手机号
  if (!validatePhone(phone)) {
    showFormError('loginForm', '请输入正确的手机号');
    return;
  }
  
  // 验证密码
  if (password.length < 6) {
    showFormError('loginForm', '密码至少6位');
    return;
  }
  
  // 检查用户是否存在
  const usersStr = localStorage.getItem('yulin_users');
  const users = usersStr ? JSON.parse(usersStr) : [];
  
  const user = users.find(u => u.phone === phone && u.password === password);
  
  if (!user) {
    showFormError('loginForm', '手机号或密码错误');
    return;
  }
  
  // 登录成功
  const currentUser = {
    phone: user.phone,
    phoneMasked: user.phoneMasked
  };
  
  localStorage.setItem('yulin_user', JSON.stringify(currentUser));
  
  // 更新UI
  hideLoginModal();
  updateAuthState();
  showToast('登录成功！', 'success');
  
  // 如果在成就页，刷新页面
  if (getCurrentPage() === 'achievements.html') {
    setTimeout(() => location.reload(), 500);
  }
}

// 注册处理
function handleRegister() {
  clearFormError('registerForm');
  
  const agreeCheckbox = document.getElementById('agreeCheckbox');
  const phone = document.getElementById('registerPhone').value.trim();
  const password = document.getElementById('registerPassword').value;
  const confirmPassword = document.getElementById('registerConfirmPassword').value;
  
  // 验证是否勾选同意
  if (!agreeCheckbox || !agreeCheckbox.checked) {
    showFormError('registerForm', '请先同意信息收集说明');
    return;
  }
  
  // 验证手机号
  if (!validatePhone(phone)) {
    showFormError('registerForm', '请输入正确的手机号');
    return;
  }
  
  // 验证密码
  if (password.length < 6) {
    showFormError('registerForm', '密码至少6位');
    return;
  }
  
  // 验证确认密码
  if (password !== confirmPassword) {
    showFormError('registerForm', '两次密码不一致');
    return;
  }
  
  // 检查用户是否已存在
  const usersStr = localStorage.getItem('yulin_users');
  const users = usersStr ? JSON.parse(usersStr) : [];
  
  if (users.find(u => u.phone === phone)) {
    showFormError('registerForm', '该手机号已注册');
    return;
  }
  
  // 创建新用户
  const newUser = {
    phone: phone,
    phoneMasked: maskPhone(phone),
    password: password,
    registerTime: new Date().toISOString()
  };
  
  users.push(newUser);
  localStorage.setItem('yulin_users', JSON.stringify(users));
  
  // 自动登录
  const currentUser = {
    phone: newUser.phone,
    phoneMasked: newUser.phoneMasked
  };
  
  localStorage.setItem('yulin_user', JSON.stringify(currentUser));
  
  // 更新UI
  hideLoginModal();
  updateAuthState();
  showToast('注册成功！', 'success');
  
  // 如果在成就页，刷新页面
  if (getCurrentPage() === 'achievements.html') {
    setTimeout(() => location.reload(), 500);
  }
}

// 暴露到全局
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.handleAgreeCheckbox = handleAgreeCheckbox;
window.switchModalTab = switchModalTab;
