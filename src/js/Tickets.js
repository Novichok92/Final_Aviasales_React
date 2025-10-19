import React, { useEffect, useState } from "react";
import Companies from "./Companies";
import Segments from "./Segments";
import { useSelector, useDispatch } from "react-redux";

const Tickets = () => {
  const { tickets, segments, companies, sorting } = useSelector(
    (state) => state
  );

  const [filteredTickets, setFilteredTickets] = useState([]);
  const [noTickets, setNoTickets] = useState(false);

  useEffect(() => {
    const newFiltTick = reloadAllTickets();
    setFilteredTickets(newFiltTick);
    setNoTickets(newFiltTick.length === 0);
  }, [tickets, segments, companies, sorting]);

  function reloadAllTickets() {
    let newFiltTick = [...tickets.base];
    let newFiltSeg = [...segments.base];

    const filterCompany = () => {
      if (companies.sortCompany !== "all" && companies.sortCompany !== "") {
        newFiltTick = newFiltTick.filter(
          (ticket) => companies.sortCompany === ticket.companyId
        );
      }
    };

    const filterTransfer = () => {
      const transferFilters = tickets.transferFilter;
      const allNull = transferFilters.every((item) => item === null);

      if (allNull) {
        return;
      }

      newFiltSeg = newFiltSeg.filter((a) => {
        return transferFilters.includes(String(a.stops.length));
      });

      const newFiltTickCopy = [];

      for (let ticket of newFiltTick) {
        let newFiltTicket = {
          ...ticket,
          segments: ticket.segments.filter((id) => {
            let obj = newFiltSeg.find((seg) => seg.id === id);
            return obj !== undefined;
          }),
        };
        newFiltTicket.segments.length > 0 &&
          newFiltTickCopy.push(newFiltTicket);
      }

      newFiltTick = newFiltTickCopy;
    };

    const makeSorting = () => {
      const showChipest = () => {
        newFiltTick = newFiltTick.sort((a, b) => a.price - b.price);
      };

      const showFastest = () => {
        newFiltSeg = newFiltSeg.sort((a, b) => a.duration - b.duration);
        newFiltTick = newFiltTick.sort((a, b) => {
          return (
            newFiltSeg.findIndex((el) => el.id === a.segments[0]) -
            newFiltSeg.findIndex((el) => el.id === b.segments[0])
          );
        });
      };

      const showOptimal = () => {
        newFiltTick = newFiltTick.sort((a, b) => a.price - b.price);
      };

      switch (sorting) {
        case "chipest":
          showChipest();
          break;
        case "fastest":
          showFastest();
          break;
        case "optimal":
          showOptimal();
          break;
      }
    };

    filterCompany();
    filterTransfer();
    makeSorting();
    return newFiltTick;
  }

  return (
    <>
      {noTickets ? (
        <p className="main__ticket__not-text">
          Нет билетов по выбранным критериям
        </p>
      ) : (
        filteredTickets.slice(0, tickets.shownTickets).map((item) => (
          <div className="main__ticket" id={item.id} key={item.id}>
            <div className="header-ticket">
              <div className="header-ticket__price">{item.price} Р</div>
              <div className="header-ticket__logo">
                <Companies key={item.companyId} company={item.companyId} />
              </div>
            </div>
            <div className="flight">
              <Segments key={item.id} segments={item.segments} />
            </div>
          </div>
        ))
      )}
    </>
  );
};

export default Tickets;
