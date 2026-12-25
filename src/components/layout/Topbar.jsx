import { AppBar, Toolbar, IconButton, Box, Typography, Avatar, Tooltip } from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import NotificationsNoneRoundedIcon from "@mui/icons-material/NotificationsNoneRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

export default function Topbar({ onMenu, onLogout, user }) {
  const displayName = user?.name || user?.preferred_username || user?.given_name || "Athlete";
  return <AppBar position="sticky" elevation={0} sx={{ bgcolor: "rgba(11,13,11,.86)", backdropFilter: "blur(16px)", borderBottom: "1px solid #292E29" }}>
    <Toolbar sx={{ minHeight: "72px !important", px: { xs: 2, md: 3 }, gap: 1.5 }}>
      <IconButton onClick={onMenu} sx={{ display: { md: "none" }, color: "text.primary" }}><MenuRoundedIcon /></IconButton>
      <Box sx={{ flex: 1 }}><Typography variant="caption" color="text.secondary">YOUR PERFORMANCE, YOUR PACE</Typography><Typography fontWeight={750}>Fitness workspace</Typography></Box>
      <Tooltip title="Notifications"><IconButton sx={{ color: "text.secondary" }}><NotificationsNoneRoundedIcon /></IconButton></Tooltip>
      <Avatar sx={{ width: 34, height: 34, bgcolor: "primary.main", color: "#111", fontSize: 14, fontWeight: 800 }}>{displayName.charAt(0).toUpperCase()}</Avatar>
      <Box sx={{ display: { xs: "none", sm: "block" }, mr: 1 }}><Typography variant="body2" fontWeight={700}>{displayName}</Typography><Typography variant="caption" color="text.secondary">Member</Typography></Box>
      <Tooltip title="Log out"><IconButton onClick={onLogout} sx={{ color: "text.secondary" }}><LogoutRoundedIcon /></IconButton></Tooltip>
    </Toolbar>
  </AppBar>;
}
