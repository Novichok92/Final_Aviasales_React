import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { filter } from "../../slices/companySlice";

const Company = (props) => {
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(filter(props.company.id));
    if (props.onSelect) {
      props.onSelect(props.company.name);
    }
  };

  return (
    <div className="menu__filters-company-item">
      <input
        id={props.company.id}
        className="radio"
        type="radio"
        name="company"
        onClick={handleClick}
      />
      <label form={props.company.id}> {props.company.name} </label>
    </div>
  );
};

export default Company;
