import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  Grid,
  Rating,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  Button,
  Divider,
} from '@mui/material';
import { styled, createTheme, ThemeProvider } from '@mui/material/styles';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import StarIcon from '@mui/icons-material/Star';
import { CssBaseline } from '@mui/material';
import img1 from "../img/Untitled-1.jpg";
import Nav from "./Navbarr"


const courseData = {
  id: 1,
  title: 'دوره جامع و پروژه محور React.js',
  author: 'محمد امین سعیدی راد',
  lastUpdate: 'شهریور ۱۴۰۳',
  price: '۴۹۹,۰۰۰ تومان',
  rating: 4.8,
  thumbnail: img1,
  syllabus: [
    {
      id: 's1',
      title: 'فصل اول: مقدمات و راه‌اندازی',
      content: [
        { type: 'paragraph', value: 'در این فصل با مفاهیم پایه‌ای React آشنا می‌شویم. ابتدا به بررسی JSX، کامپوننت‌ها و Props می‌پردازیم و سپس یاد می‌گیریم چگونه یک پروژه جدید React را با استفاده از Vite راه‌اندازی کنیم.' },
        { type: 'image', value: 'https://www.patterns.dev/img/react-logo.svg', alt: 'React Logo' },
        { type: 'paragraph', value: 'Vite یک ابزار ساخت مدرن است که تجربه توسعه بسیار سریعی را برای وب فراهم می‌کند. برای شروع کد زیر را در ترمینال خود اجرا کنید:' },
        { type: 'code', value: 'npm create vite@latest my-react-app -- --template react' },
      ],
    },
    {
      id: 's2',
      title: 'فصل دوم: کار با State و Lifecycle',
      content: [
        { type: 'paragraph', value: 'State به ما اجازه می‌دهد تا داده‌هایی را که در طول زمان تغییر می‌کنند، در کامپوننت‌های خود مدیریت کنیم. هوک `useState` ابزار اصلی برای این کار است.' },
        { type: 'code', value: 
`import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}` 
        },
      ],
    },
    {
      id: 's3',
      title: 'فصل سوم: استایل‌دهی در React با MUI',
      content: [
        { type: 'paragraph', value: 'روش‌های مختلفی برای استایل‌دهی در React وجود دارد. ما بر روی کتابخانه MUI تمرکز می‌کنیم که مجموعه‌ای غنی از کامپوننت‌های از پیش طراحی شده را ارائه می‌دهد.' },
        { type: 'image', value: 'https://mui.com/static/logo.svg', alt: 'MUI Logo' },
      ],
    },
  ],
  faq: [
    {
      id: 'f1',
      question: 'این دوره برای چه کسانی مناسب است؟',
      answer: 'این دوره برای تمام علاقه‌مندان به برنامه‌نویسی وب که با مفاهیم پایه HTML, CSS و JavaScript آشنایی دارند و می‌خواهند به صورت حرفه‌ای وارد دنیای React شوند، مناسب است. همچنین توسعه‌دهندگانی که با فریم‌ورک‌های دیگر کار کرده‌اند و قصد مهاجرت به React را دارند نیز می‌توانند از این دوره بهره ببرند.',
    },
    {
      id: 'f2',
      question: 'آیا پس از خرید دوره، دسترسی دائمی خواهد بود؟',
      answer: 'بله، با یک بار خرید دوره، شما برای همیشه به تمامی ویدیوها، فایل‌های دوره و آپدیت‌های آینده آن دسترسی خواهید داشت.',
    },
    {
      id: 'f3',
      question: 'آیا این دوره پشتیبانی و رفع اشکال دارد؟',
      answer: 'بله، دانشجویان دوره می‌توانند سوالات و مشکلات خود را در بخش نظرات هر درس یا در گروه تلگرامی مخصوص دوره مطرح کنند تا توسط مدرس و سایر دانشجویان پاسخ داده شود.',
    },
    {
      id: 'f4',
      question: 'آیا در پایان دوره گواهی‌نامه ارائه می‌شود؟',
      answer: 'بله، پس از مشاهده تمام ویدیوهای دوره و اتمام پروژه نهایی، گواهی‌نامه تکمیل دوره به صورت الکترونیکی برای شما صادر خواهد شد.',
    },
  ],
  reviews: [
    { id: 'r1', author: 'علی رضایی', rating: 5, comment: 'دوره فوق‌العاده بود! توضیحات بسیار واضح و پروژه‌ها کاربردی بودند. ممنون از استاد.' },
    { id: 'r2', author: 'سارا محمدی', rating: 4, comment: 'محتوای خوبی داشت ولی کاش بخش Redux عمیق‌تر بررسی می‌شد.' },
    { id: 'r3', author: 'کاربر مهمان', rating: 5, comment: 'بهترین دوره‌ای که تا الان دیدم. کاملا پیشنهاد میشه.' },
  ],
};

