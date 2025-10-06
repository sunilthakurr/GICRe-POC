import React, { useState, useEffect, ChangeEvent } from 'react';
import {
  Container,
  TextField,
  Divider,
  Button,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Box,
  Alert,
  SelectChangeEvent,
} from '@mui/material';
import { Calculate as CalculateIcon, Assessment as AssessmentIcon } from '@mui/icons-material';
import { TextFieldProps } from '@mui/material/TextField';
import { SelectProps } from '@mui/material/Select';

interface FormData {
  ratingNumber: string;
  age: string;
  gender: string;
  familyHistory: string;
  smoking: string;
  height: string;
  weight: string;
  bmi: string;
  waistCircumference: string;
  systolicBP: string;
  diastolicBP: string;
  totalCholesterol: string;
  hdl: string;
  triglycerides: string;
  isDiabetic: string;
  fastingGlucose: string;
  hba1c: string;
  diabetesDuration: string;
  diabetesComplications: string;
  diabetesTreatment: string;
  nephropathy: string;
  neuropathy: string;
  retinopathy: string;
  totalRating: string;
}

interface ValidationRule {
  min: number;
  max: number;
  label: string;
}

interface ValidationError {
  field: string;
  message: string;
}

const validationRules: { [key: string]: ValidationRule } = {
  age: { min: 18, max: 100, label: 'Age' },
  height: { min: 100, max: 250, label: 'Height' }, // cm
  weight: { min: 27, max: 250, label: 'Weight' }, // kg
  waistCircumference: { min: 20, max: 500, label: 'Waist Circumference' }, // cm
  systolicBP: { min: 70, max: 280, label: 'Systolic Blood Pressure' }, // mmHg
  diastolicBP: { min: 30, max: 150, label: 'Diastolic Blood Pressure' }, // mmHg
  totalCholesterol: { min: 38, max: 800, label: 'Total Cholesterol' }, // mg/dL
  hdl: { min: 10, max: 300, label: 'HDL' }, // mg/dL
  triglycerides: { min: 10, max: 2000, label: 'Triglycerides' }, // mg/dL
  fastingGlucose: { min: 20, max: 540, label: 'Fasting Glucose' }, // mg/dL
  hba1c: { min: 4, max: 15, label: 'HbA1c' }, // %
  diabetesDuration: { min: 0, max: 100, label: 'Diabetes Duration' } // years
};

const initialFormData: FormData = {
  ratingNumber: '',
  age: '',
  gender: '',
  familyHistory: '',
  smoking: '',
  height: '',
  weight: '',
  bmi: '',
  waistCircumference: '',
  systolicBP: '',
  diastolicBP: '',
  totalCholesterol: '',
  hdl: '',
  triglycerides: '',
  isDiabetic: 'No',
  fastingGlucose: '',
  hba1c: '',
  diabetesDuration: '',
  diabetesComplications: '',
  diabetesTreatment: '',
  nephropathy: 'No Protienuria',
  neuropathy: 'No Neuropathy',
  retinopathy: 'No Retinopathy',
  totalRating: ''
};

