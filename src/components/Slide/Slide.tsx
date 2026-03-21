import type { JSX } from 'react';
import type { SlideType } from './types.ts';

import styles from './Slide.module.scss';

export const Slide = ({ slide }: { slide: SlideType }): JSX.Element => {
  const { title, text, images } = slide;

  return (
    <div className={`${styles.slide}`}>
      <div className={styles['slide-container']}>
        <div className={styles['image-wrapper']}>
          <img
            className={styles['slide-image']}
            src={images[0]}
            alt={'first-image'}
            loading={'lazy'}
          />
        </div>
        <div className={styles['slide-content']}>
          <h2 className={styles['slide-title']}>{title}</h2>
          <div className={styles['slide-content']}>
            {text.map((paragraph, index) => (
              <p className={styles['slide-paragraph']} key={index}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className={styles['image-wrapper']}>
          <img
            className={styles['slide-image']}
            src={images[1]}
            alt={'second-image'}
            loading={'lazy'}
          />
        </div>
      </div>
    </div>
  );
};
