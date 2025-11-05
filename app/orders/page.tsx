import { FaShoppingBag } from "react-icons/fa";
import { BsThreeDotsVertical } from "react-icons/bs";
import { data } from "../data/data";
function OrdersPage() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="flex justify-between p-4">
        <h2>Customer</h2>
        <h2>Welcome Back, Alex</h2>
      </div>
      <div className="p-4">
        <div className="w-full m-auto p-4 border border-gray-100 bg-white rounded-l-lg">
          <div className="my-3 p-2 grid md:grid-cols-4 sm:grid-cols-3 grid-cols-2 items-center justify-between cursor-pointer">
            <span>Name</span>
            <span>status</span>
            <span className="hidden md:grid">Last order</span>
            <span className="hidden sm:grid">Method</span>
          </div>
          <ul>
            {data.map((order, id) => {
              return (
                <li
                  key={id}
                  className="bg-gray-50 hover:bg-gray-100 rounded-lg my-3 p-2 grid md:grid-cols-4 sm:grid-cols-3 grid-cols-2 items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center">
                    <div className="bg-purple-100 rounded-lg p-3 ">
                      <FaShoppingBag className="text-purple-800" />
                    </div>
                    <div className="ml-4">
                      <p className="text-gray-800 font-bold">${order.total}</p>
                      <p className="text-gray-400 ">{order.name.first}</p>
                    </div>
                  </div>

                  <p className="text-gray-400 font-small">
                    <span
                      className={
                        order.status === "On Hold"
                          ? "p-2 rounded-lg bg-amber-200"
                          : order.status === "Processing"
                          ? "p-2 rounded-lg bg-blue-200"
                          : "p-2 rounded-lg bg-green-200"
                      }
                    >
                      {order.status}
                    </span>
                  </p>

                  <p className="text-gray-800 font-medium hidden md:inline-block">
                    {order.date}
                  </p>
                  <p className="text-gray-800 font-small hidden sm:flex justify-between">
                    <span>{order.method}</span>
                    <BsThreeDotsVertical className="ml-2" />
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default OrdersPage;
