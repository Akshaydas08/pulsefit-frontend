
import { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Stack,
  CircularProgress,
  Alert
} from "@mui/material";

export default function RegisterProfilePage({
  user,
  onRegister
}) {
  const [firstName, setFirstName] = useState(
    user?.given_name || ""
  );

  const [lastName, setLastName] = useState(
    user?.family_name || ""
  );

  const [email, setEmail] = useState(
    user?.email || ""
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await onRegister({
        email,
        firstName,
        lastName
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to register your profile. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        p: 2,
        bgcolor: "background.default"
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 480,
          p: { xs: 3, sm: 4 },
          border: "1px solid #30372c",
          borderRadius: 4
        }}
      >
        <Typography variant="h4" fontWeight={800}>
          Complete your profile
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1, mb: 3 }}>
          Welcome to PulseFit! Tell us a little about yourself.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
              disabled
            />

            <TextField
              label="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              fullWidth
            />

            <TextField
              label="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              fullWidth
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={loading}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Create my profile"
              )}
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}
