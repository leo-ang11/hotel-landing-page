export default function Information() {

    const infoImg = [
        {
            "id": 1,
            "image": "/image/info3.webp"
        },
        {
            "id": 2,
            "image": "/image/info2.webp"
        },
        {
            "id": 3,
            "image": "/image/info1.webp"
        }
    ]

    return (
        <section className="mt-[3rem]">
            <div className="px-[1rem] sm:px-[3rem]">
                <div className="info-box">
                    {infoImg.map((item, index) => {
                        return(
                            <img
                            className="auto-show max-w-[100%] w-full object-cover h-[300px] rounded-[12px] "
                            key={index}
                            src={item.image}
                            alt={`info ${index + 1}`}
                            />
                        )
                    })}
                </div>
            </div>
        </section>
    )
}