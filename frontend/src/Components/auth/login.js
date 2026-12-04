
import React, { useState } from "react";
import {
  TextField,
  Button,
  Typography,
  Box,
  Card,
  CardContent,
  CardActions,
} from "@mui/material";

import { Link, useNavigate } from "react-router-dom";
import { logIn } from "../../APIs/User";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const response = await logIn({
        email: email.trim().toLowerCase(),
        password,
      });

      const { token, user } = response.data;

      if (!token || !user?._id) {
        throw new Error("Invalid login response from server");
      }

      // Store authentication details
      localStorage.setItem("token", token);
      localStorage.setItem("crUserId", user._id);
      localStorage.setItem("email", user.email || email.trim().toLowerCase());
      localStorage.setItem("name", user.name || "");

      // Redirect after login
      navigate("/dashboard");

    } catch (error) {
      console.error("Login failed:", error);

      alert(
        error.response?.data?.message ||
        error.message ||
        "Login failed. Please check your credentials."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundImage: `url('../bg.png')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Card
        sx={{
          maxWidth: 400,
          width: "100%",
          padding: 3,
          borderRadius: "12px",
          boxShadow: 3,
        }}
      >
        <CardContent>
          <Typography
            variant="h4"
            align="center"
            mb={2}
            sx={{ fontWeight: "bold", color: "#333" }}
          >
            Welcome Back!
          </Typography>

          <form onSubmit={handleLogin}>
            <TextField
              label="Email"
              type="email"
              fullWidth
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
              sx={{
                mt: 2,
                backgroundColor: "#C2410C",
                "&:hover": {
                  backgroundColor: "#9A3412",
                },
              }}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>
        </CardContent>

        <CardActions sx={{ justifyContent: "center" }}>
          <Typography variant="body2">
            Don't have an account?{" "}
            <Link
              to="/signup"
              style={{
                textDecoration: "none",
                color: "#C2410C",
              }}
            >
              Sign Up
            </Link>
          </Typography>
        </CardActions>
      </Card>
    </Box>
  );
};

export default Login;
