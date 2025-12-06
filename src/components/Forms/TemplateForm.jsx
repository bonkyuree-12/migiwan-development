import React, { useState } from "react";
import { makeStyles } from "@mui/styles";
import {
  TextField,
  Button,
  Typography,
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
    marginRight: "1rem",
    maxWidth: "80%",
    width: "100%",
    boxSizing: "border-box",
    boxShadow: "0 1px 2px rgba(0, 0, 0, 0.05)",
    "@media (min-width: 768px)": {
      maxWidth: "90%",
    },
    alignSelf: "flex-end",
  },
  title: {
    marginBottom: "20px",
    fontWeight: "600",
    fontSize: "18px",
    color: "#1d1d1f",
    letterSpacing: "-0.01em",
  },
  fieldContainer: {
    marginBottom: "20px",
  },
  fieldLabel: {
    display: "block",
    marginBottom: "8px",
    fontSize: "14px",
    fontWeight: "500",
    color: "#1d1d1f",
    letterSpacing: "-0.01em",
  },
  field: {
    width: "100%",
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
          borderWidth: "1px",
        },
      },
    },
    "& .MuiInputLabel-root": {
      color: "#6e6e73",
      fontSize: "14px",
      "&.Mui-focused": {
        color: "#1d1d1f",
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
    marginTop: "16px",
    flexWrap: "wrap",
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
  },
  cancelButton: {
    borderColor: "#d1d1d6",
    color: "#6e6e73",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "10px 24px",
    fontSize: "15px",
    fontWeight: "500",
    textTransform: "none",
    "&:hover": {
      borderColor: "#a1a1a6",
      backgroundColor: "#f5f5f7",
      color: "#1d1d1f",
    },
  },
  previewButton: {
    borderColor: "#d1d1d6",
    color: "#6e6e73",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    padding: "10px 24px",
    fontSize: "15px",
    fontWeight: "500",
    textTransform: "none",
    "&:hover": {
      borderColor: "#a1a1a6",
      backgroundColor: "#f5f5f7",
      color: "#1d1d1f",
    },
  },
}));

const TemplateForm = ({ template, onCancel, onSubmit, onPreview, templateId }) => {
  const classes = useStyles();
  const [formData, setFormData] = useState({});

  const handleChange = (index, value) => {
    setFormData((prev) => ({
      ...prev,
      [index]: value,
    }));
  };

  const handleSubmit = () => {
    onSubmit(formData);
  };

  const handlePreview = () => {
    if (onPreview) {
      onPreview(formData, templateId);
    }
  };

  return (
    <ListItem className="p-chat__reverse" style={{ width: "100%", paddingLeft: 0, paddingRight: 0 }}>
      <ListItemAvatar style={{ order: 2 }}>
        <Avatar alt="icon" src={NoProfile} />
      </ListItemAvatar>
      <div className={classes.bubble} style={{ order: 1 }}>
        <Typography variant="h6" className={classes.title}>
          {template.title}
        </Typography>
        {template.fields.map((field, index) => (
          <div key={index} className={classes.fieldContainer}>
            <label className={classes.fieldLabel}>
              {field.label}
              {field.required && <span style={{ color: "#ffeb3b", marginLeft: "4px" }}>*</span>}
            </label>
            <TextField
              className={classes.field}
              fullWidth
              size="small"
              placeholder={field.placeholder}
              required={field.required}
              multiline={field.multiline || false}
              rows={field.multiline ? 3 : 1}
              value={formData[index] || ""}
              onChange={(e) => handleChange(index, e.target.value)}
              variant="outlined"
            />
          </div>
        ))}
        <Box className={classes.buttonContainer}>
          <Button
            variant="outlined"
            className={classes.previewButton}
            onClick={handlePreview}
          >
            プレビュー
          </Button>
          <Button
            variant="outlined"
            className={classes.submitButton}
            onClick={handleSubmit}
          >
            送信
          </Button>
          <Button 
            variant="outlined" 
            className={classes.cancelButton}
            onClick={onCancel}
          >
            キャンセル
          </Button>
        </Box>
      </div>
    </ListItem>
  );
};

export default TemplateForm;

