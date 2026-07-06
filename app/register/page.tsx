import Link from "next/link";

// ข้อมูลข่าวประชาสัมพันธ์ตัวอย่าง (โปรเจกต์จริงสามารถดึงจาก MongoDB ได้)
const newsList = [
  {
    id: 1,
    title: "เปิดรับสมัครนักเรียนใหม่ ปีการศึกษา 2569",
    date: "1 กรกฎาคม 2569",
  },
  {
    id: 2,
    title: "กำหนดการปฐมนิเทศนักเรียน นักศึกษาใหม่",
    date: "28 มิถุนายน 2569",
  },
  {
    id: 3,
    title: "ประกาศตารางสอบปลายภาคเรียนที่ 1",
    date: "20 มิถุนายน 2569",
  },
];

// เมนูลัดหน้าแรก (ตัวอย่างเลียนแบบเว็บสถานศึกษาทั่วไป)
const quickLinks = [
  { icon: "🎓", title: "นักเรียน / นักศึกษา", desc: "ระบบสำหรับนักเรียน" },
  { icon: "👩‍🏫", title: "ครู / อาจารย์", desc: "ระบบสำหรับบุคลากรครู" },
  { icon: "🏫", title: "หลักสูตร", desc: "ข้อมูลหลักสูตรที่เปิดสอน" },
  { icon: "📞", title: "ติดต่อเรา", desc: "ช่องทางติดต่อวิทยาลัย" },
];

export default function Home() {
  return (
    <div className="home-page">
      {/* ส่วน Hero Banner */}
      <section className="hero-banner">
        <h1>วิทยาลัยเทคโนโลยีตัวอย่าง</h1>
        <p>เรียนคู่ปฏิบัติ สร้างคนดี มีฝีมือ พร้อมสู่โลกการทำงาน</p>
        <div className="hero-buttons">
          <Link href="/register" className="btn-hero-primary">
            สมัครสมาชิกระบบ
          </Link>
          <Link href="/login" className="btn-hero-secondary">
            เข้าสู่ระบบ
          </Link>
        </div>
      </section>

      {/* เมนูลัด */}
      <section className="quick-links">
        {quickLinks.map((item) => (
          <div className="quick-link-card" key={item.title}>
            <div className="quick-link-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </section>

      {/* ข่าวประชาสัมพันธ์ */}
      <section className="news-section">
        <h2>ข่าวประชาสัมพันธ์</h2>
        <div className="news-list">
          {newsList.map((news) => (
            <div className="news-card" key={news.id}>
              <span className="news-date">{news.date}</span>
              <h3>{news.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* footer เล็กๆ ของหน้าแรก */}
      <section className="about-section">
        <h2>เกี่ยวกับระบบนี้</h2>
        <p>
          เว็บไซต์ตัวอย่างนี้พัฒนาโดยนักเรียนระดับ ปวช. เพื่อฝึกฝนการเขียน
          Full-stack Web Application ด้วย Next.js, MongoDB, NextAuth,
          bcryptjs และ jose โดยจำลองระบบสมาชิกของโรงเรียนที่แบ่งสิทธิ์การใช้งาน
          ออกเป็น 3 ระดับ คือ นักเรียน/นักศึกษา ครู/อาจารย์ และผู้อำนวยการ
        </p>
      </section>
    </div>
  );
}