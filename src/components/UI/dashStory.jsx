import AddBtn from "../layouts/addBtn";
import SmallHistoryElement from "../layouts/smallHistoryElement";
import { Link } from "react-router";
import { useState } from "react";
function DashStory({data}) {
    
    const [showModal, setShowModal] = useState(false);
    if(showModal) console.log("show");
    return (
        <div className="rounded-xl border border-amber-900 bg-white">
            <div className="flex items-center justify-between border-b border-amber-900 px-4 py-3">
                <section className="text-lg font-bold text-amber-900">Transactions</section>
                <section>
                    <AddBtn setShowModal={setShowModal} />
                </section>
            </div>
            <div className="bg-red-300">
                {
                    data.map((item)=>(
                        <SmallHistoryElement key={item.id} items={item}/>
                    ))
                }
            </div>
            <div>
                <Link to="/history">See all transactions</Link>
            </div>
        </div>
    );
}
export default DashStory;