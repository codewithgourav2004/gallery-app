import React, { useEffect, useState } from "react";

const Card = () => {

  // LocalStorage se data load karo
  const [AllUsers, setAllUsers] = useState(() => {
    const savedUsers = localStorage.getItem("AllUsers");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });

  const [Name, setName] = useState("");
  const [Role, setRole] = useState("");
  const [Img, setImg] = useState("");
  const [Desc, setDesc] = useState("");

  // Jab bhi AllUsers change ho localStorage update ho
  useEffect(() => {
    localStorage.setItem("AllUsers", JSON.stringify(AllUsers));
  }, [AllUsers]);

  const submitHandler = (e) => {
    e.preventDefault();

    const newUser = {
      Name,
      Role,
      Img,
      Desc,
    };

    setAllUsers([...AllUsers, newUser]);

    setName("");
    setRole("");
    setImg("");
    setDesc("");
  };

  const deleteHandler = (index) => {
    const copyUsers = [...AllUsers];

    copyUsers.splice(index, 1);

    setAllUsers(copyUsers);

    console.log("Element Deleted");
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
<h1 className="text-4xl text-amber-400 font-bold mt-2 text-center"> CARD MAKER </h1>
      {/* FORM */}
      <form
        onSubmit={submitHandler}
        className="flex flex-wrap justify-center"
      >
        <input
          value={Img}
          required
          onChange={(e) => setImg(e.target.value)}
          className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%] text-white"
          type="text"
          placeholder="Enter image URL"
        />

        <input
          value={Role}
          required
          onChange={(e) => setRole(e.target.value)}
          className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%] text-white"
          type="text"
          placeholder="Enter role"
        />

        <input
          value={Name}
          required
          onChange={(e) => setName(e.target.value)}
          className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%] text-white"
          type="text"
          placeholder="Enter name"
        />

        <input
          value={Desc}
          required
          onChange={(e) => setDesc(e.target.value)}
          className="border-2 text-xl font-semibold px-5 py-2 rounded m-2 w-[45%] text-white"
          type="text"
          placeholder="Enter description"
        />

        <button className="px-5 py-2 rounded m-2 text-xl bg-emerald-700 active:scale-95">
          Create User
        </button>
      </form>

      {/* CARDS */}
      <div className="flex flex-wrap gap-6 justify-center mt-10">
        {AllUsers.map((user, index) => {
          return (
            <div
              key={index}
              className="w-64 bg-zinc-900 text-white p-5 rounded-xl shadow-lg"
            >
              <h1 className="text-2xl text-red-600 font-semibold text-center mb-3">
                {user.Name}
              </h1>

              <div className="flex justify-center">
                <img
                  className="w-24 h-24 rounded-full object-cover"
                  src={user.Img}
                  alt="profile"
                />
              </div>

              <h2 className="text-lg text-blue-400 font-semibold mt-3">
                {user.Role}
              </h2>

              <p className="text-sm mt-2">
                {user.Desc}
              </p>

              <button
                onClick={() => deleteHandler(index)}
                className="mt-4 px-4 py-2 bg-red-600 rounded"
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Card;