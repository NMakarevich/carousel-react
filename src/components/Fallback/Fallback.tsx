import { type JSX, memo } from 'react';
import type { FallbackProps } from '@components/Fallback/types';

import styles from './Fallback.module.scss';

const Fallback = (props: FallbackProps): JSX.Element => {
  const { error } = props;

  return (
    <div className={styles.fallback}>
      <p>Error has occurs while rendering component.</p>
      <p>
        Error type: <span>{error.name}</span>
      </p>
      <p>
        Error message: <span>{error.message}</span>
      </p>
    </div>
  );
};

export default memo(Fallback);
