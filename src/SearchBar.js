﻿import React from 'react';

const SearchBar = ({
  query,
  onQueryChange,
  onlyPinned,
  onPinnedToggle,
  colorFilter,
  onColorFilterChange,
  colors,
}) => {
  return (
    <div className="search-bar">
      <input
        type="search"
        placeholder="Поиск по заметкам"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
      <div className="search-bar__filters">
        <label className="search-bar__toggle">
          <input
            type="checkbox"
            checked={onlyPinned}
            onChange={(event) => onPinnedToggle(event.target.checked)}
          />
          <span>Только закреплённые</span>
        </label>
        <div className="filter-colors">
          <button
            type="button"
            className={colorFilter === 'all' ? 'filter-colors__active' : ''}
            onClick={() => onColorFilterChange('all')}
            aria-label="Все цвета"
          />
          {colors.map((color) => (
            <button
              key={color}
              type="button"
              className={colorFilter === color ? 'filter-colors__active' : ''}
              style={{ backgroundColor: color }}
              onClick={() => onColorFilterChange(color)}
              aria-label="Фильтр по цвету"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
