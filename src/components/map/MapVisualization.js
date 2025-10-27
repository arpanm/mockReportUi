import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Typography, CircularProgress } from '@mui/material';
import * as d3 from 'd3';
import { mapCoordinates } from '../../data/mockData';
import indiaGeoJson from '../../data/india.json';
import {
  setCurrentLevel,
  setSelectedRegion,
  setSelectedState,
  setSelectedDistrict,
  setMapData
} from '../../store/slices/mapDataSlice';

const MapVisualization = () => {
  const dispatch = useDispatch();
  const mapRef = useRef(null);
  const tooltipRef = useRef(null);
  
  const {
    currentLevel,
    selectedRegion,
    selectedState,
    selectedDistrict,
    mapData,
    loading
  } = useSelector((state) => state.mapData);

  useEffect(() => {
    // Initialize tooltip
    tooltipRef.current = d3.select(mapRef.current)
      .append('div')
      .attr('class', 'tooltip')
      .style('opacity', 0)
      .style('position', 'absolute')
      .style('background-color', 'white')
      .style('border', '1px solid #ddd')
      .style('padding', '10px')
      .style('border-radius', '4px')
      .style('pointer-events', 'none');

    return () => {
      if (tooltipRef.current) {
        tooltipRef.current.remove();
      }
    };
  }, []);

  const handleMapClick = (data) => {
    switch (currentLevel) {
      case 'country':
        dispatch(setCurrentLevel('region'));
        dispatch(setSelectedRegion(data.region));
        break;
      case 'region':
        dispatch(setCurrentLevel('state'));
        dispatch(setSelectedState(data.state));
        break;
      case 'state':
        dispatch(setCurrentLevel('district'));
        dispatch(setSelectedDistrict(data.district));
        break;
      case 'district':
        // Handle distributor level display
        break;
      default:
        break;
    }
  };

  const renderMap = () => {
    // Clear previous map
    d3.select(mapRef.current).selectAll('*').remove();

    // Set up SVG
    const width = mapRef.current.clientWidth;
    const height = mapRef.current.clientHeight;
    const svg = d3.select(mapRef.current)
      .append('svg')
      .attr('width', width)
      .attr('height', height)
      .append('g');

    // Get coordinates based on current level
    const coords = currentLevel === 'country' ? 
      { center: [78.9629, 22.5937], zoom: 4 } : 
      mapCoordinates[`${currentLevel}s`]?.[selectedRegion || selectedState || selectedDistrict] || 
      { center: [78.9629, 22.5937], zoom: 4 };

    // Set up map projection
    const projection = d3.geoMercator()
      .center(coords.center)
      .scale(width * coords.zoom / 8)
      .translate([width / 2, height / 2]);

    // Create path generator
    const path = d3.geoPath().projection(projection);

    // Draw map boundaries with colors
    svg.selectAll('path')
      .data(indiaGeoJson.features)
      .enter()
      .append('path')
      .attr('d', path)
      .attr('fill', (d, i) => getColorByMetric(currentLevel === 'country' ? d.properties.region : d.properties.name.toLowerCase()))
      .attr('stroke', '#fff')
      .attr('stroke-width', 1)
      .style('cursor', 'pointer')
      .on('mouseover', (event, d) => {
        const point = {
          id: currentLevel === 'country' ? d.properties.region : d.properties.name.toLowerCase(),
          name: d.properties.name
        };
        tooltipRef.current
          .style('opacity', 1)
          .html(getTooltipContent(point))
          .style('left', (event.pageX + 10) + 'px')
          .style('top', (event.pageY - 10) + 'px');
      })
      .on('mouseout', () => {
        tooltipRef.current.style('opacity', 0);
      })
      .on('click', (event, d) => {
        const data = {
          region: d.properties.region,
          state: d.properties.name.toLowerCase()
        };
        handleMapClick(data);
      });

    // Create circles for points
    const points = [];
    if (currentLevel === 'country') {
      Object.entries(mapCoordinates.regions).forEach(([region, data]) => {
        points.push({ id: region, coordinates: data.center, name: region });
      });
    } else if (currentLevel === 'region') {
      Object.entries(mapCoordinates.states).forEach(([state, data]) => {
        if (state.startsWith(selectedRegion)) {
          points.push({ id: state, coordinates: data.center, name: state });
        }
      });
    } else if (currentLevel === 'state') {
      Object.entries(mapCoordinates.districts).forEach(([district, data]) => {
        if (district.startsWith(selectedState)) {
          points.push({ id: district, coordinates: data.center, name: district });
        }
      });
    }

    // Add points to map
    svg.selectAll('circle')
      .data(points)
      .enter()
      .append('circle')
      .attr('cx', d => projection(d.coordinates)[0])
      .attr('cy', d => projection(d.coordinates)[1])
      .attr('r', 8)
      .attr('fill', '#1976d2')
      .attr('stroke', '#fff')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .on('mouseover', (event, d) => {
        tooltipRef.current
          .style('opacity', 1)
          .html(getTooltipContent(d))
          .style('left', (event.pageX + 10) + 'px')
          .style('top', (event.pageY - 10) + 'px');
      })
      .on('mouseout', () => {
        tooltipRef.current.style('opacity', 0);
      })
      .on('click', (event, d) => handleMapClick(d));

    // Add labels
    svg.selectAll('text')
      .data(points)
      .enter()
      .append('text')
      .attr('x', d => projection(d.coordinates)[0])
      .attr('y', d => projection(d.coordinates)[1] + 20)
      .text(d => d.name.replace(/-/g, ' '))
      .attr('text-anchor', 'middle')
      .attr('fill', '#000')
      .style('font-size', '12px');
  };

  const getColorByMetric = (id) => {
    const regionColors = {
      north: '#87CEEB',  // Light blue
      south: '#98FB98',  // Light green
      east: '#FFB6C1',   // Light pink
      west: '#DDA0DD'    // Light purple
    };
    return regionColors[id] || '#ccc';
  };

  const getTooltipContent = (point) => {
    const getUnitCount = (id) => {
      const regionUnits = {
        north: '40k units',
        south: '20k units',
        east: '20k units',
        west: '40k units',
        'maharashtra': '40k units'
      };
      return regionUnits[id] || '0 units';
    };

    return `
      <div style="text-align: center;">
        <strong>${point.name.replace(/-/g, ' ')}</strong><br/>
        ${getUnitCount(point.id)}
      </div>
    `;
  };

  useEffect(() => {
    if (mapRef.current) {
      renderMap();
    }
  }, [mapData, currentLevel]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box
      ref={mapRef}
      sx={{
        width: '100%',
        height: '100%',
        position: 'relative',
        '& svg': {
          width: '100%',
          height: '100%',
        }
      }}
    />
  );
};

export default MapVisualization;