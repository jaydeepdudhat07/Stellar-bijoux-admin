'use client';

import { useEffect, useState } from 'react';
import {
  Typography,
  Paper,
  TextField,
  Button,
  Box,
  Alert,
  Grid,
  IconButton,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import { Save, Add, Delete, ExpandMore } from '@mui/icons-material';
import api from '@/utils/api';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';

interface Showroom {
  name: string;
  address: string;
  city: string;
  country: string;
  phone?: string;
  email?: string;
  latitude: number;
  longitude: number;
}

interface SettingsForm {
  whatsapp: string;
  showrooms: Showroom[];
}

export default function SettingsForm() {
  const [loading, setLoading] = useState(false);
  const [showrooms, setShowrooms] = useState<Showroom[]>([]);
  const [showValidation, setShowValidation] = useState(false);
  const [expandedAccordion, setExpandedAccordion] = useState<number | false>(false);
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<SettingsForm>();

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await api.get('/settings');
      if (response.data.whatsapp) {
        setValue('whatsapp', response.data.whatsapp);
      }
      if (response.data.showrooms) {
        try {
          const parsedShowrooms = JSON.parse(response.data.showrooms);
          setShowrooms(Array.isArray(parsedShowrooms) ? parsedShowrooms : []);
        } catch (e) {
          setShowrooms([]);
        }
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const addShowroom = () => {
    const newIndex = showrooms.length;
    setShowrooms([...showrooms, {
      name: '',
      address: '',
      city: '',
      country: '',
      phone: '',
      email: '',
      latitude: 0,
      longitude: 0
    }]);
    // Automatically open the newly created accordion
    setExpandedAccordion(newIndex);
  };

  const removeShowroom = (index: number) => {
    setShowrooms(showrooms.filter((_, i) => i !== index));
    // If the removed showroom was expanded, close the accordion
    if (expandedAccordion === index) {
      setExpandedAccordion(false);
    } else if (typeof expandedAccordion === 'number' && expandedAccordion > index) {
      // If a showroom before the expanded one was removed, adjust the index
      setExpandedAccordion(expandedAccordion - 1);
    }
  };

  const updateShowroom = (index: number, field: keyof Showroom, value: string | number | undefined) => {
    const updated = [...showrooms];
    updated[index] = { ...updated[index], [field]: value };
    setShowrooms(updated);
  };

  // Validation helper functions
  const validateShowroom = (showroom: Showroom): string[] => {
    const errors: string[] = [];
    
    if (!showroom.name || showroom.name.trim() === '') {
      errors.push('Showroom name is required');
    }
    
    if (!showroom.address || showroom.address.trim() === '') {
      errors.push('Address is required');
    }
    
    if (!showroom.city || showroom.city.trim() === '') {
      errors.push('City is required');
    }
    
    if (!showroom.country || showroom.country.trim() === '') {
      errors.push('Country is required');
    }
    
    if (!showroom.latitude || showroom.latitude === 0 || isNaN(showroom.latitude)) {
      errors.push('Valid latitude is required');
    } else if (showroom.latitude < -90 || showroom.latitude > 90) {
      errors.push('Latitude must be between -90 and 90');
    }
    
    if (!showroom.longitude || showroom.longitude === 0 || isNaN(showroom.longitude)) {
      errors.push('Valid longitude is required');
    } else if (showroom.longitude < -180 || showroom.longitude > 180) {
      errors.push('Longitude must be between -180 and 180');
    }
    
    if (showroom.phone && showroom.phone.trim() !== '') {
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (!phoneRegex.test(showroom.phone)) {
        errors.push('Invalid phone number format');
      }
    }
    
    if (showroom.email && showroom.email.trim() !== '') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(showroom.email)) {
        errors.push('Invalid email format');
      }
    }
    
    return errors;
  };

  const onSubmit = async (data: SettingsForm) => {
    // Show validation errors
    setShowValidation(true);
    
    // Validate all showrooms
    const validationErrors: { index: number; errors: string[] }[] = [];
    
    showrooms.forEach((showroom, index) => {
      const errors = validateShowroom(showroom);
      if (errors.length > 0) {
        validationErrors.push({ index, errors });
      }
    });

    if (validationErrors.length > 0) {
      const firstError = validationErrors[0];
      toast.error(`Showroom #${firstError.index + 1}: ${firstError.errors[0]}`);
      return;
    }

    setLoading(true);
    try {
      // Save WhatsApp
      await api.put('/settings', {
        key: 'whatsapp',
        value: data.whatsapp,
        description: 'WhatsApp contact number for customer inquiries'
      });

      // Save Showrooms
      await api.put('/settings', {
        key: 'showrooms',
        value: JSON.stringify(showrooms),
        description: 'Showroom locations and contact information'
      });

      toast.success('Settings updated successfully');
    } catch (error) {
      toast.error('Failed to update settings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Manage your store settings
      </Typography>

      <Paper sx={{ p: 3, mt: 3, maxWidth: 600 }}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Typography variant="h6" gutterBottom>
            Contact Settings
          </Typography>
          
          <Alert severity="info" sx={{ mb: 3 }}>
            Enter your WhatsApp number in international format (e.g., 919876543210 for India)
          </Alert>

          <TextField
            fullWidth
            label="WhatsApp Number"
            placeholder="919876543210"
            {...register('whatsapp', {
              required: 'WhatsApp number is required',
              pattern: {
                value: /^[0-9]{10,15}$/,
                message: 'Please enter a valid WhatsApp number (10-15 digits)'
              }
            })}
            error={!!errors.whatsapp}
            helperText={errors.whatsapp?.message || 'Number without + or spaces'}
            sx={{ mb: 3 }}
          />

          <Button
            type="submit"
            variant="contained"
            size="large"
            startIcon={<Save />}
            disabled={loading}
          >
            {loading ? 'Saving...' : 'Save Settings'}
          </Button>
        </form>
      </Paper>

      {/* Showrooms Section */}
      <Paper sx={{ p: 3, mt: 3, maxWidth: 1200 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h6">
            Our Showrooms
          </Typography>
          <Button
            variant="outlined"
            startIcon={<Add />}
            onClick={addShowroom}
          >
            Add Showroom
          </Button>
        </Box>

        {showrooms.length === 0 ? (
          <Alert severity="info">
            No showrooms added. Click "Add Showroom" to add a new location.
          </Alert>
        ) : (
          <Box>
            {showrooms.map((showroom, index) => (
              <Accordion
                key={index}
                expanded={expandedAccordion === index}
                onChange={(_, isExpanded) => {
                  setExpandedAccordion(isExpanded ? index : false);
                }}
                sx={{ mb: 2, border: '1px solid', borderColor: 'divider' }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMore />}
                  sx={{
                    '& .MuiAccordionSummary-content': {
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      pr: 2,
                    },
                  }}
                >
                  <Typography variant="subtitle1" fontWeight="bold">
                    {showroom.name || `Showroom #${index + 1}`}
                    {showroom.city && showroom.country && (
                      <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 2 }}>
                        - {showroom.city}, {showroom.country}
                      </Typography>
                    )}
                  </Typography>
                  <IconButton
                    color="error"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeShowroom(index);
                    }}
                    size="small"
                    sx={{ ml: 'auto', mr: 1 }}
                  >
                    <Delete />
                  </IconButton>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        required
                        label="Showroom Name"
                        value={showroom.name}
                        onChange={(e) => updateShowroom(index, 'name', e.target.value)}
                        size="small"
                        sx={{ mb: 2 }}
                        error={showValidation && (!showroom.name || showroom.name.trim() === '')}
                        helperText={showValidation && (!showroom.name || showroom.name.trim() === '') ? 'Showroom name is required' : ''}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        required
                        label="City"
                        value={showroom.city}
                        onChange={(e) => updateShowroom(index, 'city', e.target.value)}
                        size="small"
                        sx={{ mb: 2 }}
                        error={showValidation && (!showroom.city || showroom.city.trim() === '')}
                        helperText={showValidation && (!showroom.city || showroom.city.trim() === '') ? 'City is required' : ''}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        required
                        label="Country"
                        value={showroom.country}
                        onChange={(e) => updateShowroom(index, 'country', e.target.value)}
                        size="small"
                        sx={{ mb: 2 }}
                        error={showValidation && (!showroom.country || showroom.country.trim() === '')}
                        helperText={showValidation && (!showroom.country || showroom.country.trim() === '') ? 'Country is required' : ''}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Phone (Optional)"
                        value={showroom.phone || ''}
                        onChange={(e) => updateShowroom(index, 'phone', e.target.value)}
                        size="small"
                        sx={{ mb: 2 }}
                        error={showValidation && showroom.phone ? !/^[\d\s\-\+\(\)]+$/.test(showroom.phone) : false}
                        helperText={
                          showValidation && showroom.phone && !/^[\d\s\-\+\(\)]+$/.test(showroom.phone)
                            ? 'Invalid phone number format'
                            : 'Enter phone number with country code (optional)'
                        }
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Email (Optional)"
                        type="email"
                        value={showroom.email || ''}
                        onChange={(e) => updateShowroom(index, 'email', e.target.value)}
                        size="small"
                        sx={{ mb: 2 }}
                        error={showValidation && showroom.email ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(showroom.email) : false}
                        helperText={
                          showValidation && showroom.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(showroom.email)
                            ? 'Invalid email format'
                            : 'Enter valid email address (optional)'
                        }
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        required
                        label="Address"
                        multiline
                        rows={2}
                        value={showroom.address}
                        onChange={(e) => updateShowroom(index, 'address', e.target.value)}
                        size="small"
                        sx={{ mb: 2 }}
                        error={showValidation && (!showroom.address || showroom.address.trim() === '')}
                        helperText={showValidation && (!showroom.address || showroom.address.trim() === '') ? 'Address is required' : ''}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        required
                        label="Latitude"
                        type="number"
                        value={showroom.latitude || ''}
                        onChange={(e) => updateShowroom(index, 'latitude', e.target.value ? parseFloat(e.target.value) : 0)}
                        size="small"
                        sx={{ mb: 2 }}
                        error={
                          showValidation && (
                            !showroom.latitude ||
                            showroom.latitude === 0 ||
                            isNaN(showroom.latitude) ||
                            showroom.latitude < -90 ||
                            showroom.latitude > 90
                          )
                        }
                        helperText={
                          showValidation
                            ? !showroom.latitude || showroom.latitude === 0 || isNaN(showroom.latitude)
                              ? 'Latitude is required'
                              : showroom.latitude < -90 || showroom.latitude > 90
                              ? 'Latitude must be between -90 and 90'
                              : 'Enter latitude coordinate (e.g., 21.1702)'
                            : 'Enter latitude coordinate (e.g., 21.1702)'
                        }
                        inputProps={{ step: 'any' }}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        required
                        label="Longitude"
                        type="number"
                        value={showroom.longitude || ''}
                        onChange={(e) => updateShowroom(index, 'longitude', e.target.value ? parseFloat(e.target.value) : 0)}
                        size="small"
                        sx={{ mb: 2 }}
                        error={
                          showValidation && (
                            !showroom.longitude ||
                            showroom.longitude === 0 ||
                            isNaN(showroom.longitude) ||
                            showroom.longitude < -180 ||
                            showroom.longitude > 180
                          )
                        }
                        helperText={
                          showValidation
                            ? !showroom.longitude || showroom.longitude === 0 || isNaN(showroom.longitude)
                              ? 'Longitude is required'
                              : showroom.longitude < -180 || showroom.longitude > 180
                              ? 'Longitude must be between -180 and 180'
                              : 'Enter longitude coordinate (e.g., 72.8311)'
                            : 'Enter longitude coordinate (e.g., 72.8311)'
                        }
                        inputProps={{ step: 'any' }}
                      />
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        )}

        <Button
          type="button"
          variant="contained"
          size="large"
          startIcon={<Save />}
          disabled={loading}
          onClick={handleSubmit(onSubmit)}
          sx={{ mt: 2 }}
        >
          {loading ? 'Saving...' : 'Save Showrooms'}
        </Button>
      </Paper>
    </>
  );
}
