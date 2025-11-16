import banner from "../../assets/images/banner.jpg"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";




function Banner (){
    var settings = {
    dots: true,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows:false,
    autoplay:true,
    autoplayspreed:3000,
};
    return (
        <>
            <section className="mb-[170px] relative">
                    <img src={banner} alt="" className="w-full h-screen" />
                <div className="absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.6)]">
                    <div className="contant_main w-full lg:w-[950px] absolute top-[50%] left-[50%] -translate-x-6/12 -translate-y-6/12 ">
                    <Slider {...settings}>
                        <div className="items text-center px-4 lg:px-0 mb-10">
                            <h2 className=" text-[32px] lg:text-[75px] text-[#FFFFFF] font-bold leading-[120%] font-inter mb-12">We Help brands with high quality services</h2>
                            <p className="text-[16px] text-[#FFFFFF] font-normal leading-[26px] font-inter mb-12 lg:px-40"> There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                            <a href="" className="py-4 px-11 rounded-[10px] bg-[#6A4DF4] text-[20px] text-white font-semibold font-inter leading-7">Get Started</a>
                        </div>
                        <div className="items text-center px-4 lg:px-0 mb-25">
                            <h2 className="text-[75px] text-[#2dfb04] font-bold leading-[120%] font-inter mb-12">We Help brands with high quality services</h2>
                            <p className="text-[16px] text-[#2dfb04] font-normal leading-[26px] font-inter mb-12 px-40"> There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                            <a href="" className="py-4 px-11 rounded-[10px] bg-[#2dfb04] text-[20px] text-[#121010] font-semibold font-inter leading-7">Get Started</a>
                        </div>
                        <div className="items text-center mb-25">
                            <h2 className="text-[75px] text-[#06fbeff8] font-bold leading-[120%] font-inter mb-12">We Help brands with high quality services</h2>
                            <p className="text-[16px] text-[#06fbeff8] font-normal leading-[26px] font-inter mb-12 px-40"> There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                            <a href="" className="py-4 px-11 rounded-[10px] bg-[#6A4DF4] text-[20px] text-[#06fbeff8] font-semibold font-inter leading-7">Get Started</a>
                        </div>
                        <div className="items text-center mb-25">
                            <h2 className="text-[75px] text-[#ea00ff] font-bold leading-[120%] font-inter mb-12">We Help brands with high quality services</h2>
                            <p className="text-[16px] text-[#ea00ff] font-normal leading-[26px] font-inter mb-12 px-40"> There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                            <a href="" className="py-4 px-11 rounded-[10px] bg-[#ff00cc] text-[20px] text-white font-semibold font-inter leading-7">Get Started</a>
                        </div>
                    </Slider>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Banner