import React, { useState } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import styled, { keyframes, createGlobalStyle } from 'styled-components';
import CssBaseline from '@mui/material/CssBaseline';
import {
  Box,
  Typography,
  Card,
  Button,
  Avatar,
  Switch,
  Divider,
  Stack,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  AppBar,
  Toolbar,
  TextField,
  LinearProgress,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Tabs,
  Tab,
  Tooltip,
  useMediaQuery,
  useTheme
} from '@mui/material';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import rtlPlugin from 'stylis-plugin-rtl';
import { prefixer } from 'stylis';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import SchoolIcon from '@mui/icons-material/School';
import PersonIcon from '@mui/icons-material/Person';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import SecurityIcon from '@mui/icons-material/Security';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';
import SaveIcon from '@mui/icons-material/Save';
import LogoutIcon from '@mui/icons-material/Logout';
import StarIcon from '@mui/icons-material/Star';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ArticleIcon from '@mui/icons-material/Article';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import ImageIcon from '@mui/icons-material/Image';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PublishIcon from '@mui/icons-material/Publish';
import DraftsIcon from '@mui/icons-material/Drafts';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import PeopleIcon from '@mui/icons-material/People';
import CloseIcon from '@mui/icons-material/Close';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import profile from "../img/prof.jpg";
import { Link } from 'react-router-dom';
const APP_DATA = {
  user: {
    firstName: 'سامان',
    lastName: 'رضایی',
    fullName: 'سامان رضایی',
    email: 'Saman.Rezaei@Gmail.com',
    phone: '09120000000',
    avatar: profile,
    membership: 'عضویت ویژه',
    bio: 'im best'
  },
  plans: [
    { 
      id: 1,
      title: 'معمولی', 
      price: 'رایگان', 
      features: ['دسترسی محدود', 'همراه با تبلیغات'], 
      active: false 
    },
    { 
      id: 2,
      title: 'پیشرفته', 
      price: '۲۵۰,۰۰۰ ت', 
      features: ['دسترسی کامل', 'بدون تبلیغات', 'پشتیبانی'], 
      active: true 
    },
    { 
      id: 3,
      title: 'تجاری', 
      price: 'تماس بگیرید', 
      features: ['پنل تیمی', 'API اختصاصی'], 
      active: false 
    },
  ],
  userCourses: [
    { id: 1, title: 'مسترکلاس React', progress: 75 },
    { id: 2, title: 'طراحی UI پیشرفته', progress: 30 },
    { id: 3, title: 'هوش مصنوعی با Python', progress: 100 },
  ],
  adminCourses: [
    { 
      id: 1, 
      title: 'مسترکلاس React', 
      instructor: 'علی محمدی', 
      price: '۲۵۰,۰۰۰', 
      students: 234, 
      status: 'published', 
      category: 'برنامه‌نویسی',
      description: ''
    },
    { 
      id: 2, 
      title: 'طراحی UI پیشرفته', 
      instructor: 'سارا احمدی', 
      price: '۱۸۰,۰۰۰', 
      students: 156, 
      status: 'published', 
      category: 'طراحی',
      description: ''
    },
    { 
      id: 3, 
      title: 'هوش مصنوعی با Python', 
      instructor: 'رضا کریمی', 
      price: '۳۵۰,۰۰۰', 
      students: 89, 
      status: 'draft', 
      category: 'برنامه‌نویسی',
      description: ''
    },
    { 
      id: 4, 
      title: 'بازاریابی دیجیتال', 
      instructor: 'مریم حسینی', 
      price: '۱۲۰,۰۰۰', 
      students: 312, 
      status: 'published', 
      category: 'بازاریابی',
      description: ''
    },
  ],
  blogs: [
    { 
      id: 1, 
      title: '۱۰ ترفند React که باید بدانید', 
      author: 'علی محمدی', 
      date: '۱۴۰۳/۰۲/۱۵', 
      views: 1245, 
      status: 'published', 
      category: 'برنامه‌نویسی',
      content: ''
    },
    { 
      id: 2, 
      title: 'آینده هوش مصنوعی در ایران', 
      author: 'سارا احمدی', 
      date: '۱۴۰۳/۰۲/۱۲', 
      views: 892, 
      status: 'published', 
      category: 'تکنولوژی',
      content: ''
    },
    { 
      id: 3, 
      title: 'بهترین ابزارهای طراحی ۲۰۲۴', 
      author: 'رضا کریمی', 
      date: '۱۴۰۳/۰۲/۱۰', 
      views: 0, 
      status: 'draft', 
      category: 'طراحی',
      content: ''
    },
    { 
      id: 4, 
      title: 'چگونه یک استارتاپ موفق بسازیم', 
      author: 'مریم حسینی', 
      date: '۱۴۰۳/۰۲/۰۸', 
      views: 2156, 
      status: 'published', 
      category: 'کسب و کار',
      content: ''
    },
  ],
  dashboardStats: [
    { 
      id: 1,
      title: 'کل دوره‌ها', 
      value: '24', 
      iconType: 'video',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
    },
    { 
      id: 2,
      title: 'کل مقالات', 
      value: '156', 
      iconType: 'article',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' 
    },
    { 
      id: 3,
      title: 'کاربران فعال', 
      value: '2,847', 
      iconType: 'people',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' 
    },
    { 
      id: 4,
      title: 'درآمد ماهانه', 
      value: '۱۲.۵M', 
      iconType: 'trending',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' 
    },
  ],
  userMenuItems: [
    { id: 0, text: 'داشبورد', iconType: 'dashboard' },
    { id: 1, text: 'اشتراک‌ها', iconType: 'cart' },
    { id: 2, text: 'دوره‌های من', iconType: 'school' },
    { id: 3, text: 'پروفایل', iconType: 'person' },
  ],
  adminMenuItems: [
    { id: 10, text: 'داشبورد ادمین', iconType: 'dashboard' },
    { id: 11, text: 'مدیریت دوره‌ها', iconType: 'video' },
    { id: 12, text: 'مدیریت بلاگ', iconType: 'article' },
  ],
  categories: {
    courses: ['برنامه‌نویسی', 'طراحی'],
    blogs: ['برنامه‌نویسی', 'طراحی']
  },
  statuses: [
    { value: 'draft', label: 'پیش‌نویس' },
    { value: 'published', label: 'منتشر شده' }
  ]
};
const getIcon = (iconType) => {
  const icons = {
    dashboard: <DashboardIcon />,
    cart: <ShoppingCartIcon />,
    school: <SchoolIcon />,
    person: <PersonIcon />,
    video: <VideoLibraryIcon />,
    article: <ArticleIcon />,
    people: <PeopleIcon />,
    trending: <TrendingUpIcon />
  };
  return icons[iconType] || <DashboardIcon />;
};
const cacheRtl = createCache({
  key: 'muirtl',
  stylisPlugins: [prefixer, rtlPlugin],
});
const primaryColor = '#18D3C9';
const secondaryColor = '#212B36';
const adminColor = '#9B9FE4';
const muiTheme = createTheme({
  direction: 'rtl',
  palette: {
    mode: 'light',
    primary: { main: primaryColor, contrastText: '#fff' },
    secondary: { main: adminColor },
    background: { default: '#F4F6F8', paper: '#FFFFFF' },
    text: { primary: secondaryColor, secondary: '#637381' },
  },
  typography: {
    fontFamily: 'IranSansRegular, Arial, sans-serif',
    h1: { fontFamily: 'IranSansBold' },
    h2: { fontFamily: 'IranSansBold' },
    h3: { fontFamily: 'IranSansBold' },
    h4: { fontFamily: 'IranSansBold' },
    h5: { fontFamily: 'IranSansBold' },
    h6: { fontFamily: 'IranSansBold' },
    button: { fontFamily: 'IranSansBold' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          padding: '10px 24px',
          fontSize: '0.95rem',
          boxShadow: 'none',
          transition: 'all 0.3s ease',
          '&:hover': { transform: 'translateY(-2px)' },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '12px',
            backgroundColor: '#F9FAFB',
            transition: 'all 0.3s',
            '& fieldset': { borderColor: 'rgba(145, 158, 171, 0.32)' },
            '&:hover fieldset': { borderColor: primaryColor },
            '&.Mui-focused fieldset': {
              borderColor: primaryColor,
              boxShadow: `0 0 0 4px ${primaryColor}20`
            },
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: '24px' }
      }
    },
    MuiTableCell: {
      styleOverrides: {
        root: { fontFamily: 'IranSansRegular' },
        head: { fontFamily: 'IranSansBold', backgroundColor: '#F4F6F8' }
      }
    }
  },
});
const GlobalStyles = createGlobalStyle`
  body { background-color: #F4F6F8; direction: rtl; }
`;
const floatAnim = keyframes`
  0% { transform: translateY(0px); } 
  50% { transform: translateY(-6px); } 
  100% { transform: translateY(0px); }
`;
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); } 
  to { opacity: 1; transform: translateY(0); }
