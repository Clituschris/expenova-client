import { memo, type FC } from 'react';

interface Props {
  size?: number;
  color?: string;
}

const QuestionMark: FC<Props> = ({ size = 1, color = '#000' }) => {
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
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2.5-2.5 4.5" />
      <path d="M12 17.5v.01" />
    </svg>
  );
};

export default memo(QuestionMark);
