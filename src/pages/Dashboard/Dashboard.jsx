import BigCard  from "../../components/layouts/bigCard";
import  Card  from "../../components/layouts/card";
import DashStory from "../../components/UI/dashStory";
import { useTransactions } from "../../hooks/useTransaction";
import { useState } from "react";

function Dashboard() {
    const {transactions, expenseBalance, incomeBalance} = useTransactions();
    let bigData = {
        text: "Current balance",
        amount : incomeBalance-expenseBalance
    }
    let data = [
        {id:1,text:"Expense",amount:expenseBalance},
        {id:2,text:"Income", amount:incomeBalance}
    ]
    const [sortBy,setSortBy] = useState({
        selection : "",
        inverted : false
    })
    return (
        <div className="min-h-screen bg-stone-50 px-4 py-6 text-slate-950 md:px-20">
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-4">

            <section>
                
                <BigCard data={bigData} />
            </section>
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {data.map((item)=>(
                    <Card key={item.id} data={item}/>
                ))}
            </section>
            <section>
                <DashStory data={transactions}/>
            </section>
        </div> 
        </div>
    );
}
export default Dashboard;