export function InstructionDetailsCard({
  title,
  text,
}: {
  title?: string;
  text: string;
}) {
  return (
    <div>
      {title && <p className="font-lexend">{title}</p>}
      <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg border border-muted">
        <p className="text-sm font-medium text-foreground">{text}</p>
      </div>
    </div>
  );
}
