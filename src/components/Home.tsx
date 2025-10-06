import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  AppBar,
  Toolbar,
  Paper,
  Chip,
  Avatar,
} from '@mui/material';
import {
  Calculate as CalculateIcon,
  Assessment as AssessmentIcon,
  Science as ScienceIcon,
  Home as HomeIcon,
  Upload as UploadIcon,
  Search as SearchIcon,
  Logout as LogoutIcon,
  TrendingUp as TrendingUpIcon,
  MonitorHeart as MonitorHeartIcon,
  LocalHospital as LocalHospitalIcon,
} from '@mui/icons-material';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const calculatorCards = [
    {
      title: 'BMI Calculator',
      description: 'Calculate Body Mass Index and get health insights',
      icon: <MonitorHeartIcon sx={{ fontSize: 60, color: '#1976d2' }} />,
      color: '#1976d2',
      path: '/bmi-calculator',
    },
    {
      title: 'MET Calculator',
      description: 'Metabolic Equivalent of Task calculator for physical activities',
      icon: <TrendingUpIcon sx={{ fontSize: 60, color: '#2e7d32' }} />,
      color: '#2e7d32',
      path: '/met-calculator',
    },
    {
      title: 'LFT Calculator',
      description: 'Liver Function Test calculator and analysis',
      icon: <LocalHospitalIcon sx={{ fontSize: 60, color: '#ed6c02' }} />,
      color: '#ed6c02',
      path: '/lft-calculator',
    },
  ];

  const handleCalculatorClick = (path: string) => {
    navigate(path);
  };

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Navigation Bar */}
      <AppBar position="static" elevation={0} sx={{ backgroundColor: '#1976d2' }}>
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Avatar
              src="/gicReImage.jpg"
              alt="GIC Re Logo"
              sx={{ 
                width: 40, 
                height: 40, 
                mr: 2,
                border: '2px solid white',
                borderRadius: 1
              }}
            />
            <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
              Life Re Underwriting Lookup Portal
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button color="inherit" startIcon={<HomeIcon />} sx={{ fontWeight: 600 }}>
              Home
            </Button>
            <Button color="inherit" startIcon={<UploadIcon />} sx={{ fontWeight: 600 }}>
              Upload Link
            </Button>
            <Button color="inherit" startIcon={<SearchIcon />} sx={{ fontWeight: 600 }}>
              Rating Lookup
            </Button>
            <Button color="inherit" startIcon={<LogoutIcon />} sx={{ fontWeight: 600 }}>
              Sign out
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 6, mb: 6 }}>
        {/* Welcome Section */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography 
            variant="h3" 
            component="h1" 
            gutterBottom 
            sx={{ 
              fontWeight: 700, 
              color: '#1976d2',
              mb: 2,
              background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Welcome to Calculator Suite
          </Typography>
          <Typography 
            variant="h6" 
            color="text.secondary" 
            sx={{ maxWidth: 600, mx: 'auto', lineHeight: 1.6 }}
          >
            Choose from our comprehensive set of health and medical calculators 
            to assess various health metrics and generate detailed reports.
          </Typography>
        </Box>

        {/* Calculator Cards */}
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, 
          gap: 4, 
          mb: 6 
        }}>
          {calculatorCards.map((calculator, index) => (
            <Card
              key={index}
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease-in-out',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 24px rgba(0, 0, 0, 0.15)',
                },
              }}
              onClick={() => handleCalculatorClick(calculator.path)}
            >
              <CardContent sx={{ flexGrow: 1, textAlign: 'center', p: 4 }}>
                <Box sx={{ mb: 3 }}>
                  {calculator.icon}
                </Box>
                <Typography 
                  variant="h5" 
                  component="h2" 
                  gutterBottom 
                  sx={{ 
                    fontWeight: 600, 
                    color: calculator.color,
                    mb: 2 
                  }}
                >
                  {calculator.title}
                </Typography>
                <Typography 
                  variant="body1" 
                  color="text.secondary" 
                  sx={{ 
                    mb: 3, 
                    lineHeight: 1.6,
                    minHeight: 48,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {calculator.description}
                </Typography>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<CalculateIcon />}
                  sx={{
                    backgroundColor: calculator.color,
                    '&:hover': {
                      backgroundColor: calculator.color,
                      opacity: 0.9,
                    },
                    px: 4,
                    py: 1.5,
                    borderRadius: 2,
                    textTransform: 'none',
                    fontWeight: 600,
                  }}
                >
                  Open Calculator
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* Features Section */}
        <Paper elevation={2} sx={{ p: 4, mb: 4, borderRadius: 3 }}>
          <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 600, color: '#1976d2', mb: 3 }}>
            Why Choose Our Calculator Suite?
          </Typography>
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, 
            gap: 3 
          }}>
            <Box sx={{ textAlign: 'center' }}>
              <Chip
                icon={<AssessmentIcon />}
                label="Accurate Calculations"
                color="primary"
                sx={{ mb: 2, px: 2, py: 1, fontSize: '1rem' }}
              />
              <Typography variant="body2" color="text.secondary">
                Based on medical standards and research-backed formulas
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Chip
                icon={<ScienceIcon />}
                label="Comprehensive Analysis"
                color="secondary"
                sx={{ mb: 2, px: 2, py: 1, fontSize: '1rem' }}
              />
              <Typography variant="body2" color="text.secondary">
                Detailed reports with health insights and recommendations
              </Typography>
            </Box>
            <Box sx={{ textAlign: 'center' }}>
              <Chip
                icon={<CalculateIcon />}
                label="Easy to Use"
                color="success"
                sx={{ mb: 2, px: 2, py: 1, fontSize: '1rem' }}
              />
              <Typography variant="body2" color="text.secondary">
                Intuitive interface designed for healthcare professionals
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Footer */}
        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
            <Avatar
              src="/gicReImage.jpg"
              alt="GIC Re Logo"
              sx={{ 
                width: 32, 
                height: 32, 
                mr: 1,
                border: '1px solid #ccc',
                borderRadius: 1
              }}
            />
            <Typography variant="h6" color="text.primary" sx={{ fontWeight: 600 }}>
              GIC Re
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            © 2025 - GIC Re. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;