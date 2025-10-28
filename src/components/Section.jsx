import Content from "./Content";
import Navbar from "./Navbar";

function Section(props) {
  return (
    <div className="w-full h-screen">
      <Navbar />
      <Content data={props.data} />
    </div>
  );
}

export default Section;
