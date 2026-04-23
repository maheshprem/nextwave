import { X } from "lucide-react";

export function cn(...values) {
  return values.filter(Boolean).join(" ");
}

export function Button({ className = "", variant = "default", ...props }) {
  return (
    <button
      className={cn("btn", `btn-${variant}`, className)}
      {...props}
    />
  );
}

export function Card({ className = "", ...props }) {
  return <div className={cn("card", className)} {...props} />;
}

export function Badge({ className = "", tone = "neutral", children }) {
  return <span className={cn("badge", `badge-${tone}`, className)}>{children}</span>;
}

export function Input(props) {
  return <input className="input" {...props} />;
}

export function Select({ children, ...props }) {
  return (
    <select className="input select" {...props}>
      {children}
    </select>
  );
}

export function Modal({ open, title, children, onClose, width = "720px" }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        style={{ maxWidth: width }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <p className="eyebrow">Interactive Modal</p>
            <h3>{title}</h3>
          </div>
          <button className="icon-button" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
