import React, { useEffect } from "react";
import {
  selectEmployeDetail,
  getEmploye,
  removeEmploye,
} from "../../features/employeSlice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

export default function EmployeDetail() {
  const { employeId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const employeDetail = useSelector(selectEmployeDetail);

  const getEmployeDetailData = async () => {
    if (employeId != null) {
      dispatch(getEmploye(employeId));
    }
  };

  useEffect(() => {
    getEmployeDetailData();
    // eslint-disable-next-line
  }, []);

  function getBackEmployeList() {
    navigate("/employe");
  }

  function removeCurrentEmploye() {
    if (employeId) {
      dispatch(removeEmploye(employeId));
      alert(
        `Removed employee ${JSON.stringify(employeDetail)} successfully!!!`
      );
      navigate("/employe");
    }
  }

  // Convert timestamp to readable date
  const formatDate = (timestamp) => {
    if (!timestamp) return "";
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString();
  };

  return (
    <div>
      <h1>Employee Detail</h1>
      <p>
        <b>Id:</b> {employeDetail?.id}
      </p>
      <p>
        <b>Full Name:</b> {employeDetail?.fullname}
      </p>
      <p>
        <b>Email:</b> {employeDetail?.email}
      </p>
      <p>
        <b>Position:</b> {employeDetail?.position}
      </p>
      <p>
        <b>Department:</b> {employeDetail?.department}
      </p>
      <p>
        <b>Start Date:</b> {formatDate(employeDetail?.startdate)}
      </p>
      <button type="button" onClick={getBackEmployeList}>
        Back
      </button>
      &nbsp;
      <button type="button" onClick={removeCurrentEmploye}>
        Remove
      </button>
    </div>
  );
}
