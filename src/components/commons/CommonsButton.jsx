import React from "react";

const CommonsButton = ({
  isLarge = false,
  variant = "primary",
  className = "",
  children,
  ...rest
}) => {
  const baseClasses = "ds-btn border-none";

  const variantClasses =
    variant === "secondary" ? "ds-btn-secondary" : "ds-btn";

  const sizeClasses = isLarge ? "w-full" : "";

  const classes =
    `${baseClasses} ${variantClasses} ${sizeClasses} ${className}`.trim();

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
};

export default CommonsButton;
