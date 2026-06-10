import { useState } from 'react';
import {
  Box,
  TextField,
  Autocomplete,
  Chip,
  Paper,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { jobCategories, locations } from '../../utils/mockData';

const JobSearch = ({ onSearch, onFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    onSearch(value);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    onFilterChange({ category });
  };

  const handleLocationChange = (location) => {
    setSelectedLocation(location);
    onFilterChange({ location });
  };

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 2, mb: 2 }}>
        <TextField
          fullWidth
          placeholder="Search jobs..."
          value={searchTerm}
          onChange={(e) => handleSearchChange(e.target.value)}
          InputProps={{
            startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
          }}
        />

        <Autocomplete
          sx={{ minWidth: { xs: '100%', md: 200 } }}
          options={jobCategories}
          value={selectedCategory}
          onChange={(e, newValue) => handleCategoryChange(newValue)}
          renderInput={(params) => (
            <TextField {...params} label="Category" placeholder="All Categories" />
          )}
        />

        <Autocomplete
          sx={{ minWidth: { xs: '100%', md: 200 } }}
          options={locations}
          value={selectedLocation}
          onChange={(e, newValue) => handleLocationChange(newValue)}
          renderInput={(params) => (
            <TextField {...params} label="Location" placeholder="All Locations" />
          )}
        />
      </Box>

      {(selectedCategory || selectedLocation) && (
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          {selectedCategory && (
            <Chip
              label={`Category: ${selectedCategory}`}
              onDelete={() => {
                setSelectedCategory(null);
                onFilterChange({ category: null });
              }}
            />
          )}
          {selectedLocation && (
            <Chip
              label={`Location: ${selectedLocation}`}
              onDelete={() => {
                setSelectedLocation(null);
                onFilterChange({ location: null });
              }}
            />
          )}
        </Box>
      )}
    </Paper>
  );
};

export default JobSearch;

