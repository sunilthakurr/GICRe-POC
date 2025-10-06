import React from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  styled
} from '@mui/material';

interface SearchResult {
  diseaseName: string;
  ratingClass: string;
  riskFactor: string;
  description: string;
}

interface SearchResultsProps {
  results: SearchResult[];
}

const NoResults = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  textAlign: 'center',
  color: theme.palette.text.secondary
}));

const SearchResults: React.FC<SearchResultsProps> = ({ results }) => {
  if (results.length === 0) {
    return (
      <NoResults>
        <Typography variant="body1">
          No results found. Please try a different search term.
        </Typography>
      </NoResults>
    );
  }

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Disease Name</TableCell>
            <TableCell>Rating Class</TableCell>
            <TableCell>Risk Factor</TableCell>
            <TableCell>Description</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {results.map((result, index) => (
            <TableRow key={index}>
              <TableCell>{result.diseaseName}</TableCell>
              <TableCell>{result.ratingClass}</TableCell>
              <TableCell>{result.riskFactor}</TableCell>
              <TableCell>{result.description}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default SearchResults;