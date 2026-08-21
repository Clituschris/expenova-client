import { memo, type FC } from 'react';

interface Props {
  size?: number;
  color?: string;
}

const Snack: FC<Props> = ({ size = 1, color = '#000' }) => {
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
      <path d="M4 10c0-3.5 3.5-6 8-6s8 2.5 8 6" />
      <path d="M3 10h18" />
      <path d="M4 14h16" />
      <path d="M3 18h18" />
      <path d="M4 18a1 1 0 0 0-1 1 2 2 0 0 0 2 2h14a2 2 0 0 0 2-2 1 1 0 0 0-1-1" />
    </svg>
  );
};

export default memo(Snack);
