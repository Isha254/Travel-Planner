import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { useAppSelector } from '@/redux';
import {
  selectUpcomingTrips,
  selectAllTrips,
  selectUserProfile,
  selectCurrentWeather,
  selectTotalBudget,
  selectTotalSpent,
  selectRemainingBudget,
  selectExpensesByCategory,
  selectAllFavorites,
} from '@/redux/selectors';
import {
  WelcomeBanner,
  QuickActions,
  UpcomingTripsSection,
  FavoritePlacesSection,
  TravelCalendar,
} from '@/components/dashboard';
import { WeatherCard, BudgetCard } from '@/components/cards';
import { Chart } from '@/components/charts';
import { GlassCard, PageMotion, MotionSection } from '@/components/ui';

export default function DashboardPage() {
  const profile = useAppSelector(selectUserProfile);
  const upcomingTrips = useAppSelector(selectUpcomingTrips);
  const allTrips = useAppSelector(selectAllTrips);
  const weather = useAppSelector(selectCurrentWeather);
  const totalBudget = useAppSelector(selectTotalBudget);
  const totalSpent = useAppSelector(selectTotalSpent);
  const remainingBudget = useAppSelector(selectRemainingBudget);
  const expensesByCategory = useAppSelector(selectExpensesByCategory);
  const favorites = useAppSelector(selectAllFavorites);

  const uniqueCountries = new Set(allTrips.map((t) => t.country)).size;

  return (
    <PageMotion style={{ paddingBottom: 32 }}>
      <MotionSection>
        <Box sx={{ mb: 3 }}>
          <WelcomeBanner
            name={profile.name}
            tripCount={upcomingTrips.length}
            countriesVisited={profile.countriesVisited ?? uniqueCountries}
          />
        </Box>
      </MotionSection>

      <MotionSection>
        <Box sx={{ mb: 4 }}>
          <Typography variant="subtitle2" color="text.primary" fontWeight={600} sx={{ mb: 1.5, opacity: 0.9 }}>
            Quick Actions
          </Typography>
          <QuickActions />
        </Box>
      </MotionSection>

      <MotionSection>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <WeatherCard weather={weather} />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <BudgetCard total={totalBudget} spent={totalSpent} remaining={remainingBudget} />
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <TravelCalendar trips={allTrips} />
          </Grid>
        </Grid>
      </MotionSection>

      <MotionSection>
        <Box sx={{ mb: 4 }}>
          <UpcomingTripsSection trips={upcomingTrips} />
        </Box>
      </MotionSection>

      <MotionSection>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <GlassCard hover={false}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Expense Breakdown
              </Typography>
              <Chart type="pie" data={expensesByCategory} height={280} />
            </GlassCard>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <GlassCard hover={false} sx={{ height: '100%' }}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Spending by Category
              </Typography>
              <Chart type="bar" data={expensesByCategory} height={280} />
            </GlassCard>
          </Grid>
        </Grid>
      </MotionSection>

      <MotionSection>
        <FavoritePlacesSection favorites={favorites} />
      </MotionSection>
    </PageMotion>
  );
}
