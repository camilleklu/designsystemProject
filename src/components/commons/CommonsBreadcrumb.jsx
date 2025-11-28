import React from "react";

const CommonsBreadcrumb = ({ children, href }) => {
  return (
    <div>
      <li className="flex items-center">
        <a href={href} className="ds-m-sm text-sm font-medium text-primary">
          {children}
        </a>
        <p className="text-primary font-thin text-sm">/</p>
      </li>
    </div>
  );
};

export default CommonsBreadcrumb;
