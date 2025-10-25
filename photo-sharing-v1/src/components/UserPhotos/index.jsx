import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  Typography,
  Box,
  Card,
  CardMedia,
  CardContent,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import models from "../../modelData/models";
import "./styles.css";
import { useParams } from "react-router-dom";

/**
 * date, time
 */
function formatDate(dtStr) {
  if (!dtStr) return "";
  const iso = dtStr.indexOf("T") === -1 ? dtStr.replace(" ", "T") : dtStr;
  const d = new Date(iso);
  if (isNaN(d)) return dtStr;
  return d.toLocaleString();
}
/**
 * Define UserPhotos, a React component of Project 4.
 */
function UserPhotos() {
  const params = useParams();
  const userId = params.userId;
  const photos = models.photoOfUserModel(userId) || [];
  const user = models.userModel(userId);

  if (!user) {
    return <Typography variant="h6">User not found</Typography>;
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Photos of {user.first_name} {user.last_name}
      </Typography>
      <Box>
        {photos.map((p) => (
          <Card key={p._id} style={{ marginBottom: 16 }}>
            <CardMedia
              component="img"
              image={process.env.PUBLIC_URL + "/images/" + p.file_name}
              alt={p.file_name}
            />
            <CardContent>
              <Typography variant="subtitle2">
                Uploaded: {formatDate(p.date_time)}
              </Typography>

              <Box style={{ marginTop: 8 }}>
                <Typography variant="subtitle1">Comments</Typography>
                <List dense>
                  {p.comments &&
                    p.comments.map((c) => (
                      <ListItem key={c._id} alignItems="flex-start">
                        <ListItemText
                          primary={
                            <span>
                              <Link to={`/users/${c.user._id}`}>
                                {c.user.first_name} {c.user.last_name}
                              </Link>{" "}
                              — <small>{formatDate(c.date_time)}</small>
                            </span>
                          }
                          secondary={c.comment}
                        />
                      </ListItem>
                    ))}
                </List>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}

export default UserPhotos;
