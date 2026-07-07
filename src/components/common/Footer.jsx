import { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import { FaTwitter, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';
import { FOOTER_LINKS } from '@/data/navigation';
import { GradientHeading, GradientButton } from '@/components/ui';
import { ROUTES } from '@/routes';
import { APP_NAME } from '@/data/app';
import { useToast } from '@/context/ToastContext';

const SOCIAL_LINKS = [
  { icon: FaTwitter, label: 'Twitter', href: 'https://twitter.com' },
  { icon: FaInstagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: FaLinkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: FaGithub, label: 'GitHub', href: 'https://github.com' },
];

/**
 * Site footer for landing and public pages.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Please enter a valid email', 'error');
      return;
    }
    showToast('Thanks for subscribing!');
    setEmail('');
  };

  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
      }}
    >
      <Box className="section-container" sx={{ py: { xs: 5, md: 6 } }}>
        <Grid container spacing={4}>
          {/* Brand & newsletter */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack spacing={2}>
              <Stack direction="row" alignItems="center" spacing={1}>
                <FlightTakeoffIcon color="primary" />
                <GradientHeading variant="h6" component="span">
                  {APP_NAME}
                </GradientHeading>
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 360 }}>
                Your premium travel companion. Plan trips, track budgets, and discover
                destinations — all in one beautiful app.
              </Typography>

              <Stack
                component="form"
                onSubmit={handleSubscribe}
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1}
                sx={{ maxWidth: 400 }}
              >
                <TextField
                  size="small"
                  placeholder="Enter your email"
                  fullWidth
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Newsletter email"
                />
                <GradientButton type="submit" size="small" sx={{ whiteSpace: 'nowrap', px: 2.5 }}>
                  Subscribe
                </GradientButton>
              </Stack>
            </Stack>
          </Grid>

          {/* Product links */}
          <Grid size={{ xs: 6, sm: 4, md: 2 }}>
            <Typography variant="overline" color="primary" gutterBottom>
              Product
            </Typography>
            <Stack spacing={1} sx={{ mt: 1 }}>
              {FOOTER_LINKS.product.map((link) => (
                <Typography
                  key={link.label}
                  component={RouterLink}
                  to={link.path}
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    textDecoration: 'none',
                    '&:hover': { color: 'primary.main' },
                    transition: 'color 0.2s',
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Stack>
          </Grid>

          {/* Company links */}
          <Grid size={{ xs: 6, sm: 4, md: 2 }}>
            <Typography variant="overline" color="primary" gutterBottom>
              Company
            </Typography>
            <Stack spacing={1} sx={{ mt: 1 }}>
              {FOOTER_LINKS.company.map((link) => (
                <Typography
                  key={link.label}
                  component={RouterLink}
                  to={link.path}
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    textDecoration: 'none',
                    '&:hover': { color: 'primary.main' },
                    transition: 'color 0.2s',
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Stack>
          </Grid>

          {/* App links */}
          <Grid size={{ xs: 12, sm: 4, md: 3 }}>
            <Typography variant="overline" color="primary" gutterBottom>
              App
            </Typography>
            <Stack spacing={1} sx={{ mt: 1 }}>
              <Typography
                component={RouterLink}
                to={ROUTES.DASHBOARD}
                variant="body2"
                color="text.secondary"
                sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
              >
                Dashboard
              </Typography>
              <Typography
                component={RouterLink}
                to={ROUTES.PLANNER}
                variant="body2"
                color="text.secondary"
                sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
              >
                Trip Planner
              </Typography>
              <Typography
                component={RouterLink}
                to={ROUTES.SETTINGS}
                variant="body2"
                color="text.secondary"
                sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}
              >
                Settings
              </Typography>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Typography variant="body2" color="text.secondary">
            © {currentYear} {APP_NAME}. All rights reserved.
          </Typography>

          <Stack direction="row" spacing={1}>
            {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
              <IconButton
                key={label}
                component="a"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                size="small"
                sx={{
                  color: 'text.secondary',
                  '&:hover': { color: 'primary.main', bgcolor: 'action.hover' },
                }}
              >
                <Icon size={18} />
              </IconButton>
            ))}
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
