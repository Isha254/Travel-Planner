import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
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
  DashboardStats,
  DashboardSectionHeader,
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
        <Box sx={{ mb: 3 }}>
          <DashboardStats
            tripCount={upcomingTrips.length}
            remainingBudget={remainingBudget}
            favoritesCount={favorites.length}
            countriesCount={profile.countriesVisited ?? uniqueCountries}
          />
        </Box>
      </MotionSection>

      <MotionSection>
        <Box sx={{ mb: 4 }}>
          <DashboardSectionHeader
            title="Quick Actions"
            subtitle="Jump into planning, budgets, and more"
          />
          <QuickActions />
        </Box>
      </MotionSection>

      <MotionSection>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, lg: 5 }}>
            <WeatherCard weather={weather} interactive />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
            <BudgetCard
              total={totalBudget}
              spent={totalSpent}
              remaining={remainingBudget}
              interactive
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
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
        <Box sx={{ mb: 2 }}>
          <DashboardSectionHeader
            title="Spending Insights"
            subtitle="Where your travel budget goes"
          />
        </Box>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <GlassCard
              hover
              sx={{
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                '&:hover': { transform: 'translateY(-4px)' },
              }}
            >
              <Chart type="pie" data={expensesByCategory} height={280} title="Expense Breakdown" />
            </GlassCard>
          </Grid>
          <Grid size={{ xs: 12, md: 5 }}>
            <GlassCard
              hover
              sx={{
                height: '100%',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                '&:hover': { transform: 'translateY(-4px)' },
              }}
            >
              <Chart type="bar" data={expensesByCategory} height={280} title="By Category" />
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
