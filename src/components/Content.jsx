import React from "react";
import Leftcontent from "./Leftcontent";
import Rightcontent from "./Rightcontent";

function Content(props) {
  return (
    <div className="w-full h-[80vh] flex gap-5 p-5 flex-wrap sm:flex-nowrap">
      <Leftcontent />
      <Rightcontent data={props.data} />
    </div>
  );
}

export default Content;
