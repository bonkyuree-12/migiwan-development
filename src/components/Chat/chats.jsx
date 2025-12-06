import React, { useEffect, useRef } from "react";
import List from "@mui/material/List";
import { makeStyles } from "@mui/styles";
import Chat from "./chat";
import TemplateForm from "../Forms/TemplateForm";
import FreeInputForm from "../Forms/FreeInputForm";
import AnswersInChat from "./AnswersInChat";
import { CircularProgress, Typography, ListItem } from "@mui/material";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import Avatar from "@mui/material/Avatar";
import NoProfile from "../../assets/img/no-profile.png";

const useStyles = makeStyles((theme) => ({
  root: {
    border: "none",
    margin: "0",
    borderRadius: "0",
    padding: "16px",
    background: "#ffffff",
    maxHeight: "70vh",
    minHeight: "400px",
    overflowY: "auto",
    overflowX: "hidden",
    flex: "1",
    "@media (min-width: 768px)": {
      height: "auto",
      maxHeight: "none",
      minHeight: "400px",
    },
    "&::-webkit-scrollbar": {
      width: "8px",
    },
    "&::-webkit-scrollbar-track": {
      background: "#f5f5f7",
    },
    "&::-webkit-scrollbar-thumb": {
      background: "#d1d1d6",
      borderRadius: "4px",
      "&:hover": {
        background: "#a1a1a6",
      },
    },
  },
  inline: {
    display: "inline",
  },
  templateContainer: {
    padding: "8px 0",
    width: "100%",
    boxSizing: "border-box",
  },
  loadingContainer: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "16px",
    marginRight: "1rem",
  },
  loadingBubble: {
    background: "#2c2c2e",
    borderRadius: "18px",
    color: "#fff",
    padding: "16px",
    marginRight: "1rem",
    maxWidth: "80%",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.1)",
  },
}));

const Chats = (props) => {
  const classes = useStyles();
  const listRef = useRef(null);

  // 新しいチャットが追加されたときに自動的にスクロール
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [props.chats]);

  return (
    <List ref={listRef} className={classes.root}>
      {props.chats.map((chat, index) => {
        return (
          <Chat
            text={chat.text}
            type={chat.type}
            key={index.toString()}
            citations={chat.citations}
            confidenceScore={chat.confidenceScore}
            isPerplexity={chat.isPerplexity}
          />
        );
      })}
      {props.showTemplate && props.currentTemplate && (
        <div className={classes.templateContainer}>
          <TemplateForm
            template={props.currentTemplate}
            onCancel={props.onTemplateCancel}
            onSubmit={props.onTemplateSubmit}
            onPreview={props.onTemplatePreview}
            templateId={props.currentTemplateId}
          />
        </div>
      )}
      {props.isLoadingAI && (
        <ListItem className="p-chat__row">
          <ListItemAvatar>
            <Avatar alt="icon" src={NoProfile} />
          </ListItemAvatar>
          <div className={classes.loadingBubble}>
            <div className={classes.loadingContainer}>
              <CircularProgress size={20} style={{ color: "#fff" }} />
              <Typography style={{ color: "#fff" }}>
                AIが回答を生成しています...
              </Typography>
            </div>
          </div>
        </ListItem>
      )}
      {props.showFreeInput && (
        <div className={classes.templateContainer}>
          <FreeInputForm onSubmit={props.onFreeInputSubmit} />
        </div>
      )}
      {props.answers &&
        props.answers.length > 0 &&
        !props.showTemplate &&
        !props.showFreeInput && (
          <div className={classes.templateContainer}>
            <AnswersInChat
              answers={props.answers}
              onSelect={props.onAnswerSelect}
            />
          </div>
        )}
    </List>
  );
};
export default Chats;
