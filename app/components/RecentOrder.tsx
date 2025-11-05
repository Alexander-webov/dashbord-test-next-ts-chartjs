import { FaShoppingBag } from "react-icons/fa";
import { data } from "../data/data";
function RecentOrder() {
  return (
    <div className="w-full col-span-1 relative lg:h-[70vh] h-[50vh] p-4 border border-gray-200 rounded-lg overflow-scroll bg-white">
      <h1>Recent orders</h1>
      <ul>
        {data.map((order, id) => {
          return (
            <li
              key={id}
              className="p-2 rounded-lg bg-gray-50 hover:bg-gray-100 my-3 flex items-center cursor-pointer"
            >
              <div className="bg-purple-100 rounded-lg p-3">
                <FaShoppingBag className="text-purple-800" />
              </div>
              <div className="pl-4">
                <p className="text-gray-800 font-bold">${order.total}</p>
                <p className="text-gray-400 font-small">{order.name.first}</p>
              </div>
              <p className="lg:flex md:hidden absolute right-6 text-sm">
                {order.date}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default RecentOrder;
