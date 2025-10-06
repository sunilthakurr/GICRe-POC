import React, { useState } from 'react';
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
  Calculate as CalculateIcon,
  Assessment as AssessmentIcon,
} from '@mui/icons-material';

import { TextFieldProps } from '@mui/material/TextField';
import { SelectProps } from '@mui/material/Select';
import { ChangeEvent } from 'react';
import { SelectChangeEvent } from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

interface FormData {
  ratingNumber: string;
  "ast/sgot": string;
  "alt/sgpt": string;
  ggt: string;
  alkalinephosphatase: string;
  hbsag: string;
  hcvab: string;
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
  "ast/sgot": { min: 0, max: 35, label: 'AST/SGOT' },
  "alt/sgpt": { min: 0, max: 45, label: 'ALT/SGPT' }, 
  ggt: { min: 0, max: 60, label: 'GGT' }, 
  };

const LFTCalculator: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    ratingNumber: '',    
    "ast/sgot": '',
    "alt/sgpt": '',
    ggt: '',
    alkalinephosphatase: '',
    hbsag: '',
    hcvab: '',
    totalRating: ''
  });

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
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
  };

  const handleCalculate = () => {
    // Implement MET calculation logic here
    
  };



   const handleSubmit = () => {
    // Implement report generation logic here
  };

  const handleNewQuery = () => {
    setFormData({
      ratingNumber: '',
      "ast/sgot": '',
      "alt/sgpt": '',
      ggt: '',
      alkalinephosphatase: '',
      hbsag: '',
      hcvab: '',
      totalRating: ''
    });
  };

  return (
    <Container>
      <Box component="form" sx={{display:'flex',justifyContent:"flex-end", mt: 3 }} >
        <Button 
          variant="outlined" 
          sx={{ mb: 3 }} 
          startIcon={<AssessmentIcon />}
          onClick={handleNewQuery}
        >
          New Query
        </Button>
      </Box>
        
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

            {/* LFT Parameters */}
              

          

   
          
          <Box sx={{ width: '100%' }}>
            <TextField
              fullWidth
            
              label="AST/SGOT"
              type="number"
              value={formData["ast/sgot"]}
              onChange={handleInputChange("ast/sgot")}
            />
          </Box>
          <Box sx={{ width: '100%' }}>
            <TextField
              fullWidth
              
              label="ALT/SGPT"
              type="number"
              value={formData['alt/sgpt']}
              onChange={handleInputChange('alt/sgpt')}
            />
          </Box>
          
          <Box sx={{ width: '100%'}}>
            <TextField
              fullWidth 
             
              label="GGT"
              value={formData.ggt}
              type="number"
              onChange={handleInputChange('ggt')}   
              
            />
            <Box sx={{width: '100%', margin:'normal'}}>
                <TextField
                fullWidth
                margin='normal'
                label="Alkaline Phosphatase"
                value={formData.alkalinephosphatase}
                type="number"
                onChange={handleInputChange('alkalinephosphatase')}
            />
                
        <Box/>
            <Box sx={{ flexBasis: { xs: '100%', sm: '45%' } }}>
            <FormControl fullWidth margin='normal'>
              <InputLabel>Hepatitis B Virus Surface Antigen (HBsAG)</InputLabel>
              <Select
                value={formData.hbsag}
                label="Hepatitis B Virus Surface Antigen (HBsAG)"
                onChange={handleSelectChange('hbsag')}
              >
                <MenuItem value="yes">Yes</MenuItem>
                <MenuItem value="no">No</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box sx={{ flexBasis: { xs: '100%', sm: '45%' } }}>
            <FormControl fullWidth margin='normal'>
              <InputLabel>Hepatitis C Virus Antibody ( HCV AB)</InputLabel>
              <Select
                value={formData.hcvab}
                label="Hepatitis C Virus Antibody ( HCV AB)"
                onChange={handleSelectChange('hcvab')}
              >
                <MenuItem value="yes">Yes</MenuItem>
                <MenuItem value="no">No</MenuItem>
              </Select>
            </FormControl>
          </Box>
          </Box>   
          
           
                           
          {/* Total Rating and Buttons */}
          <Divider sx={{ my: 2 }} />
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

export default LFTCalculator;