`;
const pulseAnim = keyframes`
  0% { box-shadow: 0 0 0 0 ${adminColor}40; } 
  70% { box-shadow: 0 0 0 10px ${adminColor}00; } 
  100% { box-shadow: 0 0 0 0 ${adminColor}00; }
`;
const PageWrapper = styled(Box)`
  padding: 20px 0; 
  animation: ${fadeIn} 0.6s ease-out; 
  width: 100%; 
  display: flex; 
  flex-direction: column; 
  align-items: center;
`;
const AnimatedLogoBox = styled(Box)`
  width: 60px; 
  height: 60px; 
  border-radius: 16px; 
  background-color: #fff; 
  border: 1px solid ${props => props.$isAdmin ? adminColor : primaryColor}40; 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  color: ${props => props.$isAdmin ? adminColor : primaryColor}; 
  box-shadow: 0 10px 40px -10px ${props => props.$isAdmin ? adminColor : primaryColor}60; 
  animation: ${floatAnim} 4s ease-in-out infinite;
`;
const CleanCard = styled(Card)`
  background: #FFFFFF !important;
  border-radius: 24px !important;
  padding: 24px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  border: 1px solid transparent;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 0 2px 0 rgba(145, 158, 171, 0.2), 0 12px 24px -4px rgba(145, 158, 171, 0.12) !important;
  @media (min-width: 600px) {
    padding: 32px;
  }
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 0 2px 0 rgba(145, 158, 171, 0.2), 0 20px 40px -4px rgba(145, 158, 171, 0.24) !important;
    border-color: ${props => props.$admin ? adminColor : primaryColor};
  }
`;
const StatCard = styled(Box)`
  background: ${props => props.$gradient || 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
  border-radius: 16px;
  padding: 20px;
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 140px;
  flex: 1;
  transition: all 0.3s ease;
  @media (min-width: 600px) {
    border-radius: 20px;
    padding: 24px;
    gap: 12px;
    min-width: 200px;
  }
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px -10px rgba(0,0,0,0.3);
  }
`;
const NavItem = styled(ListItem)`
  margin-bottom: 8px; 
  border-radius: 12px; 
  transition: all 0.3s ease; 
  cursor: pointer; 
  justify-content: flex-start; 
  background: ${({ $active, $isAdmin }) => $active ? ($isAdmin ? `${adminColor}15` : `${primaryColor}15`) : 'transparent'};
  &:hover {
    background: ${({ $active, $isAdmin }) => $active ? ($isAdmin ? `${adminColor}25` : `${primaryColor}25`) : 'rgba(0,0,0,0.04)'};
    transform: translateX(-5px);
  }
  & .MuiListItemIcon-root {
    color: ${({ $active, $isAdmin }) => $active ? ($isAdmin ? adminColor : primaryColor) : '#637381'};
    min-width: 40px;
    justify-content: center;
  }
  & .MuiListItemText-root span {
    font-family: 'IranSansBold';
    color: ${({ $active, $isAdmin }) => $active ? ($isAdmin ? adminColor : primaryColor) : '#637381'};
    font-weight: ${({ $active }) => $active ? 'bold' : 'normal'};
    text-align: right;
  }
`;
const SectionTitle = styled(Typography)`
  position: relative;
  display: inline-block;
  margin-bottom: 24px !important;
  text-align: center;
  width: 100%;
  color: ${secondaryColor};
  font-weight: 800;
  font-size: 1.5rem !important;
  @media (min-width: 600px) {
    margin-bottom: 40px !important;
    font-size: 2rem !important;
  }
  &::after {
    content: '';
    display: block;
    width: 60px;
    height: 4px;
    background: ${props => props.$admin ? adminColor : primaryColor};
    margin: 12px auto 0;
    border-radius: 4px;
  }
`;
const FlexContainer = styled(Box)`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
  width: 100%;
  direction: rtl;
  @media (min-width: 600px) {
    gap: 24px;
  }
