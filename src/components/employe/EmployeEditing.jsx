import React, { useEffect, useState } from "react";
import {
  selectSuccess,
  getEmploye,
  selectEmployeDetail,
  editEmploye,
} from "../../features/employeSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

export default function EmployeEditing() {
  const [employe, setEmploye] = useState({});
  const { employeId } = useParams();
  const isCreate = !employeId;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const employeDetail = useSelector(selectEmployeDetail);
  const success = useSelector(selectSuccess);

  const getEmployeEditing = async () => {
    if (employeDetail == null || employeDetail.id !== employeId) {
      dispatch(getEmploye(employeId));
    } else {
      const { id, fullname, email, position, department, startdate } =
        employeDetail;
      const currentEmployeDetail = {
        id,
        fullname,
        email,
        position,
        department,
        startdate,
      };
      setEmploye(currentEmployeDetail);
    }
  };
const departments = [
  "Department 1",
  "Department 2",
  "Department 3",
  "Department 4",
];

  useEffect(() => {
    getEmployeEditing();
    // eslint-disable-next-line
  }, [success]);

  function handleChange(event) {
    setEmploye({
      ...employe,
      [event.target.name]: event.target.value,
    });
  }

  function handleSubmit() {
    dispatch(editEmploye(employe));
    alert(
      `${isCreate ? "Create" : "Edit"} employee ${JSON.stringify(
        employe
      )} successfully!!!`
    );
    navigate("/employe");
  }

  function getBackEmployeList() {
    navigate("/employe");
  }

  return (
    <div>
      <h1>Employee Edit</h1>
      <form>
        <div>
          <label>Id</label>
          <input
            readOnly
            name="id"
            value={employe.id || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Full Name</label>
          <input
            name="fullname"
            value={employe.fullname || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Email</label>
          <input
            name="email"
            value={employe.email || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Position</label>
          <input
            name="position"
            value={employe.position || ""}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Department</label>
          <select
            name="department"
            value={employe.department || ""}
            onChange={handleChange}
          >
            <option value="">-- Select Department --</option>
            {departments.map((dept, index) => (
              <option key={index} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Start Date (Timestamp)</label>
          <input
            name="startdate"
            value={employe.startdate || ""}
            onChange={handleChange}
          />
        </div>
        <button type="button" onClick={getBackEmployeList}>
          Back
        </button>
        &nbsp;
        <button type="button" onClick={handleSubmit}>
          Edit
        </button>
      </form>
    </div>
  );
}
