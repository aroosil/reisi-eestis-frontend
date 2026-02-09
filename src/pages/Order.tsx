import { useEffect, useState } from "react";
import type { Order } from "../models/ticketOrder";
import { useNavigate, useParams } from "react-router-dom";
import type { RideInfo } from "../models/rideInfo";
import { CleanDate } from "../helpers/CleanDate";
import { toast, ToastContainer } from "react-toastify";

function Order() {
  const { rideId } = useParams();
  const [rideInfo, setRideInfo] = useState<RideInfo>();

  const [order, setOrder] = useState<Order>({
    firstName: "",
    lastName: "",

    rideId: rideId,
  });
  const navigate = useNavigate();

  function orderTicket() {
    if (
      order.firstName.length <= 0 ||
      order.lastName.length <= 0 ||
      order.rideId.length <= 0
    ) {
      toast.error("Missing value!");
      console.log("missing value");
      return;
    }
    fetch("http://localhost:8080/order", {
      method: "POST",
      body: JSON.stringify(order),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((json: RideInfo) => {
        console.log(json);
        navigate(`/${true}`);
      });
  }

  useEffect(() => {
    fetch("http://localhost:8080/ride?rideId=" + rideId)
      .then((res) => res.json())
      .then((json) => {
        console.log(json);
        setRideInfo(json);
      });
  }, []);

  return (
    <div>
      <div>Order</div>
      <br />
      <table>
        <tbody>
          <tr>
            <th>Start</th>
            <th>End</th>
            <th>Price</th>
            <th>Bus Company</th>
          </tr>

          <tr>
            <td>{CleanDate(rideInfo?.scheduleRide.start)}</td>
            <td>{CleanDate(rideInfo?.scheduleRide.end)}</td>
            <td>{rideInfo?.scheduleRide.price}</td>
            <td>{rideInfo?.scheduleRide.company.state}</td>
          </tr>
        </tbody>
      </table>
      First Name:
      <input
        type="text"
        onChange={(e) => setOrder({ ...order, firstName: e.target.value })}
      ></input>{" "}
      <br />
      Last Name:
      <input
        type="text"
        onChange={(e) => setOrder({ ...order, lastName: e.target.value })}
      ></input>{" "}
      <br />
      <button onClick={() => orderTicket()}>Order</button>
      <ToastContainer />
    </div>
  );
}

export default Order;