`;
const FlexItem = styled(Box)`
  flex: 1 1 100%;
  min-width: 100%;
  @media (min-width: 480px) {
    flex: 1 1 ${props => props.$minWidth || '280px'};
    max-width: ${props => props.$maxWidth || '100%'};
    min-width: ${props => props.$minWidth || '280px'};
  }
`;
const AdminBadge = styled(Box)`
  position: absolute; 
  top: 10px; 
  left: 10px; 
  background: ${adminColor}; 
  color: #fff; 
  padding: 4px 12px; 
  border-radius: 20px; 
  font-size: 0.75rem; 
  font-weight: bold; 
  animation: ${pulseAnim} 2s infinite; 
  display: flex; 
  align-items: center;
`;
const UploadBox = styled(Box)`
  border: 2px dashed #DFE3E8;
  border-radius: 16px;
  padding: 24px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  background: #FAFBFC;
  @media (min-width: 600px) {
    padding: 40px;
  }
  &:hover {
    border-color: ${adminColor};
    background: ${adminColor}05;
  }
`;
const ActionButton = styled(IconButton)`
  transition: all 0.3s !important;

  &:hover {
    transform: scale(1.1);
  }
`;
const ResponsiveTableContainer = styled(TableContainer)`
  overflow-x: auto;

  & .MuiTable-root {
    min-width: 650px;
  }
`;
const MobileCourseCard = styled(Box)`
  background: #fff;
  border-radius: 16px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  border: 1px solid #f0f0f0;
  transition: all 0.3s ease;
  &:hover {
    box-shadow: 0 4px 16px rgba(0,0,0,0.12);
    border-color: ${adminColor}40;
  }
