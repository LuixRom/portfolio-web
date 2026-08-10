type SectionTitleProps = {
  title: string;
  description?: string;
  action?: React.ReactNode;
};

export default function SectionTitle({
  title,
  description,
  action,
}: SectionTitleProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <div className="flex items-center gap-3">
          <span className="h-5 w-[3px] rounded-full bg-[#8B5CF6]" />

          <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-[#F5F7FA] sm:text-base">
            {title}
          </h2>
        </div>

        {description && (
          <p className="mt-2 pl-[15px] text-sm text-[#667085]">
            {description}
          </p>
        )}
      </div>

      {action}
    </div>
  );
}