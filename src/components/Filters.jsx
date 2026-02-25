function Filters({ filters, setFilters, resetFilters }) {
  return (
    <div className="filters">
      <input
        placeholder="Search job title..."
        value={filters.search}
        onChange={e => setFilters({ ...filters, search: e.target.value })}
      />

      <select
        value={filters.location}
        onChange={e => setFilters({ ...filters, location: e.target.value })}
      >
        <option value="">All Locations</option>
        <option value="India">India</option>
        <option value="USA">USA</option>
      </select>

      <select
        value={filters.category}
        onChange={e => setFilters({ ...filters, category: e.target.value })}
      >
        <option value="">All Categories</option>
        <option value="IT">IT</option>
        <option value="Design">Design</option>
        <option value="Marketing">Marketing</option>
      </select>

      <select
        value={filters.experience}
        onChange={e => setFilters({ ...filters, experience: e.target.value })}
      >
        <option value="">All Levels</option>
        <option value="Fresher">Fresher</option>
        <option value="Mid">Mid</option>
        <option value="Senior">Senior</option>
      </select>

      <button onClick={resetFilters}>Reset</button>
    </div>
  );
}

export default Filters;
