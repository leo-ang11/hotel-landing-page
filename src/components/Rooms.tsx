import { MdOutlineLocationOn, MdOutlineStarBorderPurple500 } from "react-icons/md"

export default function Rooms() {

    const rooms = [
        {
            "id": 1,
            "name": "Montmarte Majesty Hotel",
            "location": "Jakarta",
            "rating": 4.7,
            "reviews": 100,
            "price": 355372,
            "image": "/image/room1.webp",
        },
        {
            "id": 2,
            "name": "Bali Sunset Resort",
            "location": "Bali",
            "rating": 4.5,
            "reviews": 80,
            "price": 325000,
            "image": "/image/room2.webp",
        },
        {
            "id": 3,
            "name": "Bella Vista",
            "location": "Bandung",
            "rating": 4.6,
            "reviews": 110,
            "price": 252500,
            "image": "/image/room4.webp",
        },
        {
            "id": 4,
            "name": "Bali Sunset Resort",
            "location": "Bali",
            "rating": 4.5,
            "reviews": 90,
            "price": 405900,
            "image": "/image/room3.webp",
        },
    ]

    return (
        <section className="mt-[3rem]">
            <div className="px-[1rem] sm:px-[3rem]">
                <h2 className="auto-show sub-tagline">Discover your destination</h2>
                <p className="auto-show text-tagline">Explore our rooms types for every traveler's preference</p>
                <div className="box-list-grid">
                    {rooms.map((item, index) => {
                        return (
                            <div key={index} className="auto-show card-room normal">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                />
                                <div className="card-detail">
                                    <h4 className="title-hotel">{item.name}</h4>
                                    <div className="simple-info">
                                        <span>
                                            <MdOutlineLocationOn size={20} />
                                        </span>
                                        <p>{item.location}</p>
                                    </div>
                                    <div className="simple-info">
                                        <span>
                                            <MdOutlineStarBorderPurple500 size={20} />
                                        </span>
                                        <p>{item.rating} ({item.reviews} Reviews)</p>
                                    </div>
                                    <p className="price-info">
                                        Rp {item.price.toLocaleString("id-ID")} / <span>night</span>
                                    </p>
                                    <small className="note-info">include taxes & fees</small>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}