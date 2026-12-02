/* Everbin shared script: menu, order preview, forms, checklist */
document.addEventListener('DOMContentLoaded', function () {
  var $ = function (id) { return document.getElementById(id); };

  /* Mobile menu */
  var menuBtn = document.querySelector('.menu-toggle');
  var nav = $('site-nav');
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });

  /* Learn submenu (closes on Escape or outside click) */
  var subBtn = document.querySelector('.sub-toggle');
  var sub = $('learn-menu');
  function setSub(open) { sub.classList.toggle('open', open); subBtn.setAttribute('aria-expanded', open); }
  subBtn.addEventListener('click', function () { setSub(!sub.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setSub(false); subBtn.focus(); } });
  document.addEventListener('click', function (e) { if (!e.target.closest('.has-sub')) setSub(false); });

  /* Order preview and price */
  var size = $('size');
  if (size) {
    var update = function () {
      var opt = size.options[size.selectedIndex];
      var price = Number(opt.dataset.price).toLocaleString('en-PH');
      $('preview-img').src = opt.dataset.img;
      $('preview-img').alt = 'Everbin ' + opt.value + ' preview';
      $('preview-summary').textContent = 'Everbin ' + opt.value + ' in ' + $('color').value + ' with a ' + $('lid').value + ' lid, ' + $('liners').value + '.';
      $('preview-price').textContent = 'P' + price;
    };
    ['size', 'color', 'lid', 'liners'].forEach(function (id) { $(id).addEventListener('change', update); });
    update();
    $('order-form').addEventListener('submit', function (e) {
      e.preventDefault();
      $('order-status').textContent = 'Thank you, ' + $('fullname').value + '! Your order summary is ready. We will email ' + $('email').value + ' to confirm.';
    });
    var dlg = $('signin');
    $('open-signin').addEventListener('click', function () { dlg.showModal(); });
  }

  /* Contact form */
  var cf = $('contact-form');
  if (cf) cf.addEventListener('submit', function (e) {
    e.preventDefault();
    $('contact-status').textContent = 'Thanks, ' + $('c-name').value + '. Our customer care team will reply by email.';
    cf.reset();
  });

  /* Household checklist */
  var cl = $('checklist');
  if (cl) cl.addEventListener('change', function () {
    var n = cl.querySelectorAll('input:checked').length;
    $('check-result').textContent = n + ' of 5 habits done' + (n === 5 ? '. Great work!' : '');
    $('check-bar').value = n;
  });
});
