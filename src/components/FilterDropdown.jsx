import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilterType } from '../store/slices/filterSlice';
import { ChevronDown } from 'lucide-react';

function FilterDropdown() {
  const dispatch = useDispatch();
  const filterType = useSelector(state => state.filter.filterType);
  const [isOpen, setIsOpen] = useState(false);
  const options = ['ALL', 'ACTIVE', 'COMPLETED'];

  const handleSelect = (option) => {
    dispatch(setFilterType(option));
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-900 font-medium flex items-center gap-2 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2"
      >
        {filterType}
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 w-full bg-white border border-gray-300 rounded-lg shadow-lg z-10">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              className={`w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors ${
                filterType === option
                  ? 'font-medium bg-gray-50'
                  : 'text-gray-900'
              } first:rounded-t-lg last:rounded-b-lg`}
              style={
                filterType === option
                  ? { color: '#6C63FF' }
                  : {}
              }
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default FilterDropdown;