const METCalculator: React.FC = () => {
  const [formData, setFormData] = useState<FormData>(initialFormData);

  

  const handleInputChange = (field: keyof FormData) => (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | { value: string; name: string }>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handleSelectChange = (field: keyof FormData) => (
    event: SelectChangeEvent
  ) => {
    const newValue = event.target.value;
    setFormData(prev => {
      const updatedData = {
        ...prev,
        [field]: newValue
      };

      // Reset related fields when changing selections
      if (field === 'isDiabetic' && newValue === 'No') {
        updatedData.diabetesDuration = '';
        updatedData.fastingGlucose = '';
        updatedData.hba1c = '';
        updatedData.nephropathy = '';
        updatedData.neuropathy = '';
        updatedData.retinopathy = '';
      }

      return updatedData;
    });
  };

  const calculateBMI = () => {
    const height = parseFloat(formData.height) / 100; // Convert cm to meters
    const weight = parseFloat(formData.weight);
    
    if (height > 0 && weight > 0) {
      const bmi = (weight / (height * height)).toFixed(1);
      setFormData(prev => ({
        ...prev,
        bmi
      }));
    }
  };

  const handleCalculate = () => {
    // Implement MET calculation logic here
    calculateBMI();
  };

  const handleSubmit = () => {
    // Implement report generation logic here
  };

  const handleRefresh = () => {
    setFormData(initialFormData);
  };


  return (
    <Container>
      <Box component="form" sx={{ mt: 3 }}>
        <Button variant="outlined" sx={{ display:'flex', justifyContent:"flex-end", mb: 3 }} startIcon={<AssessmentIcon />} onClick={handleRefresh}>New Query</Button>
        
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
          {/* Personal Information */}
          <Box sx={{ flexBasis: { xs: '100%', sm: '45%', md: '30%' } }}>
            <TextField
              fullWidth
              label="Rating/Application Number"
              value={formData.ratingNumber}
              onChange={handleInputChange('ratingNumber')}
            />
          </Box>
          <Box sx={{ flexBasis: { xs: '100%', sm: '45%', md: '30%' } }}>
            <TextField
              fullWidth
              label="Age (In Years)"
              type="number"
              value={formData.age}
              onChange={handleInputChange('age')}
            />
          </Box>
          <Box sx={{ flexBasis: { xs: '100%', sm: '45%', md: '30%' } }}>
            <FormControl fullWidth>
              <InputLabel>Gender</InputLabel>
              <Select
                value={formData.gender}
                label="Gender"
                onChange={handleSelectChange('gender')}
              >
                <MenuItem value="male">Male</MenuItem>
                <MenuItem value="female">Female</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Family History and Smoking */}
          <Box sx={{ flexBasis: { xs: '100%', sm: '45%' } }}>
            <FormControl fullWidth>
              <InputLabel>Family History of Cardiovascular Event</InputLabel>
              <Select
                value={formData.familyHistory}
                label="Family History of Cardiovascular Event"
                onChange={handleSelectChange('familyHistory')}
              >
                <MenuItem value="yes">Yes</MenuItem>
                <MenuItem value="no">No</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box sx={{ flexBasis: { xs: '100%', sm: '45%' } }}>
            <FormControl fullWidth>
              <InputLabel>Smoking</InputLabel>
              <Select
                value={formData.smoking}
                label="Smoking"
                onChange={handleSelectChange('smoking')}
              >
                <MenuItem value="yes">Yes</MenuItem>
                <MenuItem value="no">No</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* BMI Section */}
          
          <Box sx={{ width: '100%' }}>
            <Typography variant="h6" sx={{ mt: 2, mb: 2 }}>BMI</Typography>
          </Box>
          <Box sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="Height (in cm)"
              type="number"
              value={formData.height}
              onChange={handleInputChange('height')}
            />
          </Box>
          <Box sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="Weight (in kg)"
              type="number"
              value={formData.weight}
              onChange={handleInputChange('weight')}
            />
          </Box>
          <Box sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="BMI"
              value={formData.bmi}
              InputProps={{ readOnly: true }}
            />
          </Box>
          <Box sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="Waist / Abdomen (in cm)"
              value={formData.waistCircumference}
              onChange={handleInputChange('waistCircumference')}
            />
          </Box>

          {/* Blood Pressure */}
          
          <Box sx={{ width: '100%' }}>
            <Typography variant="h6" sx={{ mt: 2, mb: 2 }}>Blood Pressure</Typography>
          </Box>
          <Box sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="Systolic Blood Pressure (mmHg)"
              type="number"
              value={formData.systolicBP}
              onChange={handleInputChange('systolicBP')}
            />
          </Box>
          <Box sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="Diastolic Blood Pressure (mmHg)"
              type="number"
              value={formData.diastolicBP}
              onChange={handleInputChange('diastolicBP')}
             
            />
          </Box>

          {/* Lipids */}
          
          <Box sx={{ width: '100%' }}>
            <Typography variant="h6" sx={{ mt: 2, mb: 2 }}>LIPIDS</Typography>
          </Box>
          <Box sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="Total Cholesterol (mg/dL)"
              type="number"
              value={formData.totalCholesterol}
              onChange={handleInputChange('totalCholesterol')}
            />
          </Box>
          <Box sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="HDL (mg/dL)"
              type="number"
              value={formData.hdl}
              onChange={handleInputChange('hdl')}
            />
          </Box>
          <Box sx={{ width: '100%' }}>
            <TextField
              fullWidth
              label="Triglycerides (mg/dL)"
              type="number"
              value={formData.triglycerides}
              onChange={handleInputChange('triglycerides')}
            />
          </Box>

          {/* Diabetes */}
          
          <Box sx={{ width: '100%' }}>
            <Typography variant="h6" sx={{ mt: 2, mb: 2 }}>
              Diabetes
            </Typography>
          </Box>

          <Box sx={{ width: '100%' }}>
            <FormControl fullWidth>
              <InputLabel>Is applicant diabetic?</InputLabel>
              <Select
                    value={formData.isDiabetic}
                    label="Is applicant diabetic?"
                    onChange={handleSelectChange('isDiabetic')}>
              <MenuItem value="Yes">Yes</MenuItem>
                           
              <MenuItem value="No">No</MenuItem>
             </Select>
           </FormControl>
          </Box>
          {/* ✅ Conditionally render fields only if Yes is selected */}
          {formData.isDiabetic === 'Yes' && (
            <>
            <Box sx={{ width: '100%', mt: 2 }}>
            <TextField
            fullWidth
            label="Duration of Diabetes (years)"
            type="number"
            value={formData.diabetesDuration}
            onChange={handleInputChange('diabetesDuration')}/>
            </Box>
            <Box sx={{ width: '100%', mt: 2 }}>
             <TextField
              fullWidth
              label="Current Treatment"
              value={formData.diabetesTreatment}
              onChange={handleInputChange('diabetesTreatment')}/>
            </Box>
            <Box sx={{ width: '100%', mt: 2 }}>
        
            </Box>
              <Box sx={{ width: '100%' }}>
                <TextField
                 fullWidth
                 label="Fasting Glucose (mg/dL)"
                 type="number"
                 value={formData.fastingGlucose}
                 onChange={handleInputChange('fastingGlucose')}
              />
          
              </Box>
              
            <Box sx={{ width: '100%' }}>
              <TextField
                fullWidth
                label="HbA1c"
                type="number"
                value={formData.hba1c}
                onChange={handleInputChange('hba1c')}
              />
              
            </Box>

            {/* Complications */}
            <Box sx={{ width: '100%' }}>
              <Typography variant="h6" sx={{ mt: 2, mb: 2 }}>Complications</Typography>
            </Box>
            <Box sx={{ width: '100%' }}>
              <FormControl fullWidth>
                <InputLabel>Nephropathy</InputLabel>
                <Select
                  value={formData.nephropathy}
                  label="Nephropathy"
                  onChange={handleSelectChange('nephropathy')}
                >
                  <MenuItem value="No Protienuria">No Protienuria</MenuItem>
                  <MenuItem value="Mild Protienuria">Mild Protienuria</MenuItem>
                  <MenuItem value="Trace Protienuria">Trace Protienuria</MenuItem>
                  <MenuItem value="More than Mild Protienuria">More than Mild Protienuria</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ width: '100%' }}>
              <FormControl fullWidth>
                <InputLabel>Neuropathy</InputLabel>
                <Select
                  value={formData.neuropathy}
                  label="Neuropathy"
                  onChange={handleSelectChange('neuropathy')}
                >
                  <MenuItem value="No Neuropathy">No Neuropathy</MenuItem>
                  <MenuItem value="Peripheral Mild">Peripheral Mild</MenuItem>
                  <MenuItem value="Peripheral Severe">Peripheral Severe</MenuItem>
                  <MenuItem value="Autonomic">Autonomic</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ width: '100%' }}>
              <FormControl fullWidth>
                <InputLabel>Retinopathy</InputLabel>
                <Select
                  value={formData.retinopathy}
                  label="Retinopathy"
                  onChange={handleSelectChange('retinopathy')}
                >
                  <MenuItem value="No Retinopathy">No Retinopathy</MenuItem>
                  <MenuItem value="Non-Proliferative(Mild)">Non-Proliferative(Mild)</MenuItem>
                  <MenuItem value="Non-Proliferative(Moderate)">Non-Proliferative(Moderate)</MenuItem>
                  <MenuItem value="Non-Proliferative(Severe)">Non-Proliferative(Severe)</MenuItem>
                  <MenuItem value="Proliferative">Proliferative</MenuItem>
                </Select>
              </FormControl>
            </Box>
             </>
)}
          

          {/* Total Rating and Buttons */}
         
          <Box sx={{ width: '100%' }}>
            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
              <Button variant="contained" onClick={handleCalculate} startIcon={<CalculateIcon />}>
                Calculate
              </Button>
              <Button variant="contained" color="secondary" onClick={handleSubmit} startIcon={<AssessmentIcon />}>
                Submit & Generate Report
              </Button>
              <TextField
                label="TOTAL RATING"
                value={formData.totalRating}
                InputProps={{ readOnly: true }}
                sx={{ ml: 'auto', width: 150 }}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};

export default METCalculator;
