import { memo, type FC } from 'react';

interface Props {
  size?: number;
  color?: string;
}

const Bills: FC<Props> = ({ size = 1, color = '#000' }) => {
  const height = size * 24;
  const width = size * 24;
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 2h12v18l-3-2-3 2-3-2-3 2z" />
      <path d="M9 8h6" />
      <path d="M9 12h6" />
    </svg>
  );
};

export default memo(Bills);
