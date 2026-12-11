import React from "react";
import "/src/App.css";
import { useState } from "react";
import axios from "axios";
import Editform from "./editform";

export const Table = (props) => {
  const [editdata, seteditdata] = useState();
  const editRecords = (parameter) => (event) => {
    event.preventDefault();
    seteditdata(parameter);
  };

  const deleteRecords = (parameter) => (event) => {
    event.preventDefault();
    axios.delete("http://localhost:3333/user/" + parameter.id, parameter);
    seteditdata({ name: "", age: "", address: "", phone: "" });
  };

  const handleChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    seteditdata({ ...editdata, [name]: value });
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    axios.put("http://localhost:3333/user/" + editdata.id, editdata);
    seteditdata({ name: "", age: "", address: "", phone: "" });
  };

  return (
    <div>
     
      <Editform handlesubmit={handlesubmit} handleChange={handleChange}  editdata={editdata}></Editform>

      <h2>{props.tableHeading}</h2>
      <table>
        <tr>
          {props.Header.map((item) => {
            return <th key={item.id}>{item.header}</th>;
          })}
          <th>Action</th>
        </tr>
        {props.data.map((data) => {
          return (
            <tr key={data.id}>
              {props.Header.map((item) => {
                return <td key={item.id}>{data[item.field]}</td>;
              })}

              <td>
                <button
                  class="btn btn-primary"
                  data-toggle="modal"
                  data-target="#exampleModal"
                  onClick={editRecords(data)}
                >
                  Edit
                </button>
              </td>
              <td>
                <button class="btn btn-danger" onClick={deleteRecords(data)}>
                  Delete
                </button>
              </td>
            </tr>
          );
        })}
      </table>
    </div>
  );
};
