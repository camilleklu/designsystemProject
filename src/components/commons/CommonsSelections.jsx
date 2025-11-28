import React from "react";

const CommonsSelections = ({ children, options, className = "" }) => {
  return (
    <div
      className={`order-6 lg:order-none lg:col-span-2 lg:col-start-4 lg:row-start-3 lg:row-end-5 ${className}`}
    >
      <div className="ds-mt lg:mt-0">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium text-primary">{children}</h3>
        </div>

        <div className="ds-mt">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {options.map((option) => (
              <button
                key={option}
                type="button"
                className="group relative flex items-center justify-center rounded-md border border-primary bg-white ds-p-sm text-sm font-medium text-primary hover:bg-gray-50 hover:border-secondary focus:ring-2 focus:ring-tertiary"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommonsSelections;
