import Card from "./Card";

function RightContain(props) {
  return (
    <div className="w-80 h-full relative shrink-0 rounded-4xl overflow-hidden">
      <img src={props.data.img} alt="" className="w-full h-full object-cover" />
      <Card {...props.data} />
    </div>
  );
}

export default RightContain;
