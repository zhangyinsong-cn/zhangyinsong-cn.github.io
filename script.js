// 无框架、纯原生 JS：邮箱链接点击时复制邮箱地址，给出轻量提示。
// 不改动任何页面文案。
document.addEventListener('DOMContentLoaded', function () {
  var mailLink = document.querySelector('.mail a');
  if (!mailLink) return;

  mailLink.addEventListener('click', function () {
    var address = '3070572582@qq.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(address).catch(function () {});
    }
  });
});
