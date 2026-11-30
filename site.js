// Castle Packaging — shared site behavior
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      nav.classList.toggle('open');
      var expanded = nav.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // Header dropdown (Printing)
  var dds = document.querySelectorAll('.main-nav .dd');
  function closeDD(except) {
    dds.forEach(function (d) {
      if (d !== except) { d.classList.remove('open'); var b = d.querySelector('.dd-btn'); if (b) b.setAttribute('aria-expanded', 'false'); }
    });
  }
  dds.forEach(function (d) {
    var b = d.querySelector('.dd-btn');
    if (!b) return;
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !d.classList.contains('open');
      closeDD(d);
      d.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function () { closeDD(null); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDD(null); });

  // Quote form: build a WhatsApp prefilled message as a fallback/alternate action
  var quoteForm = document.getElementById('quoteForm');
  var waBtn = document.getElementById('waPrefillBtn');
  if (quoteForm && waBtn) {
    waBtn.addEventListener('click', function (e) {
      e.preventDefault();
      var name = (document.getElementById('q_name') || {}).value || '';
      var company = (document.getElementById('q_company') || {}).value || '';
      var product = (document.getElementById('q_product') || {}).value || '';
      var qty = (document.getElementById('q_quantity') || {}).value || '';
      var printing = (document.getElementById('q_printing') || {}).value || '';
      var details = (document.getElementById('q_message') || {}).value || '';
      var LBL = { sourcing: 'Products', material: 'Material', item: 'Item', c_prodtype: 'Product (made to size)', c_papertype: 'Paper type', c_size: 'Size', c_print: 'Printing', s_prodtype: 'Product (standard size)', s_paper: 'Paper', s_size: 'Size', s_print: 'Printing', bagtype: 'Bag type', bagsize: 'Bag size', designs: 'Designs', qty_unit: 'Unit', needed_by: 'Needed by', urgent: 'Urgent', artwork_link: 'Artwork link' };
      var extra = Object.keys(LBL).map(function (n) {
        var el = quoteForm.querySelector('[name="' + n + '"]:checked') || quoteForm.querySelector('[name="' + n + '"]');
        var v = el ? (el.type === 'checkbox' ? (el.checked ? 'Yes' : '') : String(el.value || '').trim()) : '';
        return v ? LBL[n] + ': ' + v : '';
      });
      var lines = [
        'Hi Castle Packaging, I would like a quote:',
        name ? 'Name: ' + name : '',
        company ? 'Company: ' + company : '',
        product ? 'Product: ' + product : '',
        qty ? 'Quantity: ' + qty : '',
        printing ? 'Artwork: ' + printing : '',
        details ? 'Details: ' + details : ''
      ].concat(extra).filter(Boolean);
      var text = encodeURIComponent(lines.join('\n'));
      window.open('https://wa.me/919611535171?text=' + text, '_blank', 'noopener');
    });
  }
});
// Cart count badge on the Shop link in the top menu (reads the cart saved by shop.html). Defensive: never throws.
(function () {
  try {
    var st = document.createElement('style');
    st.textContent = '.cp-cart-badge{display:inline-block;min-width:18px;height:18px;line-height:18px;margin-left:6px;padding:0 5px;border-radius:9px;background:#a9791f;color:#fff;font-size:11px;font-weight:600;text-align:center;vertical-align:middle;box-sizing:border-box}';
    document.head.appendChild(st);
    function count() {
      try { var c = JSON.parse(localStorage.getItem('cpCart') || '{}') || {}; return Object.keys(c).filter(function (k) { return c[k] > 0; }).length; } catch (e) { return 0; }
    }
    function paint() {
      var n = count();
      document.querySelectorAll('nav a[href="shop.html"]').forEach(function (a) {
        var b = a.querySelector('.cp-cart-badge');
        if (!n) { if (b) b.remove(); return; }
        if (!b) { b = document.createElement('span'); b.className = 'cp-cart-badge'; a.appendChild(b); }
        if (b.textContent !== String(n)) b.textContent = n;
        a.setAttribute('aria-label', 'Shop, ' + n + ' in cart');
      });
    }
    window.cpPaintCart = paint;
    window.addEventListener('storage', paint);
    window.addEventListener('load', paint);
    var nav = document.querySelector('nav');
    if (nav && window.MutationObserver) new MutationObserver(function () { paint(); }).observe(nav, { childList: true, subtree: true });
    paint();
  } catch (e) { /* ignore */ }
})();
