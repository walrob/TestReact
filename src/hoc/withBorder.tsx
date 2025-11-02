import type { ComponentType, FC, JSXElementConstructor } from "react";

export default function withBorder<P extends { [key: string]: any }>(
  WrappedComponent: ComponentType<P> | JSXElementConstructor<P>
): ComponentType<P> {
  const WithBorder: FC<P> = (props: P) => {
    return (
      <div className="rounded-lg p-1 border border-slate-200 shadow-sm hover:shadow-md transition">
        <WrappedComponent {...props} />
      </div>
    );
  };

  const wrappedName =
    (WrappedComponent as any).displayName ||
    (WrappedComponent as any).name ||
    "Component";
  WithBorder.displayName = `withBorder(${wrappedName})`;

  return WithBorder;
}
