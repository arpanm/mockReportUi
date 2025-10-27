import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Breadcrumbs, Link, Typography } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import {
  setCurrentLevel,
  setSelectedRegion,
  setSelectedState,
  setSelectedDistrict,
  setSelectedDistributor
} from '../../store/slices/mapDataSlice';

const BreadcrumbNavigation = () => {
  const dispatch = useDispatch();
  const {
    currentLevel,
    selectedRegion,
    selectedState,
    selectedDistrict,
    selectedDistributor
  } = useSelector((state) => state.mapData);

  const handleClick = (level) => {
    switch (level) {
      case 'country':
        dispatch(setCurrentLevel('country'));
        dispatch(setSelectedRegion(null));
        break;
      case 'region':
        dispatch(setCurrentLevel('region'));
        dispatch(setSelectedState(null));
        break;
      case 'state':
        dispatch(setCurrentLevel('state'));
        dispatch(setSelectedDistrict(null));
        break;
      case 'district':
        dispatch(setCurrentLevel('district'));
        dispatch(setSelectedDistributor(null));
        break;
      default:
        break;
    }
  };

  return (
    <Breadcrumbs
      separator={<NavigateNextIcon fontSize="small" />}
      aria-label="breadcrumb"
    >
      <Link
        component="button"
        variant="body1"
        color={currentLevel === 'country' ? 'text.primary' : 'inherit'}
        onClick={() => handleClick('country')}
        underline="hover"
      >
        India
      </Link>

      {selectedRegion && (
        <Link
          component="button"
          variant="body1"
          color={currentLevel === 'region' ? 'text.primary' : 'inherit'}
          onClick={() => handleClick('region')}
          underline="hover"
        >
          {selectedRegion}
        </Link>
      )}

      {selectedState && (
        <Link
          component="button"
          variant="body1"
          color={currentLevel === 'state' ? 'text.primary' : 'inherit'}
          onClick={() => handleClick('state')}
          underline="hover"
        >
          {selectedState}
        </Link>
      )}

      {selectedDistrict && (
        <Link
          component="button"
          variant="body1"
          color={currentLevel === 'district' ? 'text.primary' : 'inherit'}
          onClick={() => handleClick('district')}
          underline="hover"
        >
          {selectedDistrict}
        </Link>
      )}

      {selectedDistributor && (
        <Typography color="text.primary">
          {selectedDistributor}
        </Typography>
      )}
    </Breadcrumbs>
  );
};

export default BreadcrumbNavigation;