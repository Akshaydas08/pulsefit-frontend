
import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  CircularProgress,
  Alert,
} from "@mui/material";

import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import LocalFireDepartmentRoundedIcon from "@mui/icons-material/LocalFireDepartmentRounded";
import TimerRoundedIcon from "@mui/icons-material/TimerRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

import { useNavigate } from "react-router-dom";
import {
  getActivities,
  getMyProfile,
  getUserRecommendations,
} from "../services/api";

import StatCard from "../components/dashboard/StatCard";
import WeeklyActivityChart from "../components/dashboard/WeeklyActivityChart";

export default function Dashboard({ user }) {
  const [activities, setActivities] = useState([]);
  const [profile, setProfile] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    let alive = true;

    (async () => {
      setLoading(true);
      setError("");

      const results = await Promise.allSettled([
        getActivities(),
        getMyProfile(),
        getUserRecommendations(),
      ]);

      if (!alive) return;

      if (results[0].status === "fulfilled") {
        setActivities(
          Array.isArray(results[0].value.data)
            ? results[0].value.data
            : []
        );
      } else {
        setError(
          "Could not load activities. Check that the Activity Service and Gateway are running."
        );
      }

      if (results[1].status === "fulfilled") {
        setProfile(results[1].value.data);
      }

      if (results[2].status === "fulfilled") {
        setRecommendations(
          Array.isArray(results[2].value.data)
            ? results[2].value.data
            : []
        );
      }

      setLoading(false);
    })();

    return () => {
      alive = false;
    };
  }, []);

  const totals = useMemo(
    () =>
      activities.reduce(
        (a, x) => ({
          duration: a.duration + Number(x.duration || 0),
          calories: a.calories + Number(x.caloriesBurned || 0),
        }),
        { duration: 0, calories: 0 }
      ),
    [activities]
  );

  const todayCount = activities.filter((a) => {
    const date = a.startTime || a.createdAt || a.date;
    return (
      date &&
      new Date(date).toDateString() === new Date().toDateString()
    );
  }).length;

  const name =
    profile?.name ||
    profile?.username ||
    user?.name ||
    user?.preferred_username ||
    user?.given_name ||
    "Athlete";

  return (
    <Box className="page-enter">
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ sm: "center" }}
        spacing={2}
        mb={3}
      >
        <Box>
          <Typography
            variant="overline"
            color="primary.main"
            fontWeight={800}
          >
            YOUR FITNESS OVERVIEW
          </Typography>

          <Typography variant="h4" fontWeight={850}>
            Welcome back, {name.split(" ")[0]} <span>✦</span>
          </Typography>

          <Typography color="text.secondary" mt={0.5}>
            Every rep counts. Keep building your momentum.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<FitnessCenterRoundedIcon />}
          onClick={() => navigate("/activities?track=1")}
        >
          Track activity
        </Button>
      </Stack>

      {error && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: "grid", placeItems: "center", py: 8 }}>
          <CircularProgress color="primary" />
        </Box>
      ) : (
        <>
          <Grid container spacing={2} mb={2.5}>
            <Grid item xs={12} sm={6} xl={3}>
              <StatCard
                title="Total workouts"
                value={activities.length}
                unit="sessions"
                icon={<FitnessCenterRoundedIcon />}
                note={`${todayCount} logged today`}
              />
            </Grid>

            <Grid item xs={12} sm={6} xl={3}>
              <StatCard
                title="Active minutes"
                value={totals.duration}
                unit="min"
                icon={<TimerRoundedIcon />}
                note="Across all recorded activities"
              />
            </Grid>

            <Grid item xs={12} sm={6} xl={3}>
              <StatCard
                title="Calories burned"
                value={totals.calories.toLocaleString()}
                unit="kcal"
                icon={<LocalFireDepartmentRoundedIcon />}
                note="Total estimated burn"
              />
            </Grid>

            <Grid item xs={12} sm={6} xl={3}>
              <StatCard
                title="AI insights"
                value={recommendations.length}
                unit=""
                icon={<TrendingUpRoundedIcon />}
                note="Recommendations available"
              />
            </Grid>
          </Grid>

          <Grid container spacing={2.5}>
            <Grid item xs={12} lg={8}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={2}
                  >
                    <Box>
                      <Typography variant="h6" fontWeight={800}>
                        Your activity
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        This week at a glance
                      </Typography>
                    </Box>

                    <Button
                      size="small"
                      onClick={() => navigate("/activities")}
                    >
                      View all <ArrowForwardRoundedIcon fontSize="small" />
                    </Button>
                  </Stack>

                  <WeeklyActivityChart activities={activities} />
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} lg={4}>
              <Card
                sx={{
                  height: "100%",
                  background: "linear-gradient(145deg,#1b2414,#151815 65%)",
                  borderColor: "#3a472d",
                }}
              >
                <CardContent
                  sx={{
                    p: 3,
                    display: "flex",
                    flexDirection: "column",
                    height: "100%",
                  }}
                >
                  <Box sx={{ color: "primary.main", mb: 2 }}>
                    <AutoAwesomeRoundedIcon fontSize="large" />
                  </Box>

                  <Typography variant="h6" fontWeight={800}>
                    Train smarter with AI
                  </Typography>

                  <Typography
                    color="text.secondary"
                    variant="body2"
                    mt={1}
                  >
                    Turn your activity data into practical insights and
                    next-workout suggestions.
                  </Typography>

                  <Box sx={{ flex: 1, minHeight: 20 }} />

                  <Button
                    variant="contained"
                    fullWidth
                    onClick={() => navigate("/recommendations")}
                  >
                    Explore AI insights
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card>
                <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    mb={2}
                  >
                    <Typography variant="h6" fontWeight={800}>
                      Recent activities
                    </Typography>

                    <Button
                      size="small"
                      onClick={() => navigate("/activities")}
                    >
                      All activities <ArrowForwardRoundedIcon fontSize="small" />
                    </Button>
                  </Stack>

                  {activities.length === 0 ? (
                    <Typography color="text.secondary">
                      No workouts yet. Track your first activity to get started.
                    </Typography>
                  ) : (
                    <Stack spacing={1}>
                      {activities.slice(0, 4).map((a) => (
                        <Stack
                          key={a.id}
                          direction="row"
                          alignItems="center"
                          spacing={2}
                          sx={{
                            p: 1.2,
                            borderRadius: 2,
                            bgcolor: "#1A1E1A",
                          }}
                        >
                          <Box
                            sx={{
                              p: 1,
                              bgcolor: "rgba(183,243,74,.12)",
                              color: "primary.main",
                              borderRadius: 2,
                            }}
                          >
                            <FitnessCenterRoundedIcon />
                          </Box>

                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography fontWeight={700}>
                              {a.type || a.activityType || "Workout"}
                            </Typography>

                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              {a.duration || 0} min ·{" "}
                              {a.caloriesBurned || 0} kcal
                            </Typography>
                          </Box>

                          <Button
                            size="small"
                            onClick={() => navigate(`/activities/${a.id}`)}
                          >
                            Details
                          </Button>
                        </Stack>
                      ))}
                    </Stack>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </>
      )}
    </Box>
  );
}
