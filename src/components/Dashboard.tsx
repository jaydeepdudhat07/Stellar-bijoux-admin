'use client';

import {
  Grid,
  Typography,
  Card,
  CardContent,
  Box,
  CircularProgress,
} from '@mui/material';
import {
  Category,
  ViewList,
  Diamond,
  Inventory,
} from '@mui/icons-material';
import { useStats } from '@/hooks/useStats';

export default function Dashboard() {
  const { data: stats, isLoading } = useStats();

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress sx={{ color: '#D4AF37' }} />
      </Box>
    );
  }

  const statCards = [
    { title: 'Categories', value: stats?.categories || 0, icon: <Category />, color: '#D4AF37', bgGradient: 'linear-gradient(135deg, #D4AF37 0%, #B8941F 100%)' },
    { title: 'Subcategories', value: stats?.subcategories || 0, icon: <ViewList />, color: '#F4E5C2', bgGradient: 'linear-gradient(135deg, #F4E5C2 0%, #D4AF37 100%)' },
    { title: 'Stones', value: stats?.stones || 0, icon: <Diamond />, color: '#B8941F', bgGradient: 'linear-gradient(135deg, #B8941F 0%, #D4AF37 100%)' },
    { title: 'Products', value: stats?.products || 0, icon: <Inventory />, color: '#f5deb3', bgGradient: 'linear-gradient(135deg, #f5deb3 0%, #D4AF37 100%)' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography 
          variant="h3" 
          gutterBottom
          sx={{ 
            color: '#1f2937',
            fontWeight: 700,
            mb: 1,
            fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.5rem' },
            fontFamily: 'var(--font-cormorant), serif',
          }}
        >
          Dashboard
        </Typography>
        <Box
          sx={{
            width: 80,
            height: 3,
            backgroundColor: '#D4AF37',
            borderRadius: 2,
            mb: 2,
          }}
        />
        <Typography 
          variant="body1" 
          sx={{ 
            color: '#666',
            fontSize: '1rem',
            fontFamily: 'var(--font-lato), sans-serif',
          }}
        >
          Welcome back! Here's an overview of your jewelry store.
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {statCards.map((card) => (
          <Grid item xs={12} sm={6} md={3} key={card.title}>
            <Card
              sx={{
                background: 'white',
                borderRadius: 2,
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.3s ease',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
                  borderColor: '#D4AF37',
                },
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box sx={{ flex: 1 }}>
                    <Typography 
                      sx={{ 
                        color: '#666',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        mb: 1.5,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        fontFamily: 'var(--font-lato), sans-serif',
                      }}
                    >
                      {card.title}
                    </Typography>
                    <Typography 
                      variant="h3"
                      sx={{
                        color: '#1f2937',
                        fontWeight: 700,
                        fontFamily: 'var(--font-cormorant), serif',
                        fontSize: { xs: '2rem', sm: '2.5rem' },
                        lineHeight: 1.2,
                      }}
                    >
                      {card.value}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      background: card.bgGradient,
                      color: 'white',
                      borderRadius: '12px',
                      width: 64,
                      height: 64,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 4px 15px rgba(212, 175, 55, 0.3)',
                      ml: 2,
                      '& svg': {
                        fontSize: '1.75rem',
                      },
                    }}
                  >
                    {card.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

