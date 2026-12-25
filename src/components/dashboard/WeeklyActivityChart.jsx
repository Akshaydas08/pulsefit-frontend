import { Box, Typography } from "@mui/material";
export default function WeeklyActivityChart({ activities = [] }) {
 const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
 const now = new Date(); const start = new Date(now); start.setDate(now.getDate() - ((now.getDay() + 6) % 7)); start.setHours(0,0,0,0);
 const values = days.map((_, i) => { const d = new Date(start); d.setDate(start.getDate()+i); return activities.filter(a => { const date = new Date(a.startTime || a.createdAt || a.date); return !Number.isNaN(date.getTime()) && date.toDateString() === d.toDateString(); }).reduce((sum,a)=>sum+Number(a.duration||0),0); });
 const max = Math.max(...values, 60);
 return <Box><Box sx={{ display: "flex", alignItems: "end", gap: { xs: 1, sm: 2 }, height: 180, pt: 2 }}>
  {days.map((day,i)=><Box key={day} sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "end", height: "100%", gap: 1 }}>
   <Typography variant="caption" color="text.secondary">{values[i] ? `${values[i]}m` : "—"}</Typography><Box sx={{ width: "100%", maxWidth: 34, height: `${Math.max(values[i]/max*100,3)}%`, minHeight: 5, borderRadius: "8px 8px 3px 3px", bgcolor: values[i] ? "primary.main" : "#293029", boxShadow: values[i] ? "0 0 18px rgba(183,243,74,.12)" : "none", transition: "height .4s" }}/><Typography variant="caption" color="text.secondary">{day}</Typography>
  </Box>)}
 </Box><Typography variant="caption" color="text.secondary">Workout duration recorded per day (minutes)</Typography></Box>;
}
