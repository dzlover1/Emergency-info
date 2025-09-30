import React from 'react';

interface InputProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  icon: React.ReactNode;
  type?: string;
  placeholder?: string;
  isSelect?: boolean;
  options?: { value: string; label: string }[];
}

export const Input: React.FC<InputProps> = ({
  label,
  name,
  icon,
  isSelect = false,
  options = [],
  ...props
}) => {
  const commonInputClasses = "w-full bg-gray-800/50 border border-gray-600 rounded-lg py-2.5 pr-4 pl-10 text-white placeholder-gray-500 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-200 ease-in-out";

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {icon}
        </div>
        {isSelect ? (
          <select
            id={name}
            name={name}
            className={`${commonInputClasses} appearance-none`}
            {...props}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value} className="bg-gray-800 text-white">
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <input
            id={name}
            name={name}
            className={commonInputClasses}
            {...props}
          />
        )}
      </div>
    </div>
  );
};
