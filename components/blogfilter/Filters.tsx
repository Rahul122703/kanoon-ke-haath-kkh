import React from "react";
import { useFilterStore } from "lib/filterStore";
import { FilterState } from "lib/types";

interface FiltersProps {
  FiltersData: { parent: string; children: string[] }[];
  onSearch: () => void;
}

// Map UI filter categories to database fields
const filterTypeMap: Record<string, keyof FilterState> = {
  "Categories": "categories",
  "Year of Judgment": "yearOfJudgment",
  "Court Type": "courtType",
  "Author": "author",
  "Sort By": "sortBy"
};

const Filters: React.FC<FiltersProps> = ({ FiltersData, onSearch }) => {
  const { 
    selectedFilters, 
    activeFilters,
    addSelectedFilter, 
    removeSelectedFilter, 
    clearSelectedFilterType,
    clearSelectedFilters,
    applyFilters,
    hasPendingChanges 
  } = useFilterStore();
  
  const handleFilterToggle = (parent: string, value: string) => {
    const filterType = filterTypeMap[parent];
    if (!filterType) return;
    
    // For Sort By, it's radio-like behavior (only one selection)
    if (filterType === 'sortBy') {
      // Don't allow deselecting if it's the currently selected option
      // Just switch to the other option
      if (!selectedFilters[filterType].includes(value)) {
        addSelectedFilter(filterType, value);
      }
      // If user clicks the same option, do nothing (can't deselect)
    } else {
      // For other filters, checkbox behavior (multiple selections)
      if (selectedFilters[filterType].includes(value)) {
        removeSelectedFilter(filterType, value);
      } else {
        addSelectedFilter(filterType, value);
      }
    }
  };
  
  const handleSearch = () => {
    applyFilters();
    onSearch();
  };

  // Handle wheel event to prevent page scrolling when over the filters
  const handleWheel = (e: React.WheelEvent) => {
    const filtersContainer = e.currentTarget;
    const { scrollTop, scrollHeight, clientHeight } = filtersContainer;
    
    // Check if we've reached the top or bottom of the filters container
    const isAtTop = scrollTop === 0;
    const isAtBottom = scrollTop + clientHeight >= scrollHeight - 1; // -1 for browser rounding issues

    // If scrolling up at the top or down at the bottom, don't prevent default
    // This allows for smooth transition to main page scrolling
    if ((e.deltaY < 0 && isAtTop) || (e.deltaY > 0 && isAtBottom)) {
      return;
    }
    
    // Otherwise prevent default to keep scroll within the filters
    e.stopPropagation();
  };
  
  const pendingChanges = hasPendingChanges();
  
  return (
    <div 
      className="border border-none w-[20rem] max-h-[calc(100vh-150px)] overflow-y-auto" 
      onWheel={handleWheel}
      style={{ scrollbarWidth: 'thin', scrollbarColor: '#cbd5e0 transparent' }}
    >
      {FiltersData.map((currentItem, index) => {
        const filterType = filterTypeMap[currentItem.parent];
        const isSortBy = filterType === 'sortBy';
        
        return (
          <div key={index} className="border border-none mt-4">
            <div className="flex justify-between items-center">
              <div className="font-bold text-black text-lg">
                {currentItem.parent}
              </div>
              {/* Don't show clear button for Sort By since it's required */}
              {filterType && selectedFilters[filterType].length > 0 && !isSortBy && (
                <button 
                  onClick={() => clearSelectedFilterType(filterType)}
                  className="text-xs text-blue-600 hover:underline"
                >
                  Clear
                </button>
              )}
            </div>
            <ul className="mt-2">
              {currentItem.children.map((child, childIndex) => {
                const isSelected = filterType ? 
                  selectedFilters[filterType].includes(child) : false;
                
                return (
                  <li
                    className={`text-black font-normal text-[1rem] cursor-pointer flex items-center gap-2 my-1 ${
                      isSelected ? 'font-semibold' : ''
                    }`}
                    onClick={() => handleFilterToggle(currentItem.parent, child)}
                    key={childIndex}
                  >
                    <input 
                      type={isSortBy ? "radio" : "checkbox"}
                      name={isSortBy ? "sortBy" : undefined}
                      checked={isSelected}
                      onChange={() => {}} // handled by parent onClick
                      className="h-4 w-4"
                    />
                    {child}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
      
      {/* Active filters display */}
      {Object.values(activeFilters).some(arr => arr.length > 0) && (
        <div className="mt-6 border-t pt-4">
          <div className="flex justify-between items-center">
            <div className="font-bold text-black text-lg">Active Filters</div>
            <button 
              onClick={() => {
                clearSelectedFilters();
                applyFilters();
                onSearch();
              }}
              className="text-xs text-blue-600 hover:underline"
            >
              Clear All
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {Object.entries(activeFilters).map(([type, values]) => 
              values.map((value, i) => (
                <span key={`${type}-${i}`} className="inline-flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded-md text-sm">
                  {value}
                  {/* Don't show X button for sortBy filters since they're required */}
                  {type !== 'sortBy' && (
                    <button 
                      onClick={() => {
                        removeSelectedFilter(type as keyof FilterState, value);
                        applyFilters();
                        onSearch();
                      }}
                      className="ml-1 text-blue-600 hover:text-blue-800"
                    >
                      ×
                    </button>
                  )}
                </span>
              ))
            )}
          </div>
        </div>
      )}
      
      {/* Search button */}
      <div className="mt-6 pt-4 pb-4">
        <button 
          onClick={handleSearch}
          disabled={!pendingChanges}
          className={`w-full py-2 px-4 rounded-md text-white font-medium ${
            pendingChanges 
              ? 'bg-blue-600 hover:bg-blue-700' 
              : 'bg-gray-400 cursor-not-allowed'
          }`}
        >
          {pendingChanges ? 'Apply Filters' : 'No Changes'}
        </button>
        
        {pendingChanges && (
          <button 
            onClick={() => {
              // Reset selected filters to default state (with "Newest First")
              clearSelectedFilters();
            }}
            className="w-full mt-2 py-2 px-4 rounded-md text-blue-600 border border-blue-600 hover:bg-blue-50 font-medium"
          >
            Reset Changes
          </button>
        )}
      </div>
    </div>
  );
};

export default Filters;