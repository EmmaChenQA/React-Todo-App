import React from 'react';
import styles from './Alert.module.css';
import { AiOutlineClose } from "react-icons/ai";

export function Alert({ message, onClose }) {
  if (!message) return null;

  return (
    <div className={styles.alertOverlay}>
        <div className={styles.alertModal}>
            Were you trying to write something... but didn’t?
            <button onClick={onClose}>
                <AiOutlineClose />
            </button>
        </div>
    </div>
      
  );
}
