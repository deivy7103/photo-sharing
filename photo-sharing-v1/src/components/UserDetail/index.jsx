import React from "react";
import { useParams, Link } from "react-router-dom";
import { Typography } from "@mui/material";
import models from "../../modelData/models";
import "./styles.css";
import { useParams } from "react-router-dom";

/**
 * Define UserDetail, a React component of Project 4.
 */
function UserDetail() {
  const params = useParams();
  const userId = params.userId;
  const user = models.userModel(userId);

  if (!user) {
    return <Typography variant="h6">User not found</Typography>;
  }

  return (
    <Paper style={{ padding: 16 }}>
      <Typography variant="h5">
        {user.first_name} {user.last_name}
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        {user.occupation} - {user.location}
      </Typography>
      <Typography variant="body1" style={{ marginTop: 8 }}>
        {user.description}
      </Typography>

      <Box style={{ marginTop: 16 }}>
        <Button component={Link} to={`/photos/${user._id}`} variant="contained">
          View Photos
        </Button>
      </Box>
    </Paper>
  );
}

export default UserDetail;
