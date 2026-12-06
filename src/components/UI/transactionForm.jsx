import { useState } from "react";
import { useTransactions } from "../../hooks/useTransaction";

function TransactionForm({ setShowModal}) {
    const { addTransaction } = useTransactions();
    const today = () => new Date().toISOString().split("T")[0]; // "2026-10-27"
    const [name,setName] = useState("");
    const [amount,setAmount] = useState(0);
    const [date,setDate] = useState(today());
    const [type,setType] = useState("");
    const [description,setDescription] = useState("");
    const [error,setError] = useState(null);

    const handleSubmit = async (event)=>{
        event.preventDefault();
        try{
            const data = {
                name: name,
                amount: Number(amount),
                date : date,
                type : type,
                description : description,
            }

            await addTransaction(data);
            cancel();
        }catch(err){
            setError(err.message);
        }
    }

    const cancel = () => {
        setName("");
        setAmount(0);
        setDate(today());
        setDescription("");
        setType("");
        setShowModal(false);
    }

    return (
        <form action="#" onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
                <label htmlFor="name">Name</label>
                <input className="w-full rounded-lg border border-blue-200 bg-blue-50/50 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-800" type="text" value={name} id="name" onChange={(e)=> setName(e.target.value)} />
            </div>
            <div className="flex flex-col gap-1">
                <label htmlFor="amount">Amount</label>
                <input type="text" value={amount} id="amount" onChange={(e)=> setAmount(e.target.value)} />
            </div>
            <div className="flex flex-col gap-1">
                <label htmlFor="date">Date</label>
                <input type="date" value={date} id="date"  onChange={(e)=> setDate(e.target.value)}/>
            </div>
            <div className="flex flex-col gap-1">
                <select name="type" id="type" onChange={(e)=> setType(e.target.value)}>
                    <option value="">Select a type</option>
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                </select>
            </div>
            <div className="flex flex-col gap-1">
                <textarea placeholder="Description " type="text" id="description" value={description} onChange={(e)=> setDescription(e.target.value)}  />
            </div>
            { error && (
                <p className="text-sm font-medium text-red-700"> {error} </p>
            )}
            <div className="flex justify-end gap-3">
                <button type="submit" disabled={(name.trim()=="" || Number(amount)<=0 || type.trim()=="" )} className="rounded-lg border border-amber-900 px-4 py-2 text-sm font-medium text-amber-900 hover:bg-amber-100">Save</button>
            </div>
            <div >
                <button type="button" onClick={cancel} className="rounded-lg bg-amber-900 px-4 py-2 text-sm font-medium text-white hover:bg-amber-800 disabled:cursor-not-allowed disabled:opacity-50">Cancel</button>
            </div>
        </form>
    );
}
export default TransactionForm