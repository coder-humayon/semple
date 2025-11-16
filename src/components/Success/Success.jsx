import CountUp from 'react-countup'

function Success () {
    return (
        <>
         <section className="mb-[150px]">
            <div className="container">
                <div className="successmain flex items-center bg-[#E0FFF9] py-[85px] ps-10 pr-[37px] rounded-[20px]">
                    <div className="left w-2/5">
                    <h4 className="text-[25px] text-[#6A4DF4] leading-[120%] font-medium font-inter pb-4 ">Our Success</h4>
                    <h3 className="text-[35px] text-[#151515] font-semibold font-inter pr-46">West cost Brand makers-Global Edge</h3>
                    </div>
                    <div className="right w-3/5 flex justify-between">
                    <div className="item">
                        <h2 className="text-[50px] text-[#151515] font-bold font-inter"> <CountUp start={0} end={200} />+</h2>
                        <p className="text-{20px] text-[#737373] leading-[120%] font-medium font-inter pt-5">Customer Satisfied</p>
                    </div>
                    <div className="item">
                        <h2 className="text-[50px] text-[#151515] font-bold font-inter"><CountUp start={0} end={4.5} decimals={1} duration={2}/></h2>
                        <p className="text-{20px] text-[#737373] leading-[120%] font-medium font-inter pt-5">200+ Avg rating</p>
                    </div>
                    <div className="item">
                        <h2 className="text-[50px] text-[#151515] font-bold font-inter"><CountUp start={0} end={351} duration={2} />+</h2>
                        <p className="text-{20px] text-[#737373] leading-[120%] font-medium font-inter pt-5">Project Delivered</p>
                    </div>
                    </div>
                </div>
            </div>
         </section>
        </>
    )
}
export default Success