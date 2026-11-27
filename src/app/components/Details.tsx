import React from "react";

interface Props {
  details: String;
}

const Details: React.FC<Props> = (props) => {
  return (
    <p className="text-sm sm:text-base text-white/60 text-center leading-relaxed mt-6">
      {props.details}
    </p>
  );
};

export default Details;
