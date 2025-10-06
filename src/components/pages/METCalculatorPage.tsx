import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  IconButton,
  Box,
  Button,
  Avatar,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Home as HomeIcon,
  Upload as UploadIcon,
  Search as SearchIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';
import METCalculator from '../METCalculator';

const METCalculatorPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Navigation Bar */}
      <AppBar position="static" elevation={0} sx={{ backgroundColor: '#2e7d32' }}>
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => navigate('/')}
            sx={{ mr: 2 }}
          >
            <ArrowBackIcon />
          </IconButton>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <Avatar
              src="/gicReImage.jpg"
              alt="GIC Re Logo"
              sx={{ 
                width: 32, 
                height: 32, 
                mr: 2,
                border: '2px solid white',
                borderRadius: 1
              }}
            />
            <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
              MET Calculator
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button color="inherit" startIcon={<HomeIcon />} onClick={() => navigate('/')}>
              Home
            </Button>
            <Button color="inherit" startIcon={<UploadIcon />}>
              Upload Link
            </Button>
            <Button color="inherit" startIcon={<SearchIcon />}>
              Rating Lookup
            </Button>
            <Button color="inherit" startIcon={<LogoutIcon />}>
              Sign out
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <METCalculator />
      </Container>
    </Box>
  );
};

export default METCalculatorPage;