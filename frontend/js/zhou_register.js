/**
 * 姓名：周浩 | 学号：24001010105 |
 * 时间：2026-12-07 | 大模型：Space Bunny
 * 注册页：正则校验 + 注册接口调用
 */
document.getElementById('zhou_register_form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const zhou_username = document.getElementById('zhou_reg_username').value.trim();
  const zhou_nickname = document.getElementById('zhou_reg_nickname').value.trim();
  const zhou_password = document.getElementById('zhou_reg_password').value;
  const zhou_password2 = document.getElementById('zhou_reg_password2').value;
  const zhou_phone = document.getElementById('zhou_reg_phone').value.trim();
  const zhou_email = document.getElementById('zhou_reg_email').value.trim();
  let zhou_valid = true;

  const zhou_err = (id, msg) => { document.getElementById(id).textContent = msg; if (msg) zhou_valid = false; };
  ['zhou_reg_username_err','zhou_reg_password_err','zhou_reg_password2_err','zhou_reg_phone_err','zhou_reg_email_err'].forEach(id => zhou_err(id, ''));

  if (!/^[a-zA-Z0-9_]{3,20}$/.test(zhou_username)) zhou_err('zhou_reg_username_err', '用户名需为3-20位字母数字下划线');
  if (zhou_password.length < 6) zhou_err('zhou_reg_password_err', '密码至少6位');
  if (zhou_password !== zhou_password2) zhou_err('zhou_reg_password2_err', '两次密码不一致');
  if (zhou_phone && !/^1[3-9]\d{9}$/.test(zhou_phone)) zhou_err('zhou_reg_phone_err', '手机号格式不正确');
  if (zhou_email && !/^\S+@\S+\.\S+$/.test(zhou_email)) zhou_err('zhou_reg_email_err', '邮箱格式不正确');
  if (!zhou_valid) return;

  const zhou_res = await zhou_post('/api/user/register', {
    username: zhou_username, password: zhou_password, nickname: zhou_nickname || zhou_username,
    phone: zhou_phone, email: zhou_email
  });
  zhou_toast(zhou_res.message);
  if (zhou_res.code === 0) setTimeout(() => { location.href = '/login.html'; }, 1200);
});
