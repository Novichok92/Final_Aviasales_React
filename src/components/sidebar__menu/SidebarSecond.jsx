import React, { useState } from "react";
import FilterTransfer from "../filtersTransfer/FilterTranfer.jsx";
import FilterCompany from "../filtersCompany/FilterCompany.jsx";
import logo from "../../images/arrow.png";

const SidebarSecond = () => {
  const [isBottomVisible, setIsBottomVisible] = useState(false);
  const [selectedCompanyName, setSelectedCompanyName] =
    useState("Любая авиакомпания");

  const [transferFilter, setTransferFilter] = useState([]);

  const toggleBottomMenu = () => {
    setIsBottomVisible((prev) => !prev);
  };

  const handleCompanySelect = (companyName) => {
    setSelectedCompanyName(companyName);
  };

  const transfersOptions = [
    { name: "0", label: "Без пересадок" },
    { name: "1", label: "1 пересадка" },
    { name: "2", label: "2 пересадки" },
    { name: "3", label: "3 пересадки" },
  ];

  const transferText =
    transferFilter.length === 0
      ? "Любое количество пересадок"
      : transferFilter
          .map((name) => {
            const option = transfersOptions.find((opt) => opt.name === name);
            return option ? option.label : name;
          })
          .join(" ");

  const handleTransferFilterChange = (newTransferFilters) => {
    setTransferFilter(newTransferFilters);
  };

  return (
    <div className="menu-second">
      <div className="menu-second__filters">
        <div className="menu-second__up">
          <p className="menu-second__number">
            {selectedCompanyName}, {transferText}
          </p>
          <div className="menu-second__setting">
            <p className="menu-second__settings">Открыть настройки</p>
            <button className="menu-second__btn" onClick={toggleBottomMenu}>
              <img className="menu-second__img" src={logo} alt="arrow" />
            </button>
          </div>
        </div>

        <div
          className={`menu-second__bottom ${isBottomVisible ? "active" : ""}`}
        >
          <FilterCompany onSelect={handleCompanySelect} />
          <FilterTransfer
            onChange={handleTransferFilterChange}
            currentFilters={transferFilter}
          />
        </div>
      </div>
    </div>
  );
};

export default SidebarSecond;
