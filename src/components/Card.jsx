import React from "react";

const Card = ({ item }) => {
  return (
    <>
      <div className="bg-white w-[300px] rounded-xl flex flex-col overflow-hidden">
        <div className="w-full aspect-[2.5/2.5] overflow-hidden rounded-t-xl">
  <img
    src={item.img}
    alt={item.label}
    className="w-full h-full object-cover object-center"
  />
</div>
        <div className=" bg-white p-5">
          <h1 className="text-sm font-semibold truncate">{item.label}</h1>
          <p className="text-xs text-gray-700">MOQ: 100</p>
          <p className="text-sm font-bold">Rs 2000</p>
        </div>
      </div>
    </>
  );
};

export default Card;
