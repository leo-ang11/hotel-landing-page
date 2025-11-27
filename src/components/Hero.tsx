import { MdOutlineArrowRightAlt } from "react-icons/md";
import { DatePicker, Select } from "antd";
import { DownOutlined } from "@ant-design/icons";

export default function Hero() {
    return (
        <section className="hero-box">
            <img src="/image/background-hero.webp" alt="hero img" className="hero-img" />
            <div className="absolute bottom-[1rem] sm:bottom-[2rem] md:bottom-[6rem] w-full">
                <h1 className="auto-show-text tracking-[.5px] leading-[1.52em] px-[2rem] text-[2.5rem] text-background mb-4 font-[500] sm:text-[2.5rem] lg:text-[3rem] lg:px-[6rem] ">Find Your Best Staycation</h1>
                <div className="box-check auto-show-box mx-[2rem] lg:mx-[6rem]">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 ">
                        <div className="child-check">
                            <h3>Location</h3>
                            <div className="flex bg-[#80808017] rounded-[6px]">
                                <Select
                                    className="select-input"
                                    placeholder="Find location"
                                    options={[
                                        {
                                            value: 'bali',
                                            label: 'Bali',
                                        },
                                        {
                                            value: 'jakarta',
                                            label: 'Jakarta',
                                        },
                                        {
                                            value: 'bandung',
                                            label: 'Bandung',
                                        }
                                    ]}
                                />
                            </div>
                        </div>
                        <div className="child-check">
                            <h3>Check In</h3>
                            <div className="flex bg-[#80808017] rounded-[6px] ">
                                <DatePicker className="date-picker" placeholder="Start date" inputReadOnly />
                            </div>
                        </div>
                        <div className="child-check">
                            <h3>Check Out</h3>
                            <div className="flex bg-[#80808017] rounded-[6px] ">
                                <DatePicker className="date-picker" placeholder="End date" inputReadOnly/>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <button className="flex items-center gap-[5px] text-[14px] px-[20px] py-[8px] rounded-[6px] cursor-pointer bg-foreground text-background hover:brightness-90 ">
                            Search
                            <MdOutlineArrowRightAlt size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}