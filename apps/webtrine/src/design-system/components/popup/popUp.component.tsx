import classNames from "classnames";
import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { hidePopUp } from "../../../store/state.action";
import { isPopUpDisplayed } from "../../../store/state.selector";
import styles from "./popUp.module.css";

// To replace with actual SVG icons
const icons = {
  success: "✅",
  warning: "⚠️",
  error: "❌",
} as const;

type PopUpType = keyof typeof icons;

const PopUp: React.FC = () => {
  const dispatch = useDispatch();
  const [progress, setProgress] = useState(0);
  const { showPopUp, type, message, error } = useSelector(isPopUpDisplayed);

  const handlePopUpClose = useCallback(() => {
    dispatch(hidePopUp());
  }, [dispatch]);

  useEffect(() => {
    if (!showPopUp) {
      setProgress(0);
      return undefined;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    return () => {
      clearInterval(interval);
    };
  }, [showPopUp]);

  // Close popup when progress reaches 100
  useEffect(() => {
    if (progress >= 100 && showPopUp) {
      handlePopUpClose();
    }
  }, [progress, showPopUp, handlePopUpClose]);

  return showPopUp ? (
    <div
      className={classNames(styles.popUpContainer, {
        [styles.typeSuccess]: type === "success",
        [styles.typeWarning]: type === "warning",
        [styles.typeError]: type === "error",
      })}
    >
      <div className={styles.icon}>{icons[type as PopUpType]}</div>
      <div className={styles.message}>
        {message}
        {error && (
          <div>
            <p>
              <strong>Error Code:</strong> {error.code}
            </p>
            <p>
              <strong>Error Message:</strong> {error.message}
            </p>
            <p>
              <strong>Error Stack:</strong> {error.stack}
            </p>
          </div>
        )}
      </div>
      <button
        type="button"
        className={styles.closeButton}
        onClick={handlePopUpClose}
      >
        ✖️
      </button>
      <div
        className={styles.progressBar}
        style={{ "--progress": progress } as React.CSSProperties}
      />
    </div>
  ) : null;
};

export default PopUp;
