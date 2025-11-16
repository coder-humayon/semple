import sr1 from '../../assets/images/service1.png'
import sr2 from '../../assets/images/service2.png'
import sr3 from '../../assets/images/service3.png'
import sr4 from '../../assets/images/service4.png'
import sr5 from '../../assets/images/service5.png'
import sr6 from '../../assets/images/service6.png'

function Service (){
    return (
        <>
        <section className="mb-[102px]">
            <div className="w-1/2 mx-auto text-center mb-12">
            <h3 className="text-[45px] text-[#151515] font-bold font-inter pb-5">Our Provided Services</h3>
            <p className="text-[16px] text-[#737373] leading-[26px] font-normalfont-inter
             px-24">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form.</p>
            </div>
            <div className="container">
                <div className="grid grid-cols-3 gap-6">
                    <div className="service_items text-center px-[49px] pt-20 pb-[46px] hover:shadow-service rounded-[20px] duration-500">
                        <img src={sr1} className='mx-auto' alt="" />
                        <h3 className='text-[25px] text-[#151515] font-bold font-inter pt-10 pb-5'>Web Design</h3>
                        <p className='text-[16px] text-[#737373] font-normal font-inter leading-[26px] px-9'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                    </div>
                    <div className="service_items text-center px-[49px] pt-20 pb-[46px] hover:shadow-service rounded-[20px] duration-500">
                        <img src={sr2} className='mx-auto' alt="" />
                        <h3 className='text-[25px] text-[#151515] font-bold font-inter pt-10 pb-5'>UI/UX Design</h3>
                        <p className='text-[16px] text-[#737373] font-normal font-inter leading-[26px] px-9'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                    </div>
                    <div className="service_items text-center px-[49px] pt-20 pb-[46px] hover:shadow-service rounded-[20px] duration-500">
                        <img src={sr3} className='mx-auto' alt="" />
                        <h3 className='text-[25px] text-[#151515] font-bold font-inter pt-10 pb-5'>Web Development</h3>
                        <p className='text-[16px] text-[#737373] font-normal font-inter leading-[26px] px-9'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                    </div>
                    <div className="service_items text-center px-[49px] pt-20 pb-[46px] hover:shadow-service rounded-[20px] duration-500">
                        <img src={sr4} className='mx-auto' alt="" />
                        <h3 className='text-[25px] text-[#151515] font-bold font-inter pt-10 pb-5'>Motion Graphics</h3>
                        <p className='text-[16px] text-[#737373] font-normal font-inter leading-[26px] px-9'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                    </div>
                    <div className="service_items text-center px-[49px] pt-20 pb-[46px] hover:shadow-service rounded-[20px] duration-500">
                        <img src={sr5} className='mx-auto' alt="" />
                        <h3 className='text-[25px] text-[#151515] font-bold font-inter pt-10 pb-5'>3D Animation</h3>
                        <p className='text-[16px] text-[#737373] font-normal font-inter leading-[26px] px-9'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                    </div>
                    <div className="service_items text-center px-[49px] pt-20 pb-[46px] hover:shadow-service rounded-[20px] duration-500">
                        <img src={sr6} className='mx-auto' alt="" />
                        <h3 className='text-[25px] text-[#151515] font-bold font-inter pt-10 pb-5'>Digital Marketing</h3>
                        <p className='text-[16px] text-[#737373] font-normal font-inter leading-[26px] px-9'>There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form, by injected humour, or randomised words which don't look.</p>
                    </div>
                </div>
            </div>
        </section>
        </>
    )
}
export default Service