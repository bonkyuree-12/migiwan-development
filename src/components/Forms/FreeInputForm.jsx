import React, { useState } from "react";
import { makeStyles } from "@mui/styles";
import {
  TextField,
  Button,
  Box,
} from "@mui/material";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import NoProfile from "../../assets/img/no-profile.png";

const useStyles = makeStyles((theme) => ({
  bubble: {
    background: "#ffffff",
    border: "1px solid #e5e5e7",
    borderRadius: "18px",
    color: "#1d1d1f",
    padding: "20px",
    marginLeft: "1rem",
    maxWidth: "80%",
    width: "100%",
    boxSizing: "border-box",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
    "@media (min-width: 768px)": {
      maxWidth: "90%",
    },
  },
  input: {
    width: "100%",
    marginBottom: "12px",
    "& .MuiOutlinedInput-root": {
      backgroundColor: "#f5f5f7",
      borderRadius: "12px",
      "& fieldset": {
        borderColor: "#e5e5e7",
      },
      "&:hover fieldset": {
        borderColor: "#d1d1d6",
      },
      "&.Mui-focused": {
        backgroundColor: "#ffffff",
        "& fieldset": {
          borderColor: "#1d1d1f",
        },
      },
    },
    "& .MuiInputBase-input": {
      color: "#1d1d1f",
      fontSize: "15px",
      padding: "12px 16px",
    },
  },
  buttonContainer: {
    display: "flex",
    gap: "8px",
    justifyContent: "flex-end",
  },
  submitButton: {
    backgroundColor: "#ffffff",
    color: "#6e6e73",
    border: "1px solid #d1d1d6",
    borderRadius: "12px",
    padding: "10px 24px",
    fontSize: "15px",
    fontWeight: "500",
    textTransform: "none",
    boxShadow: "none",
    "&:hover": {
      backgroundColor: "#f5f5f7",
      borderColor: "#a1a1a6",
      color: "#1d1d1f",
      boxShadow: "none",
    },
    "&:disabled": {
      backgroundColor: "#f5f5f7",
      color: "#a1a1a6",
      borderColor: "#d1d1d6",
    },
  },
}));

const FreeInputForm = ({ onSubmit }) => {
  const classes = useStyles();
  const [inputValue, setInputValue] = useState("");

  const handleSubmit = () => {
    if (inputValue.trim()) {
      onSubmit(inputValue);
      setInputValue("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <ListItem className="p-chat__reverse" style={{ width: "100%", paddingLeft: 0, paddingRight: 0 }}>
      <div className={classes.bubble}>
        <TextField
          className={classes.input}
          fullWidth
          multiline
          rows={3}
          placeholder="質問内容を入力してください..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          variant="outlined"
        />
        <Box className={classes.buttonContainer}>
          <Button
            variant="contained"
            className={classes.submitButton}
            onClick={handleSubmit}
            disabled={!inputValue.trim()}
          >
            送信
          </Button>
        </Box>
      </div>
      <ListItemAvatar>
        <Avatar alt="icon" src={NoProfile} />
      </ListItemAvatar>
    </ListItem>
  );
};

export default FreeInputForm;

