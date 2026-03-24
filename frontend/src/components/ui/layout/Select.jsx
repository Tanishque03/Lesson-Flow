import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function Select({ options = [], placeholder = "Select...", value, onChange }) {
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const ref = useRef();

  // Support both controlled (value/onChange) and uncontrolled modes
  const [internalSelected, setInternalSelected] = useState(null);
  const selected = value !== undefined ? value : internalSelected;

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
        setFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (option) => {
    if (onChange) onChange(option);
    else setInternalSelected(option);
    setOpen(false);
    setFocused(false);
  };

  const isActive = open || focused;

  return (
    <div ref={ref} className="relative w-52">
      <button
        type="button"
        onClick={() => { setOpen(!open); setFocused(true); }}
        onFocus={() => setFocused(true)}
        onBlur={() => { if (!open) setFocused(false); }}
        className="flex items-center justify-between w-full px-3 py-2 text-sm font-medium
                   transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-50"
        style={{
          border: `1px solid ${isActive ? "var(--primary)" : "var(--input)"}`,
          boxShadow: isActive ? "0 0 0 3px color-mix(in oklch, var(--primary) 20%, transparent)" : "var(--shadow-xs)",
          color: "var(--foreground)",
          backgroundColor: "var(--background)",
          borderRadius: "var(--radius)",
          outline: "none",
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="truncate">
          {selected ? selected.label : placeholder}
        </span>
        {open
          ? <ChevronUp className="ml-2 h-4 w-4 text-muted-foreground shrink-0" />
          : <ChevronDown className="ml-2 h-4 w-4 text-muted-foreground shrink-0" />
        }
      </button>

      {open && (
        <ul
          role="listbox"
          tabIndex={-1}
          className="absolute z-50 mt-1 max-h-60 w-full overflow-auto py-1 text-sm
                     border border-border bg-popover shadow-lg focus:outline-none"
          style={{
            color: "var(--popover-foreground)",
            backgroundColor: "var(--popover)",
            borderColor: "var(--border)",
            boxShadow: "var(--shadow-lg)",
            borderRadius: "var(--radius)",
          }}
        >
          {options.map((option) => {
            const isSelected = selected?.value === option.value;
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(option)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") handleSelect(option);
                }}
                tabIndex={0}
                className={`cursor-pointer select-none px-3 py-2 transition-colors
                  ${isSelected
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-accent hover:text-accent-foreground"
                  }`}
                style={{ borderRadius: "var(--radius-sm)" }}
              >
                {option.label}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}