import AddBtn from "../layouts/addBtn";
import SmallHistoryElement from "../layouts/smallHistoryElement";
import { Link } from "react-router";
import { useState } from "react";
function DashStory({data}) {
    
    const [showModal, setShowModal] = useState(false);
    if(showModal) console.log("show");
    return (
        <div  className="overflow-hidden rounded-xl border border-blue-200 bg-white shadow-sm">
            <div className="flex items-center justify-between px-5 py-4">
                <section className="text-lg font-bold text-blue-800">Transactions</section>
                <section>
                    <AddBtn setShowModal={setShowModal} />
                </section>
            </div>
            <div  className="grid grid-cols-4 gap-12 bg-blue-50 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-blue-800">
                 <span>Name</span>
                 <span>Amount</span>
                <span>Type</span>
                <span>Date</span>
                
            </div>
            <div className="flex flex-col gap-2 px-3 py-3">
                {
                    data.map((item)=>(
                        <SmallHistoryElement key={item.id} items={item}/>
                    ))
                }
            </div>
            <div className="border-t border-blue-100 px-5 py-3">
                <Link to="/history"  className="text-sm font-medium text-blue-700 underline underline-offset-2 hover:text-blue-900">See all transactions</Link>
            </div>
        </div>
    );
}
export default DashStory;