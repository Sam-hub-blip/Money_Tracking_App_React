import { useState } from 'react'
import Element from '../layouts/element'



const HistoryE = ( { list }) => {
    
  return (
      <div className="mt-4 overflow-x-auto rounded-xl border border-blue-100 bg-white shadow-lg shadow-blue-100">
        <div className="min-w-[700px]">
        <div className="grid grid-cols-[110px_1fr_2fr_140px_100px_40px] items-center gap-4 px-4 py-3 text-left text-sm font-semibold text-white bg-gradient-to-r from-blue-700 to-sky-500">
            <span>Date</span>
            <span>Name</span>
            <span>Description</span>
            <span>Amount</span>
            <span >Type</span>
        </div>

        <div className="min-h-64 divide-y divide-blue-100">
            {
                list.map((item) =>( 
                    <Element key={item.id}   items={item}/>
                ))
            }
            {list.length === 0 && (
            <p className="py-16 text-center text-sm text-slate-400">Aucune transaction</p>
          )}
        </div>
         </div>
        </div>
    
  )
}

export default HistoryE