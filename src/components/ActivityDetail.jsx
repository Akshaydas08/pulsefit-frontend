import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getActivityDetail } from "../services/api";

import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Divider,
} from "@mui/material";

const ActivityDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRecommendation = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getActivityDetail(id);

        setRecommendation(response.data);
      } catch (error) {
        console.error("Error fetching recommendation:", error);

        if (error.response?.status === 404) {
          setError(
            "AI recommendation is not available yet. It may still be generating."
          );
        } else {
          setError("Unable to load AI recommendation.");
        }
      } finally {
        setLoading(false);
      }
    };

    loadRecommendation();
  }, [id]);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          mt: 5,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", p: 3 }}>
      <Button
        variant="outlined"
        onClick={() => navigate("/activities")}
        sx={{ mb: 3 }}
      >
        ← Back to Activities
      </Button>

      {error && (
        <Alert severity="info" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {recommendation && (
        <Card>
          <CardContent>
            <Typography variant="h4" gutterBottom>
              {recommendation.activityType} Analysis
            </Typography>

            <Typography
              variant="subtitle1"
              color="text.secondary"
              gutterBottom
            >
              AI-Powered Fitness Recommendation
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h5" gutterBottom>
              AI Analysis
            </Typography>

            <Typography
              variant="body1"
              sx={{
                whiteSpace: "pre-line",
                lineHeight: 1.8,
              }}
            >
              {recommendation.recommendation}
            </Typography>

            <Divider sx={{ my: 3 }} />

            <Typography variant="h5" gutterBottom>
              Improvements
            </Typography>

            {recommendation.improvements?.map((item, index) => (
              <Typography
                key={index}
                variant="body1"
                sx={{ mb: 1 }}
              >
                • {item}
              </Typography>
            ))}

            <Divider sx={{ my: 3 }} />

            <Typography variant="h5" gutterBottom>
              Next Workout Suggestions
            </Typography>

            {recommendation.suggestions?.map((item, index) => (
              <Typography
                key={index}
                variant="body1"
                sx={{ mb: 1 }}
              >
                • {item}
              </Typography>
            ))}

            <Divider sx={{ my: 3 }} />

            <Typography variant="h5" gutterBottom>
              Safety Guidelines
            </Typography>

            {recommendation.safety?.map((item, index) => (
              <Typography
                key={index}
                variant="body1"
                sx={{ mb: 1 }}
              >
                • {item}
              </Typography>
            ))}
          </CardContent>
        </Card>
      )}
    </Box>
  );
};
export default ActivityDetail;