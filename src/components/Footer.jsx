import React from "react";
import "../style.css";

export default function Footer() {
  return (
    <footer className="footer" dir="rtl">
      <div className="footer-container">

        <div className="footer-brand">
          <div className="footer-logo">{"</>"}</div>
          <div>
            <h2 className="brand-title">کدمتن</h2>
            <p className="brand-sub">آکادمی آموزش برنامه‌نویسی</p>
          </div>
        </div>

        <div className="footer-links">
          <h3>بخش‌ها</h3>
          <ul>
            <li><a href="/">صفحه اصلی</a></li>
            <li><a href="/courses">دوره‌ها</a></li>
            <li><a href="/blog">وبلاگ</a></li>
            <li><a href="/contact">ارتباط با ما</a></li>
          </ul>
        </div>

        <div className="footer-links">
          <h3>مسیرهای یادگیری</h3>
          <ul>
            <li><a href="/python">پایتون</a></li>
            <li><a href="/react">ری‌اکت</a></li>
            <li><a href="/html-css">HTML & CSS</a></li>
            <li><a href="/roadmap">نقشه راه</a></li>
          </ul>
        </div>

        <div className="footer-newsletter">
          <h3>خبرنامه کدمتن</h3>
          <p>تخفیف‌ها و دوره‌های جدید را زودتر دریافت کنید.</p>
          <div className="newsletter-form">
            <input type="email" placeholder="ایمیل شما" />
            <button>عضویت</button>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} — کدمتن</p>
        <div className="policies">
          <a href="/privacy">حریم خصوصی</a>
          <a href="/terms">قوانین</a>
        </div>
      </div>
    </footer>
  );
}
