import { styled } from "@mui/material/styles";
import { Box, Typography, Button } from "@mui/material";
import Navbarr from "./Navbarr";
import img5 from "../img/img5.png";
import prof from "../img/prof.jpg";

const RootContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
});

const BlogCard = styled(Box)({
  width: "60%",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
  marginTop: "8vh",
  borderRadius: "32px",
  display: "flex",
  justifyContent: "center",
  marginBottom: "16px",
  "@media (max-width:1100px)": {
    width: "70%",
    borderRadius: "24px",
  },
  "@media (max-width:600px)": {
    width: "90%",
    borderRadius: "16px",
  },
});

const CardContent = styled(Box)({
  display: "flex",
  flexDirection: "column",
  margin: "32px",
  width: "100%",
  alignItems: "end",
});

const PostImage = styled("img")({
  borderRadius: "32px",
  width: "100%",
  "@media (max-width:1100px)": {
    borderRadius: "24px",
  },
  "@media (max-width:600px)": {
    borderRadius: "16px",
  },
});

const FooterContainer = styled(Box)({
  flexDirection: "row",
  display: "flex",
  alignItems: "center",
  marginBottom: "15px",
  width: "100%",
  marginTop: "16px",
});

const FooterDetails = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  width: "100%",
});

const DateText = styled(Typography)({
  marginRight: "8px",
  fontFamily: "IranSansRegular",
  fontSize: "2rem",
});

const AuthorName = styled(Typography)({
  marginRight: "16px",
  fontFamily: "IranSansRegular",
  fontSize: "2rem",
});

const AuthorAvatarContainer = styled(Box)({
  borderRadius: "100px",
  width: "80px",
  height: "80px",
  display: "flex",
  flexDirection: "row",
});

const AuthorAvatar = styled("img")({
  width: "80px",
  borderRadius: "100px",
});

const MainTitle = styled(Typography)({
  margin: "0px",
  fontSize: "2.5rem",
  fontFamily: "IranSansBold",
  color: "#303838",
  textAlign: "right",
  marginTop: "16px",
});

const SectionContainer = styled(Box)({
  display: "flex",
  flexDirection: "column",
  alignItems: "end",
});

const SectionTitle = styled(Typography)({
  margin: "0px",
  fontSize: "1rem",
  fontFamily: "IranSansBold",
  color: "#303838",
  textAlign: "right",
  marginTop: "16px",
});

const SectionText = styled(Typography)({
  margin: "0px",
  fontSize: "1rem",
  fontFamily: "IranSansRegular",
  color: "#303838",
  marginTop: "8px",
  textAlign: "right",
});

const PrintButton = styled(Button)({
  backgroundColor: "#18D3C9",
  border: "0px",
  marginBottom: "8px",
  marginTop: "16px",
  width: "120px",
  height: "44px",
  color: "#fff",
  fontFamily: "IranSansRegular",
  fontSize: "32px",
  borderRadius: "8px",
  "&:hover": {
    backgroundColor: "#15b3a9", 
  },
});


function Bloge_react() {
  const blog = [
    {
      id: 5,
      title: "ریکت (React)",
      desc: "توسعه رابط‌های کاربری مدرن و پویا با کتابخانه محبوب جاوااسکریپت.",
      img: img5,
      writer: "نیلوفر",
      date: "۱۴۰۳/۰۲/۱۰",
    },
  ];

  const text = [
    { title: " درک مفاهیم پایه وب (HTML و CSS)", text: "قبل از شروع React باید ساختار و ظاهر صفحات وب را بشناسید. HTML مسئول ساختار محتوا و CSS مسئول زیباسازی آن است. بدون تسلط بر این دو، درک JSX یا کامپوننت‌ها دشوار خواهد بود." },
    { title: " تسلط بر جاوااسکریپت (ویژه ES6+)", text: "React یک کتابخانه‌ی جاوااسکریپت است، پس باید جاوااسکریپت را خوب بلد باشید. مفاهیمی مثل متغیرهای let و const، توابع پیکانی، destructuring و ماژول‌ها بسیار مهم‌اند." },
    { title: " آشنایی با DOM و نحوه‌ی کار آن", text: "DOM ساختار درختی صفحات وب است. React برای افزایش سرعت از Virtual DOM استفاده می‌کند، بنابراین اگر بدانید DOM چطور کار می‌کند، بهتر درک می‌کنید که چرا React سریع‌تر است." },
    { title: " درک مفهوم SPA (تک‌صفحه‌ای بودن)", text: "React اغلب برای ساخت اپلیکیشن‌های تک‌صفحه‌ای استفاده می‌شود. یاد بگیرید SPA چیست و چرا به‌جای بارگذاری مجدد کل صفحه، فقط بخش‌های لازم تغییر می‌کنند." },
    { title: " مفاهیم برنامه‌نویسی تابعی (Functional Programming)", text: "React بر پایه‌ی توابع ساخته شده است. درک مفاهیمی مانند pure function، immutability و callbackها باعث می‌شود کد شما تمیزتر و قابل پیش‌بینی‌تر باشد." },
    { title: " ماژولار بودن و ساختار پروژه‌ها", text: "قبل از کار با React باید یاد بگیرید چطور کدها را به فایل‌ها و ماژول‌های جدا تقسیم کنید. این کار در پروژه‌های بزرگ ضروری است." },
    { title: " درک مفاهیم API و درخواست‌های HTTP", text: "در اکثر پروژه‌های React باید به سرور متصل شوید و داده دریافت یا ارسال کنید. آشنایی با fetch یا axios و ساختار JSON قبل از شروع React ضروری است." },
    { title: " کار با ابزارهای توسعه‌دهنده (DevTools و Console)", text: "برای رفع باگ‌ها باید بلد باشید از ابزارهای مرورگر مثل Console و Network استفاده کنید. این مهارت در زمان کار با React بسیار حیاتی است." },
    { title: " درک Git و مدیریت نسخه‌ها", text: "تقریباً تمام پروژه‌های React با Git مدیریت می‌شوند. دانستن commit، branch و merge به شما کمک می‌کند با تیم‌ها به‌صورت حرفه‌ای کار کنید." },
    { title: " آشنایی مقدماتی با NPM و Node.js", text: "برای نصب کتابخانه‌ها و اجرای پروژه‌های React باید NPM و Node.js را بشناسید. یاد بگیرید چطور بسته‌ها را نصب و اسکریپت‌ها را اجرا کنید." }
  ];

  return (
    <RootContainer>
      {blog.map((c) => (
        <BlogCard key={c.id}>
          <CardContent>
            <PostImage src={c.img} />
            <FooterContainer>
              <FooterDetails>
                <DateText>{c.date}</DateText>
                <AuthorName>{c.writer}</AuthorName>
              </FooterDetails>
              <AuthorAvatarContainer>
                <AuthorAvatar src={prof} />
              </AuthorAvatarContainer>
            </FooterContainer>
            <MainTitle>{c.title}</MainTitle>

            {text.map((t, index) => (
              <SectionContainer key={index}>
                <SectionTitle>{t.title}</SectionTitle>
                <SectionText>{t.text}</SectionText>
              </SectionContainer>
            ))}

            <PrintButton>پرینت</PrintButton>
          </CardContent>
        </BlogCard>
      ))}
    </RootContainer>
  );
}

export default Bloge_react;