import { useState } from "react";
import "./App.css";

const images = [
  "/images/product-1.jpg",
  "/images/product-2.jpg",
  "/images/product-3.jpg",
  "/images/product-4.jpg",
  "/images/product-5.jpg",
];

const WHATSAPP_NUMBER = "201007141205";
const PRICE = 450;

function App() {
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showOrder, setShowOrder] = useState(false);
  const [order, setOrder] = useState({
    name: "",
    phone: "",
    governorate: "",
    address: "",
  });

  const total = PRICE * quantity;

  const submitOrder = (e) => {
    e.preventDefault();

    const details = `
🛍️ طلب جديد من PODDEAL

📦 المنتج: Samsung Air F9 Pro+
🔢 الكمية: ${quantity}
💰 السعر شامل التوصيل: ${total} جنيه

👤 الاسم: ${order.name}
📱 الهاتف: ${order.phone}
📍 المحافظة: ${order.governorate}
🏠 العنوان: ${order.address}

💳 طريقة الدفع: عند الاستلام
`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(details)}`;

    window.open(url, "_blank");
  };

  return (
    <div className="website">

      <header className="navbar">
        <a href="#home" className="logo">
          POD<span>DEAL</span>
          <small>YOUR SMART DEAL</small>
        </a>

        <nav>
          <a href="#home">الرئيسية</a>
          <a href="#product">المنتج</a>
          <a href="#features">المميزات</a>
          <a href="#contact">تواصل معنا</a>
        </nav>

        <button className="nav-order" onClick={() => setShowOrder(true)}>
          اطلب الآن ↗
        </button>
      </header>

      <main id="home">

        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="green-dot"></span>
              PODDEAL · SMART CHOICE
            </div>

            <h1>
              اختيارات ذكية.
              <br />
              <span>صفقات تستحقها.</span>
            </h1>

            <p className="hero-description">
              اكتشف Samsung Air F9 Pro+،
              سماعة لاسلكية بتصميم أنيق وشاشة رقمية،
              لترافقك في يومك أينما ذهبت.
            </p>

            <div className="hero-actions">
              <button className="primary-btn" onClick={() => setShowOrder(true)}>
                اطلب الآن بـ 450 جنيه ←
              </button>

              <a href="#product" className="secondary-btn">
                اكتشف المنتج ↓
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>450</strong>
                <span>جنيه شامل التوصيل</span>
              </div>
              <div>
                <strong>COD</strong>
                <span>الدفع عند الاستلام</span>
              </div>
              <div>
                <strong>01</strong>
                <span>منتج مميز</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>

            <div className="image-frame">
              <span className="image-label">PODDEAL EXCLUSIVE</span>
              <img src={images[0]} alt="Samsung Air F9 Pro+" />
            </div>

            <div className="floating-card">
              <span>●</span> SPECIAL PRICE · 450 EGP
            </div>

            <div className="visual-number">F9+</div>
          </div>
        </section>

        <div className="marquee">
          <div>
            SMART DEALS ✳ WIRELESS FREEDOM ✳ PAY ON DELIVERY ✳
            SMART DEALS ✳ WIRELESS FREEDOM ✳ PAY ON DELIVERY ✳
          </div>
        </div>

        <section className="product-section section" id="product">
          <div className="section-heading">
            <span className="section-tag">OUR PRODUCT</span>
            <h2>اكتشف <span>التفاصيل.</span></h2>
            <p>كل التفاصيل التي تحتاج معرفتها قبل الشراء.</p>
          </div>

          <div className="product-layout">

            <div className="gallery">
              <div className="main-image">
                <span className="gallery-badge">AIR F9 PRO+</span>

                <button
                  className="gallery-arrow right"
                  onClick={() =>
                    setActiveImage((activeImage + 1) % images.length)
                  }
                >›</button>

                <img
                  src={images[activeImage]}
                  alt="سماعة Air F9"
                />

                <button
                  className="gallery-arrow left"
                  onClick={() =>
                    setActiveImage((activeImage + images.length - 1) % images.length)
                  }
                >‹</button>
              </div>

              <div className="thumbnails">
                {images.map((img, index) => (
                  <button
                    key={img}
                    className={activeImage === index ? "thumb active" : "thumb"}
                    onClick={() => setActiveImage(index)}
                  >
                    <img src={img} alt={`صورة السماعة ${index + 1}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="product-info">
              <span className="section-tag">FEATURED PRODUCT</span>

              <h2>Samsung Air F9 Pro+</h2>
              <p className="product-subtitle">Wireless Bluetooth Earbuds</p>

              <div className="rating">
                <span>★★★★★</span>
                <small>تصميم أنيق للاستخدام اليومي</small>
              </div>

              <p className="product-description">
                سماعة بلوتوث لاسلكية باللون الأسود،
                مزودة بعلبة شحن وشاشة رقمية لعرض البطارية،
                مناسبة للموسيقى والمكالمات والاستخدام اليومي.
              </p>

              <div className="product-price">
                <span>السعر النهائي</span>
                <strong>450 EGP</strong>
              </div>

              <div className="quantity-control">
                <span>الكمية</span>

                <div>
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                  <strong>{quantity}</strong>
                  <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
              </div>

              <button
                className="primary-btn full-btn"
                onClick={() => setShowOrder(true)}
              >
                اطلب الآن · {total} جنيه ←
              </button>

              <div className="delivery-note">
                <span>✓</span> التوصيل مشمول في السعر
                <br />
                <span>✓</span> الدفع عند الاستلام
              </div>
            </div>
          </div>
        </section>

        <section className="features-section section" id="features">
          <div className="section-heading">
            <span className="section-tag">PRODUCT FEATURES</span>
            <h2>مميزات <span>السماعة.</span></h2>
            <p>تجربة عملية تناسب استخدامك اليومي.</p>
          </div>

          <div className="features-grid">
            {[
              ["🎧", "تصميم لاسلكي", "حرية الحركة أثناء الاستخدام."],
              ["🔋", "شاشة رقمية", "عرض مستوى البطارية على العلبة."],
              ["📶", "اتصال Bluetooth", "اتصال بالأجهزة المتوافقة."],
              ["🎵", "استماع يومي", "للموسيقى والفيديوهات."],
              ["📞", "المكالمات", "إجراء واستقبال المكالمات."],
              ["🖤", "لون أسود", "تصميم أنيق وسهل الحمل."],
            ].map((item, index) => (
              <article className="feature-card" key={item[1]}>
                <div className="feature-icon">{item[0]}</div>
                <span className="feature-number">0{index + 1}</span>
                <h3>{item[1]}</h3>
                <p>{item[2]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="banner">
          <div>
            <span className="section-tag">PODDEAL SPECIAL OFFER</span>
            <h2>سماعتك الجديدة<br /><span>بـ 450 جنيه فقط.</span></h2>
            <p>السعر شامل التوصيل إلى القاهرة والجيزة.</p>
            <button className="primary-btn" onClick={() => setShowOrder(true)}>
              اطلب الآن ←
            </button>
          </div>

          <div className="banner-symbol">P<span>D</span></div>
        </section>

        <section className="specs-section section">
          <div className="section-heading">
            <span className="section-tag">SPECIFICATIONS</span>
            <h2>المواصفات <span>التقنية.</span></h2>
          </div>

          <div className="specs-table">
            {[
              ["المنتج", "Samsung Air F9 Pro+"],
              ["النوع", "سماعة Bluetooth لاسلكية"],
              ["اللون", "أسود"],
              ["بلد الصنع", "الصين"],
              ["الوزن", "حوالي 120 جم"],
              ["الأبعاد", "8 × 5 × 3 سم تقريباً"],
              ["الكمية", "وحدة واحدة"],
              ["السعر", "450 جنيه شامل التوصيل"],
              ["التوصيل", "القاهرة والجيزة"],
              ["الدفع", "عند الاستلام"],
            ].map(([label, value]) => (
              <div className="spec-row" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="faq-section section">
          <div className="section-heading">
            <span className="section-tag">FAQ</span>
            <h2>أسئلة <span>شائعة.</span></h2>
          </div>

          <div className="faq-list">
            <details>
              <summary>كم سعر السماعة؟</summary>
              <p>450 جنيه مصري شامل التوصيل إلى القاهرة والجيزة.</p>
            </details>

            <details>
              <summary>كيف يمكنني الدفع؟</summary>
              <p>الدفع نقداً عند استلام الطلب.</p>
            </details>

            <details>
              <summary>ما المحافظات المتاحة؟</summary>
              <p>القاهرة والجيزة حالياً.</p>
            </details>

            <details>
              <summary>كيف أطلب السماعة؟</summary>
              <p>اضغط على اطلب الآن واملأ بياناتك، وسيتم تجهيز رسالة الطلب على واتساب.</p>
            </details>
          </div>
        </section>

        <footer id="contact">
          <div className="footer-main">
            <a href="#home" className="logo">
              POD<span>DEAL</span>
              <small>YOUR SMART DEAL</small>
            </a>

            <p>اختيارات ذكية وصفقات تستحقها.</p>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="back-top"
            >
              تواصل معنا عبر واتساب ↗
            </a>
          </div>

          <div className="footer-bottom">
            <span>© 2026 PODDEAL</span>
            <span>YOUR SMART DEAL</span>
          </div>
        </footer>

      </main>

      {showOrder && (
        <div className="modal-overlay" onClick={() => setShowOrder(false)}>
          <div className="order-modal" onClick={(e) => e.stopPropagation()}>

            <button className="close-modal" onClick={() => setShowOrder(false)}>
              ×
            </button>

            <span className="section-tag">COMPLETE YOUR ORDER</span>
            <h2>اطلب <span>الآن.</span></h2>
            <p>أدخل بياناتك لإتمام الطلب.</p>

            <div className="order-summary">
              <img src={images[0]} alt="السماعة" />

              <div>
                <strong>Samsung Air F9 Pro+</strong>
                <span>الكمية: {quantity}</span>
                <b>{total} جنيه شامل التوصيل</b>
              </div>
            </div>

            <form onSubmit={submitOrder}>
              <label>الاسم بالكامل</label>
              <input
                required
                placeholder="اكتب اسمك"
                value={order.name}
                onChange={(e) =>
                  setOrder({ ...order, name: e.target.value })
                }
              />

              <label>رقم الهاتف</label>
              <input
                required
                type="tel"
                pattern="[0-9+ ]{8,20}"
                placeholder="01xxxxxxxxx"
                value={order.phone}
                onChange={(e) =>
                  setOrder({ ...order, phone: e.target.value })
                }
              />

              <label>المحافظة</label>
              <select
                required
                value={order.governorate}
                onChange={(e) =>
                  setOrder({ ...order, governorate: e.target.value })
                }
              >
                <option value="">اختر المحافظة</option>
                <option value="القاهرة">القاهرة</option>
                <option value="الجيزة">الجيزة</option>
              </select>

              <label>العنوان بالتفصيل</label>
              <textarea
                required
                placeholder="المنطقة والشارع ورقم العقار..."
                value={order.address}
                onChange={(e) =>
                  setOrder({ ...order, address: e.target.value })
                }
              />

              <div className="payment-method">
                <span>💵</span>
                <div>
                  <strong>الدفع عند الاستلام</strong>
                  <small>ادفع قيمة الطلب عند وصوله إليك.</small>
                </div>
              </div>

              <div className="final-total">
                <span>الإجمالي شامل التوصيل</span>
                <strong>{total} جنيه</strong>
              </div>

              <button type="submit" className="primary-btn full-btn">
                تأكيد الطلب عبر واتساب ←
              </button>
            </form>

            <p className="secure-note">
              سيتم فتح واتساب لإرسال تفاصيل طلبك إلى المتجر.
            </p>

          </div>
        </div>
      )}

    </div>
  );
}

export default App;