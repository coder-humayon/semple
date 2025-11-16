import review from '../../assets/images/review.png'
import review1 from '../../assets/images/reviewp1.png'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";




function Review (){
    var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    autoplay: true,
    autoplayspeed: 2000,
};
    return(
        <>
         <section className="mb-[227px]">
            <div className="container">
              <div className="w-[461px] mx-auto mb-5 text-center">
                <h2 className="text-[45px] text-[#151515] font-bold font-inter">Some Client Reviews</h2>
              </div>
              <div className="w-[620px] mx-auto mb-[130px] text-center">
                <p className="text-[16px] text-[#737373] leading-[26px] font-normal font-inter">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form.</p>
              </div>
              <div className="">
                <Slider {...settings}>
                <div className="review-item px-[58px] py-[54px] rounded-[30px]">
                    <img src={review} alt="" />
                   <p className='pt-5 pb-5 pr-20 text-[16px] text-[#737373] leading-[26px] font-normal font-inter'>I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                   <div className="star text-[24px] text-[#F9BD2C] pb-[30px]">
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                   </div>
                   <div className="flex gap-x-5">
                    <div className="">
                        <img src={review1} alt="" />
                    </div>
                    <div className="">
                        <h4 className='text-[20px] text-[#232323] leading-[120%] font-inter font-semibold'>Eric Drake</h4>
                        <p className="text-[16px] text-[#737373] leading-[26px] font-normal font-inter">Digital Marketor</p>
                    </div>
                   </div>
                </div>
                <div className="review-item px-[58px] py-[54px] rounded-[30px]">
                    <img src={review} alt="" />
                   <p className='pt-5 pb-5 pr-20 text-[16px] text-[#737373] leading-[26px] font-normal font-inter'>I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                   <div className="star text-[24px] text-[#F9BD2C] pb-[30px]">
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                   </div>
                   <div className="flex gap-x-5">
                    <div className="">
                        <img src={review1} alt="" />
                    </div>
                    <div className="">
                        <h4 className='text-[20px] text-[#232323] leading-[120%] font-inter font-semibold'>Eric Drake</h4>
                        <p className="text-[16px] text-[#737373] leading-[26px] font-normal font-inter">Digital Marketor</p>
                    </div>
                   </div>
                </div>
                <div className="review-item px-[58px] py-[54px] rounded-[30px]">
                    <img src={review} alt="" />
                   <p className='pt-5 pb-5 pr-20 text-[16px] text-[#737373] leading-[26px] font-normal font-inter'>I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                   <div className="star text-[24px] text-[#F9BD2C] pb-[30px]">
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                   </div>
                   <div className="flex gap-x-5">
                    <div className="">
                        <img src={review1} alt="" />
                    </div>
                    <div className="">
                        <h4 className='text-[20px] text-[#232323] leading-[120%] font-inter font-semibold'>Eric Drake</h4>
                        <p className="text-[16px] text-[#737373] leading-[26px] font-normal font-inter">Digital Marketor</p>
                    </div>
                   </div>
                </div>
                <div className="review-item px-[58px] py-[54px] rounded-[30px]">
                    <img src={review} alt="" />
                   <p className='pt-5 pb-5 pr-20 text-[16px] text-[#737373] leading-[26px] font-normal font-inter'>I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                   <div className="star text-[24px] text-[#F9BD2C] pb-[30px]">
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                      <i class="fa-solid fa-star"></i>
                   </div>
                   <div className="flex gap-x-5">
                    <div className="">
                        <img src={review1} alt="" />
                    </div>
                    <div className="">
                        <h4 className='text-[20px] text-[#232323] leading-[120%] font-inter font-semibold'>Eric Drake</h4>
                        <p className="text-[16px] text-[#737373] leading-[26px] font-normal font-inter">Digital Marketor</p>
                    </div>
                   </div>
                </div>
                </Slider>
              </div>
            </div>
         </section>
        </>
    )
}
export default Review