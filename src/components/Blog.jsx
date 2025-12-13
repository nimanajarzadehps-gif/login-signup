import { useState } from "react";
import { styled } from "@mui/material/styles";
import {
  Box,
  Typography,
  MenuItem,
  TextField,
  Select,
  Chip,
} from "@mui/material";
import { Global, keyframes } from "@emotion/react"; // Import keyframes
import Nav from "./Navbarr";
import img1 from "../img/img1.png";
import img2 from "../img/img2.png";
import img3 from "../img/img3.png";
import img4 from "../img/img4.png";
import img5 from "../img/img5.png";
import img6 from "../img/img6.png";
import save from "../icone/archive-tick.svg";
import Footer from "./Footer";
import { Link } from "react-router-dom";
const RootContainer = styled(Box)({
  display: "flex",
  alignItems: "center",
  flexDirection: "column",
  width: "100%",
});
const PageTitle = styled(Typography)({
  paddingTop: "112px",
  margin: "0px",
  fontFamily: "IranSansBold",
  fontSize: "2rem",
  paddingBottom: "3.5vh",
  color: "#303838",
});
const ControlsWrapper = styled(Box)({
    width: '100%',
    maxWidth: '450px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '0 16px',
    boxSizing: 'border-box',
});
const SearchInput = styled(TextField)({
  width: "100%",
  marginBottom: "18px",
  direction: "rtl",
  "& .MuiOutlinedInput-root": {
    fontFamily: "IranSansRegular",
    height: "40px",
    borderRadius: "8px",
    "& fieldset": {
      border: "2px solid #18D3C9",
    },
    "&:hover fieldset": {
      borderColor: "#15b3a9",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#18D3C9",
    },
  },
  "& input::placeholder": {
      fontFamily: "IranSansRegular",
  }
});
const SelectsContainer = styled(Box)({
  display: "flex",
  gap: '8px',
  width: "100%",
});
const StyledSelect = styled(Select)({
  height: "40px",
  marginBottom: "16px",
  fontFamily: "IranSansRegular",
  flex: 1,
  "& .MuiOutlinedInput-notchedOutline": {
    border: "2px solid #18D3C9",
    borderRadius: "8px",
  },
  '& .MuiSelect-select': {
      textAlign: 'right'
  }
});
const Menulist = styled(MenuItem)({
  fontFamily: "IranSansRegular",
  justifyContent: 'flex-end',
});
const BlogGrid = styled(Box)({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "24px",
  width: "100%",
  maxWidth: "1200px",
  padding: "16px",
  boxSizing: "border-box",
  marginBottom: "4vh",
});
const BlogCard = styled(Box)(({ theme }) => ({
  backgroundColor: "#fff",
  borderRadius: "16px",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
  display: "flex",
  flexDirection: "column",
  transition: "transform 200ms ease, box-shadow 200ms ease",
  textDecoration: 'none',
  color: 'inherit',
  boxSizing: 'border-box',
  flex: '1 1 100%',
  maxWidth: '100%',
  [theme.breakpoints.up('sm')]: {
    flex: '1 1 calc(50% - 12px)', 
    maxWidth: 'calc(50% - 12px)',
  },
  [theme.breakpoints.up('md')]: { 
    flex: '1 1 calc(33.333% - 16px)',
    maxWidth: 'calc(33.333% - 16px)',
  },
  "&:hover": {
    transform: "translateY(-15px)",
    boxShadow: "0 18px 30px rgba(0,0,0,0.2)",
  },
}));
const CardImageContainer = styled(Box)({
  width: "100%",
  padding: '16px 16px 0 16px',
  boxSizing: 'border-box',
  position: 'relative',
});
const popAnimation = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
`;
const SaveIconWrapper = styled(Box)({
  backgroundColor: "rgba(255, 255, 255, 0.9)",
  width: "30px",
  height: "30px",
  borderRadius: "8px",
  position: "absolute",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  top: "24px",
  left: "24px",
  cursor: 'pointer',
  transition: 'background-color 0.3s ease',
  zIndex: 2,
  "&.is-animating": {
    animation: `${popAnimation} 0.3s ease-in-out`,
  },
});
const SaveIcon = styled('img')({
    transition: 'filter 0.3s ease',
});
const CardImage = styled("img")({
  width: "100%",
  borderRadius: "12px",
  display: 'block',
});
const CardContent = styled(Box)({
    padding: '8px 16px 16px',
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
});
const CardTitle = styled(Typography)({
  fontFamily: "IranSansBold",
  fontSize: "1rem",
  color: "#303838",
  textAlign: "right",
});
const CardDescription = styled(Typography)({
  fontFamily: "IranSansRegular",
  fontSize: "0.8rem",
  color: "#555",
  textAlign: "right",
  marginTop: '4px',
});
const TagsContainer = styled(Box)({
  display: "flex",
  flexWrap: "wrap",
  gap: "6px",
  justifyContent: "flex-start",
  marginTop: "12px",
  direction: "rtl",
});
const TagChip = styled(Chip)({
  fontSize: "0.7rem",
  fontFamily: 'IranSansRegular',
  color: "#303838",
  borderColor: "#aaa",
  cursor: "pointer",
});
const CardFooter = styled(Box)({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: "auto",
  paddingTop: '16px',
  borderTop: '1px solid #f0f0f0',
});
const PostDate = styled(Typography)({
  fontFamily: "IranSansRegular",
  fontSize: "0.8rem",
  color: "#777",
});
const AuthorInfo = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: '8px',
});
const AuthorName = styled(Typography)({
  fontFamily: "IranSansBold",
  fontSize: "1rem",
  color: "#303838",
});
const AuthorAvatar = styled(Box)({
  backgroundColor: "#303838",
  width: "40px",
  height: "40px",
  borderRadius: "50%",
});
function Blog() {
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [category, setCategory] = useState("all");
  const [savedPosts, setSavedPosts] = useState(new Set());
  const [animatingId, setAnimatingId] = useState(null);
  const blogData = [
    { id: 1, title: "تیلویند CSS (Tailwind)", desc: "طراحی سریع و مدرن رابط کاربری فقط با کلاس‌های آماده.", img: img1, writer: "نازنین", date: "۱۴۰۳/۰۱/۰۱", category: "Front-End", tags: ["Tailwind", "CSS", "UI", "Responsive"], },
    { id: 2, title: "جاوااسکریپت (JavaScript)", desc: "یادگیری زبان وب برای ساخت صفحات پویا و تعامل‌پذیر.", img: img2, writer: "کیان", date: "۱۴۰۲/۰۸/۱۰", category: "Front-End", tags: ["JavaScript", "ES6", "Programming", "Logic"], },
    { id: 3, title: "پایتون (Python)", desc: "شروع برنامه‌نویسی با زبانی ساده و همه‌کاره، از وب تا هوش مصنوعی.", img: img3, writer: "پرنیان", date: "۱۴۰۲/۰۵/۱۵", category: "Back-End", tags: ["Python", "AI", "MachineLearning", "Data"], },
    { id: 4, title: "جنگو (Django)", desc: "ساخت وب‌اپلیکیشن‌های قدرتمند با محبوب‌ترین فریم‌ورک پایتون.", img: img4, writer: "پارسا", date: "۱۴۰۱/۱۱/۲۵", category: "Back-End", tags: ["Django", "Backend", "Python", "ORM"], },
    { id: 5, title: "ریکت (React)", desc: "توسعه رابط‌های کاربری مدرن و پویا با کتابخانه محبوب.", img: img5, writer: "نیلوفر", date: "۱۴۰۳/۰۲/۱۰", category: "Front-End", tags: ["React", "JSX", "Hooks", "Components"], },
    { id: 6, title: "گیت و گیت‌هاب (Git & GitHub)", desc: "مدیریت نسخه کد و همکاری تیمی حرفه‌ای با ابزارهای ضروری.", img: img6, writer: "آرمان", date: "۱۴۰۱/۰۹/۰۳", category: "Tool", tags: ["Git", "GitHub", "VersionControl", "Branch"], },
  ];
  const handleSaveToggle = (e, postId) => {
    e.preventDefault();
    e.stopPropagation();
    setAnimatingId(postId);
    setTimeout(() => setAnimatingId(null), 300);
    setSavedPosts(prevSavedPosts => {
      const newSavedPosts = new Set(prevSavedPosts);
      if (newSavedPosts.has(postId)) {
        newSavedPosts.delete(postId);
      } else {
        newSavedPosts.add(postId);
      }
      return newSavedPosts;
    });
  };
  const filteredBlogs = blogData
    .filter(
      (b) =>
        (category === "all" || b.category === category) &&
        (b.title.includes(search) ||
          b.desc.includes(search) ||
          b.tags.some((t) => t.toLowerCase().includes(search.toLowerCase())))
    )
    .sort((a, b) => {
        if (sortOrder === "newest") {
            return b.date.localeCompare(a.date);
        } else {
            return a.date.localeCompare(b.date);
        }
    });
  return (
    <Box>
      <Nav/>
      <RootContainer>
        <Global />
        <PageTitle>لیست بلاگ ها</PageTitle>
        <ControlsWrapper>
          <SearchInput
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="جستجو در عنوان، توضیحات و تگ‌ها..."
          />
          <SelectsContainer>
            <StyledSelect
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <Menulist value="all">همه دسته‌بندی‌ها</Menulist>
              <Menulist value="Front-End">Front-End</Menulist>
              <Menulist value="Back-End">Back-End</Menulist>
              <Menulist value="Tool">Tool</Menulist>
            </StyledSelect>
            <StyledSelect
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <Menulist value="newest">جدیدترین</Menulist>
              <Menulist value="oldest">قدیمی‌ترین</Menulist>
            </StyledSelect>
          </SelectsContainer>
        </ControlsWrapper>
        <BlogGrid>
          {filteredBlogs.map((c) => {
            const isSaved = savedPosts.has(c.id);
            return (
              <BlogCard key={c.id} component={Link} to={`/detail/${c.id}`}>
                <CardImageContainer>
                  <SaveIconWrapper
                    onClick={(e) => handleSaveToggle(e, c.id)}
                    className={animatingId === c.id ? "is-animating" : ""}
                    sx={{
                      backgroundColor: isSaved ? '#18D3C9' : 'rgba(255, 255, 255, 0.9)'
                    }}
                  >
                    <SaveIcon 
                      src={save} 
                      alt="save" 
                      width="20"
                      sx={{
                        filter: isSaved ? 'brightness(0) invert(1)' : 'none',
                      }}
                    />
                  </SaveIconWrapper>
                  <CardImage src={c.img} alt={c.title} />
                </CardImageContainer>
                <CardContent>
                  <CardTitle>{c.title}</CardTitle>
                  <CardDescription>{c.desc}</CardDescription>
                  <TagsContainer>
                    {c.tags.slice(0, 4).map((tag) => (
                      <TagChip
                        key={tag}
                        label={`#${tag}`}
                        size="small"
                        variant="outlined"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setSearch(tag);
                        }}
                      />
                    ))}
                  </TagsContainer>
                  <CardFooter>
                    <PostDate>{c.date}</PostDate>
                    <AuthorInfo>
                      <AuthorName>{c.writer}</AuthorName>
                      <AuthorAvatar />
                    </AuthorInfo>
                  </CardFooter>
                </CardContent>
              </BlogCard>
            );
          })}
        </BlogGrid>
        <Footer/>
      </RootContainer>
    </Box>
  );
}

export default Blog;