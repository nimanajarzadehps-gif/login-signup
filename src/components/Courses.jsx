import React, { useState, useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import styles from "../styles/Courses.module.css";
import Navbarr from "./Navbarr";
import Footer from "./Footer";
import Fuse from "fuse.js";
import { Link } from "react-router-dom";

const initialData = {
  javascript: [
    {
      title: "React Hooks پیشرفته",
      desc: "مدیریت وضعیت با useContext و useReducer",
      img: "photo21390889489.jpg",
      price: "420,000 تومان",
    },
  ],
  react: [
    {
      title: "React Hooks پیشرفته",
      desc: "مدیریت وضعیت با useContext و useReducer",
      img: "photo21390889489.jpg",
      price: "420,000 تومان",
    },
  ],
};

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAdmin] = useState(true); // 👈 وضعیت ادمین

  const [courses, setCourses] = useState(initialData);


  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newImg, setNewImg] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCategory, setNewCategory] = useState("javascript");

 
  const allCourses = useMemo(
    () => [
      ...courses.javascript.map((c) => ({ ...c, category: "جاوااسکریپت" })),
      ...courses.react.map((c) => ({ ...c, category: "ری‌اکت" })),
    ],
    [courses]
  );

  // Fuse.js
  const fuse = useMemo(() => {
    return new Fuse(allCourses, {
      keys: ["title", "desc", "category"],
      includeScore: true,
    });
  }, [allCourses]);

  const filteredCourses = searchTerm
    ? fuse.search(searchTerm).map((r) => r.item)
    : [];

  
  const addCourse = () => {
    if (!newTitle.trim() || !newDesc.trim()) return;

    const newCourse = {
      title: newTitle,
      desc: newDesc,
      img: newImg || "default.jpg",
      price: newPrice || "0 تومان",
    };

    setCourses((prev) => ({
      ...prev,
      [newCategory]: [...prev[newCategory], newCourse],
    }));

    setNewTitle("");
    setNewDesc("");
    setNewImg("");
    setNewPrice("");
  };

  const renderSlider = (title, data) => (
    <section>
      <h2 className={styles.sectionTitlessn}>{title}</h2>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={15}
        slidesPerView={3}
        pagination={{ clickable: true }}
        loop={true}
        grabCursor={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: true,
        }}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className={styles.courseSwipersn}
      >
        {data.map((course, index) => (
          <SwiperSlide key={index}>
            <div className={styles.courseCardsn}>
              <img src={course.img} alt={course.title} />
              <div className={styles.courseInfosn}>
                <h3 style={{ color: "#04ABA2" }}>{course.title}</h3>
                <p>{course.desc}</p>
                <div className={styles.teacherNamen}>
                  مدرس: استاد نیما نجارزاده
                </div>
                <div style={{ color: "#9B9FE4" }} className={styles.pricesn}>
                  {course.price}
                </div>
                <button
                  className={styles.detailsBtnsn}
                  style={{ backgroundColor: "#04ABA2" }}
                >
                  <Link to="/dore">مشاهده آموزش</Link>
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );

  return (
    <div className={styles.coursesWrappersn}>
      <Navbarr />

      {/* جستجو */}
      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="جست‌وجوی دوره..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      {/* پنل ادمین */}
      {isAdmin && (
        <div className={styles.adminPanel}>
          <h3>اضافه کردن دوره جدید (ادمین)</h3>

          <input
            type="text"
            placeholder="عنوان دوره"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />

          <input
            type="text"
            placeholder="توضیحات"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
          />

          <input
            type="text"
            placeholder="آدرس عکس"
            value={newImg}
            onChange={(e) => setNewImg(e.target.value)}
          />

          <input
            type="text"
            placeholder="قیمت"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
          />

          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          >
            <option value="javascript">جاوااسکریپت</option>
            <option value="react">ری‌اکت</option>
          </select>

          <button onClick={addCourse}>افزودن دوره</button>
        </div>
      )}

   
      {searchTerm ? (
        filteredCourses.length > 0 ? (
          renderSlider("نتایج جست‌وجو", filteredCourses)
        ) : (
          <p className={styles.noResults}>هیچ دوره‌ای یافت نشد 😕</p>
        )
      ) : (
        <>
          {renderSlider("دوره های جاوااسکریپت", courses.javascript)}
          {renderSlider("دوره های ری‌اکت", courses.react)}
        </>
      )}

      <Footer />
    </div>
  );
};
export default Courses;