
import { NavLink } from "react-router-dom";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from "@mui/material";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";

const items = [
  { label: "Dashboard", to: "/", icon: <DashboardRoundedIcon /> },
  { label: "Activities", to: "/activities", icon: <FitnessCenterRoundedIcon /> },
  { label: "AI Insights", to: "/recommendations", icon: <AutoAwesomeRoundedIcon /> },
  { label: "My Profile", to: "/profile", icon: <PersonRoundedIcon /> },
];

export default function Sidebar({
  mobileOpen = false,
  onClose = () => {},
  variant = "permanent",
}) {
  const content = (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        px: 2,
        py: 2.5,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, px: 1.2, mb: 4 }}>
        <Box
          sx={{
            bgcolor: "primary.main",
            color: "#111",
            width: 38,
            height: 38,
            borderRadius: 2,
            display: "grid",
            placeItems: "center",
          }}
        >
          <BoltRoundedIcon />
        </Box>

        <Box>
          <Typography fontWeight={900} letterSpacing="-.04em">
            PULSE<span style={{ color: "#B7F34A" }}>FIT</span>
          </Typography>
          <Typography variant="caption" color="text.secondary">
            FITNESS • AI
          </Typography>
        </Box>
      </Box>

      <Typography variant="overline" color="text.secondary" sx={{ px: 1.5, mb: 1 }}>
        WORKSPACE
      </Typography>

      <List sx={{ p: 0, display: "grid", gap: 0.6 }}>
        {items.map((item) => (
          <ListItemButton
            key={item.to}
            component={NavLink}
            to={item.to}
            onClick={onClose}
            end={item.to !== "/"}
            sx={{
              borderRadius: 2.5,
              py: 1.25,
              color: "text.secondary",
              "&.active": {
                bgcolor: "rgba(183,243,74,.12)",
                color: "primary.main",
                "& .MuiListItemIcon-root": {
                  color: "primary.main",
                },
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 38, color: "inherit" }}>
              {item.icon}
            </ListItemIcon>

            <ListItemText
              primary={item.label}
              primaryTypographyProps={{ fontSize: 14, fontWeight: 650 }}
            />
          </ListItemButton>
        ))}
      </List>

      <Box
        sx={{
          mt: "auto",
          p: 1.5,
          borderRadius: 3,
          bgcolor: "#1B2118",
          border: "1px solid #303A27",
        }}
      >
        <Typography variant="caption" color="primary.main" fontWeight={800}>
          YOUR NEXT LEVEL
        </Typography>

        <Typography variant="body2" fontWeight={700} sx={{ mt: 0.6 }}>
          Consistency beats intensity.
        </Typography>

        <Typography variant="caption" color="text.secondary">
          Show up, track it, improve.
        </Typography>
      </Box>

      <Divider sx={{ my: 2 }} />

      <Typography variant="caption" color="text.secondary" sx={{ px: 1 }}>
        PULSEFIT © 2026
      </Typography>
    </Box>
  );

  return (
    <Drawer
      variant={variant}
      open={variant === "permanent" || mobileOpen}
      onClose={onClose}
      sx={{
        width: 250,
        flexShrink: 0,
        display:
          variant === "permanent"
            ? { xs: "none", md: "block" }
            : { xs: "block", md: "none" },
        "& .MuiDrawer-paper": {
          width: 250,
          boxSizing: "border-box",
          bgcolor: "#101310",
          borderRight: "1px solid #292E29",
        },
      }}
    >
      {content}
    </Drawer>
  );
}
