import React, { useState } from "react";
import { register } from "../api/auth";
import { Link } from "react-router-dom";

export default function Register() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await register(formData);

            console.log(response);

            alert("Register successfully");

            setFormData({
                name: "",
                email: "",
                password: ""
            });

        } catch (error) {
            console.log(error.message);
            alert("Registration failed");
        }
    };


    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

                <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
                    Create Account
                </h2>


                <form onSubmit={handleSubmit}>

                    {/* Name */}
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">
                            Name
                        </label>

                        <input
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>


                    {/* Email */}
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2">
                            Email
                        </label>

                        <input
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>


                    {/* Password */}
                    <div className="mb-5">
                        <label className="block text-gray-700 mb-2">
                            Password
                        </label>

                        <input
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>


                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
                    >
                        Register
                    </button>


                    <p className="text-center mt-5 text-gray-600">
                        Already Registered?{" "}
                        <Link
                            to="/"
                            className="text-blue-600 font-medium hover:underline"
                        >
                            Login
                        </Link>
                    </p>

                </form>

            </div>

        </div>
    );
}