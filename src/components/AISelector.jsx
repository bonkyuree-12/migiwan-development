import React, { useState } from "react";
import { makeStyles } from "@mui/styles";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Typography,
  FormControlLabel,
  Radio,
  RadioGroup,
  Checkbox,
  Box,
} from "@mui/material";

const useStyles = makeStyles((theme) => ({
  selector: {
    margin: "0",
    padding: "16px 20px",
    backgroundColor: "#ffffff",
    borderRadius: "0",
    border: "none",
    borderBottom: "1px solid #e5e5e7",
    boxShadow: "none",
    width: "100%",
    "@media (max-width: 768px)": {
      padding: "12px 16px",
    },
  },
  title: {
    marginBottom: "12px",
    fontSize: "15px",
    fontWeight: "600",
    color: "#1d1d1f",
    letterSpacing: "-0.01em",
  },
  modeGroup: {
    marginBottom: "16px",
  },
  modeLabel: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#1d1d1f",
    marginBottom: "8px",
  },
  select: {
    backgroundColor: "#f5f5f7",
    borderRadius: "12px",
    minWidth: "200px",
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "#e5e5e7",
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "#d1d1d6",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "#1d1d1f",
    },
  },
  checkboxContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  checkboxLabel: {
    fontSize: "14px",
    color: "#1d1d1f",
    "& .MuiCheckbox-root": {
      color: "#6e6e73",
      "&.Mui-checked": {
        color: "#1d1d1f",
      },
    },
  },
}));

const AISelector = ({ 
  selectedAI, 
  onAIChange, 
  searchMode,
  onSearchModeChange,
  selectedAIs,
  onSelectedAIsChange,
}) => {
  const classes = useStyles();

  const handleCheckboxChange = (aiType) => {
    const newSelectedAIs = selectedAIs.includes(aiType)
      ? selectedAIs.filter((ai) => ai !== aiType)
      : [...selectedAIs, aiType];
    onSelectedAIsChange(newSelectedAIs);
  };

  return (
    <Paper className={classes.selector} elevation={1}>
      <Typography className={classes.title}>
        AIエンジン選択
      </Typography>
      <Box className={classes.modeGroup}>
        <Typography className={classes.modeLabel}>
          検索モード
        </Typography>
        <RadioGroup
          row
          value={searchMode}
          onChange={(e) => onSearchModeChange(e.target.value)}
        >
          <FormControlLabel
            value="single"
            control={<Radio size="small" />}
            label="単一エンジン"
          />
          <FormControlLabel
            value="multiple"
            control={<Radio size="small" />}
            label="複数エンジン"
          />
        </RadioGroup>
      </Box>
      {searchMode === "single" ? (
        <FormControl fullWidth size="small">
          <InputLabel id="ai-selector-label">AIを選択</InputLabel>
          <Select
            labelId="ai-selector-label"
            id="ai-selector"
            value={selectedAI}
            label="AIを選択"
            onChange={(e) => onAIChange(e.target.value)}
            className={classes.select}
          >
            <MenuItem value="gemini">Gemini</MenuItem>
            <MenuItem value="perplexity">Perplexity</MenuItem>
            <MenuItem value="chatgpt">ChatGPT</MenuItem>
          </Select>
        </FormControl>
      ) : (
        <Box className={classes.checkboxContainer}>
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedAIs.includes("gemini")}
                onChange={() => handleCheckboxChange("gemini")}
                size="small"
              />
            }
            label="Gemini"
            className={classes.checkboxLabel}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedAIs.includes("perplexity")}
                onChange={() => handleCheckboxChange("perplexity")}
                size="small"
              />
            }
            label="Perplexity"
            className={classes.checkboxLabel}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={selectedAIs.includes("chatgpt")}
                onChange={() => handleCheckboxChange("chatgpt")}
                size="small"
              />
            }
            label="ChatGPT"
            className={classes.checkboxLabel}
          />
        </Box>
      )}
    </Paper>
  );
};

export default AISelector;
