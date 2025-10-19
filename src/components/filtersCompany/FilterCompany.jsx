import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { filter } from "../../slices/companySlice";
import { reload as reloadTicket } from "../../slices/ticketSlice";
import Company from "../company/Company";

const FilterCompany = ({ onSelect }) => {
  const { companies, tickets } = useSelector((state) => state);
  const dispatch = useDispatch();

  const companyContainer = companies.base.map((company) => (
    <Company key={company.id} company={company} onSelect={onSelect} />
  ));

  const handleAllClick = () => {
    dispatch(filter("all"));
    if (onSelect) {
      onSelect("Любая авиакомпания");
    }
  };

  return (
    <div className="menu__filters-company">
      <div className="menu__filters-company-list">
        <div className="menu__filters-company-item">
          <span>Компания</span>
        </div>
        <div className="menu__filters-company-item">
          <input
            id="all"
            className="radio"
            type="radio"
            name="company"
            onClick={handleAllClick}
          />
          <label form="all"> Все </label>
        </div>
        {companyContainer}
      </div>
    </div>
  );
};

export default FilterCompany;
