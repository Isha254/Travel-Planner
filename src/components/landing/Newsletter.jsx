import { useState } from 'react';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Alert from '@mui/material/Alert';
import MailOutlineOutlinedIcon from '@mui/icons-material/MailOutlineOutlined';
import { GlassCard, GradientButton, GradientHeading } from '@/components/ui';
import { scaleIn } from '@/styles/animations';

const MotionBox = motion.create(Box);

/**
 * Newsletter signup CTA section.
 */
export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <Box component="section" id="contact" sx={{ py: { xs: 6, md: 8 }, scrollMarginTop: `${80}px` }}>
      <Box className="section-container">
        <MotionBox
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={scaleIn}
        >
          <GlassCard
            hover={false}
            sx={{
              textAlign: 'center',
              py: { xs: 4, md: 6 },
              px: { xs: 3, md: 6 },
              background: 'var(--gradient-primary)',
              color: '#fff',
              border: 'none',
            }}
          >
            <MailOutlineOutlinedIcon sx={{ fontSize: 48, mb: 2, opacity: 0.9 }} />
            <GradientHeading
              variant="h4"
              sx={{
                mb: 1.5,
                background: 'linear-gradient(135deg, #fff, #e0e7ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Get Travel Inspiration Weekly
            </GradientHeading>
            <Typography sx={{ mb: 3, opacity: 0.9, maxWidth: 480, mx: 'auto' }}>
              Subscribe to our newsletter for exclusive deals, destination guides, and travel tips
              delivered to your inbox.
            </Typography>

            {subscribed ? (
              <Alert severity="success" sx={{ maxWidth: 400, mx: 'auto' }}>
                Thanks for subscribing! Check your inbox for a welcome email.
              </Alert>
            ) : (
              <Box
                component="form"
                onSubmit={handleSubscribe}
                sx={{
                  display: 'flex',
                  gap: 1.5,
                  maxWidth: 480,
                  mx: 'auto',
                  flexDirection: { xs: 'column', sm: 'row' },
                }}
              >
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  required
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.95)',
                    borderRadius: 2,
                    '& .MuiOutlinedInput-root': { borderRadius: 2 },
                  }}
                />
                <GradientButton
                  type="submit"
                  variant="accent"
                  sx={{ whiteSpace: 'nowrap', px: 3 }}
                >
                  Subscribe
                </GradientButton>
              </Box>
            )}
          </GlassCard>
        </MotionBox>
      </Box>
    </Box>
  );
}
