'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useLogin } from '@/hooks/useAuth';

interface LoginForm {
  username: string;
  password: string;
}

export default function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>();
  const loginMutation = useLogin();

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  const onSubmit = async (data: LoginForm) => {
    loginMutation.mutate(data, {
      onSuccess: () => {
        toast.success('Login successful!');
        router.push('/dashboard');
      },
      onError: (error: any) => {
        toast.error(error.response?.data?.message || 'Login failed');
      },
    });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: 3,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 50%, rgba(212, 175, 55, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(212, 175, 55, 0.1) 0%, transparent 50%)',
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Paper 
            elevation={24} 
            sx={{ 
              padding: { xs: 4, sm: 5, md: 6 }, 
              width: '100%',
              borderRadius: 4,
              background: 'rgba(255, 255, 255, 0.98)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Typography 
                component="h1" 
                className="script-font"
                sx={{ 
                  color: '#D4AF37',
                  fontSize: { xs: '1.75rem', sm: '2rem', md: '2.25rem' },
                  fontWeight: 700,
                  mb: 2,
                  fontFamily: 'Playball, cursive',
                }}
              >
                Stellar Bijoux
              </Typography>
              <Box
                sx={{
                  width: 60,
                  height: 4,
                  background: 'linear-gradient(90deg, #D4AF37, #F4E5C2)',
                  margin: '0 auto',
                  borderRadius: 2,
                  mb: 2,
                }}
              />
              <Typography 
                variant="body1" 
                sx={{ 
                  color: '#666',
                  fontSize: '1rem',
                  fontWeight: 400,
                }}
              >
                Admin Panel
              </Typography>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: '#999',
                  fontSize: '0.875rem',
                  mt: 0.5,
                }}
              >
                Sign in to manage your jewelry store
              </Typography>
            </Box>

            {loginMutation.isError && (
              <Alert 
                severity="error" 
                sx={{ 
                  mb: 3,
                  borderRadius: 2,
                  boxShadow: '0 2px 8px rgba(211, 47, 47, 0.2)',
                }}
              >
                {(loginMutation.error as any)?.response?.data?.message || 'Login failed'}
              </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
              <TextField
                margin="normal"
                fullWidth
                label="Username or Email"
                autoFocus
                autoComplete="username"
                {...register('username', { required: 'Username or Email is required' })}
                error={!!errors.username}
                helperText={errors.username?.message}
                sx={{
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    backgroundColor: '#fafafa',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: '#f5f5f5',
                      '& fieldset': {
                        borderColor: '#D4AF37',
                        borderWidth: 2,
                      },
                    },
                    '&.Mui-focused': {
                      backgroundColor: '#fff',
                      '& fieldset': {
                        borderColor: '#D4AF37',
                        borderWidth: 2,
                      },
                    },
                  },
                  '& .MuiInputLabel-root.Mui-focused': {
                    color: '#D4AF37',
                    fontWeight: 600,
                  },
                }}
              />
              <TextField
                margin="normal"
                fullWidth
                label="Password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                {...register('password', { required: 'Password is required' })}
                error={!!errors.password}
                helperText={errors.password?.message}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                        sx={{
                          color: '#666',
                          '&:hover': {
                            color: '#D4AF37',
                          },
                        }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    backgroundColor: '#fafafa',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: '#f5f5f5',
                      '& fieldset': {
                        borderColor: '#D4AF37',
                        borderWidth: 2,
                      },
                    },
                    '&.Mui-focused': {
                      backgroundColor: '#fff',
                      '& fieldset': {
                        borderColor: '#D4AF37',
                        borderWidth: 2,
                      },
                    },
                  },
                  '& .MuiInputLabel-root.Mui-focused': {
                    color: '#D4AF37',
                    fontWeight: 600,
                  },
                }}
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ 
                  mt: 3, 
                  mb: 2,
                  py: 1.75,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)',
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  boxShadow: '0 4px 15px rgba(212, 175, 55, 0.4)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #B8941F 0%, #D4AF37 100%)',
                    boxShadow: '0 6px 20px rgba(212, 175, 55, 0.6)',
                    transform: 'translateY(-2px)',
                  },
                  '&:active': {
                    transform: 'translateY(0)',
                  },
                  '&:disabled': {
                    background: '#e0e0e0',
                    color: '#999',
                    boxShadow: 'none',
                  },
                }}
                disabled={loginMutation.isPending}
              >
                {loginMutation.isPending ? 'Signing in...' : 'Sign In'}
              </Button>
            </Box>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}

