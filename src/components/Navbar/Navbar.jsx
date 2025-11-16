import { useEffect, useState } from "react"
import logo from "../../assets/images/logo.png"
import { FaBarsStaggered } from "react-icons/fa6";



function Navbar() {
    const [menuShow, setmenuShow] = useState (false)
    const [isSticky, setIsSticky] = useState (false)
    useEffect(() => {
        const Handlescrool = () => {
             setIsSticky (window.scrollY > 50)
        }
        window.addEventListener('scroll', Handlescrool )
        return () => window.addEventListener('scroll', Handlescrool)
    })
    return (
        <>
            <nav className={` mt-[15px] lg:pt-[20px] absolute fixed top-0 left-0 w-full z-10 
                ${isSticky ? 'bg-[#0ae4b9] py-5':'bg-transparent' }
                `}>
                <div className="container px-6 lg:px-0">
                    <div className="flex justify-between items-center">
                        <div className="logo">
                            <a href=""><img src={logo} alt="" className="" /></a>
                        </div>
                        <div className=" lg:hidden sm:block ">
                            <FaBarsStaggered onClick={ () => setmenuShow(!menuShow)} className="text-white text-[30px] cursor-pointer" />
                        </div>
                        <div className="menu hidden lg:block">
                            <ul className="flex gap-14">
                                <li><a href="">Home</a></li>
                                <li><a href="">About</a></li>
                                <li><a href="">Service</a></li>
                                <li><a href="">Careers</a></li>
                                <li><a href="">Contact</a></li>
                            </ul>
                        </div>
                        <div className="button hidden lg:block">
                            <a href="" className="py-4 px-11 rounded-[10px] bg-[#6A4DF4] text-[20px] text-white font-semibold font-inter">contact</a>
                        </div>
                    </div>
                </div>
            </nav>

            {
                menuShow && 
                <div className={`sidebar block fixed top-0 right-0 bg-[#9a92c5] h-full w-[300px] z-10  transition-all ease-in-out duration-1000 menu
                ${menuShow ? 'w-[300px] opacity-100':'w-0 opacity-0'}
                `}>
                  <ul className="flex flex-col items-center justify-center h-full gap-8">
                    <li><a href="">Home</a></li>
                    <li><a href="">About</a></li>
                    <li><a href="">Service</a></li>
                    <li><a href="">Careers</a></li>
                    <li><a href="">Contact</a></li>
                    <i onClick={ () => setmenuShow(false)} class="fa-solid fa-xmark absolute top-[30px] right-[30px] text-white text-[24px] bg-[#05c4b7] p-3 pr-7 rounded-[10px] cursor-pointer "></i>
                  </ul>
                </div>
            }
        </>
    )
}
export default Navbar