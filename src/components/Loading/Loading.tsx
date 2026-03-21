import type { JSX } from 'react';

import styles from './Loading.module.scss';

export const Loading = (): JSX.Element => {
  return (
    <div className={styles.overlay}>
      <span className={styles.spinner}></span>
    </div>
  );
};
