import { useDispatch } from "react-redux";
import { deleteBooking } from "../redux/feature/bookingSlice";
import Icon from "./Icon";

export default function PreviewData({ data }) {
  const { id, from, to, date, guests, bookingClass } = data;
  const dispatch = useDispatch();

  return (
    <tr className="lws-bookedTable text-black">
      <td className="px-6 py-4">
        <div className="flex items-center space-x-3">
          <p className="lws-bookedFrom">{from}</p>
        </div>
      </td>
      <td className="px-6 py-4">
        <p className="lws-bookedTo">{to}</p>
      </td>
      <td className="px-6 py-4 text-center">
        <p className="lws-bookedDate">{date}</p>
      </td>
      <td className="px-6 py-4 text-center">
        <p className="lws-bookedGustes">{guests}</p>
      </td>
      <td className="px-6 py-4 text-center">
        <span className="lws-bookedClass"> {bookingClass} </span>
      </td>
      <td className="px-6 py-4 text-center">
        <div className="flex justify-center gap-4">
          <button
            onClick={() => dispatch(deleteBooking(id))}
            className="lws-remove"
          >
            <Icon />
          </button>
        </div>
      </td>
    </tr>
  );
}
