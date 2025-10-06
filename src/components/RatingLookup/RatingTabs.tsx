import React, { useState } from 'react';
import { Box, Tabs, Tab, styled } from '@mui/material';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanelContent = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  borderBottom: `1px solid ${theme.palette.divider}`,
  marginBottom: theme.spacing(2),
}));

const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`rating-tabpanel-${index}`}
      aria-labelledby={`rating-tab-${index}`}
      {...other}
    >
      {value === index && <TabPanelContent>{children}</TabPanelContent>}
    </div>
  );
};

const RatingTabs: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setSelectedTab(newValue);
  };

  return (
    <Box>
      <StyledTabs 
        value={selectedTab} 
        onChange={handleTabChange}
        aria-label="rating lookup tabs"
      >
        <Tab label="Disease Rating" />
        <Tab label="Residential Risk Class" />
        <Tab label="Occupational Risk Class" />
        <Tab label="Avocational Risk Class" />
      </StyledTabs>

      <TabPanel value={selectedTab} index={0}>
        Disease Rating Content
      </TabPanel>
      <TabPanel value={selectedTab} index={1}>
        Residential Risk Class Content
      </TabPanel>
      <TabPanel value={selectedTab} index={2}>
        Occupational Risk Class Content
      </TabPanel>
      <TabPanel value={selectedTab} index={3}>
        Avocational Risk Class Content
      </TabPanel>
    </Box>
  );
};

export default RatingTabs;