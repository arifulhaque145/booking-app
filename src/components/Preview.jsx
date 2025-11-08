import { useSelector } from "react-redux";
import PreviewData from "./PreviewData";

// const bookings = [
//   {
//     from: "Dhaka",
//     to: "Sylhet",
//     date: "11-01-23",
//     guests: 2,
//     bookingClass: "Business",
//   },
//   {
//     from: "Dhaka",
//     to: "Sylhet",
//     date: "11-01-23",
//     guests: 2,
//     bookingClass: "Business",
//   },
//   {
//     from: "Dhaka",
//     to: "Sylhet",
//     date: "11-01-23",
//     guests: 2,
//     bookingClass: "Business",
//   },
// ];

export default function Preview() {
  const bookings = useSelector((state) => state.booking.booking);

  let content;

  if (bookings.length === 0) {
    content = (
      <tr>
        <td colSpan="6" className="text-center py-4">
          No data found
        </td>
      </tr>
    );
  } else {
    content = bookings.map((booking, i) => (
      <PreviewData key={i} data={booking} />
    ));
  }

  return (
    <div className="table-container">
      <table className="booking-table">
        <thead className="bg-gray-100/50">
          <tr className="text-black text-left">
            <th>Destination From</th>
            <th>Destination To</th>
            <th className="text-center">Journey Date</th>
            <th className="text-center">Guests</th>
            <th className="text-center">Class</th>
            <th className="text-center">Delete</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-300/20" id="lws-previewBooked">
          {content}
        </tbody>
      </table>
    </div>
  );
}