const primaryColor = '#18D3C9';

const CourseInfoPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: '16px',
  marginBottom: theme.spacing(4),
  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.08)',
  border: '1px solid #e0e0e0',
}));

const ThumbnailImage = styled('img')({
  width: '100%',
  height: 'auto',
  borderRadius: '12px',
  objectFit: 'cover',
});

const SyllabusWrapper = styled(Box)(({ theme }) => ({
  marginTop: theme.spacing(4),
  '& .MuiAccordion-root': {
    borderRadius: '12px !important',
    boxShadow: 'none',
    border: `1px solid ${theme.palette.divider}`,
    marginBottom: theme.spacing(2),
    '&:before': {
      display: 'none',
    },
  },
  '& .MuiAccordionSummary-root': {
    backgroundColor: '#fafafa',
    borderRadius: '12px',
    minHeight: '60px',
    transition: 'background-color 0.3s ease',

    '&:hover': {
      backgroundColor: '#f0f0f0', 
      color: theme.palette.text.primary,
    },
  },
  '& .MuiAccordionDetails-root': {
    padding: theme.spacing(3),
    backgroundColor: '#fff',
  }
}));

const CodeBlock = styled(Box)(({ theme }) => ({
  backgroundColor: '#2d2d2d',
  color: '#f8f8f2',
  padding: theme.spacing(2),
  borderRadius: '8px',
  overflowX: 'auto',
  direction: 'ltr',
  textAlign: 'left',
  fontFamily: 'monospace',
  margin: `${theme.spacing(2)} 0`,
  '& pre': {
    margin: 0,
    whiteSpace: 'pre-wrap',
    wordWrap: 'break-word',
  },
}));

const CommentsSection = styled(Paper)(({ theme }) => ({
  marginTop: theme.spacing(4),
  padding: theme.spacing(3),
  borderRadius: '16px',
  backgroundColor: '#fff',
  boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.08)',
  border: '1px solid #e0e0e0',
}));

