/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 登录页：表单校验（JS 效果）+ 登录态保持（localStorage）
 */
document.getElementById('zhou_login_form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const zhou_username = document.getElementById('zhou_username').value.trim();
  const zhou_password = document.getElementById('zhou_password').value;
  let zhou_valid = true;
  const zhou_uErr = document.getElementById('zhou_username_err');
  const zhou_pErr = document.getElementById('zhou_password_err');
  zhou_uErr.textContent = ''; zhou_pErr.textContent = '';
  document.getElementById('zhou_username').classList.remove('zhou_error');
  document.getElementById('zhou_password').classList.remove('zhou_error');

  if (!zhou_username) { zhou_uErr.textContent = '请输入用户名'; zhou_valid = false; }
  if (!zhou_password) { zhou_pErr.textContent = '请输入密码'; zhou_valid = false; }
  else if (zhou_password.length < 6) { zhou_pErr.textContent = '密码至少6位'; zhou_valid = false; }
  if (!zhou_valid) return;

  const zhou_res = await zhou_post('/api/user/login', { username: zhou_username, password: zhou_password });
  if (zhou_res.code !== 0) {
    zhou_toast(zhou_res.message);
    document.getElementById('zhou_password').classList.add('zhou_error');
    return;
  }
  zhou_setToken(zhou_res.data.token);
  zhou_setUser(zhou_res.data.user);
  zhou_toast('登录成功，正在跳转...');
  const zhou_redirect = new URLSearchParams(location.search).get('redirect');
  setTimeout(() => { location.href = zhou_redirect || '/index.html'; }, 800);
});
