import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [employees, setEmployees] = useState([
    { id: 101, name: "Sohail", role: "SDE", salary: 90000 },
    { id: 102, name: "Mahesh", role: "QA", salary: 50000 },
    { id: 103, name: "Mohan", role: "Frontend Dev", salary: 55000 },
    { id: 104, name: "Raj", role: "Cloud Engineer", salary: 60000 },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    role: "",
    salary: "",
  });

  /* ---------- Modal Controls ---------- */
  const openModal = () => setShowModal(true);

  const closeModal = () => {
    setShowModal(false);
    setIsEditing(false);
    setEditIndex(null);
    setEmployee({ id: "", name: "", role: "", salary: "" });
  };

  /* ---------- Input Handler ---------- */
  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  /* ---------- Add Employee ---------- */
  const addEmployee = () => {
    setEmployees([...employees, employee]);
    closeModal();
  };

  /* ---------- Open Update ---------- */
  const openUpdateModal = (emp, index) => {
    setIsEditing(true);
    setEditIndex(index);
    setEmployee(emp);
    openModal();
  };

  /* ---------- Update Employee ---------- */
  const updateEmployee = () => {
    const updated = [...employees];
    updated[editIndex] = employee;
    setEmployees(updated);
    closeModal();
  };

  /* ---------- Delete Employee ---------- */
  const deleteEmployee = (id) => {
    if (window.confirm("Delete this employee?")) {
      setEmployees(employees.filter((emp) => emp.id !== id));
    }
  };

  return (
    <div className="container mt-4 text-center">
      <h1>Employee Dashboard</h1>

      <table className="table table-bordered table-striped table-hover mt-3">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((e, index) => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.name}</td>
              <td>{e.role}</td>
              <td>{e.salary}</td>
              <td>
                <button
                  className="btn btn-warning me-2"
                  onClick={() => openUpdateModal(e, index)}
                >
                  Update
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => deleteEmployee(e.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="btn btn-primary mt-2" onClick={openModal}>
        Add Employee
      </button>

      <Link to="/" className="d-block mt-3">
        <button className="btn btn-secondary">Logout</button>
      </Link>

      {/* ---------- MODAL ---------- */}
      {showModal && (
        <>
          <div style={overlayStyle}></div>

          <div style={popupStyle}>
            <h4>{isEditing ? "Update Employee" : "Add Employee"}</h4>

            <input
              type="number"
              name="id"
              placeholder="ID"
              value={employee.id}
              onChange={handleChange}
              style={inputStyle}
              disabled={isEditing}
            />

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={employee.name}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="text"
              name="role"
              placeholder="Role"
              value={employee.role}
              onChange={handleChange}
              style={inputStyle}
            />

            <input
              type="number"
              name="salary"
              placeholder="Salary"
              value={employee.salary}
              onChange={handleChange}
              style={inputStyle}
            />

            <div className="mt-3">
              {isEditing ? (
                <button className="btn btn-warning me-2" onClick={updateEmployee}>
                  Update
                </button>
              ) : (
                <button className="btn btn-success me-2" onClick={addEmployee}>
                  Save
                </button>
              )}

              <button className="btn btn-secondary" onClick={closeModal}>
                Cancel
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ---------- Styles ---------- */

const overlayStyle = {
  position: "fixed",
  inset: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
  zIndex: 100,
};

const popupStyle = {
  position: "fixed",
  background: "#fff",
  padding: "20px",
  width: "350px",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  borderRadius: "10px",
  boxShadow: "0 0 10px rgba(0,0,0,0.4)",
  zIndex: 101,
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "5px",
  border: "1px solid #ccc",
};
