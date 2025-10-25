import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";
import models from "../../modelData/models";
import "./styles.css";

/**
 * Define TopBar, a React component of Project 4.
 */
function TopBar() {
  const location = useLocation();
  let rightText = "";

  try {
    if (location.pathname.startsWith("/users/")) {
      const parts = location.pathname.split("/");
      const userId = parts[2];
      const user = models.userModel(userId);
      if (user) rightText = `${user.first_name} ${user.last_name}`;
    } else if (location.pathname.startsWith("/photos/")) {
      const parts = location.pathname.split("/");
      const userId = parts[2];
      const user = models.userModel(userId);
      if (user) rightText = `Photos of ${user.first_name} ${user.last_name}`;
    } else if (location.pathname === "/users") {
      rightText = "All users";
    } else {
      rightText = "";
    }
  } catch (e) {
    rightText = "";
  }

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar style={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" color="inherit">
          B22DCAT146
        </Typography>
        <Box>
          <Typography variant="subtitle1" color="inherit">
            {rightText}
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
