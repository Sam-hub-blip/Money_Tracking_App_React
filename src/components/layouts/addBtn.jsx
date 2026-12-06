function AddBtn({ setShowModal }) {
    
    const handeClick = () => {
        setShowModal(true)
    }
    return (
        <div className="rounded-xl border border-2 border-blue-500 p-2 transition hover:bg-blue-400">
        <button  type="button" onClick={handeClick}>
            <span>
                + Add Transaction
            </span>
        </button>
        </div>
    );
}

export default AddBtn
