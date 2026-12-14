import { MapPin, Phone ,Mail } from 'lucide-react'
import React from 'react'
import  {Facebook,Instagram,Youtube} from './Icon'


const social=[
 {icon:Facebook,href:"https://www.facebook.com"},
  {icon:Instagram,href:"https://www.insagram.com"},
  {icon:Youtube,href:"https://www.youtube.com"},
];

const Footer = () => {
  return (
    <footer className=' container-x  border-t border-line grid grid-cols-3 pt-4'>
      <div className='flex flex-col gap-6'>
        <h1 className="font-script  text-4xl text-primary">Anti</h1>
        <p className='text-[15px] text-slate-700 leading-[30px]'>Baking happiness into every bite. <br /> Fresh ingredients, handmade with <br /> love.</p>
        <div className='flex gap-3 '>
         {social.map((e)=>{
             return(
              <e.icon className=" p-2 size-9 text-white bg-black rounded-full"/>
             )
         })}
        </div>
    
      </div>

      

      <div className='flex flex-col gap-4'>
        <h1 className='font-bold'>Quick Links</h1>
       <a href="" className='flex gap-1'>Home</a>
        <a href="" className='flex gap-1'>Menu</a> 
       <a href="" className='flex gap-1'>About Us</a>
       <a href=""className='flex gap-1'>Contact</a>
      </div>
      
      <div className='flex flex-col gap-6'>
        <h1 className=' font-bold'>Visit or Talk to Us</h1>
        <p className='flex gap-4'><MapPin/> 123 Sweet Avenue, Bakery Town, USA</p>
        <p  className='flex gap-4'><Phone/>+1 234 567 890</p>
        <p  className='flex gap-4'><Mail/>hello@anti.com</p>
      </div>

    </footer>
    
  )
}

export default Footer