import React from 'react'
import { Link } from 'react-router-dom'
import { useState,useEffect } from 'react'
import axios from 'axios'
import dushovoy from "../img/image 56.png"
import pilo from "../img/image 48.png"
import laminat from "../img/image 49.png"
import oboi from "../img/image 53.png"
import instrument from "../img/image 54.png"
import dachi from "../img/image 55.png"
import okna from "../img/image 86.png"
import dver from "../img/image 87.png"
import santexnik from "../img/image 88.png"
import electro from "../img/image 89.png"
import kraski from "../img/pngwing 1.png"
import inter from "../img/image 90.png"
const Catalog = () => {

  return (
    <div className=''>
      <section className='banner3 max-w-[1400px] m-auto mt-[40px] h-[232px]'>
<section className='max-w-[1200px] m-auto pt-[40px] pl-[100px]'>
<section className='text-[#454950] flex items-center gap-[10px]'>
  <Link className='hover:border-b-1' to="/">
  Главная
  </Link>
   → <Link className='hover:border-b-1' to="/catalog">
   Каталог
   </Link>
</section>
<br />

<h2 className='text-[48px]'>Каталог</h2>
</section>
      </section>



<section className='max-w-[1200px] m-auto h-[2000px]'>

      <section className='max-w-[1200px] m-auto mt-[80px] flex items-center flex-wrap gap-[10px]'>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] bg-[#FBE303] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Аксон</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>A-progress.ru</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Дешево-Строй</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>ГдеМатериал</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>ГлавСнаб</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Гермес Групп</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Маркет-Строй</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>МосДоброСтрой</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Сатурн</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Ремонт 3000</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Roof&Facade</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Строительный двор</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Skladom.ru</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Smart Complect</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Конструктор</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>RDS Строй</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Строительный Онлайн</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Стройкомплект</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Строительный Мир</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Stroimaterial Moskva</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Стройландия</p>
</section>
<section className='w-auto h-[40px] border-1 border-[#D1D1D3] pt-[8px] pr-[12px] pb-[8px] pl-[12px] cursor-pointer'>
<p>Stroy Shopper</p>
</section>
      </section>




     <section className='max-w-[1200px] m-auto  flex flex-wrap justify-between gap-[30px] mt-[80px]'>
    <section className='w-[278px] h-[476px] flex flex-col gap-[20px]'>
       <section className='w-[180px] h-[180px] bg-[#F6F6F6] flex flex-col items-center gap-[24px] cursor-pointer '>
     <p className='text-[18px] text-[#2F323A]'>Сантехника</p>
     <img src={santexnik} alt="" />
     </section>
     <section className='flex flex-col gap-[12px]'>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Ванны</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Комплектующие для ванн</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Душевые</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Унитазы и биде</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Смесители</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Душевое оборудование</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Раковины</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Пьедесталы для раковин</p>

 
     </section>
    </section>
     <section className='w-[278px] h-[476px] flex flex-col gap-[20px]'>
       <section className='w-[180px] h-[180px] bg-[#F6F6F6] flex flex-col items-center gap-[24px] '>
     <p className='text-[18px] text-[#2F323A]'>Стройматериалы</p>
     <img src={pilo} alt="" />
     </section>
     <section className='flex flex-col gap-[12px]'>
  <Link to="/suxie" className="hover:border-b-1 cursor-pointer text-gray-600">Сухие смеси</Link>

  <p className="hover:border-b-1 cursor-pointer text-gray-600">Пиломатериалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Гипсокартон</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Профиль для гипсокартона</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Изоляционные материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Армирующие материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Кровля</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Ленты строительные</p>

 
     </section>
    </section>
     
     <section className='w-[180px] h-[180px] bg-[#F6F6F6] flex flex-col items-center gap-[24px] '>
     <p className='text-[18px] text-[#2F323A]'>Линолеум</p>
     <img src={laminat} alt="" />
       <section className='flex flex-col gap-[12px]'>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Линолеум</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Ламинат</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Ковролин</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Пороги</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Подложки</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Ковровые дорожки</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Плитка ПВХ, виниловый ламинат</p>


  

 
     </section>
     </section>
     <section className='w-[180px] h-[180px] bg-[#F6F6F6] flex flex-col items-center gap-[24px] '>
     <p className='text-[18px] text-[#2F323A]'>Обои</p>
     <img src={oboi} alt="" />
       <section className='flex flex-col gap-[12px]'>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Обои</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Стеновые панели</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Плинтус потолочный</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Углы к потолочному плинтусу</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Потолочная плитка</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Профили алюминиевые</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Обои</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Обои</p>

 

 
     </section>
     </section>
       </section>



  <section className='max-w-[1200px] m-auto  flex flex-wrap justify-between gap-[30px] mt-[80px]'>
       <section className='w-[180px] h-[180px] bg-[#F6F6F6] flex flex-col items-center gap-[24px] '>
     <p className='text-[18px] text-[#2F323A]'>Инструменты</p>
     <img src={instrument} alt="" />
       <section className='flex flex-col gap-[12px]'>
  <Link to="/suxie" className="hover:border-b-1 cursor-pointer text-gray-600">Сухие смеси</Link>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Пиломатериалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Гипсокартон</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Профиль для гипсокартона</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Изоляционные материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Армирующие материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Кровля</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Ленты строительные</p>

 
     </section>
     </section>
     <section className='w-[180px] h-[180px] bg-[#F6F6F6] flex flex-col items-center gap-[24px] '>
     <p className='text-[18px] text-[#2F323A]'>Товары для дачи</p>
     <img src={dachi} alt="" />
       <section className='flex flex-col gap-[12px]'>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Сухие смеси</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Пиломатериалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Гипсокартон</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Профиль для гипсокартона</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Изоляционные материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Армирующие материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Кровля</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Ленты строительные</p>

 
     </section>
     </section>
     <section className='w-[180px] h-[180px] bg-[#F6F6F6] flex flex-col items-center gap-[24px] '>
     <p className='text-[18px] text-[#2F323A]'>Окна</p>
     <img src={okna} alt="" />
       <section className='flex flex-col gap-[12px]'>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Сухие смеси</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Пиломатериалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Гипсокартон</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Профиль для гипсокартона</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Изоляционные материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Армирующие материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Кровля</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Ленты строительные</p>

 
     </section>
     </section>
     <section className='w-[180px] h-[180px] bg-[#F6F6F6] flex flex-col items-center gap-[24px] '>
     <p className='text-[18px] text-[#2F323A]'>Душевые</p>
     <img src={dver} alt="" />
       <section className='flex flex-col gap-[12px]'>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Сухие смеси</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Пиломатериалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Гипсокартон</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Профиль для гипсокартона</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Изоляционные материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Армирующие материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Кровля</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Ленты строительные</p>

 
     </section>
     </section>
  </section>


  <section className='max-w-[1200px] m-auto  flex items-center justify-between mt-[450px]'>

     <section className='w-[180px] h-[180px] bg-[#F6F6F6] flex flex-col items-center gap-[24px] '>
     <p className='text-[18px] text-[#2F323A]'>Сантехника</p>
     <img src={santexnik} alt="" />
       <section className='flex flex-col gap-[12px]'>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Сухие смеси</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Пиломатериалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Гипсокартон</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Профиль для гипсокартона</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Изоляционные материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Армирующие материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Кровля</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Ленты строительные</p>

 
     </section>
     </section>
     <section className='w-[180px] h-[180px] bg-[#F6F6F6] flex flex-col items-center gap-[24px] '>
     <p className='text-[18px] text-[#2F323A]'>Краски</p>
     <img src={kraski} alt="" />
       <section className='flex flex-col gap-[12px]'>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Сухие смеси</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Пиломатериалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Гипсокартон</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Профиль для гипсокартона</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Изоляционные материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Армирующие материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Кровля</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Ленты строительные</p>

 
     </section>
     </section>
     <section className='w-[180px] h-[180px] bg-[#F6F6F6] flex flex-col items-center gap-[24px] '>
     <p className='text-[18px] text-[#2F323A]'>Электротовары</p>
     <img src={electro} alt="" />
       <section className='flex flex-col gap-[12px]'>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Сухие смеси</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Пиломатериалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Гипсокартон</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Профиль для гипсокартона</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Изоляционные материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Армирующие материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Кровля</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Ленты строительные</p>

 
     </section>
     </section>
     <section className='w-[180px] h-[180px] bg-[#F6F6F6] flex flex-col items-center gap-[24px] '>
     <p className='text-[18px] text-[#2F323A]'>Интерьер</p>
     <img src={inter} alt="" />
       <section className='flex flex-col gap-[12px]'>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Сухие смеси</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Пиломатериалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Гипсокартон</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Профиль для гипсокартона</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Изоляционные материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Армирующие материалы</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Кровля</p>
  <p className="hover:border-b-1 cursor-pointer text-gray-600">Ленты строительные</p>

 
     </section>
     </section>
   </section>
</section>
    </div>
  )
}

export default Catalog