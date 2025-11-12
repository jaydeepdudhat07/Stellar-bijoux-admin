'use client';

import { useEffect, useState } from 'react';
import {
  Typography,
  Paper,
  TextField,
  Button,
  Box,
  Alert,
} from '@mui/material';
import { Save } from '@mui/icons-material';
import api from '@/utils/api';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';

interface SettingsForm {
  whatsapp: string;
}

export default function SettingsForm() {
  const [loading, setLoading] = useState(false);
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
    } catch (error) {
      console.error('Error fetching settings:', error);
    }
  };

  const onSubmit = async (data: SettingsForm) => {
    setLoading(true);
    try {
      await api.put('/settings', {
        key: 'whatsapp',
        value: data.whatsapp,
        description: 'WhatsApp contact number for customer inquiries'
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
    </>
  );
}
