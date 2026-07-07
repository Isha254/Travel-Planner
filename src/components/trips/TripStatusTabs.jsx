import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Chip from '@mui/material/Chip';

/**
 * Status filter tabs for My Trips page.
 */
export default function TripStatusTabs({ value, onChange, counts = {} }) {
  const tabs = [
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'completed', label: 'Completed' },
    { key: 'cancelled', label: 'Cancelled' },
  ];

  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
      <Tabs value={value} onChange={(_, v) => onChange(v)} variant="scrollable">
        {tabs.map(({ key, label }) => (
          <Tab
            key={key}
            value={key}
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {label}
                <Chip label={counts[key] ?? 0} size="small" />
              </Box>
            }
          />
        ))}
      </Tabs>
    </Box>
  );
}
