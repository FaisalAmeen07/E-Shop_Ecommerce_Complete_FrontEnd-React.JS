import React, { useState } from "react";
import {
  TextField,
  Checkbox,
  Button,
  IconButton,
  InputAdornment,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import GitHubIcon from "@mui/icons-material/GitHub";
import { Link } from "react-router-dom";
import google from "../assets/google.png";
import Navbar from "../component/Navbar";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <>
      <Navbar/>
      <div className="pt-10">
        <div className="mx-auto px-6 py-5 rounded-lg shadow-2xl w-full max-w-md bg-[#FFFFFF]">
          <form>
            <div className="mb-3">
              <TextField
                fullWidth
                label="Email Address"
                placeholder="Enter your email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "rgba(0, 0, 0, 0.8)" },
                    "&:hover fieldset": { borderColor: "black" },
                    "&.Mui-focused fieldset": {
                      borderColor: "black",
                      boxShadow: "0 0 2px rgba(0, 0, 0, 0.8)",
                    },
                  },
                  input: { color: "black" },
                  "& .MuiInputLabel-root": {
                    color: "rgba(0, 0, 0, 0.5)",
                    "&.Mui-focused": { color: "black" },
                  },
                }}
              />
            </div>

            <div className="mb-3">
              <TextField
                fullWidth
                label="Password"
                placeholder="Enter your password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                sx={{
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": { borderColor: "rgba(0, 0, 0, 0.8)" },
                    "&:hover fieldset": { borderColor: "black" },
                    "&.Mui-focused fieldset": {
                      borderColor: "black",
                      boxShadow: "0 0 2px rgba(0, 0, 0, 0.8)",
                    },
                  },
                  input: { color: "black" },
                  "& .MuiInputLabel-root": {
                    color: "rgba(0, 0, 0, 0.5)",
                    "&.Mui-focused": { color: "black" },
                  },
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={togglePasswordVisibility} edge="end">
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <Checkbox
                  sx={{
                    color: "rgba(0, 0, 0, 0.8)",
                    "&.Mui-checked": { color: "#1A20E1" },
                  }}
                />
                <span className="text-gray-600 text-xs">Remember me</span>
              </div>
              <Link
                to="/forgot-password"
                className="text-gray-600 text-xs hover:text-[#1A20E1]"
              >
                Forgot Password?
              </Link>
            </div>

            <div className="mb-2">
              <Link to={'/about'}>
              <Button
                fullWidth
                variant="contained"
                type="submit"
                sx={{
                  py: "8px",
                  backgroundColor: "#1A20E1",
                  "&:hover": { backgroundColor: "#4338ca" },
                }}
              >
                Log In
              </Button>
              </Link>
            </div>
          </form>

          <div className="flex items-center my-3">
            <div className="border-t border-gray-700 flex-grow"></div>
            <span className="mx-2 text-gray-800 text-sm">OR</span>
            <div className="border-t border-gray-700 flex-grow"></div>
          </div>

          <div className="space-y-2">
            <Button
              variant="outlined"
              startIcon={
                <img src={google} alt="Google" width={24} height={24} />
              }
              fullWidth
              sx={{
                py: "8px",
                color: "rgba(0, 0, 0, 0.8)",
                borderColor: "rgba(0, 0, 0, 0.8)",
                "&:hover": { borderColor: "black" },
              }}
            >
              Continue with Google
            </Button>
            <Button
              variant="outlined"
              startIcon={<GitHubIcon />}
              fullWidth
              sx={{
                py: "8px",
                color: "rgba(0, 0, 0, 0.8)",
                borderColor: "rgba(0, 0, 0, 0.8)",
                "&:hover": { borderColor: "black" },
              }}
            >
              Continue with GitHub
            </Button>
          </div>

          <div className="mt-4 text-center text-gray-600 text-sm">
            Need to create an account?{" "}
            <Link to="/signup" className="text-[#1A20E1]">
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default SignIn;
