import React, { useState } from 'react';
import METCalculator from './METCalculator';
import LFTCalculator from './LFTCalculator';
import RatingLookup from './RatingLookup';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  Tabs,
  Tab,
  Box,
  TextField,
  Button,
  Grid,
  Paper,
  Divider,
  Alert,
  Chip,
} from '@mui/material';
import {
  Home as HomeIcon,
  Upload as UploadIcon,
  Search as SearchIcon,
  Logout as LogoutIcon,
  Calculate as CalculateIcon,
  Assessment as AssessmentIcon,
} from '@mui/icons-material';


interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`calculator-tabpanel-${index}`}
      aria-labelledby={`calculator-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `calculator-tab-${index}`,
    'aria-controls': `calculator-tabpanel-${index}`,
  };
}

const BMICalculator: React.FC = () => {
  const [tabValue, setTabValue] = useState(1); // BMI Calculator tab
  const [showRatingLookup, setShowRatingLookup] = useState(false);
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

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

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
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Life Re Underwriting Lookup Portal
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button color="inherit" startIcon={<HomeIcon />}>
              Home
            </Button>
            <Button color="inherit" startIcon={<UploadIcon />}>
              Upload Link
            </Button>
            <Button 
              color="inherit" 
              startIcon={<SearchIcon />} 
              onClick={() => setShowRatingLookup(true)}
            >
              Rating Lookup
            </Button>
            <Button color="inherit" startIcon={<LogoutIcon />}>
              Sign out
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {/* Main Content */}
        <Card>
          <CardContent>
            <Typography variant="h4" gutterBottom sx={{ mb: 3, color: '#1976d2' }}>
              Home
            </Typography>

            {/* Calculator Tabs */}
            <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
              <Tabs
                value={tabValue}
                onChange={handleTabChange}
                aria-label="calculator tabs"
                sx={{
                  '& .MuiTab-root': {
                    minHeight: 48,
                    fontSize: '1rem',
                    fontWeight: 500,
                  },
                }}
              >
                <Tab label="Met Calculator" {...a11yProps(0)} />
                <Tab label="BMI Calculator" {...a11yProps(1)} />
                <Tab label="LFT Calculator" {...a11yProps(2)} />
              </Tabs>
            </Box>

            {/* BMI Calculator Tab Panel */}
            <TabPanel value={tabValue} index={1}>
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
            </TabPanel>

            {/* Other Tab Panels */}
            <TabPanel value={tabValue} index={0}>
              <Typography variant="h6" color="text.secondary">
                <METCalculator/>              
              </Typography>
            </TabPanel>

            <TabPanel value={tabValue} index={2}>
              <Typography variant="h6" color="text.secondary">
                <LFTCalculator/>
              </Typography>
            </TabPanel>
          </CardContent>
        </Card>

        {/* Rating Lookup Dialog */}
        {showRatingLookup && (
          <Box sx={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, bgcolor: 'rgba(0, 0, 0, 0.5)', zIndex: 1200 }}>
            <Box sx={{ 
              position: 'absolute', 
              top: '50%', 
              left: '50%', 
              transform: 'translate(-50%, -50%)',
              width: '90%',
              maxWidth: 1200,
              maxHeight: '90vh',
              overflow: 'auto',
              bgcolor: 'background.paper',
              borderRadius: 1,
              boxShadow: 24,
            }}>
              <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Button onClick={() => setShowRatingLookup(false)}>Close</Button>
              </Box>
              <RatingLookup />
            </Box>
          </Box>
        )}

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

export default BMICalculator; 