import { memo, type FC } from 'react';

interface Props {
  size?: number;
  color?: string;
}

const Food: FC<Props> = ({ size = 1, color = '#000' }) => {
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
      <path d="M3 12h18a9 8 0 0 1-18 0z" />
      <path d="M2 12a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1" />
      <path d="M12 3v2" />
      <path d="M9 4v2" />
      <path d="M15 4v2" />
    </svg>
  );
};

export default memo(Food);
