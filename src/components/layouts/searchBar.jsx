const SearchBar = ( { setSearch }) => {
  return (
    <div  className="p-7 flex justify-between items-center border-blue-500 relative w-full">
      <span aria-hidden="true" className="pointer-events-none absolute pl-3 top-1/2 -translate-y-1/2">
        🔍|
      </span>
        <input type="search"
        aria-label="Rechercher"
        placeholder="Search everything..."
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-lg border border-blue-200 bg-white py-2 pl-10 pr-3 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      />
    </div>
  )
}

export default SearchBar