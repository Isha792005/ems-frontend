import React, { useEffect, useState } from "react";
import { deleteEmployee, getEmployee } from "../api/employee";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const getData = async () => {
    try {
      const response = await getEmployee();
      setData(response.data.employee);
    } catch (error) {
      console.log(error);
    }
  };
  const DeleteEmployee = async (id) => {
    await deleteEmployee(id);
    setData((prev) => prev.filter((employee) => employee._id !== id))
    alert("Employee deleted successfully");
  }

 useEffect(() => {
   getData();
 }, [window.location.pathname]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Employee Dashboard
          </h1>
          <p className="text-gray-500 mt-1">Manage all employee records</p>
        </div>

        <button
          onClick={() => navigate("/add-employee")}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
        >
          + Add Employee
        </button>
      </div>

      {/* Table */}
      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-xl font-semibold text-gray-700">Employee List</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Phone</th>
                <th className="py-3 px-4 text-left">Department</th>
                <th className="py-3 px-4 text-left">State</th>
                <th className="py-3 px-4 text-left">City</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {data.length > 0 ? (
                data.map((item, index) => (
                  <tr
                    key={item._id}
                    className={`${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } hover:bg-blue-50`}
                  >
                    <td className="py-4 px-4">{item.name}</td>
                    <td className="py-4 px-4">{item.email}</td>
                    <td className="py-4 px-4">{item.phone}</td>

                    <td className="py-4 px-4">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                        {item.department?.name}
                      </span>
                    </td>

                    <td className="py-4 px-4">{item.state?.name}</td>

                    <td className="py-4 px-4">{item.city?.name}</td>

                    <td className="py-4 px-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => navigate(`/edit-employee/${item._id}`)}
                          className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => DeleteEmployee(item._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-10 text-gray-500">
                    No employee found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}