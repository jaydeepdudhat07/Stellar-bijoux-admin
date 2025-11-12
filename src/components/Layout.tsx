'use client';

import { useState, useEffect } from 'react';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Container,
  ThemeProvider,
  createTheme,
  Menu,
  MenuItem,
  Avatar,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard,
  Category,
  ViewList,
  Diamond,
  Inventory,
  Settings,
  Logout,
} from '@mui/icons-material';
import { useRouter, usePathname } from 'next/navigation';
import { removeAuth, getAdmin } from '@/utils/auth';

const drawerWidth = 240;

const goldTheme = createTheme({
  palette: {
    primary: {
      main: '#D4AF37',
      light: '#F4E5C2',
      dark: '#B8941F',
    },
    secondary: {
      main: '#f5deb3',
    },
    background: {
      default: '#fafafa',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: 'var(--font-lato), sans-serif',
    h6: {
      fontFamily: 'var(--font-cormorant), serif',
      fontWeight: 600,
    },
  },
});

const menuItems = [
  { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard' },
  { text: 'Categories', icon: <Category />, path: '/categories' },
  { text: 'Subcategories', icon: <ViewList />, path: '/subcategories' },
  { text: 'Stones', icon: <Diamond />, path: '/stones' },
  { text: 'Products', icon: <Inventory />, path: '/products' },
  { text: 'Settings', icon: <Settings />, path: '/settings' },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [admin, setAdmin] = useState<any>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const adminData = getAdmin();
    setAdmin(adminData);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleProfileMenuClose();
    removeAuth();
    router.push('/login');
  };

  const drawer = (
    <div>
      <Toolbar 
        sx={{
          backgroundColor: '#ffffff',
          minHeight: '100px !important',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography 
          component="div"
          className="script-font"
          sx={{
            color: '#D4AF37',
            fontSize: '2rem',
            fontWeight: 700,
            fontFamily: 'Playball, cursive',
            mb: 0,
          }}
        >
          Stellar Bijoux
        </Typography>
      </Toolbar>
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              selected={pathname === item.path}
              onClick={() => router.push(item.path)}
              sx={{
                '&.Mui-selected': {
                  backgroundColor: '#f5deb3',
                  color: '#1f2937',
                  borderLeft: '3px solid #D4AF37',
                  '&:hover': {
                    backgroundColor: '#f5deb3',
                  },
                  '& .MuiListItemIcon-root': {
                    color: '#D4AF37',
                  },
                },
                '&:hover': {
                  backgroundColor: '#f5deb3',
                },
              }}
            >
              <ListItemIcon 
                sx={{ 
                  color: pathname === item.path ? '#D4AF37' : '#666',
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text}
                primaryTypographyProps={{
                  fontWeight: pathname === item.path ? 600 : 400,
                  fontSize: '0.875rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <ThemeProvider theme={goldTheme}>
      <Box sx={{ display: 'flex' }}>
        <AppBar
          position="fixed"
          sx={{
            width: { sm: `calc(100% - ${drawerWidth}px)` },
            ml: { sm: `${drawerWidth}px` },
            backgroundColor: 'rgba(255, 255, 255, 0.98)',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            color: '#1f2937',
            backdropFilter: 'blur(10px)',
          }}
        >
          <Toolbar sx={{ minHeight: '80px !important', px: { xs: 3, sm: 4 }, gap: 3 }}>
            <IconButton
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ 
                mr: 3, 
                display: { sm: 'none' },
                color: '#1f2937',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.05)',
                },
              }}
            >
              <MenuIcon />
            </IconButton>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1, ml: { xs: 1, sm: 3 } }}>
              <Typography
                variant="body2"
                sx={{
                  color: '#6b7280',
                  fontWeight: 400,
                  fontSize: '0.875rem',
                  fontFamily: 'var(--font-lato), sans-serif',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                Welcome,
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  color: '#D4AF37',
                  fontWeight: 600,
                  fontSize: '1rem',
                  fontFamily: 'var(--font-lato), sans-serif',
                  letterSpacing: '0.3px',
                }}
              >
                {admin?.username || 'Admin'}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mr: { xs: 2, sm: 3 } }}>
              <IconButton
                onClick={handleProfileMenuOpen}
                sx={{
                  color: '#1f2937',
                  '&:hover': {
                    backgroundColor: 'rgba(0, 0, 0, 0.05)',
                  },
                  p: 0,
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: '#D4AF37',
                    color: '#ffffff',
                    width: 40,
                    height: 40,
                    fontSize: '1.2rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {admin?.username?.charAt(0)?.toUpperCase() || 'A'}
                </Avatar>
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleProfileMenuClose}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                PaperProps={{
                  sx: {
                    mt: 1.5,
                    minWidth: 200,
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                    borderRadius: 2,
                  },
                }}
              >
                <MenuItem disabled>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#1f2937' }}>
                      {admin?.username || 'Admin'}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#666' }}>
                      {admin?.email || ''}
                    </Typography>
                  </Box>
                </MenuItem>
                <Divider />
                <MenuItem onClick={() => { handleProfileMenuClose(); router.push('/settings'); }}>
                  <ListItemIcon>
                    <Settings fontSize="small" />
                  </ListItemIcon>
                  Settings
                </MenuItem>
                <MenuItem onClick={handleLogout}>
                  <ListItemIcon>
                    <Logout fontSize="small" />
                  </ListItemIcon>
                  Logout
                </MenuItem>
              </Menu>
            </Box>
          </Toolbar>
        </AppBar>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: drawerWidth,
              backgroundColor: '#ffffff',
              borderRight: '1px solid rgba(0, 0, 0, 0.1)',
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { 
              boxSizing: 'border-box', 
              width: drawerWidth,
              backgroundColor: '#ffffff',
              borderRight: '1px solid rgba(0, 0, 0, 0.1)',
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3, md: 4 },
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          backgroundColor: '#ffffff',
          minHeight: '100vh',
        }}
      >
        <Toolbar />
        <Container maxWidth="xl" sx={{ mt: 2 }}>{children}</Container>
      </Box>
    </Box>
    </ThemeProvider>
  );
}

