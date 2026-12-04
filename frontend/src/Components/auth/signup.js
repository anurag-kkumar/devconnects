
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
import { signUp } from "./../../APIs/User";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    // Validate empty fields
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      alert("Please fill in all fields");
      return;
    }

    // Validate password
    if (password.length < 8) {
      alert("Password must contain at least 8 characters");
      return;
    }

    // Confirm password
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const result = await signUp({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
      });

      // Check backend response
      if (result.data?.token) {
        localStorage.setItem("token", result.data.token);
        localStorage.setItem(
          "email",
          email.trim().toLowerCase()
        );

        navigate("/profile");
      } else {
        alert("Signup successful, but no authentication token was returned.");
      }

    } catch (error) {
      console.error("Signup failed:", error);

      alert(
        error.response?.data?.message ||
        "Signup failed. Please try again."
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
            Create an Account
          </Typography>

          <form onSubmit={handleSignup}>
            <TextField
              label="Name"
              fullWidth
              margin="normal"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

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

            <TextField
              label="Confirm Password"
              type="password"
              fullWidth
              margin="normal"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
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
              {loading ? "Creating Account..." : "Sign Up"}
            </Button>
          </form>
        </CardContent>

        <CardActions sx={{ justifyContent: "center" }}>
          <Typography variant="body2">
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                textDecoration: "none",
                color: "#9A3412",
              }}
            >
              Login
            </Link>
          </Typography>
        </CardActions>
      </Card>
    </Box>
  );
};

export default Signup;
