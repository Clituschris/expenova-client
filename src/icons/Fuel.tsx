import { memo, type FC } from 'react';

interface Props {
  size?: number;
  color?: string;
}

const Fuel: FC<Props> = ({ size = 1, color = '#000' }) => {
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
      <path d="M4 21V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15" />
      <path d="M2 21h14" />
      <path d="M14 9h2a2 2 0 0 1 2 2v1a1 1 0 0 0 1 1h0a1 1 0 0 0 1-1V8l-3-3" />
    </svg>
  );
};

export default memo(Fuel);
