import React, { useState } from 'react'
import Details from '../UI/details';
const Element = ({items}) => {
  const [show,setShow] = useState(true);
  const handle =()=>{
    setShow(!show);
  }
  const income = items.type === "income";
  return (
    <section className="bg-white">
    <div className="grid grid-cols-[110px_1fr_2fr_140px_100px_40px] items-center gap-4 px-4 py-3 text-left text-sm text-slate-700 transition hover:bg-amber-50">
            <span> {items.date} </span>
            <span className="truncate font-medium text-blue-900"> {items.name} </span>
            <span className="truncate text-slate-500"> {items.description} </span>
            <span className={`font-semibold ${income ? "text-emerald-700" : "text-orange-700"}`}>
          {income ? "+" : "-"} {items.amount} Fcfa</span>
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${
            income ? "bg-emerald-100 text-emerald-800" : "bg-orange-100 text-orange-800"
          }`}>
            {income ? "Income" : "Expense"}
          </span>
          
            <button className="rounded-lg py-1 font-bold text-blue-600 hover:bg-blue-100" type="button" onClick={handle}>...</button>
      </div>
      {!show && (
      <div className="rounded-lg py-1 font-bold text-blue-600 ">
        <div className="max-h-full w-full max-w-md overflow-y-auto rounded-2xl bg-white
         p-6 text-sm shadow-2xl [&_form>div]:mb-3 [&_label]:mb-1 [&_label]:block [&_label]:font-medium 
         [&_label]:text-blue-900 [&_:is(input,select,textarea)]:w-full [&_:is(input,select,textarea)]:rounded-lg [&_:is(input,select,textarea)]:border [&_:is(input,select,textarea)]:border-blue-200 [&_:is(input,select,textarea)]:bg-blue-50 [&_:is(input,select,textarea)]:px-3 [&_:is(input,select,textarea)]:py-2 [&_button]:w-full [&_button]:rounded-lg [&_button]:px-4 [&_button]:py-2 [&_button]:font-semibold [&_button[type=submit]]:bg-blue-600 [&_button[type=submit]]:text-white [&_button[type=submit]:disabled]:opacity-50 [&_button[type=button]]:bg-amber-100 [&_button[type=button]]:text-amber-900">
        <Details props={items} hide={show} setHide={setShow} />
        </div>
      </div>)}
    </section>
  )
}

export default Element