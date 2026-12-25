import {
  Box,
  Button,
  Typography,
  Stack,
  Container,
} from "@mui/material";

import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";

export default function LoginPage({ logIn }) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 20% 10%, #202c18 0%, #0b0e0b 45%, #070807 100%)",
        display: "flex",
        alignItems: "center",
        color: "#ffffff",
        overflow: "hidden",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1.1fr 0.9fr",
            },
            gap: { xs: 4, md: 8 },
            alignItems: "center",
            py: 5,
          }}
        >
          {/* LEFT SIDE */}
          <Box>
            {/* Logo */}
            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
              mb={6}
            >
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: 3,
                  bgcolor: "#B7F34A",
                  display: "grid",
                  placeItems: "center",
                  color: "#111",
                }}
              >
                <BoltRoundedIcon sx={{ fontSize: 32 }} />
              </Box>

              <Box>
                <Typography
                  variant="h5"
                  fontWeight={900}
                  letterSpacing={1}
                >
                  PULSE
                  <Box
                    component="span"
                    sx={{ color: "#B7F34A" }}
                  >
                    FIT
                  </Box>
                </Typography>

                <Typography
                  variant="caption"
                  color="text.secondary"
                  letterSpacing={2}
                >
                  FITNESS • AI
                </Typography>
              </Box>
            </Stack>

            {/* Main content */}
            <Typography
              variant="overline"
              sx={{
                color: "#B7F34A",
                fontWeight: 800,
                letterSpacing: 2,
              }}
            >
              YOUR PERFORMANCE, YOUR PACE
            </Typography>

            <Typography
              variant="h2"
              fontWeight={900}
              sx={{
                fontSize: {
                  xs: "2.7rem",
                  sm: "3.5rem",
                  md: "4rem",
                },
                lineHeight: 1.1,
                mt: 1,
                mb: 2,
              }}
            >
              Build your
              <br />
              <Box
                component="span"
                sx={{ color: "#B7F34A" }}
              >
                stronger self.
              </Box>
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                maxWidth: 500,
                fontSize: 17,
                lineHeight: 1.8,
                mb: 4,
              }}
            >
              Track your workouts, understand your performance,
              and get AI-powered insights to help you reach
              your fitness goals.
            </Typography>

            {/* Features */}
            <Stack spacing={2.5}>
              <Feature
                icon={<FitnessCenterRoundedIcon />}
                title="Track your activities"
                description="Keep track of every workout and achievement."
              />

              <Feature
                icon={<AutoAwesomeRoundedIcon />}
                title="AI-powered insights"
                description="Get personalized recommendations based on your activities."
              />

              <Feature
                icon={<TrendingUpRoundedIcon />}
                title="Monitor your progress"
                description="Understand your fitness journey over time."
              />
            </Stack>
          </Box>

          {/* RIGHT SIDE LOGIN CARD */}
          <Box
            sx={{
              width: "100%",
              maxWidth: 440,
              mx: "auto",
              p: { xs: 3, sm: 4 },
              borderRadius: 4,
              border: "1px solid #30372c",
              background:
                "linear-gradient(145deg, rgba(25,30,25,.96), rgba(14,17,14,.98))",
              boxShadow:
                "0 30px 80px rgba(0,0,0,.4)",
            }}
          >
            {/* Card logo */}
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2.5,
                bgcolor: "#B7F34A",
                color: "#111",
                display: "grid",
                placeItems: "center",
                mb: 3,
              }}
            >
              <BoltRoundedIcon fontSize="large" />
            </Box>

            <Typography
              variant="h4"
              fontWeight={850}
              mb={1}
            >
              Welcome back
            </Typography>

            <Typography
              color="text.secondary"
              mb={4}
            >
              Sign in to continue your fitness journey.
            </Typography>

            {/* Login Button */}
            <Button
  fullWidth
  size="large"
  variant="contained"
  onClick={() => {
    console.log("BUTTON CLICKED");
    console.log("LOGIN FUNCTION:", logIn);

    logIn();
  }}
>
  Continue with PulseFit
</Button>



            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                my: 3,
              }}
            >
              <Box
                sx={{
                  flex: 1,
                  height: "1px",
                  bgcolor: "#30372c",
                }}
              />

              <Typography
                variant="caption"
                color="text.secondary"
              >
              </Typography>

              <Box
                sx={{
                  flex: 1,
                  height: "1px",
                  bgcolor: "#30372c",
                }}
              />
            </Box>

            <Box
              sx={{
                p: 2,
                borderRadius: 2,
                bgcolor: "#151a15",
                border: "1px solid #282f27",
              }}
            >
              <Stack
                direction="row"
                spacing={1.5}
                alignItems="center"
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: 2,
                    bgcolor: "rgba(183,243,74,.12)",
                    color: "#B7F34A",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <BoltRoundedIcon />
                </Box>

                <Box>
                  <Typography
                    variant="body2"
                    fontWeight={700}
                  >Small Steps Every Day</Typography>

                  <Typography
                    variant="body2"
                    fontWeight={700}
                    color="text.secondary"
                  >
                    Lead To BIG RESULTS
                  </Typography>
                </Box>
              </Stack>
            </Box>
          </Box>
        </Box>

        {/* Footer */}
        <Box
          sx={{
            borderTop: "1px solid #202520",
            py: 2,
            mt: 2,
            textAlign: "center",
          }}
        >
          <Typography
            variant="caption"
            color="text.secondary"
          >
            PULSEFIT © 2026 · BUILD YOUR STRONGER SELF
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

function Feature({ icon, title, description }) {
  return (
    <Stack
      direction="row"
      spacing={2}
      alignItems="center"
    >
      <Box
        sx={{
          width: 48,
          height: 48,
          borderRadius: 2.5,
          bgcolor: "rgba(183,243,74,.1)",
          color: "#B7F34A",
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>

      <Box>
        <Typography fontWeight={700}>
          {title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          {description}
        </Typography>
      </Box>
    </Stack>
  );
}