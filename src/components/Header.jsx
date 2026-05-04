import React from 'react'
import { Link } from 'react-router-dom'
import logo from "../img/Logo.svg"
 import { useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";
import { useTranslation } from "react-i18next";
import i18n from "i18next";
import Button from "@mui/material/Button";
import Dostavka from '../pages/Dostavka';
const Header = () => {
const { t } = useTranslation();

const [search, setSearch] = useState("");
const navigate = useNavigate();
const [scrollY, setScrollY] = useState(0);

useEffect(() => {
  const handleScroll = () => {
    setScrollY(window.scrollY);
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  return (
    <div>
        <div className='w-[100%] h-[60px] bg-[#F6F6F6]
        '
        
        style={{
    opacity: Math.max(1 - scrollY / 100, 0),
    transform: `translateY(-${scrollY}px)`,
    transition: "0.2s",
  }}>
<section className='max-w-[1200px] m-auto pt-[10px] flex items-center justify-between'
>
<a
  href="https://www.google.com/maps?q=Dushanbe,Tajikistan,Firdavsi,117"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-[8px]"
>
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M17.5 8.33301C17.5 14.1663 10 19.1663 10 19.1663C10 19.1663 2.5 14.1663 2.5 8.33301C2.5 6.34388 3.29018 4.43623 4.6967 3.02971C6.10322 1.62318 8.01088 0.833008 10 0.833008C11.9891 0.833008 13.8968 1.62318 15.3033 3.02971C16.7098 4.43623 17.5 6.34388 17.5 8.33301Z" stroke="#5D6066" strokeWidth="1.5"/>
    <path d="M10 10.833C11.3807 10.833 12.5 9.71372 12.5 8.33301C12.5 6.9523 11.3807 5.83301 10 5.83301C8.61929 5.83301 7.5 6.9523 7.5 8.33301C7.5 9.71372 8.61929 10.833 10 10.833Z" stroke="#5D6066" strokeWidth="1.5"/>
  </svg>
  <p className="text-[15px] text-[#5D6066]">Dushanbe</p>
</a>
<section className='text-[15px] text-[#5D6066] flex items-center gap-[24px]'>
    <a href="#brands"><p>{t("brands")}</p></a>
       <Link to="dostavka">
        <p>{t("delivery")}</p>
       </Link>
        <p>{t("return")}</p>
        <p>{t("docs")}</p>
        <p>{t("contacts")}</p>
 <Button 
 sx={{
  background:"#FCEC41"
 }}
  variant={i18n.language === "ru" ? "contained" : "outlined"}
  onClick={() => i18n.changeLanguage("ru")}
>
  RU
</Button>

<Button   sx={{
  background:"#FCEC41"
 }}
  variant={i18n.language === "en" ? "contained" : "outlined"}
  onClick={() => i18n.changeLanguage("en")}
>
  EN
</Button>
</section>
</section>

    </div>

    <section style={{
    opacity: Math.max(1 - scrollY / 100, 0),
    transform: `translateY(-${scrollY}px)`,
    transition: "0.2s",
  }} className='max-w-[1200px] m-auto pt-[20px] flex justify-between '>


<Link to="/">
<img src={logo} alt="" />
</Link>


<section className='flex items-center gap-[16px]'>
    <Link to="/catalog" className='btn1'><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4 18L14 18" stroke="#2F323A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M4 12L20 12" stroke="#2F323A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M4 6L10 6" stroke="#2F323A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
<p>Каталог</p>
</Link>
<form
  onSubmit={(e) => {
    e.preventDefault();
    navigate(`/suxie?search=${search}`);
  }}
  className="searchs flex items-center"
>
 <input
  type="search"
  placeholder="Поиск..."
  value={search}
  onChange={(e) => {
    const value = e.target.value;
    setSearch(value);

    navigate(`/suxie?search=${value}`);
  }}
/>
</form>

</section>
<section className='flex items-center gap-[30px] text-[15px] text-[#454950]'>
    <Link to="/profile" className=''>
    <svg className='ml-[15px]' width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="#5D6066" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="#5D6066" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
<p>Профиль</p>
    </Link>
      <Link to="/zakaz" className=''>
 <svg className='ml-[15px]' width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M21 15.9999V7.9999C20.9996 7.64918 20.9071 7.30471 20.7315 7.00106C20.556 6.69742 20.3037 6.44526 20 6.2699L13 2.2699C12.696 2.09437 12.3511 2.00195 12 2.00195C11.6489 2.00195 11.304 2.09437 11 2.2699L4 6.2699C3.69626 6.44526 3.44398 6.69742 3.26846 7.00106C3.09294 7.30471 3.00036 7.64918 3 7.9999V15.9999C3.00036 16.3506 3.09294 16.6951 3.26846 16.9987C3.44398 17.3024 3.69626 17.5545 4 17.7299L11 21.7299C11.304 21.9054 11.5955 21.9999 12 21.9999C12.4045 21.9999 12.696 21.9054 13 21.7299L20 17.7299C20.3037 17.5545 20.556 17.3024 20.7315 16.9987C20.9071 16.6951 20.9996 16.3506 21 15.9999Z" stroke="#5D6066" stroke-width="2" stroke-miterlimit="16" stroke-linecap="round"/>
<path d="M3.27002 6.95996L12 12.01L20.73 6.95996" stroke="#5D6066" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

<p>Заказы</p>
    </Link>
      <Link to="/card" className=''>
    <svg className='ml-[15px]' width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="#5D6066" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="#5D6066" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
<p>Профиль</p>
    </Link>
</section>
    </section>
    <section style={{
    opacity: Math.max(1 - scrollY / 100, 0),
    transform: `translateY(-${scrollY}px)`,
    transition: "0.2s",
  }} className='border-b-1 border-t-1 border-gray-100 mt-[20px] w-[100%] h-[46px]'>
<section className='max-w-[1200px] m-auto mt-[10px] flex items-center justify-between text-[16px] text-[#454950]'>
<Link>
Акции
</Link>
<Link>
Строительные материалы
</Link>
<Link>
Керамическая плитка
</Link>
<Link>
Краски
</Link>
<Link>
Сантехника
</Link>
<Link>
Напольные покрытия
</Link>
<Link>
Инструменты
</Link>
<Link>
Обои
</Link>
<Link>
Окна
</Link>
</section>
    </section>

  
       
    </div>
  
  )
}

export default Header