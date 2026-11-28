import { useState } from 'react'
import Element from '../layouts/element'



const HistoryE = ( { list }) => {
    
  return (
    <>
        <div className="grid grid-cols-4 bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-900">
            <span>Date</span>
            <span>Name</span>
            <span>Description</span>
            <span>Amount</span>
            <span >Type</span>
        </div>
        <div>
            {
                list.map((item) =>( 
                    <Element key={item.id}   items={item}/>
                ))
            }
        </div>
    </>
  )
}

export default HistoryE