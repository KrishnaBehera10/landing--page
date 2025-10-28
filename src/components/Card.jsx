function Card({ p, num }) {
  return (
    <div className="absolute top-0 left-0 text-white w-full h-full flex flex-col justify-between p-5">
      <h1 className="w-10 h-10 bg-white rounded-full text-black flex justify-center items-center font-medium">
        {num}
      </h1>
      <div>
        <p>{p}</p>
        <button className="bg-blue-600 px-5 py-2 mt-2 rounded">
          subscribe
        </button>
      </div>
    </div>
  );
}

export default Card;
