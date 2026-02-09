import { useEffect, useState } from "react";
import type { RouteInfo } from "../models/routeInfo";
import type { SchedulePricingData } from "../models/schedulePricingData";
import type { BusRide } from "../models/busRide";
import { CleanDate } from "../helpers/CleanDate";
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

function Schedules() {
  const { orderSuccessful } = useParams();
  const [routeInfos, setRoutesInfos] = useState<RouteInfo[]>([]);
  const [expirationDate, setExpirationDate] = useState<Date>();

  const [fromList, setFromList] = useState<string[]>([]);
  const [toList, setToList] = useState<string[]>([]);

  const [from, setFrom] = useState<string>("");
  const [to, setTo] = useState<string>("");
  const [validRides, setValidRides] = useState<BusRide[]>([]);

  const navigate = useNavigate();

  function setup(pricingData: SchedulePricingData) {
    setRoutesInfos(pricingData.routes);
    setExpirationDate(new Date(pricingData.expires.date));

    const rawFromArray: string[] = [];
    const rawToArray: string[] = [];
    for (let index = 0; index < pricingData.routes.length; index++) {
      const element = pricingData.routes[index];
      if (!rawFromArray.includes(element.from.name)) {
        rawFromArray.push(element.from.name);
      }
      if (!rawToArray.includes(element.to.name)) {
        rawToArray.push(element.to.name);
      }
    }
    setFromList(rawFromArray);
    setToList(rawToArray);
  }

  function renderSchedules() {
    const array = [];

    for (let index = 0; index < routeInfos.length; index++) {
      const element = routeInfos[index];
      if (element.from.name != from || element.to.name != to) {
        continue;
      }
      for (let index = 0; index < element.schedule.length; index++) {
        array.push(element.schedule[index]);
      }
    }

    setValidRides(array);
  }

  useEffect(() => {
    if (orderSuccessful) {
      toast.success("Order successful");
    }
    fetch("http://localhost:8080/schedules")
      .then((res) => res.json())
      .then((pricingData: SchedulePricingData) => {
        setup(pricingData);
      });
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    renderSchedules();
  }, [from, to]);

  return (
    <div>
      <label>Schedules</label>
      <br />
      <label>From: </label>
      <select
        defaultValue={1}
        datatype="text"
        onChange={(e) => {
          setFrom(e.target.value);
        }}
      >
        <option key={0} disabled={true} selected={true}>
          -- select beginning --
        </option>
        {fromList.map((fromName, index) => (
          <option key={index} value={fromName}>
            {fromName}
          </option>
        ))}
      </select>
      <label> To: </label>
      <select
        defaultValue={to}
        datatype="text"
        onChange={(e) => {
          setTo(e.target.value);
        }}
      >
        <option key={0} disabled={true} selected={true}>
          -- select destination --
        </option>
        {toList.map((toName, index) => (
          <option key={index} value={toName}>
            {toName}
          </option>
        ))}
      </select>
      <table>
        <tbody>
          <tr>
            <th>Start</th>
            <th>End</th>
            <th>Price</th>
            <th>Bus Company</th>
          </tr>
          {validRides.map((validRide, index) => (
            <tr key={index}>
              <td>{CleanDate(validRide.start)}</td>
              <td>{CleanDate(validRide.end)}</td>
              <td>{validRide.price}</td>
              <td>{validRide.company.state}</td>
              <td>
                <button onClick={() => navigate(`/order/${validRide.id}`)}>
                  Order
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <ToastContainer />
    </div>
  );
}

export default Schedules;
