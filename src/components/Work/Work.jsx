import work1 from '../../assets/images/work1.jpg'
import work2 from '../../assets/images/work2.png'
import work3 from '../../assets/images/work3.png'
import work4 from '../../assets/images/work4.png'
import work5 from '../../assets/images/work5.png'
import work6 from '../../assets/images/work6.png'

function Work (){
    return (
        <>
        <section className="mb-[150px] py-[150px] bg-[#F3F3F3]">
          <div className="container">
            <h2 className="text-center text-[45px] text[#151515] font-bold font-inter">Our Recent Work</h2>
            <p className="w-[620px] mx-auto text-center text-[16px] text-[#737373] font-normal font-inter leading-[26px] pt-5 pb-[106px]">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form.</p>
            <div className="grid grid-cols-3 gap-6">
                <div className="Work_items bg-white rounded-[20px]">
                    <img src={work1} className='w-full rounded-[20px]' alt="" />
                    <div className="px-[42px] py-[30px] text-center">
                      <h4 className='text-[20px] text-[#151515] font-bold font-inter'>Task Management App</h4>
                      <p className='text-[16px] text-[#737373] leading-[26px] font-normal font-inter pt-[10px] px-10'>This is a task management application that can help you be more </p>
                    </div>
                </div>
                <div className="Work_items bg-white rounded-[20px]">
                    <img src={work2} className='w-full rounded-[20px]' alt="" />
                    <div className="px-[42px] py-[30px] text-center">
                      <h4 className='text-[20px] text-[#151515] font-bold font-inter'>Task Management App</h4>
                      <p className='text-[16px] text-[#737373] leading-[26px] font-normal font-inter pt-[10px] px-10'>This is a task management application that can help you be more </p>
                    </div>
                </div>
                <div className="Work_items bg-white rounded-[20px]">
                    <img src={work3} className='w-full rounded-[20px]' alt="" />
                    <div className="px-[42px] py-[30px] text-center">
                      <h4 className='text-[20px] text-[#151515] font-bold font-inter'>Task Management App</h4>
                      <p className='text-[16px] text-[#737373] leading-[26px] font-normal font-inter pt-[10px] px-10'>This is a task management application that can help you be more </p>
                    </div>
                </div>
                <div className="Work_items bg-white rounded-[20px]">
                    <img src={work4} className='w-full rounded-[20px]' alt="" />
                    <div className="px-[42px] py-[30px] text-center">
                      <h4 className='text-[20px] text-[#151515] font-bold font-inter'>Task Management App</h4>
                      <p className='text-[16px] text-[#737373] leading-[26px] font-normal font-inter pt-[10px] px-10'>This is a task management application that can help you be more </p>
                    </div>
                </div>
                <div className="Work_items bg-white rounded-[20px]">
                    <img src={work5} className='w-full rounded-[20px]' alt="" />
                    <div className="px-[42px] py-[30px] text-center">
                      <h4 className='text-[20px] text-[#151515] font-bold font-inter'>Task Management App</h4>
                      <p className='text-[16px] text-[#737373] leading-[26px] font-normal font-inter pt-[10px] px-10'>This is a task management application that can help you be more </p>
                    </div>
                </div>
                <div className="Work_items bg-white rounded-[20px]">
                    <img src={work6} className='w-full rounded-[20px]' alt="" />
                    <div className="px-[42px] py-[30px] text-center">
                      <h4 className='text-[20px] text-[#151515] font-bold font-inter'>Task Management App</h4>
                      <p className='text-[16px] text-[#737373] leading-[26px] font-normal font-inter pt-[10px] px-10'>This is a task management application that can help you be more </p>
                    </div>
                </div>
            </div>
          </div>
        </section>
        </>
    )
}
export default Work