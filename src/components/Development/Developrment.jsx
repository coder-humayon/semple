import { useState } from "react"

function Development ()

{

    const [formData, setFormData] = useState ({
        name:'',
        email:'',
        phone:'',
    })

    const handleChange = (e) => {
       const {name, value } = e.target
       setFormData ((prev) => ({...prev, [name]:value}))
    }

    const handleSubmit = (e) => {
        e.preventDefault ()
        if (validate()) {
            alert ('form submitede')
            console.log(formData);
            
        }
    }
    
    const [errors, setErrors] = useState ({})
    
    


    const validate = () => {
        const newErrors = {}
        console.log(newErrors);
        
        if (!formData.name) newErrors.name='Please Enter Your Name'
        if (!formData.email) newErrors.email='Please Enter Your Eail'
        if (!formData.phone) newErrors.phone='Please Enter Your Phone'
        setErrors(newErrors)
        return object.keys (newErrors).length === 0
    }

    return (
        <>
        <section className="py-[150px] bg-[#F3F3F3]">
            <div className="container">
                <div className="flex items-center gap-[146px]">
                    <div className="w-1/2">
                    <h2 className="text-[45px] text-[#151515] font-bold font-inter pr-61 pb-5">We Do design, Code & Development</h2>
                    <p className="text-[16px] text-[#7B7B7B] leading-[26px] font-normal font-inter pb-[10px] pr-45">I had a good experience while using this app, what fascinated me was the live tracking feature There are many variations of passages of Lorem Ipsum available, but the majority.</p>
                    <p className="text-[16px] text-[#7B7B7B] leading-[26px] font-normal font-inter pb-[10px] pr-40">There are many variations of passages of Lorem Ipsum available, but themajority  have suffered alteration in some form.</p>
                    </div>
                    <div className="w-1/2"> 
                    <div className="py-[61px] px-[43px] bg-[#FFFFFF] rounded-[20px] ">
                        <h3 className="text-[30px] text-[#151515] font-bold fonnt-inter pb-[30px] text-center">Get a free quote now</h3>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-5">
                                <label className="flex text-[16px] text-[#151515] font-medium font-inter leading-[26px] mb-[10px]"> Name</label>
                                <input onChange={handleChange} name="name" type="text" className="w-full px-[23px] py-[19px] rounded-[10px] text-[16px] text-[#D0D0D0] font-normal font-intre border-1 border-[#D0D0D0] outline-0" placeholder="Enter your name"/>
                                {errors.name && <strong className="text-red-500">{errors.name}</strong> }
                            </div>
                            <div className="mb-5">
                                <label className="flex text-[16px] text-[#151515] font-medium font-inter leading-[26px] mb-[10px]"> Email</label>
                                <input onChange={handleChange} name="email" type="text" className="w-full px-[23px] py-[19px] rounded-[10px] text-[16px] text-[#D0D0D0] font-normal font-intre border-1 border-[#D0D0D0] outline-0" placeholder="Enter your email"/>
                                {errors.email && <strong className="text-red-500">{errors.email}</strong> }
                            </div>
                            <div className="mb-5">
                                <label className="flex text-[16px] text-[#151515] font-medium font-inter leading-[26px] mb-[10px]"> Phone</label>
                                <input onChange={handleChange} name="phone" type="text" className="w-full px-[23px] py-[19px] rounded-[10px] text-[16px] text-[#D0D0D0] font-normal font-intre border-1 border-[#D0D0D0] outline-0" placeholder="Enter your phone number"/>
                                {errors.phone && <strong className="text-red-500">{errors.phone}</strong> }
                            </div>
                            <div className="">
                                <button type="Submit" className="w-full py-[19px] bg-[#6A4DF4] rounded-[10px] text-[20px] text-white leading-[26px] font-inter font-semibold cursor-pointer">Get Pricing Now</button>
                            </div>
                        </form>
                    </div>
                    </div> 
                </div>
            </div>
        </section>
        </>
    )
}
export default Development