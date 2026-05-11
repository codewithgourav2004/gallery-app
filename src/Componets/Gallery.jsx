import React, { useEffect, useState } from "react";
import axios from "axios";

const Gallery = () => {

  // localStorage se data lena
  const [image, setImage] = useState(() => {
    const saved = localStorage.getItem("image");
    return saved ? JSON.parse(saved) : [];
  });

  // API call
 const getData = async () => {

  try {

    const response = await axios.get(
      "https://dog.ceo/api/breeds/image/random"
    );

  
  setImage((prev) => [...prev, response.data.message].slice(-10));

  } catch (error) {

    console.log(error);

  }
};
  

  // data save karna
  useEffect(() => {
   
      localStorage.setItem("image", JSON.stringify(image));
    
  }, [image]);
  const delte=(idx)=>{
    const newImages=image.filter((item,i)=>i!=idx)
  setImage(newImages)
localStorage.setItem("image", JSON.stringify(newImages));  }

  return (
    <>
    <h1 className="text-4xl text-amber-400 font-bold mt-2 text-center">  RANDOM dog images </h1>
     <button onClick={getData}
  className="
    bg-blue-500
    text-white
    px-4
    py-2
    mr-2.5
    rounded
    transition-all
    duration-300
    hover:bg-blue-700
    hover:scale-105
    active:scale-95
  "
>
 get images
</button>

 <div className="flex gap-4 flex-wrap mt-5">

  {image.map((img, idx) => (

  <div
  key={idx}
  className="w-60 border rounded shadow p-2"
>
   <h1 className="text-lg font-bold mb-2">
      Image {idx + 1}
    </h1>
  <img

    src={img}
    
    alt="Dog"
    loading="lazy"
    className="w-full h-48 object-cover rounded"
  />

  <button
    className="bg-red-500 text-white px-4 py-2 rounded mt-3"
    onClick={() => delte(idx)}
  >
    remove
  </button>
</div>
   ))}
      </div>
    </>
  );
};

export default Gallery;