import { type ReactElement, type ReactNode } from 'react';

import './SlideContainer.scss';

export const SlideContainer = ({
  isCurrent,
  children,
}: {
  isCurrent: boolean;
  children: ReactNode;
}): ReactElement => {
  return (
    <div className={`slide ${isCurrent ? 'current' : ''}`}>
      <div className="slide-container">{children}</div>
    </div>
  );
};
