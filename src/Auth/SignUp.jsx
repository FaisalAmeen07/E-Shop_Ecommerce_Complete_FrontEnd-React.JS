import React, { useState } from "react";
import {
  TextField,
  Checkbox,
  Button,
  IconButton,
  InputAdornment,
  FormControlLabel,
} from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import GoogleIcon from "@mui/icons-material/Google";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import google from "../assets/google.png";
import { Link } from "react-router-dom";
import Navbar from "../component/Navbar";

function SignUp() {
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword(!showPassword);
  const handleMouseDownPassword = (event) => event.preventDefault();

  const submitHandler = (e) => {
    e.preventDefault();
    alert("Form submitted (frontend only, backend not connected)");
  };

  return (
    <>
    <Navbar/>
      <div className="pt-10">
        <div className="mx-auto px-5 py-4 rounded-lg shadow-2xl w-full max-w-md bg-white">
          <form onSubmit={submitHandler}>
            {/* Name */}
            <div className="mb-2">
              <TextField
                fullWidth
                label="Full Name"
                placeholder="Enter your name"
                value={Name}
                onChange={(e) => setName(e.target.value)}
                required
                sx={customTextFieldStyles}
              />
            </div>

            {/* Email */}
            <div className="mb-2">
              <TextField
                fullWidth
                label="Work Email Address"
                placeholder="Enter your email"
                type="email"
                value={Email}
                onChange={(e) => setEmail(e.target.value)}
                required
                sx={customTextFieldStyles}
              />
            </div>

            {/* Password */}
            <div className="mb-2">
              <TextField
                fullWidth
                label="Password"
                placeholder="Enter your password"
                type={showPassword ? "text" : "password"}
                value={Password}
                onChange={(e) => setPassword(e.target.value)}
                required
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={handleClickShowPassword}
                        onMouseDown={handleMouseDownPassword}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={customTextFieldStyles}
              />
            </div>
            <div className="flex items-center mb-2">
              <Checkbox sx={customCheckboxStyles} required />
              <span className="text-gray-600 text-xs">
                I agree to the{" "}
                <a href="#" className="text-indigo-700">
                  Terms
                </a>{" "}
                and{" "}
                <a href="#" className="text-indigo-700">
                  Privacy Policy
                </a>
              </span>
            </div>

            {/* Submit */}
            <div className="mb-2">
              <Button
                fullWidth
                variant="contained"
                sx={customButtonStyles}
                type="submit"
              >
                Create my account
              </Button>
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
                <img
                  src={google}
                  alt="Google"
                  style={{ width: 24, height: 24 }}
                />
              }
              fullWidth
              sx={customOutlinedButtonStyles}
            >
              Continue with Google
            </Button>
            <Button
              variant="outlined"
              startIcon={<GitHubIcon />}
              fullWidth
              sx={customOutlinedButtonStyles}
            >
              Continue with GitHub
            </Button>
          </div>

          <div className="mt-4 text-center text-gray-600 text-sm">
            Already have an account?{" "}
            <Link to="/signin" className="text-[#1A20E1]">
              Log In
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

// Styling (same as before)
const customTextFieldStyles = {
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "rgba(0, 0, 0, 0.8)",
    },
    "&:hover fieldset": {
      borderColor: "black",
    },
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
};

const customCheckboxStyles = {
  color: "rgba(0, 0, 0, 0.8)",
  "&.Mui-checked": {
    color: "#1A20E1",
  },
};

const customButtonStyles = {
  py: "8px",
  backgroundColor: "#1A20E1",
  "&:hover": {
    backgroundColor: "#4338ca",
  },
};

const customOutlinedButtonStyles = {
  py: "8px",
  color: "rgba(0, 0, 0, 0.8)",
  borderColor: "rgba(0, 0, 0, 0.8)",
  "&:hover": {
    borderColor: "black",
  },
};

export default SignUp;
