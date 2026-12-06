import  { useState, useMemo,useEffect } from 'react'
import Button from '../layouts/button';
import SortBy from '../layouts/sortBy';
import SearchBar from '../layouts/searchBar';
import { useTransactions } from '../../hooks/useTransaction';


const SearchCondition = ({ handleChange }) => {
    const [search,setSearch] = useState("");
    const [sortBy, setSortBy] = useState("date");
    const [inverted,setInverted] = useState(false);
    const [typeFilter, setTypeFilter] = useState("all");
    const { transactions } = useTransactions();

    const filtered =  useMemo(() => {
        let list  = transactions;

        if(typeFilter!== "all") list = list.filter((t)=> t.type === typeFilter);

        if(search.trim())
            list  = list.filter((t) =>t.name.toLowerCase().includes(search.toLowerCase()));
        
        const sorted = [...list].sort((a,b)=>
            sortBy === "date" ? new Date(b.date) - new Date(a.date) : b.amount - a.amount );
        
        return inverted ? sorted.reverse() : sorted;
    }, [transactions, search, typeFilter, sortBy, inverted]);

    useEffect(() => {
        handleChange(filtered);
    },[filtered,handleChange])

    const [active, setActive] = useState("all");

  return (
    <div  className="flex flex-wrap items-center gap-3 rounded-xl border border-blue-100 bg-white p-3">
        <section  className="min-w-56 flex-1">
            <SearchBar setSearch={setSearch}/>

        </section>
        <section className="flex gap-2">
            {/* ALL Expense Income */}
            {[
        ["all", "All"],
        ["expense", "Expense"],
        ["income", "Income"],
      ].map(([value, label]) => (
        <button
          key={value}
          type="button"
          onClick={() => {
            setActive(value);
            setTypeFilter(value);
          }}
          className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
            active === value
              ? "border-blue-600 bg-blue-600 text-white shadow"
              : "border-blue-200 bg-white text-blue-700 hover:bg-blue-100"
          }`}
        >
          {label}
        </button>
      ))}
        </section>
        <section className="flex items-center gap-2 [&_select]:rounded-lg [&_select]:border [&_select]:border-blue-200 [&_select]:bg-white [&_select]:px-3 [&_select]:py-2 [&_select]:text-sm [&_select]:text-blue-700 [&_button]:rounded-lg [&_button]:border [&_button]:border-amber-300 [&_button]:bg-amber-100 [&_button]:px-3 [&_button]:py-2 [&_button]:text-sm [&_button]:text-amber-900 [&_button:hover]:bg-amber-200">
            <SortBy setSortBy={setSortBy}/>
            <Button setInvert={setInverted} invert={inverted}/>
        </section>
    </div>
  )
}

export default SearchCondition