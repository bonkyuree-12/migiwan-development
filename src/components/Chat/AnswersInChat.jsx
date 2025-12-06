import React from "react";
import { makeStyles } from "@mui/styles";
import { Button, Box } from "@mui/material";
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
  buttonContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    width: "100%",
  },
  answerButton: {
    width: "100%",
    backgroundColor: "#ffffff",
    color: "#6e6e73",
    border: "1px solid #d1d1d6",
    textTransform: "none",
    padding: "14px 20px",
    fontSize: "15px",
    fontWeight: "500",
    borderRadius: "12px",
    boxShadow: "none",
    "&:hover": {
      backgroundColor: "#f5f5f7",
      borderColor: "#a1a1a6",
      color: "#1d1d1f",
      boxShadow: "none",
    },
  },
}));

const AnswersInChat = ({ answers, onSelect }) => {
  const classes = useStyles();

  if (!answers || answers.length === 0) {
    return null;
  }

  return (
    <ListItem className="p-chat__reverse" style={{ width: "100%", paddingLeft: 0, paddingRight: 0 }}>
      <ListItemAvatar style={{ order: 2 }}>
        <Avatar alt="icon" src={NoProfile} />
      </ListItemAvatar>
      <div className={classes.bubble} style={{ order: 1 }}>
        <Box className={classes.buttonContainer}>
          {answers.map((answer, index) => (
            <Button
              key={index.toString()}
              className={classes.answerButton}
              variant="outlined"
              onClick={() => onSelect(answer.content, answer.nextId)}
            >
              {answer.content}
            </Button>
          ))}
        </Box>
      </div>
    </ListItem>
  );
};

export default AnswersInChat;

