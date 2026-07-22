import React, { useEffect, useState } from "react";
import { getDep } from "../api/department";
import { getState } from "../api/state";
import { getCity } from "../api/city";
import { useNavigate, useParams } from "react-router-dom";
import { addEmployee, editEmployee, getbyId } from "../api/employee";

export default function EmployeeForm() {
  const [department, setDepartment] = useState([]);
  const [state, setState] = useState([]);
  const [cities, setCities] = useState([]);
  const [preview, setPreview] = useState("");

  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    profilePicture: null,
    name: "",
    email: "",
    phone: "",
    gender: "",
    department: "",
    state: "",
    city: "",
    pincode: "",
    address: "",
    isPermanent: false,
  });

  const loadMasters = async () => {
    try {
      const depRes = await getDep();
      const stateRes = await getState();

      setDepartment(depRes.data.department);
      setState(stateRes.data.state);
    } catch (error) {
      console.log(error);
    }
  };

  const loadEmployee = async () => {
    try {
      const response = await getbyId(id);

      const emp = response.data.employee;

      setFormData({
        profilePicture: null,
        name: emp.name || "",
        email: emp.email || "",
        phone: emp.phone || "",
        gender: emp.gender || "",
        department: emp.department?._id || "",
        state: emp.state?._id || "",
        city: emp.city?._id || "",
        pincode: emp.pincode || "",
        address: emp.address || "",
        isPermanent: emp.isPermanent || false,
      });

      if (emp.state?._id) {
        const cityRes = await getCity(emp.state._id);
        setCities(cityRes.data.city);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await loadMasters();

      if (id) {
        await loadEmployee();
      }
    };

    loadData();
  }, [id]);

  const handleChange = async (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === "file") {
      setFormData({
        ...formData,
        profilePicture: files[0],
      });

      setPreview(URL.createObjectURL(files[0]));

      return;
    }

    if (name === "state") {
      setFormData({
        ...formData,
        state: value,
        city: "",
      });

      const cityRes = await getCity(value);

      setCities(cityRes.data.city);

      return;
    }

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const employeeData = new FormData();

      if (formData.profilePicture) {
        employeeData.append("profilePicture", formData.profilePicture);
      }

      employeeData.append("name", formData.name);
      employeeData.append("email", formData.email);
      employeeData.append("phone", formData.phone);
      employeeData.append("gender", formData.gender);
      employeeData.append("department", formData.department);
      employeeData.append("state", formData.state);
      employeeData.append("city", formData.city);
      employeeData.append("pincode", formData.pincode);
      employeeData.append("address", formData.address);
      employeeData.append("isPermanent", formData.isPermanent);

      if (id) {
        const response = await editEmployee(id, employeeData);

        console.log("Update Response:", response.data);

        alert("Employee Updated Successfully");
      } else {
        await addEmployee(employeeData);

        alert("Employee Created Successfully");
      }

      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      console.log(error.response);
      console.log(error.response?.data);

      alert("Unable to save employee");
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 bg-white p-8 rounded">
      <h2 className="text-3xl font-bold mb-6">
        {id ? "Edit Employee" : "Add Employee"}
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-5">
        <div className="col-span-2">
          {preview && (
            <img
              src={preview}
              alt=""
              className="w-28 h-28 object-cover rounded-full mb-3"
            />
          )}

          <input
            type="file"
            accept="image/*"
            name="profilePicture"
            onChange={handleChange}
          />
        </div>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter name"
          className="border p-3 rounded"
        />

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email"
          className="border p-3 rounded"
        />
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Enter phone"
          className="border p-3 rounded"
        />

        <select
          name="department"
          value={formData.department}
          onChange={handleChange}
          className="border p-3 rounded"
        >
          <option value="">Select Department</option>

          {department.map((dept) => (
            <option key={dept._id} value={dept._id}>
              {dept.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          name="pincode"
          value={formData.pincode}
          onChange={handleChange}
          placeholder="Enter pincode"
          className="border p-3 rounded"
        />

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="border p-3 rounded"
        >
          <option value="">Select Gender</option>

          <option value="Male">Male</option>

          <option value="Female">Female</option>

          <option value="Other">Other</option>
        </select>

        <select
          name="state"
          value={formData.state}
          onChange={handleChange}
          className="border p-3 rounded"
        >
          <option value="">Select State</option>

          {state.map((item) => (
            <option key={item._id} value={item._id}>
              {item.name}
            </option>
          ))}
        </select>

        <select
          name="city"
          value={formData.city}
          onChange={handleChange}
          className="border p-3 rounded"
        >
          <option value="">Select City</option>

          {cities.map((item) => (
            <option key={item._id} value={item._id}>
              {item.name}
            </option>
          ))}
        </select>

        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Enter Address"
          className="border p-3 rounded"
        />

        <div className="col-span-2">
          <label>
            <input
              type="checkbox"
              name="isPermanent"
              checked={formData.isPermanent}
              onChange={handleChange}
            />{" "}
            Is Permanent
          </label>
        </div>

        <div className="col-span-2 flex justify-end">
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2 rounded"
          >
            {id ? "Update Employee" : "Save Employee"}
          </button>
        </div>
      </form>
    </div>
  );
}
