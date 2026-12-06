
const Card = (data) => {
    const isExpense = data.data.text === "Expense";
    return (
        <div  className={`flex flex-col gap-3 rounded-xl border bg-white p-4 shadow-sm ${
                isExpense ? "border-red-200" : "border-blue-200"
            }`}> 
            <span  className={`text-sm font-medium  ${
                    isExpense ?"text-rose-400": "text-emerald-400"}`}>{data.data.text} </span>
            <span  className={`pl-4 text-xl font-semibold ${
                    isExpense ? "text-rose-600" : "text-emerald-700"
                }`}> {data.data.amount} </span>
        </div>
        
    );
}

export default Card ; 
