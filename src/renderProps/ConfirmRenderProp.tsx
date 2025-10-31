import type { FC, ReactNode } from "react";

// Tipado de props
interface ConfirmRenderPropProps {
  message?: string;
  children: (args: { confirm: (fn: () => void) => void }) => ReactNode;
}

const ConfirmRenderProp: FC<ConfirmRenderPropProps> = ({
  message = "Are you sure?",
  children,
}) => {
  const confirm = (fn: () => void) => {
    if (window.confirm(message)) fn();
  };

  // children es siempre una función (render prop)
  return <>{children({ confirm })}</>;
};

export default ConfirmRenderProp;
