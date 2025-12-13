import { useState } from "react";
import { styled } from "@mui/material/styles";
import { Box, Typography, Button, Drawer } from "@mui/material";
import { Link } from "react-router-dom";
import menu from "../icone/menu.svg";
import login from "../icone/login.svg";
import shop from "../icone/shopping-cart.svg";
import profle from "../img/prof.jpg";
const NavbarContainer = styled(Box)({
  width: "100%",
  height: "80px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
  position: "fixed",
  backgroundColor: "white",
  top: 0,
  zIndex: 1000,
});

const ActionsContainer = styled(Box)({
  width: "17svh",
  height: "5vh",
  paddingInlineStart: "1%",
  display: "flex",
  alignItems: "center",
  marginLeft:"2%",
  "@media (max-width:900px)": {
    marginLeft:"6%",
  },
  "@media (max-width:600px)": {
    marginLeft:"7%",
  },
});

const LoginButton = styled(Button)({
  height: "30px",
  color: "white",
  backgroundColor: "#18D3C9",
  borderRadius: "100px",
  marginRight:"8px",
  "&:hover": {
    backgroundColor: "#00827B"
  },
});

const LoginButtonText = styled(Typography)({
  color: "#fff",
  fontFamily: "IranSansRegular",
  fontSize: "1rem",
});

const LoginIconWrapper = styled(Box)({
  marginLeft: "4px",
  marginTop: "7px",
});

const ShopIconContainer = styled(Box)({
  display: "flex",
  flexDirection: "row",
});

const ShopIconBadge = styled(Box)({
  width: "2vh",
  height: "2vh",
  marginTop: "1.5vh",
  marginLeft: "-1.3vh",
  borderRadius: "100vh",
  backgroundColor: "#18D3C9",
});

const MobileMenuContainer = styled(Box)({
  display: "none",
  "@media (max-width:700px)": {
    display: "flex",
    width: "32px",
    height: "32px",
    marginRight: "5%",
  },
});

const MobileMenuIcon = styled("img")({
  cursor: "pointer",
});

const DesktopMenuContainer = styled(Box)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "32px",
  paddingRight: "6vh",
  whiteSpace: "nowrap",
  flexWrap: "nowrap",
  "@media (max-width:700px)": {
    display: "none",
  },
});

const DesktopMenuItem = styled(Button)({
  fontFamily: "IranSansRegular",
  fontSize: "1.1rem",
  color: "#303838",
  backgroundColor: "transparent",
  borderRadius: "8px",
  position: "relative",
  transition: "all 0.3s ease",
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: "4px",
    left: 0,
    width: "0",
    height: "2px",
    backgroundColor: "#18D3C9",
    transition: "width 0.3s ease",
  },
  "&:hover::after": {
    width: "100%",
  },
  "&:hover": {
    color: "#18D3C9",
    backgroundColor: "transparent",
  },
});

const DrawerHeader = styled(Box)({
  backgroundColor: "#18D3C9",
  width: "100%",
  height: "70px",
  marginBottom: "16px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
});

const DrawerMenuItem = styled(Button)({
  fontFamily: "IranSansRegular",
  fontSize: "1.1rem",
  color: "#303838",
  backgroundColor: "white",
  width: "80%",
  margin: "8px auto",
  borderRadius: "8px",
  transition: "all 0.3s ease",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  "&:hover": {
    color: "#18D3C9",
    backgroundColor: "#EBEDED",
  },
});


const Profile = styled(Box)({
  backgroundColor:"black",
  width:"40px",
  height:"40px",
  borderRadius:"40px",
  marginRight:"8px",
  cursor: "pointer",
})


function Nav() {
  const [openDrawermenu, setOpenDrawermenu] = useState(false);
  const [isProfileDrawerOpen, setProfileDrawerOpen] = useState(false); 
  const [active, setActive] = useState("خانه");

  const toggleDrawermenu = (open) => () => {
    setOpenDrawermenu(open);
  };
  
  const toggleProfileDrawer = (open) => () => {
    setProfileDrawerOpen(open);
  };

  const menuItems = [
    { title: "بلاگ", link: "/blog" },
    { title: "درباره ما", link: "/about" },
    { title: "کد ادیتور", link: "/editor" },
    { title: "دوره‌ها", link: "/courses" },
    { title: "خانه", link: "/" },

  ];
  
  const profileMenuItems = [
    { title: "حساب کاربری", link: "/profile" },
    { title: "سفارش‌های من", link: "/orders" },
    { title: "تنظیمات", link: "/settings" },
    { title: "خروج", link: "/logout" },
  ];
  const sighnup = true;

  return (
    <NavbarContainer>
      <ActionsContainer>
        {sighnup ? (
          <Profile onClick={toggleProfileDrawer(true)}>
            <img src={profle} style={{
              width:"100%",
              borderRadius:"100px"
            }}/>
          </Profile>
        ) : (
          <LoginButton>
            <Box display="flex" alignItems="center">
              <LoginButtonText>
                <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
                  ورود
                </Link>
              </LoginButtonText>
              <LoginIconWrapper>
                <img src={login} alt="login" />
              </LoginIconWrapper>
            </Box>
          </LoginButton>
        )}

        <ShopIconContainer>
          <img src={shop} alt="shop" style={{ width: "3.5vh", height: "3.5vh" }} />
          <ShopIconBadge />
        </ShopIconContainer>
      </ActionsContainer>

      <MobileMenuContainer>
        <Box onClick={toggleDrawermenu(true)} sx={{ cursor: "pointer" }}>
          <MobileMenuIcon src={menu} alt="menu" />
        </Box>
      </MobileMenuContainer>

      <DesktopMenuContainer>
        {menuItems.map((item) => (
          <DesktopMenuItem key={item.title} onClick={() => setActive(item.title)}>
            <Link to={item.link} style={{ color: "inherit", textDecoration: "none" }}>
              {item.title}
            </Link>
          </DesktopMenuItem>
        ))}
      </DesktopMenuContainer>
      <Drawer anchor="right" open={openDrawermenu} onClose={toggleDrawermenu(false)}>
        <Box sx={{ width: '25vh' }} role="presentation">
            <DrawerHeader>
              <img style={{ width: "100%", height: "100%", objectFit: 'cover' }} src="unnamed (3).jpg" alt="Logo" />
            </DrawerHeader>

            {menuItems.map((item) => (
              <DrawerMenuItem
                key={item.title}
                onClick={() => {
                  setActive(item.title);
                  setOpenDrawermenu(false);
                }}
              >
                <Link to={item.link} style={{ color: "inherit", textDecoration: "none", width: '100%' }}>
                  {item.title}
                </Link>
              </DrawerMenuItem>
            ))}
        </Box>
      </Drawer>
      <Drawer anchor="left" open={isProfileDrawerOpen} onClose={toggleProfileDrawer(false)}>
        <Box sx={{ width: 250 }} role="presentation">
            <DrawerHeader>
              <Typography variant="h6" sx={{ color: 'white', fontFamily: "IranSansRegular" }}>
                پروفایل کاربری
              </Typography>
            </DrawerHeader>

            {profileMenuItems.map((item) => (
              <DrawerMenuItem
                key={item.title}
                onClick={toggleProfileDrawer(false)}
              >
                <Link to={item.link} style={{ color: "inherit", textDecoration: "none", width: '100%' }}>
                  {item.title}
                </Link>
              </DrawerMenuItem>
            ))}
        </Box>
      </Drawer>
    </NavbarContainer>
  );
}

export default Nav;