import React, { useEffect, useState } from "react";
import { getActivities } from "../services/api";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
} from "@mui/material";

const ActivityList = () => {
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const loadActivities = async () => {
      try {
        const response = await getActivities();
        setActivities(response.data);
      } catch (error) {
        console.error("Error fetching activities:", error);
      }
    };

    loadActivities();
  }, []);

  const handleActivityClick = (activityId) => {
    navigate(`/activities/${activityId}`);
  };

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Your Activities
      </Typography>

      <Grid container spacing={3}>
        {activities.map((activity) => (
          <Grid item xs={12} sm={6} md={4} key={activity.id}>
            <Card
              onClick={() => handleActivityClick(activity.id)}
              sx={{
                cursor: "pointer",
                height: "100%",
                transition: "0.2s",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {activity.type}
                </Typography>

                <Typography variant="body1">
                  Duration: {activity.duration} minutes
                </Typography>

                <Typography variant="body1">
                  Calories: {activity.caloriesBurned}
                </Typography>

                <Button
                  variant="outlined"
                  sx={{ mt: 2 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleActivityClick(activity.id);
                  }}
                >
                  View AI Recommendation
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ActivityList;