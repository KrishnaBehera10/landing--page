import { MdArrowOutward } from "react-icons/md";

function Leftcontent() {
  return (
    <div className="h-96 sm:h-full sm:w-1/3 flex flex-col justify-between">
      <div className="pt-[5vh]">
        <div className="text-6xl capitalize font-bold">
          <h1>Prospective</h1>
          <h1>customer</h1>
          <h1>segmentation</h1>
        </div>
        <p className="text-lg pt-[3vh] font-normal">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit.
          Reprehenderit ipsa facere aliquam iste labore minus eveniet culpa,
          dolores nostrum officia!
        </p>
      </div>
      <div className="text-5xl">
        <MdArrowOutward />
      </div>
    </div>
  );
}

export default Leftcontent;
