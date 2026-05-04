import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Slider from '@mui/material/Slider';
import Checkbox from '@mui/material/Checkbox';
import axios from 'axios';
import { useEffect } from 'react';
import { useSearchParams } from "react-router-dom";


const Suxie = () => {
const sortCheap = () => {
  setSuxie([...suxie].sort((a, b) => Number(a.price) - Number(b.price)));
};

const sortExpensive = () => {
  setSuxie([...suxie].sort((a, b) => Number(b.price) - Number(a.price)));
};

const sortAlphabet = () => {
  setSuxie([...suxie].sort((a, b) =>
    a.title.localeCompare(b.title)
  ));
};
  const API = "http://localhost:3000/suxie";

  const [suxie, setSuxie] = useState([]);

  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";

const filteredData = search
  ? suxie.filter((item) =>
      item.title?.toLowerCase().includes(search.toLowerCase())
    )
  : suxie;
  async function getSuxie() {
    try {
      const {data} = await axios.get(API)
      setSuxie(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
    getSuxie();
  },[]);

const [currentPage, setCurrentPage] = useState(1);
const itemsPerPage = 9;
const indexOfLast = currentPage * itemsPerPage;
const indexOfFirst = indexOfLast - itemsPerPage;

const currentItems = filteredData.slice(indexOfFirst, indexOfLast);

const totalPages = Math.ceil(filteredData.length / itemsPerPage);
useEffect(() => {
  setCurrentPage(1);
}, [search]);



  const [open, setOpen] = useState(false);
  return (
    <div className='max-w-[1200px] m-auto mt-[40px]'>
<section className='flex items-center gap-[10px] '>
   <Link className='hover:border-b-1' to="/">
    Главная
   </Link> → 
   <Link className='hover:border-b-1' to="/catalog">
   Каталог
   </Link>
   <Link to="/suxie">
   Сухие смеси
   </Link>
</section>

<h1 className='text-[48px] mt-[20px]'>Сухие смеси</h1>



<section className='flex gap-[20px] '>
  <section className='border-1 border-[#E8E9EA] w-[278px] h-[680px] p-[10px]'>
    <p><b>Цена</b></p>
    <section className='flex items-center gap-[10px]'>
      <input className='w-[117px] h-[48px] border-1 bg-[#F6F6F6] p-[10px]' type="number" name="" id="" placeholder='от' />
            <input className='w-[117px] h-[48px] border-1 bg-[#F6F6F6] p-[10px]' type="number" name="" id="" placeholder='до' />

    </section>
   <Slider
  sx={{
    width: 246,
    height: 20
  }}
/>
<p><b>Бренды</b></p>
<form className='mt-[10px] w-[246px] h-[48px] border-1 bg-[#F6F6F6] flex items-center justify-between p-[10px]'>
  <input type="search" name="" id=""  placeholder='Поиск'/><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="#5D6066" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M20.9999 20.9999L16.6499 16.6499" stroke="#5D6066" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

</form>
<section className="w-[250px] h-[200px] overflow-y-scroll p-[10px] rounded-md">
  
  {[
    "Braer",
    "Mstera",
    "Euroblock",
    "Гален",
    "ЛСР",
    "Decra",
  ].map((brand, index) => (
    <div key={index} className="flex items-center gap-[6px] mb-[8px]">
      <Checkbox />
      <p>{brand}</p>
    </div>
  ))}

</section>
  <p className='mt-[20px]'><b>Постащик</b></p>
   <div className="w-[250px] border rounded-md p-[10px] mt-[15px] bg-[#F6F6F6]">

      <div
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center cursor-pointer"
      >
        <p className="font-semibold "> Аксон</p>
        <span>{open ? "−" : "+"}</span>
      </div>

      {open && (
        <div className="mt-[10px] h-[150px] overflow-y-scroll">
          {["Braer", "Mstera", "Euroblock", "Гален"].map((item, i) => (
            <div key={i} className="flex items-center gap-[6px] mb-[6px]">
              <input type="checkbox" />
              <p>{item}</p>
            </div>
          ))}
        </div>
      )}

    </div>
    <button className='w-[246px] h-[48px] bg-[#FCEC41] mt-[15px]'>Применить</button>
    <button className='w-[246px] h-[48px] mt-[10px] border-1 border-[#D1D1D3] mt-[15px]'>Сбросить</button>
  </section>
  <section>
    <section className='flex gap-[20px]'>    
      <p className="cursor-pointer" onClick={sortCheap}>
          Дешевле
        </p>
        <p className="cursor-pointer" onClick={sortExpensive}>
          Дороже
        </p>
        <p className="cursor-pointer" onClick={sortAlphabet}>
          По алфавиту
        </p>

    </section>
    <section className='flex flex-wrap justify-between'>
{currentItems.map((item)=>(
  <div key={item.id}>
     <Link to={`/tovar/${item.id}`}>
             <section className='w-[278px] h-[416px] border-1 border-[#E8E9EA] mt-[16px] hover:shadow-2xl'>
<img className='border-b-1 border-[#E8E9EA]' src={item.img} alt="" />
<section className='p-[16px] flex flex-col gap-[40px]'>
  <p>{item.title}</p>
  <section>
    <p>{item.price}</p>
       <button className='w-[246px] h-[48px] bg-[#FCEC41] mt-[15px]'>В корзину</button>



  </section>

  
</section>
    </section>
          </Link>

    
  </div>
))}
    </section>
    <section className="flex gap-[8px] mt-[30px] items-center justify-center">

  <button
    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
    className="px-[10px]"
  >
    ←
  </button>

  {Array.from({ length: totalPages }, (_, i) => (
    <button
      key={i}
      onClick={() => setCurrentPage(i + 1)}
      className={`w-[32px] h-[32px] border ${
        currentPage === i + 1 ? "bg-black text-white" : ""
      }`}
    >
      {i + 1}
    </button>
  ))}

  <button
    onClick={() =>
      setCurrentPage((prev) => Math.min(prev + 1, totalPages))
    }
    className="px-[10px]"
  >
    →
  </button>

</section>
  </section>
  
</section>



    </div>
  )
}

export default Suxie