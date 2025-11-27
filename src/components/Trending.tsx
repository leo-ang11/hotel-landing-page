import { useRef } from "react";
import { MdOutlineLocationOn } from "react-icons/md";
import { MdOutlineStarBorderPurple500 } from "react-icons/md";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

export default function Trending() {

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
    const limitedRooms = rooms.slice(0, 10)
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "next" | "back") => {
        if (scrollRef.current) {
        const width = scrollRef.current.offsetWidth;
        if (direction === "next") {
            scrollRef.current.scrollBy({ left: width, behavior: "smooth" });
        } else {
            scrollRef.current.scrollBy({ left: -width, behavior: "smooth" });
        }
        }
    };


    return (
        <section>
            <div className="px-[1rem] sm:px-[3rem]">
                <h2 className="auto-show sub-tagline">Top trending hotel</h2>
                <p className="auto-show text-tagline">Discover the most trending hotel for an unforgettable experience</p>
                <div className="relative w-full">
                    <div className="hidden sm:block">
                        <button
                            onClick={() => scroll("back")}
                            className="absolute left-[5px] top-[45%] translate-y-[-50%] z-[10] p-1 bg-white shadow-2xl cursor-pointer hover:brightness-90 rounded ">
                            <MdChevronLeft size={24} />
                        </button>
                        <button
                            onClick={() => scroll("next")}
                            className="absolute right-[5px] top-[45%] translate-y-[-50%] z-[10] p-1 bg-white shadow-2xl cursor-pointer hover:brightness-90 rounded ">
                            <MdChevronRight size={24} />
                        </button>
                    </div>
                    <div className="auto-show mt-8 over-scroll" ref={scrollRef}>
                        {limitedRooms.map((item, index) => {
                            return (
                                <div key={index} className="card-room">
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
                        <a href="#" className="flex items-center justify-center text-center p-4 h-fit text-[1rem] text-gray-500 hover:underline tracking-[.2px] ">
                            All Hotels
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}