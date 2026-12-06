
function BigCard(data) {
    const isNegative = data.data.amount < 0;    
    
    return (
        <div className="flex flex-col gap-4 rounded-xl border border-blue-200 bg-white md:px-10 p-5 shadow-sm">
            <span className=" sm:text-3xl font-medium text-slate-600">{data.data.text}</span>
            <span className={`pl-4 text-3xl font-bold sm:text-4xl ${
                    isNegative ? "text-red-600" : "text-blue-700"
                }`}>{data.data.amount}</span>
        </div>
    );
}

export default BigCard