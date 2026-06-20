type SpinnerProps = {
  size?: "sm" | "md" | "lg";
  text?: string;
};

export default function Spinner({
  size = "md",
  text,
}: SpinnerProps) {
  const sizes = {
    sm: "h-5 w-5 border-2",
    md: "h-8 w-8 border-[3px]",
    lg: "h-12 w-12 border-4",
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div
        className={`
          ${sizes[size]}
          animate-spin rounded-full
          border-gray-200
          border-t-blue-600
        `}
      />
      {text && (
        <p className="text-sm text-gray-500">
          {text}
        </p>
      )}
    </div>
  );
}