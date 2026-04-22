interface DividerProps {
  text?: string;
}

export default function Divider({ text = 'or' }: DividerProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex-1 border-t border-gray-200" />
      <span className="text-sm text-gray-500">{text}</span>
      <div className="flex-1 border-t border-gray-200" />
    </div>
  );
}
