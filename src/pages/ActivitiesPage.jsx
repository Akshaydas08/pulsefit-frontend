
import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Stack,
  TextField,
  MenuItem,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import { useNavigate, useLocation } from "react-router-dom";
import { addActivity, getActivities } from "../services/api";

const initial = {
  type: "RUNNING",
  duration: "",
  caloriesBurned: "",
  startTime: new Date().toISOString(),
  additionalMetrics: {},
};

export default function ActivitiesPage() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(initial);
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const load = async () => {
    try {
      setLoading(true);
      const r = await getActivities();
      setActivities(Array.isArray(r.data) ? r.data : []);
      setError("");
    } catch (e) {
      setError(
        "Unable to load activities. Check the Activity Service and Gateway."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();

    if (new URLSearchParams(location.search).get("track")) {
      setOpen(true);
    }
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      await addActivity({
        ...form,
        duration: Number(form.duration),
        caloriesBurned: Number(form.caloriesBurned),
      });

      setOpen(false);
      setForm({
        ...initial,
        startTime: new Date().toISOString(),
      });

      setSuccess("Activity tracked successfully!");
      await load();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not save activity. Check required fields and API response."
      );
    } finally {
      setSaving(false);
    }
  };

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
          <Typography variant="overline" color="primary.main" fontWeight={800}>
            MOVE • TRACK • IMPROVE
          </Typography>

          <Typography variant="h4" fontWeight={850}>
            Your activities
          </Typography>

          <Typography color="text.secondary">
            A history of every step forward.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddRoundedIcon />}
          onClick={() => setOpen(true)}
        >
          Track activity
        </Button>
      </Stack>

      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess("")}>
          {success}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: "grid", placeItems: "center", py: 8 }}>
          <CircularProgress />
        </Box>
      ) : activities.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: "center", py: 7 }}>
            <FitnessCenterRoundedIcon
              sx={{ fontSize: 48, color: "primary.main", mb: 1 }}
            />

            <Typography variant="h6">
              Your first workout starts here
            </Typography>

            <Typography color="text.secondary" mb={2}>
              Track an activity to see it in your history.
            </Typography>

            <Button variant="contained" onClick={() => setOpen(true)}>
              Track activity
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Grid container spacing={2}>
          {activities.map((a) => (
            <Grid item xs={12} sm={6} xl={4} key={a.id}>
              <Card
                sx={{
                  height: "100%",
                  cursor: "pointer",
                  transition: ".2s",
                  "&:hover": {
                    transform: "translateY(-3px)",
                    borderColor: "#53643b",
                  },
                }}
                onClick={() => navigate(`/activities/${a.id}`)}
              >
                <CardContent>
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={1.5}
                    mb={2}
                  >
                    <Box
                      sx={{
                        p: 1.2,
                        bgcolor: "rgba(183,243,74,.12)",
                        color: "primary.main",
                        borderRadius: 2,
                      }}
                    >
                      <FitnessCenterRoundedIcon />
                    </Box>

                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={800}>
                        {a.type || a.activityType || "Workout"}
                      </Typography>

                      <Typography variant="caption" color="text.secondary">
                        {a.startTime
                          ? new Date(a.startTime).toLocaleString()
                          : "Activity"}
                      </Typography>
                    </Box>

                    <Typography color="primary.main" fontWeight={800}>
                      ↗
                    </Typography>
                  </Stack>

                  <Grid container spacing={1}>
                    <Grid item xs={6}>
                      <Box sx={{ bgcolor: "#1c211c", p: 1.5, borderRadius: 2 }}>
                        <Typography variant="caption" color="text.secondary">
                          Duration
                        </Typography>

                        <Typography fontWeight={800}>
                          {a.duration || 0} <small>min</small>
                        </Typography>
                      </Box>
                    </Grid>

                    <Grid item xs={6}>
                      <Box sx={{ bgcolor: "#1c211c", p: 1.5, borderRadius: 2 }}>
                        <Typography variant="caption" color="text.secondary">
                          Calories
                        </Typography>

                        <Typography fontWeight={800}>
                          {a.caloriesBurned || 0} <small>kcal</small>
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>

                  <Button sx={{ mt: 2 }} size="small">
                    View AI analysis →
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog
        open={open}
        onClose={() => !saving && setOpen(false)}
        fullWidth
        maxWidth="sm"
      >
        <Box component="form" onSubmit={submit}>
          <DialogTitle fontWeight={800}>Track a workout</DialogTitle>

          <DialogContent>
            <Typography color="text.secondary" variant="body2" mb={2}>
              Add your session to your activity history.
            </Typography>

            <Stack spacing={2} mt={1}>
              <TextField
                select
                label="Activity type"
                value={form.type}
                onChange={(e) =>
                  setForm({ ...form, type: e.target.value })
                }
              >
                {[
                  "RUNNING",
                  "WALKING",
                  "CYCLING",
                  "GYM",
                  "SWIMMING",
                  "YOGA",
                  "OTHER",
                ].map((x) => (
                  <MenuItem key={x} value={x}>
                    {x.charAt(0) + x.slice(1).toLowerCase()}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                required
                label="Duration (minutes)"
                type="number"
                inputProps={{ min: 1 }}
                value={form.duration}
                onChange={(e) =>
                  setForm({ ...form, duration: e.target.value })
                }
              />

              <TextField
                required
                label="Calories burned"
                type="number"
                inputProps={{ min: 0 }}
                value={form.caloriesBurned}
                onChange={(e) =>
                  setForm({ ...form, caloriesBurned: e.target.value })
                }
              />

              <TextField
                label="Start time"
                type="datetime-local"
                InputLabelProps={{ shrink: true }}
                value={form.startTime.slice(0, 16)}
                onChange={(e) =>
                  setForm({
                    ...form,
                    startTime: new Date(e.target.value).toISOString(),
                  })
                }
              />
            </Stack>
          </DialogContent>

          <DialogActions sx={{ p: 3, pt: 1 }}>
            <Button
              onClick={() => setOpen(false)}
              disabled={saving}
            >
              Cancel
            </Button>

            <Button type="submit" variant="contained" disabled={saving}>
              {saving ? "Saving…" : "Save activity"}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
