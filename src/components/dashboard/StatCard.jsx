import { Card, CardContent, Box, Typography } from "@mui/material";
export default function StatCard({ title, value, unit, icon, note }) {
 return <Card sx={{ height: "100%", transition: ".2s", "&:hover": { borderColor: "#52623A", transform: "translateY(-2px)" } }}><CardContent sx={{ p: 2.5 }}>
  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}><Typography color="text.secondary" variant="body2">{title}</Typography><Box sx={{ color: "primary.main", bgcolor: "rgba(183,243,74,.12)", p: 1, borderRadius: 2, display: "grid", placeItems: "center" }}>{icon}</Box></Box>
  <Typography variant="h4" fontWeight={850}>{value}<Typography component="span" color="text.secondary" fontSize={14} ml={.7}>{unit}</Typography></Typography><Typography variant="caption" color="text.secondary">{note}</Typography>
 </CardContent></Card>;
}
