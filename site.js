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
    function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    function acct() { try { return JSON.parse(localStorage.getItem('cpAcct') || 'null'); } catch (e) { return null; } }
    function signed() { try { return !!localStorage.getItem('cpTok'); } catch (e) { return false; } }
    function ini(n) { var w = String(n || '').trim().split(/\s+/).filter(function (x) { return /^[A-Za-z]/.test(x); }); return ((w[0] || '').charAt(0) + (w[1] || '').charAt(0)).toUpperCase(); }
    var SVG = 'viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
    var USER = '<svg ' + SVG + '><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>';
    var BAG = '<svg ' + SVG + '><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';
    function css() {
      if (document.getElementById('hdShopCss')) return;
      var s = document.createElement('style'); s.id = 'hdShopCss';
      s.textContent = '.hd-shop{display:flex;align-items:center;gap:4px;margin-left:8px}.hd-btn{position:relative;display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;background:none;border:0;color:#0d0b08;cursor:pointer;text-decoration:none;padding:0}.hd-btn:hover{background:rgba(169,121,31,.14)}.hd-cnt{position:absolute;top:2px;right:0;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#a9791f;color:#fff;font-size:11px;font-weight:700;line-height:18px;text-align:center;box-sizing:border-box}.hd-av{width:32px;height:32px;border-radius:50%;background:#0d0b08;color:#e5c474;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;letter-spacing:.03em}.hd-acct{position:relative}.hd-dd{display:none;position:absolute;right:0;top:calc(100% + 8px);min-width:230px;background:#fff;border:1px solid rgba(0,0,0,.12);border-radius:10px;box-shadow:0 14px 34px rgba(13,11,8,.18);padding:6px;z-index:1000;text-align:left}.hd-dd.open{display:block}.hd-dd a{display:block;padding:10px 12px;border-radius:6px;font-size:14px;color:#2b2418;text-decoration:none}.hd-dd a:hover{background:#faf6ec}.hd-me{padding:10px 12px 8px;border-bottom:1px solid rgba(0,0,0,.08);margin-bottom:4px}.hd-me b{display:block;font-size:14px}.hd-me span{display:block;font-size:12px;color:#7a7060;word-break:break-all}@media(max-width:900px){.hd-shop{margin-left:auto}}';
      document.head.appendChild(s);
    }
    function build() {
      var wrap = document.querySelector('.site-header .wrap'); if (!wrap) return null;
      var el = wrap.querySelector('.hd-shop');
      if (!document.querySelector('nav a[href="shop.html"]')) { if (el) el.remove(); return null; }
      if (el) return el;
      css();
      el = document.createElement('div'); el.className = 'hd-shop';
      el.innerHTML = '<div class="hd-acct"><button type="button" class="hd-btn" id="hdAcct" aria-label="My account" aria-haspopup="true"></button><div class="hd-dd" id="hdDd"></div></div><a class="hd-btn" href="shop.html#cart" aria-label="Your order" id="hdCart">' + BAG + '<span class="hd-cnt" id="hdCnt" style="display:none"></span></a>';
      wrap.insertBefore(el, wrap.querySelector('.btn-wa') || null);
      el.querySelector('#hdAcct').addEventListener('click', function (e) {
        e.stopPropagation();
        if (!signed()) { location.href = 'shop.html#signin'; return; }
        el.querySelector('#hdDd').classList.toggle('open');
      });
      document.addEventListener('click', function () { var d = document.getElementById('hdDd'); if (d) d.classList.remove('open'); });
      return el;
    }
    function paint() {
      document.querySelectorAll('.cp-cart-badge').forEach(function (b) { b.remove(); });
      var el = build(); if (!el) return;
      var n = count(), cnt = el.querySelector('#hdCnt'), s = n ? String(n) : '';
      if (cnt.textContent !== s) cnt.textContent = s;
      cnt.style.display = n ? '' : 'none';
      var a = acct(), si = signed(), btn = el.querySelector('#hdAcct'), dd = el.querySelector('#hdDd');
      var key = (si ? '1' : '0') + '|' + (a && a.n || '') + '|' + (a && a.e || '');
      if (btn.getAttribute('data-k') !== key) {
        btn.setAttribute('data-k', key);
        btn.innerHTML = si ? '<span class="hd-av">' + (esc(ini(a && (a.n || a.e))) || USER) + '</span>' : USER;
        btn.setAttribute('aria-label', si ? 'My account' : 'Sign in');
        dd.innerHTML = si ? '<div class="hd-me"><b>' + esc(a && a.n || 'My account') + '</b><span>' + esc(a && a.e || '') + '</span></div><a href="shop.html#account/orders">My orders</a><a href="shop.html#account/saved">Saved items</a><a href="shop.html#account/profile">Profile and address</a><a href="shop.html#signout">Sign out</a>' : '';
      }
    }
    window.cpPaintCart = paint;
    window.addEventListener('storage', paint);
    window.addEventListener('load', paint);
    var nav = document.querySelector('nav');
    if (nav && window.MutationObserver) new MutationObserver(function () { paint(); }).observe(nav, { childList: true, subtree: true });
    paint();
  } catch (e) { /* ignore */ }
})();
