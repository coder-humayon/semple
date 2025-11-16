import agenc from '../../assets/images/agenc.jpg'
import agenc1 from '../../assets/images/agenc1.png'

function Agenc (){
    return (
        <>
         <section className="mb-[106px]">
            <div className="container">
                <div className="w-[518px] mx-auto text-center pt-5">
                    <h2 className="text-[45px] text-[#151515] font-bold font-inter px-5">Why You Should Choose Agenc </h2>
                </div>
                <div className="w-[802px] mx-auto text-center pb-[130px]">
                    <p className="text-[16px] text-[#737373] font-normal font-inter leading-[26px]">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.</p>
                </div>
                <div className="flex">
                    <div className="w-[66%]">
                        <div className="grid grid-cols-2 gap-x-[103px] gap-y-[150px]">
                            <div className="agenc-items">
                                <img src={agenc1} alt="" />
                                <h4 className='text-[25px] text-[#151515] font-bold font-inter pb-[10px] pt-5'>Innovative Ideas</h4>
                                <p className='text-[16px] text-[#737373] leading-[26px] font-normal font-inter pr-29'>Because each project is different, we adapt to your business model.</p>
                            </div>
                            <div className="agenc-items">
                                <img src={agenc1} alt="" />
                                <h4 className='text-[25px] text-[#151515] font-bold font-inter pb-[10px] pt-5'>Innovative Ideas</h4>
                                <p className='text-[16px] text-[#737373] leading-[26px] font-normal font-inter pr-29'>Because each project is different, we adapt to your business model.</p>
                            </div>
                            <div className="agenc-items">
                                <img src={agenc1} alt="" />
                                <h4 className='text-[25px] text-[#151515] font-bold font-inter pb-[10px] pt-5'>Innovative Ideas</h4>
                                <p className='text-[16px] text-[#737373] leading-[26px] font-normal font-inter pr-29'>Because each project is different, we adapt to your business model.</p>
                            </div>
                            <div className="agenc-items">
                                <img src={agenc1} alt="" />
                                <h4 className='text-[25px] text-[#151515] font-bold font-inter pb-[10px] pt-5'>Innovative Ideas</h4>
                                <p className='text-[16px] text-[#737373] leading-[26px] font-normal font-inter pr-29'>Because each project is different, we adapt to your business model.</p>
                            </div>
                        </div>
                    </div>
                    <div className="w-[34%]">
                        <img src={agenc} className='w-full' alt="" />
                    </div>
                </div>
            </div>
         </section>
        </>
    )
}
export default Agenc