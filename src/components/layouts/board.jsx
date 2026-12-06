function Board(props) {
    

    return (
        <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-xl font-semibold"> {props.name} </div>
            <div className="rounded-xl bg-white/15 px-5 py-3 text-2xl font-bold"> {props.balance} </div>
        </div>
    );
}
export default Board;