`;
const SettingsSection = () => {
  const { user } = APP_DATA;
  return (
    <Box sx={{ width: '100%', maxWidth: 1000 }}>
      <SectionTitle variant="h4">تنظیمات و امنیت</SectionTitle>
      <FlexContainer>
        <FlexItem $minWidth="280px" $maxWidth="350px">
          <CleanCard sx={{ alignItems: 'center', minHeight: { xs: 280, sm: 320 } }}>
            <Box sx={{ position: 'relative', display: 'inline-block' }}>
              <Avatar
                sx={{
                  width: { xs: 100, sm: 120 },
                  height: { xs: 100, sm: 120 },
                  mb: 3,
                  boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
                }}
                src={user.avatar}
              />
              <Box sx={{
                position: 'absolute',
                bottom: 10,
                right: 0,
                bgcolor: primaryColor,
                width: 24,
                height: 24,
                borderRadius: '50%',
                border: '4px solid #fff'
              }} />
            </Box>
            <Typography variant="h5" sx={{ mb: 0.5, color: secondaryColor, fontSize: { xs: '1.2rem', sm: '1.5rem' } }}>
              {user.fullName}
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 2, fontSize: { xs: '0.8rem', sm: '0.875rem' } }}>
              {user.email}
            </Typography>
            <Chip
              icon={<StarIcon style={{ color: '#fff' }} />}
              label={user.membership}
              sx={{
                bgcolor: primaryColor,
                color: '#fff',
                fontWeight: 'bold',
                px: 1,
                boxShadow: `0 4px 12px ${primaryColor}60`
              }}
            />
          </CleanCard>
        </FlexItem>
        <FlexItem $minWidth="320px" $maxWidth="550px">
          <CleanCard sx={{ alignItems: 'stretch', textAlign: 'right', minHeight: { xs: 280, sm: 320 } }}>
            <Stack spacing={{ xs: 3, sm: 4 }}>
              <Box>
                <Box display="flex" alignItems="center" mb={2} justifyContent="flex-start">
                  <SecurityIcon sx={{ color: primaryColor, ml: 1 }} />
                  <Typography variant="h6" color="textPrimary" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                    ورود دو مرحله‌ای
                  </Typography>
                </Box>
                <Stack 
                  direction={{ xs: 'column', sm: 'row' }} 
                  justifyContent="space-between" 
                  alignItems={{ xs: 'flex-start', sm: 'center' }} 
                  spacing={1}
                  sx={{ bgcolor: '#F9FAFB', p: 2, borderRadius: 3 }}
                >
                  <Typography variant="body2" color="textSecondary">ارسال پیامک امنیتی هنگام ورود</Typography>
                  <Switch defaultChecked />
                </Stack>
              </Box>
              <Divider sx={{ borderColor: '#Eef2f6' }} />
              <Box>
                <Box display="flex" alignItems="center" mb={2} justifyContent="flex-start">
                  <NotificationsActiveIcon sx={{ color: primaryColor, ml: 1 }} />
                  <Typography variant="h6" color="textPrimary" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                    اطلاع‌رسانی
                  </Typography>
                </Box>
                <Stack 
                  direction={{ xs: 'column', sm: 'row' }} 
                  justifyContent="space-between" 
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                  spacing={1}
                  sx={{ bgcolor: '#F9FAFB', p: 2, borderRadius: 3 }}
                >
                  <Typography variant="body2" color="textSecondary">دریافت ایمیل‌های آموزشی جدید</Typography>
                  <Switch />
                </Stack>
              </Box>
            </Stack>
          </CleanCard>
        </FlexItem>
      </FlexContainer>
    </Box> 
  );
};
const SubscriptionSection = () => {
  const { plans } = APP_DATA;
  return (
    <Box sx={{ width: '100%', maxWidth: 1000 }}>
      <SectionTitle variant="h4">طرح‌های اشتراک</SectionTitle>
      <FlexContainer sx={{ alignItems: 'stretch' }}>
        {plans.map((plan) => (
          <FlexItem key={plan.id} $minWidth="260px" $maxWidth="320px">
            <CleanCard
              sx={{
                border: plan.active ? `2px solid ${primaryColor}` : '1px solid transparent',
                transform: plan.active ? 'scale(1.02)' : 'scale(1)',
                zIndex: plan.active ? 2 : 1,
                position: 'relative',
                boxShadow: plan.active ? `0 20px 60px -10px ${primaryColor}40 !important` : undefined,
                minHeight: { xs: 320, sm: 380 },
                height: '100%'
              }}
            >
              {plan.active && (
                <Box sx={{
                  position: 'absolute',
                  top: -15,
                  bgcolor: primaryColor,
                  color: '#fff',
                  px: 2,
                  py: 0.5,
                  borderRadius: 10,
                  fontWeight: 'bold',
                  fontSize: '0.8rem',
                  boxShadow: `0 8px 16px ${primaryColor}50`
                }}>
                  پیشنهاد ما
                </Box>
              )}
              <Typography variant="h5" color="textSecondary" gutterBottom sx={{ fontSize: { xs: '1.1rem', sm: '1.5rem' } }}>
                {plan.title}
              </Typography>
              <Typography
                variant="h3"
                sx={{
                  color: plan.active ? primaryColor : secondaryColor,
                  my: 2,
                  fontWeight: '900',
                  fontSize: { xs: '1.8rem', sm: '2.5rem' }
                }}
              >
                {plan.price}
              </Typography>
              <Stack spacing={1.5} mb={4} width="100%" alignItems="center">
                {plan.features.map((f, i) => (
                  <Typography key={i} variant="body2" color="textSecondary" sx={{ display: 'flex', alignItems: 'center' }}>
                    <CheckCircleIcon sx={{ fontSize: 18, mr: 1, color: plan.active ? primaryColor : '#919EAB', ml: 1 }} />
                    {f}
                  </Typography>
                ))}
              </Stack>
              <Button
                variant={plan.active ? "contained" : "outlined"}
                fullWidth
                sx={{ boxShadow: plan.active ? `0 8px 20px ${primaryColor}60` : 'none' }}
              >
                انتخاب طرح
              </Button>
            </CleanCard>
          </FlexItem>
        ))}
      </FlexContainer>
    </Box>
  );
};

const CoursesSection = () => {
  const { userCourses } = APP_DATA;
  return (
    <Box sx={{ width: '100%', maxWidth: 1000 }}>
      <SectionTitle variant="h4">دوره‌های آموزشی</SectionTitle>
      <FlexContainer>
        {userCourses.map((course) => (
          <FlexItem key={course.id} $minWidth="280px" $maxWidth="320px"> 
            <CleanCard sx={{ p: 0, overflow: 'hidden', alignItems: 'stretch', textAlign: 'right' }}> 
              <Box sx={{ height: { xs: 120, sm: 160 }, bgcolor: '#E6FFFA', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}> 
                <Box sx={{ position: 'absolute', width: '100%', height: '100%', opacity: 0.1, background: `radial-gradient(${primaryColor} 2px, transparent 2px)`, backgroundSize: '20px 20px' }} />
                <SchoolIcon sx={{ fontSize: { xs: 60, sm: 80 }, color: primaryColor }} />
              </Box>
              <Box p={{ xs: 2, sm: 3 }}>
                <Typography 
                  variant="h6" 
                  gutterBottom 
                  align="center" 
                  color="textPrimary"
                  sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}
                >
                  {course.title}
                </Typography>
                
                <Box mt={3}>
                  <Box display="flex" justifyContent="space-between" mb={1}>
                    <Typography variant="caption" color="primary" fontWeight="bold">پیشرفت شما</Typography>
                    <Typography variant="caption" color="textSecondary">{course.progress}%</Typography>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={course.progress} 
                    sx={{ 
                      height: 8, 
                      borderRadius: 4, 
                      bgcolor: '#Eef2f6',
                      '& .MuiLinearProgress-bar': { bgcolor: primaryColor, borderRadius: 4 } 
                    }} 
                  />
                </Box>
                <Button 
                  startIcon={<PlayCircleOutlineIcon />} 
                  variant="text" 
                  fullWidth 
                  sx={{ mt: 3, color: primaryColor, bgcolor: '#E6FFFA', '&:hover': { bgcolor: '#B2F5EA' } }}
                >
                  مشاهده ویدیو
                </Button>
              </Box>
            </CleanCard>
          </FlexItem>
        ))}
      </FlexContainer>
    </Box>
  );
};
const EditProfileSection = () => {
  const { user } = APP_DATA;
  return (
    <Box sx={{ width: '100%', maxWidth: 800 }}>
      <SectionTitle variant="h4">ویرایش پروفایل</SectionTitle>
      <CleanCard sx={{ p: { xs: 2, sm: 3, md: 5 } }}>
        <FlexContainer sx={{ gap: { xs: 2, sm: 3 } }}>
          <FlexItem $minWidth="200px" $maxWidth="350px">
            <TextField fullWidth label="نام کوچک" defaultValue={user.firstName} />
          </FlexItem>
          <FlexItem $minWidth="200px" $maxWidth="350px">
            <TextField fullWidth label="نام خانوادگی" defaultValue={user.lastName} />
          </FlexItem>
          <FlexItem $minWidth="200px" $maxWidth="350px">
            <TextField fullWidth label="ایمیل" type="email" defaultValue={user.email} />
          </FlexItem>
          <FlexItem $minWidth="200px" $maxWidth="350px">
            <TextField fullWidth label="شماره تماس" defaultValue={user.phone} />
          </FlexItem>
          <FlexItem $minWidth="100%" $maxWidth="100%">
            <TextField fullWidth multiline rows={3} label="بیوگرافی" placeholder="درباره خودتان بنویسید..." defaultValue={user.bio} />
          </FlexItem>
          <FlexItem $minWidth="100%" $maxWidth="100%">
            <Box display="flex" justifyContent="center" mt={2}>
              <Button variant="contained" size="large" startIcon={<SaveIcon />} sx={{ px: { xs: 4, sm: 6 } }}>
                ذخیره تغییرات
              </Button>
            </Box>
          </FlexItem>
        </FlexContainer>
      </CleanCard>
    </Box>
  );
};
const AdminDashboard = () => {
  const { dashboardStats } = APP_DATA;
  return (
    <Box sx={{ width: '100%', maxWidth: 1200 }}>
      <SectionTitle variant="h4" $admin>داشبورد مدیریت</SectionTitle>
      <FlexContainer sx={{ mb: 4 }}>
        {dashboardStats.map((stat) => (
          <StatCard key={stat.id} $gradient={stat.gradient}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body2" sx={{ opacity: 0.9, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
                {stat.title}
              </Typography>
              {getIcon(stat.iconType)}
            </Box>
            <Typography variant="h3" fontWeight="bold" sx={{ fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' } }}>
              {stat.value}
            </Typography>
          </StatCard>
        ))}
      </FlexContainer>
      <CleanCard $admin sx={{ p: { xs: 2, sm: 4 } }}>
        <Typography variant="h6" sx={{ mb: 3, width: '100%', textAlign: 'right', color: adminColor }}>
          دسترسی سریع
        </Typography>
        <FlexContainer sx={{ gap: 2 }}>
          <Button 
            variant="contained" 
            startIcon={<AddCircleIcon />}
            sx={{ 
              bgcolor: adminColor, 
              '&:hover': { bgcolor: '#6D28D9' },
              fontSize: { xs: '0.8rem', sm: '0.95rem' }
            }}
          >
            افزودن دوره جدید
          </Button>
          <Button 
            variant="contained" 
            startIcon={<ArticleIcon />}
            sx={{ 
              bgcolor: '#F59E0B', 
              '&:hover': { bgcolor: '#D97706' },
              fontSize: { xs: '0.8rem', sm: '0.95rem' }
            }}
          >
            نوشتن مقاله جدید
          </Button>
          <Button 
            variant="outlined" 
            startIcon={<PeopleIcon />}
            sx={{ 
              borderColor: adminColor, 
              color: adminColor,
              fontSize: { xs: '0.8rem', sm: '0.95rem' }
            }}
          >
            مدیریت کاربران
          </Button>
        </FlexContainer>
      </CleanCard>
    </Box>
  );
};
const AdminCoursesSection = () => {
  const { adminCourses, categories } = APP_DATA;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [openDialog, setOpenDialog] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({
    title: '', instructor: '', price: '', category: '', description: '', status: 'draft'
  });
  const handleOpenDialog = (course = null) => {
    if (course) {
      setEditingCourse(course);
      setFormData({
        title: course.title,
        instructor: course.instructor,
        price: course.price,
        category: course.category,
        description: course.description || '',
        status: course.status
      });
    } else {
      setEditingCourse(null);
      setFormData({ title: '', instructor: '', price: '', category: '', description: '', status: 'draft' });
    }
    setOpenDialog(true);
  };
  const MobileView = () => (
    <Box sx={{ width: '100%' }}>
      {adminCourses.map((course) => (
        <MobileCourseCard key={course.id}>
          {/* هدر کارت */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Avatar sx={{ bgcolor: `${adminColor}20`, color: adminColor, width: 48, height: 48 }}>
              <VideoLibraryIcon />
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight="bold" sx={{ fontSize: '1rem', mb: 0.5 }}>
                {course.title}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                {course.instructor}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
            <Chip 
              label={course.category} 
              size="small" 
              variant="outlined" 
              sx={{ fontSize: '0.7rem' }}
            />
            <Chip 
              label={course.status === 'published' ? 'منتشر شده' : 'پیش‌نویس'}
              size="small"
              sx={{ 
                bgcolor: course.status === 'published' ? '#D1FAE5' : '#FEF3C7',
                color: course.status === 'published' ? '#059669' : '#D97706',
                fontSize: '0.7rem'
              }}
            />
          </Box>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            bgcolor: '#F9FAFB',
            borderRadius: 2,
            p: 1.5,
            mb: 2
          }}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="caption" color="textSecondary" display="block">
                قیمت
              </Typography>
              <Typography fontWeight="bold" fontSize="0.85rem">
                {course.price} تومان
              </Typography>
            </Box>
            <Divider orientation="vertical" flexItem />
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="caption" color="textSecondary" display="block">
                دانشجویان
              </Typography>
              <Typography fontWeight="bold" fontSize="0.85rem">
                {course.students}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
            <Button 
              size="small" 
              variant="outlined"
              onClick={() => handleOpenDialog(course)}
              sx={{ 
                borderColor: adminColor, 
                color: adminColor,
                flex: 1,
                maxWidth: 100
              }}
              startIcon={<EditIcon fontSize="small" />}
            >
              ویرایش
            </Button>
            <Button 
              size="small" 
              variant="outlined"
              sx={{ 
                borderColor: '#3B82F6', 
                color: '#3B82F6',
                flex: 1,
                maxWidth: 100
              }}
              startIcon={<VisibilityIcon fontSize="small" />}
            >
              مشاهده
            </Button>
            <Button 
              size="small" 
              variant="outlined"
              sx={{ 
                borderColor: '#EF4444', 
                color: '#EF4444',
                flex: 1,
                maxWidth: 100
              }}
              startIcon={<DeleteIcon fontSize="small" />}
            >
              حذف
            </Button>
          </Box>
        </MobileCourseCard>
      ))}
    </Box>
  );
  const DesktopView = () => (
    <CleanCard $admin sx={{ p: 0, overflow: 'hidden' }}>
      <ResponsiveTableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="right">عنوان دوره</TableCell>
              <TableCell align="right">مدرس</TableCell>
              <TableCell align="right">دسته‌بندی</TableCell>
              <TableCell align="right">قیمت</TableCell>
              <TableCell align="right">دانشجویان</TableCell>
              <TableCell align="right">وضعیت</TableCell>
              <TableCell align="center">عملیات</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {adminCourses.map((course) => (
              <TableRow key={course.id} hover>
                <TableCell align="right">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar sx={{ bgcolor: `${adminColor}20`, color: adminColor }}>
                      <VideoLibraryIcon />
                    </Avatar>
                    <Typography fontWeight="bold">{course.title}</Typography>
                  </Box>
                </TableCell>
                <TableCell align="right">{course.instructor}</TableCell>
                <TableCell align="right">
                  <Chip label={course.category} size="small" variant="outlined" />
                </TableCell>
                <TableCell align="right">{course.price} تومان</TableCell>
                <TableCell align="right">{course.students}</TableCell>
                <TableCell align="right">
                  <Chip 
                    label={course.status === 'published' ? 'منتشر شده' : 'پیش‌نویس'}
                    size="small"
                    sx={{ 
                      bgcolor: course.status === 'published' ? '#D1FAE5' : '#FEF3C7',
                      color: course.status === 'published' ? '#059669' : '#D97706'
                    }}
                  />
                </TableCell>
                <TableCell align="center">
                  <Tooltip title="ویرایش">
                    <ActionButton onClick={() => handleOpenDialog(course)} sx={{ color: adminColor }}>
                      <EditIcon />
                    </ActionButton>
                  </Tooltip>
                  <Tooltip title="مشاهده">
                    <ActionButton sx={{ color: '#3B82F6' }}>
                      <VisibilityIcon />
                    </ActionButton>
                  </Tooltip>
                  <Tooltip title="حذف">
                    <ActionButton sx={{ color: '#EF4444' }}>
                      <DeleteIcon />
                    </ActionButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </ResponsiveTableContainer>
    </CleanCard>
  );
  return (
    <Box sx={{ width: '100%', maxWidth: 1200 }}>
      <SectionTitle variant="h4" $admin>مدیریت دوره‌ها</SectionTitle>
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between', 
        alignItems: 'center',
        mb: 3, 
        gap: 2 
      }}>
        <Typography variant="h6" color="textSecondary" sx={{ fontSize: { xs: '0.9rem', sm: '1.25rem' } }}>
          {adminCourses.length} دوره موجود
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddCircleIcon />}
          onClick={() => handleOpenDialog()}
          sx={{ bgcolor: adminColor, '&:hover': { bgcolor: '#6D28D9' } }}
        >
          <Typography sx={{ marginRight: "8px" }}>
            افزودن دوره جدید
          </Typography>
        </Button>
      </Box>
      {isMobile ? <MobileView /> : <DesktopView />}
      <Dialog 
        open={openDialog} 
        onClose={() => setOpenDialog(false)} 
        maxWidth="md" 
        fullWidth
        sx={{ '& .MuiDialog-paper': { m: { xs: 1, sm: 2 }, width: { xs: 'calc(100% - 16px)', sm: 'auto' } } }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: { xs: 2, sm: 3 } }}>
          <Typography variant="h5" fontWeight="bold" color={adminColor} sx={{ fontSize: { xs: '1.1rem', sm: '1.5rem' } }}>
            {editingCourse ? 'ویرایش دوره' : 'افزودن دوره جدید'}
          </Typography>
          <IconButton onClick={() => setOpenDialog(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ p: { xs: 2, sm: 3 } }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 }, pt: 1 }}>
            <TextField 
              fullWidth 
              label="عنوان دوره" 
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            <FlexContainer sx={{ gap: 2 }}>
              <FlexItem $minWidth="200px">
                <TextField 
                  fullWidth 
                  label="نام مدرس" 
                  value={formData.instructor}
                  onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                />
              </FlexItem>
              <FlexItem $minWidth="200px">
                <TextField 
                  fullWidth 
                  label="قیمت (تومان)" 
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
              </FlexItem>
            </FlexContainer>
            <FlexContainer sx={{ gap: 2 }}>
              <FlexItem $minWidth="200px">
                <FormControl fullWidth>
                  <InputLabel>دسته‌بندی</InputLabel>
                  <Select
                    value={formData.category}
                    label="دسته‌بندی"
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    {categories.courses.map((cat) => (
                      <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </FlexItem>
              <FlexItem $minWidth="200px">
                <FormControl fullWidth>
                  <InputLabel>وضعیت</InputLabel>
                  <Select
                    value={formData.status}
                    label="وضعیت"
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  >
                    <MenuItem value="draft">پیش‌نویس</MenuItem>
                    <MenuItem value="published">منتشر شده</MenuItem>
                  </Select>
                </FormControl>
              </FlexItem>
            </FlexContainer>
            <TextField 
              fullWidth 
              multiline 
              rows={4} 
              label="توضیحات دوره" 
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
            
            <UploadBox>
              <CloudUploadIcon sx={{ fontSize: { xs: 36, sm: 48 }, color: '#919EAB', mb: 2 }} />
              <Typography variant="body1" color="textSecondary" sx={{ fontSize: { xs: '0.85rem', sm: '1rem' } }}>
                تصویر کاور دوره را بکشید و رها کنید
              </Typography>
              <Typography variant="caption" color="textSecondary">
                یا کلیک کنید برای انتخاب فایل
              </Typography>
            </UploadBox>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: { xs: 2, sm: 3 }, flexWrap: 'wrap', gap: 1 }}>
          <Button onClick={() => setOpenDialog(false)} variant="outlined" color="inherit">
            انصراف
          </Button>
          <Button 
            onClick={() => setOpenDialog(false)} 
            variant="contained"
            sx={{ bgcolor: adminColor, '&:hover': { bgcolor: '#6D28D9' } }}
          >
            {editingCourse ? 'ذخیره تغییرات' : 'افزودن دوره'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
const AdminBlogSection = () => {
  const { blogs, categories } = APP_DATA;
  const [openDialog, setOpenDialog] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [formData, setFormData] = useState({
    title: '', author: '', category: '', content: '', status: 'draft'
  });
  const filteredBlogs = tabValue === 0 
    ? blogs 
    : tabValue === 1 
      ? blogs.filter(b => b.status === 'published')
      : blogs.filter(b => b.status === 'draft');
  const handleOpenDialog = (blog = null) => {
    if (blog) {
      setEditingBlog(blog);
      setFormData({
        title: blog.title,
        author: blog.author,
        category: blog.category,
        content: blog.content || '',
        status: blog.status
      });
    } else {
      setEditingBlog(null);
      setFormData({ title: '', author: '', category: '', content: '', status: 'draft' });
    }
    setOpenDialog(true);
  };
  return (
    <Box sx={{ width: '100%', maxWidth: 1200 }}>
      <SectionTitle variant="h4" $admin>مدیریت بلاگ</SectionTitle>
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between', 
        alignItems: 'center',
        mb: 3, 
        gap: 2 
      }}>
        <Tabs 
          value={tabValue} 
          onChange={(e, v) => setTabValue(v)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTab-root': { fontFamily: 'IranSansBold', minWidth: 'auto', px: { xs: 1, sm: 2 } },
            '& .Mui-selected': { color: adminColor },
            '& .MuiTabs-indicator': { bgcolor: adminColor }
          }}
        >
          <Tab label={`همه (${blogs.length})`} sx={{ borderRadius: "16px" }}/>
          <Tab label={`منتشر شده (${blogs.filter(b => b.status === 'published').length})`} sx={{ borderRadius: "16px" }}/>
          <Tab label={`پیش‌نویس (${blogs.filter(b => b.status === 'draft').length})`} sx={{ borderRadius: "16px" }}/>
        </Tabs>
        <Button 
          variant="contained" 
          startIcon={<AddCircleIcon />}
          onClick={() => handleOpenDialog()}
          sx={{ bgcolor: adminColor, '&:hover': { bgcolor: '#6D28D9' } }}
        >
          <Typography sx={{ marginRight: "8px" }}>
            نوشتن مقاله جدید
          </Typography>
        </Button>
      </Box>
      <FlexContainer>
        {filteredBlogs.map((blog) => (
          <FlexItem key={blog.id} $minWidth="280px" $maxWidth="380px">
            <CleanCard $admin sx={{ p: 0, overflow: 'hidden', alignItems: 'stretch', position: 'relative' }}>
              {blog.status === 'draft' && (
                <AdminBadge>
                  <DraftsIcon sx={{ fontSize: 14, mr: 0.5 }} /> پیش‌نویس
                </AdminBadge>
              )}
              <Box sx={{ 
                height: { xs: 120, sm: 160 }, 
                background: `linear-gradient(135deg, ${adminColor}40 0%, ${adminColor}80 100%)`,
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                position: 'relative'
              }}>
                <ArticleIcon sx={{ fontSize: { xs: 40, sm: 60 }, color: '#fff', opacity: 0.5 }} />
              </Box>
              <Box p={{ xs: 2, sm: 3 }} sx={{ textAlign: 'right' }}>
                <Chip 
                  label={blog.category} 
                  size="small" 
                  sx={{ mb: 2, bgcolor: `${adminColor}15`, color: adminColor }}
                />
                <Typography 
                  variant="h6" 
                  gutterBottom 
                  sx={{ fontWeight: 'bold', minHeight: { xs: 48, sm: 56 }, fontSize: { xs: '0.95rem', sm: '1.25rem' } }}
                >
                  {blog.title}
                </Typography>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: { xs: 1, sm: 2 }, 
                  mb: 2, 
                  color: 'text.secondary',
                  flexWrap: 'wrap'
                }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <PersonIcon sx={{ fontSize: 16 }} />
                    <Typography variant="caption">{blog.author}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <AccessTimeIcon sx={{ fontSize: 16 }} />
                    <Typography variant="caption">{blog.date}</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <VisibilityIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                    <Typography variant="caption" color="textSecondary">
                      {blog.views.toLocaleString()} بازدید
                    </Typography>
                  </Box>
                  <Box>
                    <Tooltip title="ویرایش">
                      <ActionButton size="small" onClick={() => handleOpenDialog(blog)} sx={{ color: adminColor }}>
                        <EditIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                    <Tooltip title="حذف">
                      <ActionButton size="small" sx={{ color: '#EF4444' }}>
                        <DeleteIcon fontSize="small" />
                      </ActionButton>
                    </Tooltip>
                  </Box>
                </Box>
              </Box>
            </CleanCard>
          </FlexItem>
        ))}
      </FlexContainer>
      <Dialog 
        open={openDialog} 
        onClose={() => setOpenDialog(false)} 
        maxWidth="md" 
        fullWidth
        sx={{ '& .MuiDialog-paper': { m: { xs: 1, sm: 2 }, width: { xs: 'calc(100% - 16px)', sm: 'auto' } } }}
      >
        <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: { xs: 2, sm: 3 } }}>
          <Typography variant="h5" fontWeight="bold" color={adminColor} sx={{ fontSize: { xs: '1.1rem', sm: '1.5rem' } }}>
            {editingBlog ? 'ویرایش مقاله' : 'نوشتن مقاله جدید'}
          </Typography>
          <IconButton onClick={() => setOpenDialog(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ p: { xs: 2, sm: 3 } }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, sm: 3 }, pt: 1 }}>
            <TextField 
              fullWidth 
              label="عنوان مقاله" 
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            <FlexContainer sx={{ gap: 2 }}>
              <FlexItem $minWidth="200px">
                <TextField 
                  fullWidth 
                  label="نام نویسنده" 
                  value={formData.author}
                  onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                />
              </FlexItem>
              <FlexItem $minWidth="200px">
                <FormControl fullWidth>
                  <InputLabel>دسته‌بندی</InputLabel>
                  <Select
                    value={formData.category}
                    label="دسته‌بندی"
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  >
                    {categories.blogs.map((cat) => (
                      <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </FlexItem>
            </FlexContainer>
            <Box>
              <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.secondary' }}>
                تصویر کاور
              </Typography>
              <UploadBox>
                <ImageIcon sx={{ fontSize: { xs: 36, sm: 48 }, color: '#919EAB', mb: 2 }} />
                <Typography variant="body2" color="textSecondary">
                  تصویر را بکشید و رها کنید یا کلیک کنید
                </Typography>
              </UploadBox>
            </Box>
            <TextField 
              fullWidth 
              multiline 
              rows={6} 
              label="محتوای مقاله" 
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="محتوای مقاله را اینجا بنویسید..."
            />
            <FormControl fullWidth>
              <InputLabel>وضعیت انتشار</InputLabel>
              <Select
                value={formData.status}
                label="وضعیت انتشار"
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <MenuItem value="draft">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <DraftsIcon fontSize="small" />
                    پیش‌نویس
                  </Box>
                </MenuItem>
                <MenuItem value="published">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <PublishIcon fontSize="small" />
                    انتشار فوری
                  </Box>
                </MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: { xs: 2, sm: 3 }, gap: 1, flexWrap: 'wrap' }}>
          <Button onClick={() => setOpenDialog(false)} variant="outlined" color="inherit">
            انصراف
          </Button>
          <Button 
            onClick={() => setOpenDialog(false)}
            variant="outlined"
            sx={{ borderColor: adminColor, color: adminColor }}
            startIcon={<DraftsIcon />}
          >
            ذخیره پیش‌نویس
          </Button>
          <Button 
            onClick={() => setOpenDialog(false)} 
            variant="contained"
            sx={{ bgcolor: adminColor, '&:hover': { bgcolor: '#6D28D9' } }}
            startIcon={<PublishIcon />}
          >
            انتشار مقاله
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
const drawerWidth = 280;
function AC() {
  const [currentTab, setCurrentTab] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(true);

  const { userMenuItems, adminMenuItems } = APP_DATA;
  const menuItems = isAdmin ? adminMenuItems : userMenuItems;
  const activeColor = isAdmin ? adminColor : primaryColor;
  const drawerContent = (
    <Box sx={{ height: '100%', p: { xs: 2, sm: 3 }, display: 'flex', flexDirection: 'column', background: '#fff' }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3, mt: 2 }}>
        <AnimatedLogoBox $isAdmin={isAdmin}>
          {isAdmin ? <AdminPanelSettingsIcon fontSize="large" /> : <DashboardIcon fontSize="large" />}
        </AnimatedLogoBox>
        <Typography variant="h5" sx={{ mt: 2, fontWeight: 'bold', color: secondaryColor, fontSize: { xs: '1.2rem', sm: '1.5rem' } }}>
          {isAdmin ? 'پنل مدیریت' : 'نئون پنل'}
        </Typography>
        {isAdmin && (
          <Chip 
            label="ادمین" 
            size="small" 
            sx={{ mt: 1, bgcolor: `${adminColor}20`, color: adminColor, fontWeight: 'bold' }}
          />
        )}
      </Box>
      <Box sx={{ display: 'flex', bgcolor: '#F4F6F8', borderRadius: 2, p: 0.5, mb: 3 }}>
        <Button 
          fullWidth 
          variant={!isAdmin ? 'contained' : 'text'}
          onClick={() => { setIsAdmin(false); setCurrentTab(0); }}
          sx={{ 
            borderRadius: 1.5,
            bgcolor: !isAdmin ? primaryColor : 'transparent',
            color: !isAdmin ? '#fff' : 'text.secondary',
            '&:hover': { bgcolor: !isAdmin ? primaryColor : 'rgba(0,0,0,0.04)' },
            fontSize: { xs: '0.8rem', sm: '0.95rem' }
          }}
        >
          کاربر
        </Button>
        <Button 
          fullWidth 
          variant={isAdmin ? 'contained' : 'text'}
          onClick={() => { setIsAdmin(true); setCurrentTab(10); }}
          sx={{ 
            borderRadius: 1.5,
            bgcolor: isAdmin ? adminColor : 'transparent',
            color: isAdmin ? '#fff' : 'text.secondary',
            '&:hover': { bgcolor: isAdmin ? adminColor : 'rgba(0,0,0,0.04)' },
            fontSize: { xs: '0.8rem', sm: '0.95rem' }
          }}
        >
          ادمین
        </Button>
      </Box>
      <List sx={{ flexGrow: 1 }}>
        {menuItems.map((item) => (
          <NavItem 
            key={item.id} 
            $active={currentTab === item.id}
            $isAdmin={isAdmin}
            onClick={() => { setCurrentTab(item.id); setMobileOpen(false); }}
          >
            <ListItemIcon>{getIcon(item.iconType)}</ListItemIcon>
            <ListItemText primary={item.text} />
          </NavItem>
        ))}
      </List>
      <Divider sx={{ my: 2 }} />
      <Link to="/">
        <Button 
          startIcon={<LogoutIcon />} 
          variant="outlined" 
          color="error" 
          fullWidth 
          sx={{ 
            borderRadius: '12px', 
            py: 1.5, 
            borderColor: '#FF4842', 
            color: '#FF4842', 
            '&:hover': { bgcolor: '#FF484210', borderColor: '#FF4842' },
            fontSize: { xs: '0.85rem', sm: '0.95rem' },
          }}
        >
          <Typography sx={{ marginLeft: "8px", marginRight: "8px", color:"#FF4842"}}>
            خروج
          </ Typography>
        </Button>
      </Link>
    </Box>
  );
  const renderContent = () => {
    switch(currentTab) {
      case 0: return <SettingsSection />;
      case 1: return <SubscriptionSection />;
      case 2: return <CoursesSection />;
      case 3: return <EditProfileSection />;
      case 10: return <AdminDashboard />;
      case 11: return <AdminCoursesSection />;
      case 12: return <AdminBlogSection />;
      default: return <SettingsSection />;
    }
  };
  return (
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={muiTheme}>
        <StyledThemeProvider theme={muiTheme}>
          <CssBaseline />
          <GlobalStyles />
          <Box sx={{ display: 'flex', direction: 'rtl' }}>
            <AppBar 
              position="fixed" 
              sx={{ 
                width: { md: `calc(100% - ${drawerWidth}px)` },
                mr: { md: `${drawerWidth}px` },
                display: { md: 'none' },
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(6px)',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                color: secondaryColor
              }}
            >
              <Toolbar sx={{ minHeight: { xs: 56, sm: 64 } }}>
                <IconButton
                  color="inherit"
                  edge="start"
                  onClick={() => setMobileOpen(!mobileOpen)}
                  sx={{ ml: 1 }}
                >
                  <MenuIcon />
                </IconButton>
                <Typography variant="h6" noWrap sx={{ color: activeColor, fontWeight: 'bold', fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                  {isAdmin ? 'پنل مدیریت' : 'پنل کاربری'}
                </Typography>
                {isAdmin && (
                  <Chip 
                    label="ادمین" 
                    size="small" 
                    sx={{ mr: 2, bgcolor: `${adminColor}20`, color: adminColor, display: { xs: 'none', sm: 'flex' } }}
                  />
                )}
              </Toolbar>
            </AppBar>
            <Box 
              component="nav" 
              sx={{ 
                width: { md: drawerWidth }, 
                flexShrink: { md: 0 },
                p: 0,
                m: 0
              }}
            >
              <Drawer
                variant="temporary"
                anchor="right"
                open={mobileOpen}
                onClose={() => setMobileOpen(false)}
                ModalProps={{ keepMounted: true }}
                sx={{
                  display: { xs: 'block', md: 'none' },
                  '& .MuiDrawer-paper': { 
                    boxSizing: 'border-box', 
                    width: { xs: '85%', sm: drawerWidth },
                    maxWidth: drawerWidth,
                    borderLeft: '1px dashed rgba(0,0,0,0.1)' 
                  },
                }}
              >
                {drawerContent}
              </Drawer>
              <Drawer
                variant="permanent"
                anchor="right"
                sx={{
                  display: { xs: 'none', md: 'block' },
                  '& .MuiDrawer-paper': { 
                    boxSizing: 'border-box', 
                    width: drawerWidth, 
                    borderLeft: '1px dashed rgba(145, 158, 171, 0.24)',
                    bgcolor: '#fff' 
                  },
                }}
                open
              >
                {drawerContent}
              </Drawer>
            </Box>
            <Box
              component="main"
              sx={{ 
                flexGrow: 1, 
                p: { xs: 1.5, sm: 2, md: 3 }, 
                width: { md: `calc(100% - ${drawerWidth}px)` },
                mt: { xs: 7, sm: 8, md: 0 },
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                direction: 'rtl',
                bgcolor: isAdmin ? '#FAFAFB' : '#F4F6F8'
              }}
            >
              <Box sx={{ width: '100%', maxWidth: 1200 }}>
                <PageWrapper>
                  {renderContent()}
                </PageWrapper>
              </Box>
            </Box>
          </Box>
        </StyledThemeProvider>
      </ThemeProvider>
    </CacheProvider>
  );
}

export default AC;