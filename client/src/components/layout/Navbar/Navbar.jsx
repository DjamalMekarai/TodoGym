import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Container,
  Menu,
  MenuItem,
  Avatar,
  Divider,
  alpha,
  Tooltip,
  Chip,
  Stack,
  Badge,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  Menu as MenuIcon,
  FitnessCenter,
  Home,
  Dashboard,
  Psychology,
  Restaurant,
  TrendingUp,
  AccountCircle,
  Logout,
  Login,
  LightMode,
  DarkMode,
  Close,
  Settings,
  Notifications,
} from '@mui/icons-material';
import { useThemeMode } from '../../../context/ThemeContext';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const theme = useTheme();
  const { mode, toggleTheme } = useThemeMode();
  const location = useLocation();
  const navigate = useNavigate();
  const isAuthenticated = !!localStorage.getItem('token');

  const navItems = [
    { name: 'Home', path: '/', icon: <Home /> },
    { name: 'Dashboard', path: '/dashboard', icon: <Dashboard /> },
    { name: 'AI Trainer', path: '/ai-trainer', icon: <Psychology /> },
    { name: 'Nutrition', path: '/nutrition', icon: <Restaurant /> },
    { name: 'Progress', path: '/progress', icon: <TrendingUp /> },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    handleMenuClose();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  const drawer = (
    <Box sx={{ width: 280, height: '100%' }}>
      {/* Drawer Header */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          p: 2.5,
          borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              bgcolor: 'primary.main',
              borderRadius: 2,
              p: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FitnessCenter sx={{ color: 'white', fontSize: 24 }} />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 800, background: theme.palette.gradient?.primary, backgroundClip: 'text', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            TodoGym Pro
          </Typography>
        </Box>
        <IconButton onClick={handleDrawerToggle} size="small">
          <Close />
        </IconButton>
      </Box>

      {/* Navigation Items */}
      <List sx={{ px: 1.5, py: 2 }}>
        {navItems.map((item) => (
          <ListItem key={item.name} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              component={Link}
              to={item.path}
              selected={isActive(item.path)}
              onClick={handleDrawerToggle}
              sx={{
                borderRadius: 2,
                py: 1.5,
                px: 2,
                transition: 'all 0.2s ease',
                '&.Mui-selected': {
                  background: theme.palette.gradient?.primary,
                  color: 'white',
                  '& .MuiListItemIcon-root': {
                    color: 'white',
                  },
                  '&:hover': {
                    background: theme.palette.gradient?.primary,
                    transform: 'translateX(4px)',
                  },
                },
                '&:hover': {
                  bgcolor: alpha(theme.palette.primary.main, 0.08),
                  transform: 'translateX(4px)',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: isActive(item.path) ? 'white' : theme.palette.text.secondary,
                  minWidth: 40,
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.name}
                primaryTypographyProps={{
                  fontWeight: isActive(item.path) ? 700 : 500,
                  fontSize: '0.95rem',
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      {/* Theme Toggle in Drawer */}
      <Box sx={{ px: 3, py: 2, mt: 'auto', borderTop: `1px solid ${alpha(theme.palette.divider, 0.1)}` }}>
        <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
          <Chip
            icon={<LightMode />}
            label="Light"
            onClick={mode === 'dark' ? toggleTheme : undefined}
            color={mode === 'light' ? 'primary' : 'default'}
            sx={{ flex: 1, fontWeight: 600 }}
          />
          <Chip
            icon={<DarkMode />}
            label="Dark"
            onClick={mode === 'light' ? toggleTheme : undefined}
            color={mode === 'dark' ? 'primary' : 'default'}
            sx={{ flex: 1, fontWeight: 600 }}
          />
        </Stack>
      </Box>
    </Box>
  );

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: mode === 'dark' 
            ? alpha(theme.palette.background.paper, 0.8)
            : alpha('#FFFFFF', 0.85),
          backdropFilter: 'blur(20px) saturate(180%)',
          borderBottom: `1px solid ${alpha(theme.palette.divider, mode === 'dark' ? 0.15 : 0.08)}`,
          boxShadow: mode === 'dark' 
            ? '0 8px 32px rgba(0,0,0,0.25)'
            : '0 8px 32px rgba(15,23,42,0.06)',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 64, md: 72 },
              px: { xs: 0, sm: 1 },
            }}
          >
            {/* Mobile Menu Icon */}
            <Box sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }}>
              <IconButton
                size="large"
                onClick={handleDrawerToggle}
                sx={{
                  color: theme.palette.text.primary,
                  '&:hover': {
                    bgcolor: alpha(theme.palette.primary.main, 0.08),
                  },
                }}
              >
                <MenuIcon />
              </IconButton>
            </Box>

            {/* Logo - Desktop */}
            <Box
              component={Link}
              to="/"
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: 1.5,
                textDecoration: 'none',
                mr: 4,
              }}
            >
              <Box
                sx={{
                  background: theme.palette.gradient?.primary,
                  borderRadius: 2.5,
                  p: 1.2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 24px rgba(255,107,53,0.25)',
                }}
              >
                <FitnessCenter sx={{ color: 'white', fontSize: 26 }} />
              </Box>
              <Box>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 800,
                    fontSize: '1.35rem',
                    background: theme.palette.gradient?.primary,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    lineHeight: 1,
                  }}
                >
                  TodoGym
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: theme.palette.text.secondary,
                    fontWeight: 700,
                    fontSize: '0.65rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  Pro Edition
                </Typography>
              </Box>
            </Box>

            {/* Logo - Mobile */}
            <Box
              component={Link}
              to="/"
              sx={{
                display: { xs: 'flex', md: 'none' },
                alignItems: 'center',
                gap: 1,
                flexGrow: 1,
                textDecoration: 'none',
              }}
            >
              <Box
                sx={{
                  background: theme.palette.gradient?.primary,
                  borderRadius: 2,
                  p: 0.8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FitnessCenter sx={{ color: 'white', fontSize: 22 }} />
              </Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  fontSize: '1.15rem',
                  background: theme.palette.gradient?.primary,
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                TodoGym
              </Typography>
            </Box>

            {/* Desktop Navigation */}
            <Box
              sx={{
                flexGrow: 1,
                display: { xs: 'none', md: 'flex' },
                gap: 0.5,
                alignItems: 'center',
              }}
            >
              {navItems.map((item) => (
                <Button
                  key={item.name}
                  component={Link}
                  to={item.path}
                  startIcon={item.icon}
                  sx={{
                    px: 2.5,
                    py: 1,
                    borderRadius: 2,
                    color: isActive(item.path)
                      ? 'white'
                      : theme.palette.text.secondary,
                    fontWeight: isActive(item.path) ? 700 : 600,
                    fontSize: '0.95rem',
                    background: isActive(item.path)
                      ? theme.palette.gradient?.primary
                      : 'transparent',
                    boxShadow: isActive(item.path)
                      ? '0 8px 20px rgba(255,107,53,0.3)'
                      : 'none',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      background: isActive(item.path)
                        ? theme.palette.gradient?.primary
                        : alpha(theme.palette.primary.main, 0.08),
                      color: isActive(item.path)
                        ? 'white'
                        : theme.palette.primary.main,
                      transform: 'translateY(-1px)',
                      boxShadow: isActive(item.path)
                        ? '0 12px 28px rgba(255,107,53,0.4)'
                        : 'none',
                    },
                  }}
                >
                  {item.name}
                </Button>
              ))}
            </Box>

            {/* Right Section */}
            <Stack direction="row" spacing={1} alignItems="center">
              {/* Theme Toggle - Desktop */}
              <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
                <IconButton
                  onClick={toggleTheme}
                  sx={{
                    display: { xs: 'none', sm: 'flex' },
                    color: theme.palette.text.secondary,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      color: theme.palette.primary.main,
                      bgcolor: alpha(theme.palette.primary.main, 0.08),
                      transform: 'rotate(180deg)',
                    },
                  }}
                >
                  {mode === 'light' ? <DarkMode /> : <LightMode />}
                </IconButton>
              </Tooltip>

              {/* Notifications - Only when authenticated */}
              {isAuthenticated && (
                <Tooltip title="Notifications">
                  <IconButton
                    sx={{
                      display: { xs: 'none', sm: 'flex' },
                      color: theme.palette.text.secondary,
                      '&:hover': {
                        color: theme.palette.primary.main,
                        bgcolor: alpha(theme.palette.primary.main, 0.08),
                      },
                    }}
                  >
                    <Badge badgeContent={3} color="error">
                      <Notifications />
                    </Badge>
                  </IconButton>
                </Tooltip>
              )}

              {/* User Menu or Login */}
              {isAuthenticated ? (
                <>
                  <Tooltip title="Account">
                    <IconButton
                      onClick={handleProfileMenuOpen}
                      sx={{
                        p: 0.5,
                        ml: 1,
                      }}
                    >
                      <Avatar
                        sx={{
                          width: 40,
                          height: 40,
                          background: theme.palette.gradient?.primary,
                          boxShadow: '0 8px 20px rgba(255,107,53,0.3)',
                          border: `2px solid ${alpha('#FFFFFF', mode === 'dark' ? 0.1 : 0.5)}`,
                        }}
                      >
                        <AccountCircle sx={{ fontSize: 28 }} />
                      </Avatar>
                    </IconButton>
                  </Tooltip>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                    transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                    anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                    PaperProps={{
                      sx: {
                        mt: 1.5,
                        minWidth: 220,
                        borderRadius: 3,
                        boxShadow: mode === 'dark'
                          ? '0 20px 60px rgba(0,0,0,0.4)'
                          : '0 20px 60px rgba(15,23,42,0.15)',
                        border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
                        backdropFilter: 'blur(20px)',
                      },
                    }}
                  >
                    <Box sx={{ px: 2, py: 1.5, borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}` }}>
                      <Typography variant="subtitle2" fontWeight={700}>
                        My Account
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        user@todogym.com
                      </Typography>
                    </Box>
                    <MenuItem
                      onClick={handleMenuClose}
                      sx={{
                        py: 1.5,
                        px: 2,
                        borderRadius: 1.5,
                        mx: 1,
                        my: 0.5,
                        '&:hover': {
                          bgcolor: alpha(theme.palette.primary.main, 0.08),
                        },
                      }}
                    >
                      <AccountCircle sx={{ mr: 1.5, color: theme.palette.text.secondary }} />
                      <Typography variant="body2" fontWeight={600}>
                        Profile
                      </Typography>
                    </MenuItem>
                    <MenuItem
                      onClick={() => {
                        handleMenuClose();
                        navigate('/dashboard');
                      }}
                      sx={{
                        py: 1.5,
                        px: 2,
                        borderRadius: 1.5,
                        mx: 1,
                        my: 0.5,
                        '&:hover': {
                          bgcolor: alpha(theme.palette.primary.main, 0.08),
                        },
                      }}
                    >
                      <Dashboard sx={{ mr: 1.5, color: theme.palette.text.secondary }} />
                      <Typography variant="body2" fontWeight={600}>
                        Dashboard
                      </Typography>
                    </MenuItem>
                    <MenuItem
                      onClick={handleMenuClose}
                      sx={{
                        py: 1.5,
                        px: 2,
                        borderRadius: 1.5,
                        mx: 1,
                        my: 0.5,
                        '&:hover': {
                          bgcolor: alpha(theme.palette.primary.main, 0.08),
                        },
                      }}
                    >
                      <Settings sx={{ mr: 1.5, color: theme.palette.text.secondary }} />
                      <Typography variant="body2" fontWeight={600}>
                        Settings
                      </Typography>
                    </MenuItem>
                    <Divider sx={{ my: 1 }} />
                    <MenuItem
                      onClick={handleLogout}
                      sx={{
                        py: 1.5,
                        px: 2,
                        borderRadius: 1.5,
                        mx: 1,
                        my: 0.5,
                        color: theme.palette.error.main,
                        '&:hover': {
                          bgcolor: alpha(theme.palette.error.main, 0.08),
                        },
                      }}
                    >
                      <Logout sx={{ mr: 1.5 }} />
                      <Typography variant="body2" fontWeight={700}>
                        Logout
                      </Typography>
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <Button
                  component={Link}
                  to="/login"
                  variant="contained"
                  startIcon={<Login />}
                  sx={{
                    ml: 1,
                    background: theme.palette.gradient?.primary,
                    color: 'white',
                    borderRadius: 999,
                    px: { xs: 2, sm: 3 },
                    py: 1,
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    boxShadow: mode === 'dark'
                      ? '0 16px 40px rgba(16, 185, 129, 0.5), 0 8px 16px rgba(16, 185, 129, 0.4)'
                      : '0 12px 32px rgba(16, 185, 129, 0.4), 0 6px 12px rgba(16, 185, 129, 0.3)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      boxShadow: mode === 'dark'
                        ? '0 20px 50px rgba(16, 185, 129, 0.6), 0 10px 20px rgba(16, 185, 129, 0.5)'
                        : '0 16px 40px rgba(16, 185, 129, 0.5), 0 8px 16px rgba(16, 185, 129, 0.4)',
                      transform: 'translateY(-3px)',
                    },
                  }}
                >
                  <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                    Login
                  </Box>
                  <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                    Login
                  </Box>
                </Button>
              )}
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
        }}
        PaperProps={{
          sx: {
            width: 280,
            bgcolor: mode === 'dark'
              ? alpha(theme.palette.background.paper, 0.95)
              : alpha('#FFFFFF', 0.98),
            backdropFilter: 'blur(20px)',
            borderRight: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;
