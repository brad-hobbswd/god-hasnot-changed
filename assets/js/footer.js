(() => {
  "use strict";
  const addFooterNavigation = () => {
    const footer = document.querySelector(".site-footer");
    if (!footer || footer.querySelector(".site-footer-navigation")) return;
    const nav = document.createElement("nav");
    nav.className = "site-footer-navigation";
    nav.setAttribute("aria-label", "Book navigation");
    const links = [
      ["Home", "index.html"],
      ["The Book", "book.html"],
      ["Contents", "toc.html"],
      ["Introduction", "intro.html"],
      ["About the Author", "author.html"],
      ["Contact", "contact.html"],
      ["Copyright", "copyright.html"]
    ];
    const current = location.pathname.split("/").pop() || "index.html";
    links.forEach(([label, href]) => {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = label;
      if (current === href) a.setAttribute("aria-current", "page");
      nav.appendChild(a);
    });
    footer.appendChild(nav);
    const style = document.createElement("style");
    style.textContent = `
      .site-footer-navigation{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:9px 20px;margin:18px auto 2px;padding-top:14px;border-top:1px solid currentColor;max-width:900px}
      .site-footer-navigation a{color:inherit;text-decoration:underline;text-underline-offset:3px;opacity:.9}
      .site-footer-navigation a:hover,.site-footer-navigation a:focus-visible{opacity:1}
      .site-footer-navigation a[aria-current="page"]{font-weight:700;text-decoration:none}
      @media(max-width:600px){.site-footer-navigation{gap:10px 15px}}
    `;
    document.head.appendChild(style);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addFooterNavigation, {once:true});
  else addFooterNavigation();
})();