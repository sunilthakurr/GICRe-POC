import React, { useState } from 'react';
import { Container, Box, Paper } from '@mui/material';
import SearchBox from './SearchBox';
import RatingTabs from './RatingTabs';
import SearchResults from './SearchResults';

interface SearchResult {
  diseaseName: string;
  ratingClass: string;
  riskFactor: string;
  description: string;
}

const RatingLookup: React.FC = () => {
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);

  const handleSearch = (searchTerm: string) => {
    // TODO: Implement actual API call to fetch results
    // This is just mock data for demonstration
    if (searchTerm.trim()) {
      setSearchResults([
        {
          diseaseName: searchTerm,
          ratingClass: 'Class I',
          riskFactor: 'Low',
          description: 'Sample description for the disease'
        }
      ]);
    } else {
      setSearchResults([]);
    }
  };

  return (
    <Container>
      <Paper sx={{ p: 3, mt: 3 }}>
        <RatingTabs />
        <Box sx={{ mt: 3 }}>
          <SearchBox onSearch={handleSearch} />
          <SearchResults results={searchResults} />
        </Box>
      </Paper>
    </Container>
  );
};

export default RatingLookup;