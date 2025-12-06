import React from "react";
import { makeStyles } from "@mui/styles";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from "@mui/material";

const useStyles = makeStyles((theme) => ({
  dialog: {
    "& .MuiDialog-paper": {
      borderRadius: "16px",
      maxWidth: "80%",
      width: "100%",
      maxHeight: "80vh",
      "@media (max-width: 768px)": {
        maxWidth: "95%",
        maxHeight: "90vh",
      },
    },
  },
  title: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#1d1d1f",
    padding: "24px 24px 16px 24px",
    borderBottom: "1px solid #e5e5e7",
  },
  content: {
    padding: "24px",
    overflowY: "auto",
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
  promptText: {
    fontSize: "15px",
    lineHeight: "1.8",
    color: "#1d1d1f",
    whiteSpace: "pre-wrap",
    wordWrap: "break-word",
    fontFamily: "monospace",
    backgroundColor: "#f5f5f7",
    padding: "20px",
    borderRadius: "12px",
    border: "1px solid #e5e5e7",
  },
  actions: {
    padding: "16px 24px",
    borderTop: "1px solid #e5e5e7",
  },
  closeButton: {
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
  },
}));

const PreviewModal = ({ open, onClose, prompt }) => {
  const classes = useStyles();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      className={classes.dialog}
      maxWidth="lg"
      fullWidth
    >
      <DialogTitle className={classes.title}>
        プロンプトプレビュー
      </DialogTitle>
      <DialogContent className={classes.content}>
        <Typography className={classes.promptText}>
          {prompt || "プロンプトが生成されていません"}
        </Typography>
      </DialogContent>
      <DialogActions className={classes.actions}>
        <Button
          variant="outlined"
          className={classes.closeButton}
          onClick={onClose}
        >
          閉じる
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PreviewModal;

