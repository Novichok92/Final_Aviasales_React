import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setTransferFilter } from "../../slices/ticketSlice";

const FilterTransfer = ({ onChange, currentFilters }) => {
  const dispatch = useDispatch();
  const transferFilter = currentFilters || [];

  const toggleFilter = (name) => {
    let newFilters;
    if (transferFilter.includes(name)) {
      newFilters = transferFilter.filter((item) => item !== name);
    } else {
      newFilters = [...transferFilter, name];
    }
    onChange(newFilters);
    dispatch(setTransferFilter(newFilters));
  };

  const transfersOptions = [
    { name: "0", label: "Без пересадок" },
    { name: "1", label: "1 пересадка" },
    { name: "2", label: "2 пересадки" },
    { name: "3", label: "3 пересадки" },
  ];

  return (
    <div className="menu__filters-transfer">
      <ul className="menu__filters-transfer-list">
        <li className="menu__filters-transfer-item">
          <span>Количество пересадок</span>
        </li>

        {transfersOptions.map(({ name, label }) => {
          const id = `checkbox_${name}`;
          const checked = transferFilter.includes(name);
          return (
            <li key={name} className="menu__filters-transfer-item">
              <div id={`input_transfer_${name}`}>
                <input
                  type="checkbox"
                  id={id}
                  name={name}
                  className="input__transfer"
                  checked={checked}
                  onChange={() => toggleFilter(name)}
                />
                <label htmlFor={id}>{label}</label>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default FilterTransfer;
