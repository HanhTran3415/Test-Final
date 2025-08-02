import React, { useEffect, useState } from "react";
import {
  selectEmployeList,
  getEmployes,
  removeEmploye,
} from "../../features/employeSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function EmployeList() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const employes = useSelector(selectEmployeList);

  const [searchTerm, setSearchTerm] = useState("");

  const getEmployeList = async () => {
    dispatch(getEmployes());
  };

  useEffect(() => {
    getEmployeList();
    // eslint-disable-next-line
  }, []);

  function handleCreate(e) {
    e.preventDefault();
    navigate("/employe/add");
  }

  const handleRemoveEmploye = async (employeId, employeName) => {
    const confirmed = window.confirm(
      `Are you sure you want to remove "${employeName}"?`
    );
    if (!confirmed) return;

    try {
      dispatch(removeEmploye(employeId));
      alert(`Remove employee successfully!!!`);
      window.location.reload();
    } catch (err) {
      console.error("Failed to remove employee:", err);
      alert("Failed to remove employee.");
    }
  };

  
  const filteredEmployes = employes?.filter((emp) =>
    emp.fullname.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="main-content">
      <h2>Employee List</h2>


      <div style={{ marginBottom: "10px" }}>
        <label style={{ marginRight: "5px", fontWeight: "bold" }}>
          Search:
        </label>
        <input
          type="text"
          placeholder="Enter employee name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "5px", width: "220px" }}
        />
      </div>

      <div className="table-wrapper">
        <table className="styled-table">
          <thead>
            <tr>
              <th>Id</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Position</th>
              <th>Department</th>
              <th>Start Date</th>
              <th>
                <a href="#" className="btn btn-add" onClick={handleCreate}>
                  Create
                </a>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployes?.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.fullname}</td>
                <td>{emp.email}</td>
                <td>{emp.position}</td>
                <td>{emp.department}</td>
                <td>{new Date(emp.startdate * 1000).toLocaleDateString()}</td>
                <td>
                  <a
                    href="#"
                    className="btn btn-view"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/employe/view/${emp.id}`);
                    }}
                  >
                    View
                  </a>
                  <a
                    href="#"
                    className="btn btn-edit"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/employe/edit/${emp.id}`);
                    }}
                  >
                    Edit
                  </a>
                  <a
                    href="#"
                    className="btn btn-remove"
                    onClick={(e) => {
                      e.preventDefault();
                      handleRemoveEmploye(emp.id, emp.fullname);
                    }}
                  >
                    Remove
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
