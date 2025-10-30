// src/components/CheckAppointments.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/main.css";

const CheckAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const userEmail = localStorage.getItem("userEmail");
    if (!userEmail) {
      alert("User not logged in!");
      navigate("/login");
      return;
    }

    const allAppointments = JSON.parse(localStorage.getItem("appointments") || "[]");
    const userAppointments = allAppointments.filter(a => a.userEmail === userEmail);
    setAppointments(userAppointments);
  }, [navigate]);

  return (
    <main style={{ maxWidth: "900px", margin: "2rem auto", background: "#fff", padding: "2rem", borderRadius: "12px", boxShadow: "0 4px 15px rgba(0,0,0,0.08)" }}>
      <h2 style={{ textAlign: "center" }}>Your Appointments</h2>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
        <thead>
          <tr style={{ background: "#f4f4f4" }}>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Name</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Email</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Phone</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Date</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Time</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Department</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Doctor</th>
            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Notes</th>
          </tr>
        </thead>
        <tbody>
          {appointments.length === 0 ? (
            <tr>
              <td colSpan="8" style={{ textAlign: "center", padding: "10px" }}>
                No appointments found.
              </td>
            </tr>
          ) : (
            appointments.map((a, idx) => (
              <tr key={idx}>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{a.userName}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{a.userEmail}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{a.phone}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{a.date}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{a.time}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{a.department}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{a.doctor}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{a.message}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </main>
  );
};

export default CheckAppointments;
