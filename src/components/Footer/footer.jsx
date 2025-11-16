import footer from '../../assets/images/footer.png'

function Footer () {
    return(
        <>
        <section className="mt-[150px] ">
            <div className="container">
                <div className="flex gap-[130px] mb-[50px]">
                    <div className="w-[40%]">
                        <img src={footer} alt="" />
                        <p className='pt-[30px] text-[16px] text-[#7B7B7B] leading-[26px] font-normal font-inter pr-12'>I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                    </div>
                    <div className="w-[15%]">
                        <h3 className='text-[20px] text-[#151515] font-semibold font-inter pb-10'>About</h3>
                        <div className="flex flex-col">
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>About Us</a>
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>Features</a>
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>News</a>
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>Careers</a>
                        </div>
                    </div>
                    <div className="w-[15%]">
                        <h3 className='text-[20px] text-[#151515] font-semibold font-inter pb-10'>Company</h3>
                        <div className="flex flex-col">
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>Our Team</a>
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>Partner With Us</a>
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>FAQ</a>
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>Blog</a>
                        </div>
                    </div>
                    <div className="w-[15%]">
                        <h3 className='text-[20px] text-[#151515] font-semibold font-inter pb-10'>Support</h3>
                        <div className="flex flex-col">
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>About</a>
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>Support Center</a>
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>Feedback</a>
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>Contact Us</a>
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>Accesbility</a>
                        </div>
                    </div>
                    <div className="w-[15%]">
                        <h3 className='text-[20px] text-[#151515] font-semibold font-inter pb-10'>Get in touch</h3>
                        <div className="flex flex-col">
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>info@gmail.com</a>
                        <a href="" className='text-[16px] text-[#7B7B7B] leading-[40px] font-inter font-normal'>+88 0121 0212</a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container text-center py-[33px] border-t border-[#E8E8E8]">
                <p className='text-[16px] text-[#D0D0D0] leading-[26px]'>All credit goes to @agence.com</p>
            </div>
        </section>
        </>
    )
}
export default Footer