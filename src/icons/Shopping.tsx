import { memo, type FC } from 'react';

interface Props {
  size?: number;
  color?: string;
}

const Shopping: FC<Props> = ({ size = 1, color = '#000' }) => {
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
      <path d="M6 2 3 7v13a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V7l-3-5z" />
      <path d="M3 7h18" />
      <path d="M9 11a3 3 0 0 0 6 0" />
    </svg>
  );
};

export default memo(Shopping);
