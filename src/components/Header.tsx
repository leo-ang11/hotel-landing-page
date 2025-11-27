export default function Header() {
    return (
        <header className="header">
            <div className="box-header">
                <div className="auto-l-r flex items-center gap-8">
                    <img src="image/new-logo.png" alt="logo" className="logo" />
                </div>
                <div className="auto-r-l flex gap-2">
                    <button className="button-custom text-white font-semibold">Booking</button>
                    {/* <button
                    className="button-custom bg-background rounded-[6px] ">
                        Booking Now
                    </button> */}
                </div>
            </div>
        </header>
    )
}