interface StatusDotProps {
  color: string;
}

export const StatusDot = ({ color }: StatusDotProps) => {
  return (
    <span
      className="w-3 h-3 rounded-full"
      style={{ backgroundColor: color }}
    />
  );
};