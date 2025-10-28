import RightContain from "./RightContain";

function Rightcontent({ data }) {
  return (
    <div id="scroll" className="w-full h-full flex gap-5 overflow-auto">
      {data.map((item, index) => {
        return <RightContain key={index} data={item} />;
      })}
    </div>
  );
}

export default Rightcontent;
