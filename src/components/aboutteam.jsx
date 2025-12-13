import React from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  IconButton,
} from "@mui/material";

import { styled, createTheme, ThemeProvider } from "@mui/material/styles";
import { keyframes } from "@mui/system"; 
import GitHubIcon from "@mui/icons-material/GitHub";
import Nav from './Navbarr';
import Footer from './Footer';

const theme = createTheme({
  direction: "ltr",
  typography: {
    fontFamily: 'IranSansRegular, sans-serif',
  },
});

const THEME_COLOR = "#18D3C9";

const fadeInUp = keyframes`
  from {
    transform: translateY(40px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
`;

const StyledCard = styled(Card)({
  borderRadius: "16px",
  transition: "transform 0.3s ease, box-shadow 0.3s ease",
  borderTop: `4px solid ${THEME_COLOR}`,
  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
  animation: `${fadeInUp} 0.6s ease-out forwards`,
  opacity: 0,
  height: "100%",
  '&:hover': {
    transform: 'translateY(-12px)',
    boxShadow: `0 15px 30px rgba(0, 0, 0, 0.12), 0 5px 15px rgba(0, 0, 0, 0.03)`,
  },
});

const StyledLinearProgress = styled(LinearProgress)({
  height: '12px',
  borderRadius: '6px',
  backgroundColor: '#e0e0e0',
  
  '& .MuiLinearProgress-bar': {
    background: `linear-gradient(90deg, ${THEME_COLOR}, #53e7dc)`,
    borderRadius: '6px',
  },
});

const RoleTypography = styled(Typography)({
  color: '#6c757d',
  marginBottom: '2rem',
});

const GithubLink = styled(IconButton)({
  color: '#343a40',
  transition: 'color 0.3s ease, transform 0.3s ease',
  '&:hover': {
    color: THEME_COLOR,
    transform: 'scale(1.2)',
  },
});

const teamMembers = [
    {
      name: 'یاسین کولیوند',
      role: 'Frontend Developer',
      githubUsername: 'yasin-kolivand',
      animationDelay: '0.1s',
      skills: [
        { name: 'HTML5 & CSS3', value: 100 },
        { name: 'JavaScript (ES6+)', value: 50 },
        { name: 'React', value: 50 },
      ],
    },
    {
      name: 'نیما نجار زاده',
      role: 'Frontend Developer',
      githubUsername: 'nimanajarzadehps-gif',
      animationDelay: '0.3s',
      skills: [
        { name: 'HTML5 & CSS3', value: 100 },
        { name: 'JavaScript (ES6+)', value: 50 },
        { name: 'React', value: 50 },
      ],
    },
    {
      name: 'علی خزائی',
      role: 'Backend Developer',
      githubUsername: 'ali-khazaei',
      animationDelay: '0.5s',
      skills: [
        { name: 'Python', value: 80 },
        { name: 'Django & DRF', value: 75 },
        { name: 'Databases (PostgreSQL)', value: 65 },
      ],
    },
    {
      name: 'سینا حاجتی',
      role: 'Backend Developer',
      githubUsername: 'sina hajaty',
      animationDelay: '0.5s',
      skills: [
        { name: 'Python', value: 80 },
        { name: 'Django & DRF', value: 75 },
        { name: 'Databases (PostgreSQL)', value: 65 },
      ],
    },
];

function AboutTeamComponent() {
  return (
    <Box>
        <Nav/>
        <Container sx={{
            marginTop:"128px",
            marginBottom:"64px"
        }}>
            <Typography 
            component="h1" 
            variant="h2" 
            gutterBottom 
            align="center" 
            sx={{ fontWeight: 'bold', mb: 2, fontFamily: 'IranSansBold' }}
            >
            آشنایی با تیم ما
            </Typography>
            <Typography 
            variant="h6" 
            align="center" 
            color="text.secondary" 
            sx={{ mb: 8, maxWidth: '750px', mx: 'auto', lineHeight: 1.7 }}
            >
            ما تیمی از دانش‌آموزان دبیرستان علامه حلی ملارد هستیم که با اشتیاق به تکنولوژی، در حال ساخت و توسعه پروژه‌های وب مدرن هستیم.
            </Typography>

            <Grid container spacing={5} justifyContent="center" alignItems="stretch">
            {teamMembers.map((member, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                <StyledCard style={{ animationDelay: member.animationDelay }}>
                    <CardContent sx={{ textAlign: 'center', padding: { xs: '2rem', md: '2.5rem' }, display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <Box sx={{ flexGrow: 1 }}>
                        <Typography 
                        variant="h5" 
                        component="div" 
                        sx={{ fontWeight: 'bold', fontFamily: 'IranSansBold', mb: 1 }}
                        >
                        {member.name}
                        </Typography>
                        <RoleTypography variant="body1">
                        {member.role}
                        </RoleTypography>

                        <Box sx={{ mt: 3, textAlign: 'right' }}>
                        {member.skills.map((skill, skillIndex) => (
                            <Box key={skillIndex} sx={{ mb: 2.5 }}>
                            <Typography variant="body2" sx={{ mb: 1, fontWeight: '500' }}>
                                {skill.name}
                            </Typography>
                            <StyledLinearProgress variant="determinate" value={skill.value} />
                            </Box>
                        ))}
                        </Box>
                    </Box>
                    <Box sx={{mt: 3}}>
                        <a 
                            href={`https://github.com/${member.githubUsername}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            aria-label={`${member.name}'s Github Profile`}
                        >
                            <GithubLink>
                                <GitHubIcon sx={{ fontSize: '2rem' }} />
                            </GithubLink>
                        </a>
                    </Box>
                    </CardContent>
                </StyledCard>
                </Grid>
            ))}
            </Grid>
        </Container>
        <Footer/>
    </Box>
  );
}

export default function AboutTeam() {
    return (
        <ThemeProvider theme={theme}>
            <AboutTeamComponent />
        </ThemeProvider>
    )
}