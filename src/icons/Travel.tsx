import { memo, type FC } from 'react';

interface Props {
  size?: number;
  color?: string;
}

const Travel: FC<Props> = ({ size = 1, color = '#000' }) => {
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
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M3 10h18" />
      <path d="M7 4v6" />
      <path d="M17 4v6" />
      <circle cx="7" cy="19" r="2" />
      <circle cx="17" cy="19" r="2" />
    </svg>
  );
};

export default memo(Travel);
