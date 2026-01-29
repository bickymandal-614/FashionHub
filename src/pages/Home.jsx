import React from "react";
import Hero from "../components/Hero";
import hodi from "../assets/hodi.png";
import tshirt from "../assets/tshirt.png";
import bag from "../assets/bag.png";
import vest from "../assets/vest.png";
import vest2 from "../assets/vest2.png";
import shoe from "../assets/shoe.png";
import jacket from "../assets/jacket.png";
import socks from "../assets/socks.png";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import Card from "../components/Card";
import { Button } from "@mantine/core";

const Home = () => {
  const categories = [
    { img: hodi, label: "Hoodies" },
    { img: tshirt, label: "T-shirts" },
    { img: bag, label: "Bag" },
    { img: vest, label: "Jerseys" },
    { img: shoe, label: "Shoes" },
    { img: vest2, label: "Bomber Jacket" },
    { img: socks, label: "Socks" },
    { img: jacket, label: "Jacket" },
  ];

  const cardData = [
    {
      img: img1,
      label: "Jersey",
      rate: "MOQ: 100",
      price: "RS-2000"
    },
    {
      img: img2,
      label: "Bag",
      rate: "MOQ: 100",
      price: "RS-2000"
    },
    {
      img: img3,
      label: "T-shirt",
      rate: "MOQ: 100",
      price: "RS-2000"
    },
    {
      img: img4,
      label: "Denim",
      rate: "MOQ: 100",
      price: "RS-2000"
    }
  ]
  return (
    <>
      <div className="relative">
        <Hero />
        
        <div className="absolute top-[440px] left-[270px] bg-white flex flex-wrap rounded-xl">
          {categories.map((item, index) => (
            <div
              key={index}
              className="px-8 py-2 flex flex-col items-center justify-center"
            >
              <div className="w-12 h-12 flex items-center justify-center">
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="mt-2 text-sm text-center">{item.label}</p>
            </div>
          ))}
        </div>
        <div className=" bg-black py-24 px-12">
        <div className="grid grid-cols-4">
          {cardData.map((item,index)=> <Card key={index} item={item}/>)}
          
          </div>
          <div className="flex items-center justify-center mt-12">
            <Button color="white" className="text-black/70">View All Products</Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
