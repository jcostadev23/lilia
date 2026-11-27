import React from "react";

interface Props {
  description: string;
}
const Description: React.FC<Props> = (props) => {
  return (
    <p className="text-lg sm:text-xl text-white/70 leading-relaxed">
      {props.description}
    </p>
  );
};

export default Description;
