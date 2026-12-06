function SmallHistoryElement({items}){
    return(
        <div className="grid grid-cols-4 gap-12  px-3 py-2 text-xs font-semibold uppercase tracking-wide ">
            <span> {items.name} </span>
            <span> {items.amount} </span>
            <span> {items.type} </span>
            <span> {items.date} </span>
        </div>
    )
}
export default SmallHistoryElement