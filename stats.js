/* Visitor count for the ICBD website and its apps, with GoatCounter (www.goatcounter.com).
   It uses no cookies and keeps no IP addresses. To turn it on, put the code of the ICBD
   account between the quotes, for example 'icbd' if the account is icbd.goatcounter.com.
   While the quotes are empty, nothing is loaded and nothing is counted. */
{
  const CODE = '';
  if (CODE) {
    const host = location.hostname.replace(/^www\./, ''), here = p => host + p;
    window.goatcounter = { path: here };
    document.querySelectorAll('footer.foot div:last-child').forEach(d => d.insertAdjacentHTML('beforeend', '<p>We count visits without cookies and without storing personal data, with <a href="https://www.goatcounter.com/help/privacy">GoatCounter</a>.</p>'));
    const s = document.createElement('script');
    s.async = true; s.dataset.goatcounter = `https://${CODE}.goatcounter.com/count`; s.src = 'https://gc.zgo.at/count.js';
    document.head.append(s);
    // which tools, documents and links people open from the website
    addEventListener('click', e => {
      const a = e.target.closest('a[href]'); if (!a || !window.goatcounter.count) return;
      const out = a.hostname && a.hostname !== location.hostname, file = /\.(pdf|pptx)$/i.test(a.pathname), app = /^\/apps\//.test(a.pathname) && !/^\/apps\//.test(location.pathname);
      if (out && /^https?:/.test(a.protocol) || file || app) window.goatcounter.count({ path: 'open ' + a.hostname.replace(/^www\./, '') + a.pathname, title: a.textContent.trim().slice(0, 80), event: true });
    });
  }
}
