import React from "react";
import {
  Divider,
  List,
  ListItem,
  ListItemText,
  Typography,
  Box,
} from "@mui/material";

import "./styles.css";
import models from "../../modelData/models";

/**
 * Define UserList, a React component of Project 4.
 */
function UserList() {
  const users = models.userListModel() || [];

  return (
    <Box className="userlist-root" style={{ padding: "8px" }}>
      <Typography variant="h6">Users</Typography>
      <Divider />
      <List>
        {users.map((u) => (
          <ListItem
            button
            component={Link}
            to={`/users/${u._id}`}
            key={u._id}
            alignItems="flex-start"
          >
            <ListItemText
              primary={`${u.first_name} ${u.last_name}`}
              secondary={u.location}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default UserList;
