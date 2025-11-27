import { AiOutlineInstagram, AiOutlineTikTok } from "react-icons/ai";

export default function Footer() {

    const year = new Date().getFullYear()

    return (
        <footer className="mt-[8rem] bg-black py-8 pt-[4rem] ">
            <div className="px-[1rem] sm:px-[3rem]">
                <div className="flex flex-col sm:flex-row gap-8 sm:gap-4 justify-between">
                    <div>
                        <img
                        src="/image/new-logo.png"
                        alt="logo"
                        className="logo"
                        />
                        <p className="text-[14px] tracking-[.2px] leading-[1.52em] text-gray-500 mt-[11px] max-w-[240px]">
                            Our mission is to equip explorers with cutting-edgem functional, and stylish bags that elevate every adventure
                        </p>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h4 className="text-white font-semibold">Company</h4>
                        <ul className="footer-list flex flex-col gap-2">
                            <li>
                                <a href="#">About</a>
                            </li>
                            <li>
                                <a href="#">Contact Us</a>
                            </li>
                            <li>
                                <a href="#">Privacy Policy</a>
                            </li>
                            <li>
                                <a href="#">Terms of Services</a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold">Follow Us</h4>
                        <ul className="footer-media flex gap-4 text-white mt-4">
                            <li>
                                <a href="#">
                                    <AiOutlineInstagram size={22} />
                                </a>
                            </li>
                            <li>
                                <a href="#">
                                    <AiOutlineTikTok size={22} />
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <p className="copyright">&copy;{year} celestia. All rights reserved.</p>
            </div>
        </footer>
    )
}