const CommentCard = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  border: `1px solid ${theme.palette.divider}`,
  borderRadius: '12px',
  marginBottom: theme.spacing(2),
  backgroundColor: '#f9f9f9'
}));
const CourseViewPageContent = () => {
    const [newComment, setNewComment] = useState('');
    const [newRating, setNewRating] = useState(0);

    const renderContent = (contentItem) => {
        switch (contentItem.type) {
            case 'paragraph':
                return <Typography variant="body1" sx={{ lineHeight: 2, my: 1.5, fontFamily: 'IranSansRegular' }}>{contentItem.value}</Typography>;
            case 'image':
                return <Box component="img" src={contentItem.value} alt={contentItem.alt} sx={{ maxWidth: '100%', borderRadius: '8px', my: 2, display: 'block', margin: '16px auto' }} />;
            case 'code':
                return <CodeBlock><pre><code>{contentItem.value}</code></pre></CodeBlock>;
            default:
                return null;
        }
    };

  return (
    <Box>
      <Nav/>
      <Box sx={{
        direction:"rtl",
        margin:"100px 10%",
        "@media (max-width:600px)": {
          margin:"100px 5%",
        },
      }}>
        <CourseInfoPaper>
          <Grid sx={{
            display:"flex",
            flexDirection:"row",
            alignItems:"center",
            "@media (max-width:1200px)": {
              flexDirection:"column",
              alignItems:"start",
            },
            "@media (max-width:900px)": {
              flexDirection:"column",
              alignItems:"center",
            },
          }}>
              <ThumbnailImage src={courseData.thumbnail} alt={courseData.title} sx={{
                marginLeft:"32px",
                width:"75%",
                "@media (max-width:1200px)": {
                  width:"100%",
                  marginLeft:"0",
                  marginBottom:"16px"
                },
              }}/>
            <Grid item xs={12} md={8}>
              <Typography variant="h4" component="h1" sx={{ fontFamily: 'IranSansBold' }} gutterBottom>
                {courseData.title}
              </Typography>
              <Typography variant="subtitle1" color="text.secondary" sx={{ fontFamily: 'IranSansRegular' }} gutterBottom>
                نویسنده: {courseData.author}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontFamily: 'IranSansRegular' }}>
                آخرین بروزرسانی: {courseData.lastUpdate}
              </Typography>
              <Typography variant="h5" sx={{ fontFamily: 'IranSansBold', color: primaryColor }}>
                {courseData.price}
              </Typography>
            </Grid>
          </Grid>
        </CourseInfoPaper>
        <SyllabusWrapper>
          <Typography variant="h5" sx={{ fontFamily: 'IranSansBold', mb: 3 }} gutterBottom>
              سرفصل‌های دوره
          </Typography>
          {courseData.syllabus.map((item, index) => (
              <Accordion key={item.id} defaultExpanded={index === 0}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography sx={{ fontFamily: 'IranSansBold' }}>{item.title}</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                      {item.content.map((contentItem, idx) => (
                          <React.Fragment key={idx}>
                            {renderContent(contentItem)}
                          </React.Fragment>
                      ))}
                  </AccordionDetails>
              </Accordion>
          ))}
        </SyllabusWrapper>
        <SyllabusWrapper>
          <Typography variant="h5" sx={{ fontFamily: 'IranSansBold', mb: 3 }} gutterBottom>
              سوالات متداول
          </Typography>
          {courseData.faq.map((item) => (
              <Accordion key={item.id}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography sx={{ fontFamily: 'IranSansBold' }}>{item.question}</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                      <Typography variant="body1" sx={{ lineHeight: 2, fontFamily: 'IranSansRegular' }}>
                          {item.answer}
                      </Typography>
                  </AccordionDetails>
              </Accordion>
          ))}
        </SyllabusWrapper>
        {/* بخش نظرات */}
        <CommentsSection>
              <Typography variant="h5" sx={{ fontFamily: 'IranSansBold' }} gutterBottom>
                  نظرات دانشجویان
              </Typography>
              <Box my={3} p={2} border="1px solid #e0e0e0" borderRadius="12px">
                  <Typography variant="h6" sx={{ fontFamily: 'IranSansBold' }} gutterBottom>نظر خود را ثبت کنید</Typography>
                  <Box display="flex" alignItems="center" mb={2}>
                      <Typography sx={{ fontFamily: 'IranSansRegular' }}>امتیاز شما:</Typography>
                      <Rating
                          name="new-rating"
                          value={newRating}
                          onChange={(event, newValue) => { setNewRating(newValue); }}
                          emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
                          sx={{ mr: 1, color: primaryColor }}
                      />
                  </Box>
                  <TextField
                      fullWidth
                      multiline
                      rows={4}
                      variant="outlined"
                      label="نظر شما"
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px' } }}
                  />
                  <Button variant="contained" color="primary" sx={{ mt: 2, borderRadius: '8px', fontFamily: 'IranSansBold', fontSize: '1rem' }}>
                      ثبت نظر
                  </Button>
              </Box>
              <Divider sx={{ my: 3 }} />
              <Box>
                  {courseData.reviews.map((review) => (
                      <CommentCard key={review.id}>
                          <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                              <Typography variant="subtitle1" sx={{ fontFamily: 'IranSansBold' }}>{review.author}</Typography>
                              <Rating value={review.rating} readOnly sx={{ color: primaryColor }} />
                          </Box>
                          <Typography variant="body2" color="text.secondary" sx={{ fontFamily: 'IranSansRegular' }}>{review.comment}</Typography>
                      </CommentCard>
                  ))}
              </Box>
        </CommentsSection>
      </Box>
    </Box>
  );
};

const CourseViewPage = () => {
    const theme = createTheme({
        direction: 'rtl',
        palette: {
            primary: {
                main: primaryColor,
            },
            text: {
                primary: 'rgba(0, 0, 0, 0.87)',
            },
        },
        typography: {
            fontFamily: "IranSansRegular, Arial, sans-serif"
        }
    });

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <CourseViewPageContent />
        </ThemeProvider>
    );
};

export default CourseViewPage;