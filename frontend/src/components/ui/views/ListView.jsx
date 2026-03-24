// src/components/refine-ui/views/list-view.jsx
export default function ListView({ children, title, actions }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-medium text-foreground">{title}</h1>
        {actions && <div className="flex gap-2">{actions}</div>}
      </div>
      {/* ✅ children MUST be here */}
      <div>{children}</div>
    </div>
  );
}