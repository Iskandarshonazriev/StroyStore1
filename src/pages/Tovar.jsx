import { useParams } from "react-router-dom";
import data from "../server/db.json";

export default function Tovar() {
  const { id } = useParams();

  const product = data.suxie.find((item) => item.id === id);

  if (!product) return <h2>Товар не найден</h2>;

  return (
   <div className="max-w-[1200px] m-auto mt-[80px] grid grid-cols-2 gap-[40px]">

  {/* Картинка */}
  <div className="border rounded-2xl p-[20px] flex items-center justify-center bg-white shadow">
    <img
      src={product.img}
      className="w-[300px] object-contain"
      alt={product.title}
    />
  </div>

  {/* Информация */}
  <div className="flex flex-col gap-[20px]">

    <h1 className="text-[28px] font-semibold text-[#171B24]">
      {product.title}
    </h1>

    <p className="text-[24px] font-bold text-[#0A7AFF]">
      {product.price} сомони
    </p>

    {/* Кнопки */}
    <div className="flex gap-[15px] mt-[20px]">

      <button className="cursor-pointer bg-[#FCEC41] text-white px-[25px] py-[12px] rounded-xl hover:shadow-2xl transition">
        В корзину
      </button>

      <button className="cursor-pointer border px-[25px] py-[12px] rounded-xl hover:bg-gray-100 transition">
        Купить сейчас
      </button>

    </div>

    <div className="mt-[30px] border-t pt-[20px] text-[#6B7280]">
      <p>🚚 Доставка: 1–2 дня</p>
      <p>✔ В наличии</p>
      <p>💳 Оплата при получении</p>
    </div>

  </div>

</div>
  );
}


