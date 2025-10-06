import React, { useState, ChangeEvent } from 'react';
import { Box, TextField, Button, styled } from '@mui/material';

interface SearchBoxProps {
  onSearch: (searchTerm: string) => void;
}

const SearchWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(2),
  alignItems: 'center',
  marginBottom: theme.spacing(3)
}));

const SearchBox: React.FC<SearchBoxProps> = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const handleSearchSubmit = () => {
    onSearch(searchTerm);
  };

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleSearchSubmit();
    }
  };

  return (
    <SearchWrapper>
      <TextField
        fullWidth
        placeholder="Enter disease name to search"
        value={searchTerm}
        onChange={handleSearchChange}
        onKeyPress={handleKeyPress}
        size="small"
      />
      <Button 
        variant="contained" 
        onClick={handleSearchSubmit}
        sx={{ minWidth: '100px' }}
      >
        Search
      </Button>
    </SearchWrapper>
  );
};

export default SearchBox;
