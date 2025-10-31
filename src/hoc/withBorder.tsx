import type { ComponentType, FC } from "react";

// Tipamos el HOC: P debe extender JSX.IntrinsicAttributes
export default function withBorder<P extends JSX.IntrinsicAttributes>(
  WrappedComponent: ComponentType<P>
): FC<P> {
  const WithBorder: FC<P> = (props) => {
    return (
      <div className="rounded-lg p-1 border border-slate-200 shadow-sm hover:shadow-md transition">
        <WrappedComponent {...props} />
      </div>
    );
  };

  // Mejora de debugging en React DevTools
  const wrappedName =
    WrappedComponent.displayName || WrappedComponent.name || "Component";
  WithBorder.displayName = `withBorder(${wrappedName})`;

  return WithBorder;
}
