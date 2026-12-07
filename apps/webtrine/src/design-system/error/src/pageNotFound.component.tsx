import { Link } from "react-router-dom";

import styles from "./pageNotFound.module.css";

export const PageNotFound: React.FC = () => {
  return (
    <div className={styles.errorContainer}>
      <img
        className={styles.errorGif}
        src="https://media.giphy.com/media/14uQ3cOFteDaU/giphy.gif"
        alt="404 Not Found"
      />
      <h1 className={styles.errorText}>Page Not Found</h1>
      <Link className={styles.homeButton} to={{ pathname: "/" }}>
        Go to Home
      </Link>
    </div>
  );
};
