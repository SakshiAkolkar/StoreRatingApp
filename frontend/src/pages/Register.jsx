import React, { useState } from "react";
import API from "../services/api";

function Register() {

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      address: "",
      password: ""
    });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.post(
        "/auth/register",
        form
      );

      alert(
        "Registration Successful"
      );

      window.location.href =
        "/login";

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );

    }

  };

  return (
    <div className="container mt-5">

      <h2>Register</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          className="form-control mb-3"
          placeholder="Name"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          className="form-control mb-3"
          placeholder="Email"
          onChange={handleChange}
        />

        <textarea
          name="address"
          className="form-control mb-3"
          placeholder="Address"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={handleChange}
        />

        <button className="btn btn-success">
          Register
        </button>

      </form>

    </div>
  );
}

export default Register;