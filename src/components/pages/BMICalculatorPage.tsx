import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  Box,
  TextField,
  Button,
  Paper,
  Divider,
  Alert,
  Chip,
  IconButton,
  Avatar,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Calculate as CalculateIcon,
  Assessment as AssessmentIcon,
  Home as HomeIcon,
  Upload as UploadIcon,
  Search as SearchIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';

const BMICalculatorPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    ratingNumber: '',
    age: '',
    weight: '',
    height: '',
    bmiValue: '',
    bmiRating: '',
  });
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState<'success' | 'error'>('success');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const calculateBMI = () => {
    const weight = parseFloat(formData.weight);
    const height = parseFloat(formData.height);

    if (!weight || !height || height === 0) {
      setAlertMessage('Please enter valid weight and height values');
      setAlertSeverity('error');
      setShowAlert(true);
      return;
    }

    const heightInMeters = height / 100; // Convert cm to meters
    const bmi = weight / (heightInMeters * heightInMeters);
    const bmiValue = bmi.toFixed(1);

    let rating = '';
    if (bmi < 18.5) {
      rating = 'Underweight';
    } else if (bmi < 25) {
      rating = 'Normal Weight';
    } else if (bmi < 30) {
      rating = 'Overweight';
    } else {
      rating = 'Obese';
    }

    setFormData(prev => ({
      ...prev,
      bmiValue: bmiValue,
      bmiRating: rating,
    }));

    setAlertMessage(`BMI calculated successfully: ${bmiValue}`);
    setAlertSeverity('success');
    setShowAlert(true);
  };

  const handleSubmit = () => {
    if (!formData.ratingNumber || !formData.age || !formData.weight || !formData.height) {
      setAlertMessage('Please fill in all required fields');
      setAlertSeverity('error');
      setShowAlert(true);
      return;
    }

    if (!formData.bmiValue) {
      setAlertMessage('Please calculate BMI first');
      setAlertSeverity('error');
      setShowAlert(true);
      return;
    }

    setAlertMessage('Report generated successfully!');
    setAlertSeverity('success');
    setShowAlert(true);
  };

  const handleNewQuery = () => {
    setFormData({
      ratingNumber: '',
      age: '',
      weight: '',
      height: '',
      bmiValue: '',
      bmiRating: '',
    });
    setShowAlert(false);
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Navigation Bar */}
      <AppBar position="static" elevation={0} sx={{ backgroundColor: '#1976d2' }}>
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
              BMI Calculator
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
        <Card>
          <CardContent>
            <Typography variant="h4" gutterBottom sx={{ mb: 3, color: '#1976d2' }}>
              BMI Calculator
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                <Button
                  variant="outlined"
                  onClick={handleNewQuery}
                  startIcon={<CalculateIcon />}
                >
                  New Query
                </Button>
              </Box>

              {/* Alert Messages */}
              {showAlert && (
                <Alert
                  severity={alertSeverity}
                  onClose={() => setShowAlert(false)}
                >
                  {alertMessage}
                </Alert>
              )}

              {/* Form Fields */}
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <TextField
                    fullWidth
                    label="Rating/Application Number"
                    value={formData.ratingNumber}
                    onChange={(e) => handleInputChange('ratingNumber', e.target.value)}
                    variant="outlined"
                    sx={{ minWidth: 250, flex: 1 }}
                  />
                  <TextField
                    fullWidth
                    label="Age"
                    type="number"
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                    variant="outlined"
                    sx={{ minWidth: 250, flex: 1 }}
                  />
                </Box>

                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <TextField
                    fullWidth
                    label="Weight (kg)"
                    type="number"
                    value={formData.weight}
                    onChange={(e) => handleInputChange('weight', e.target.value)}
                    variant="outlined"
                    sx={{ minWidth: 250, flex: 1 }}
                  />
                  <TextField
                    fullWidth
                    label="Height (cm)"
                    type="number"
                    value={formData.height}
                    onChange={(e) => handleInputChange('height', e.target.value)}
                    variant="outlined"
                    sx={{ minWidth: 250, flex: 1 }}
                  />
                </Box>

                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <TextField
                    fullWidth
                    label="BMI Value"
                    value={formData.bmiValue}
                    variant="outlined"
                    InputProps={{ readOnly: true }}
                    sx={{ minWidth: 250, flex: 1 }}
                  />
                  <TextField
                    fullWidth
                    label="BMI Rating"
                    value={formData.bmiRating}
                    variant="outlined"
                    InputProps={{ readOnly: true }}
                    sx={{ minWidth: 250, flex: 1 }}
                  />
                </Box>
              </Box>

              {/* Action Buttons */}
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  onClick={calculateBMI}
                  startIcon={<CalculateIcon />}
                  sx={{ px: 4, py: 1.5 }}
                >
                  Calculate
                </Button>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  onClick={handleSubmit}
                  startIcon={<AssessmentIcon />}
                  sx={{ px: 4, py: 1.5 }}
                >
                  Submit & Generate Report
                </Button>
              </Box>

              {/* BMI Information */}
              {formData.bmiValue && (
                <Paper elevation={1} sx={{ p: 3, mt: 2, backgroundColor: '#f8f9fa' }}>
                  <Typography variant="h6" gutterBottom sx={{ color: '#1976d2' }}>
                    BMI Information
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, flexWrap: 'wrap' }}>
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        Your BMI: <strong>{formData.bmiValue}</strong>
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Category: <strong>{formData.bmiRating}</strong>
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Chip
                        label="Underweight: < 18.5"
                        size="small"
                        color={formData.bmiRating === 'Underweight' ? 'primary' : 'default'}
                      />
                      <Chip
                        label="Normal: 18.5 - 24.9"
                        size="small"
                        color={formData.bmiRating === 'Normal Weight' ? 'primary' : 'default'}
                      />
                      <Chip
                        label="Overweight: 25 - 29.9"
                        size="small"
                        color={formData.bmiRating === 'Overweight' ? 'primary' : 'default'}
                      />
                      <Chip
                        label="Obese: ≥ 30"
                        size="small"
                        color={formData.bmiRating === 'Obese' ? 'primary' : 'default'}
                      />
                    </Box>
                  </Box>
                </Paper>
              )}
            </Box>
          </CardContent>
        </Card>

        {/* Footer */}
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            © 2025 - GIC Re.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default BMICalculatorPage;