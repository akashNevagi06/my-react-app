import React, { useEffect } from "react";
import { Table } from "./table";
import UserForm from "./userform";
import axios from "axios";
import { useState } from "react";
import Flexbox from "./flexbox";

const tablecoulum = [
  { id: 1, header: "Name", field: "name" },
  { id: 2, header: "Age", field: "age" },
  { id: 3, header: "Phone", field: "phone" },
  { id: 4, header: "Address", field: "address" },
];

const tableHeading = "USER INFORMATION";

const Dashboard = () => {
  const [data, setdata] = useState([]);
  const [formdata, setformdata] = useState({
    name: "",
    age: "",
    address: "",
    phone: "",
  });

  const handleChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    // setformdata({ ...formdata, [name]: value });

    setformdata((prev)=>{
     return {
      ...prev,
      [name]:value
     }
    })
  };

const handlesubmit = async (e) => {
  e.preventDefault();

  try {
    await axios.post("http://localhost:3333/user", formdata);

    setformdata({
      name: "",
      age: "",
      address: "",
      phone: ""
    });

    getrecors();

  } catch (err) {
    console.log(err);
  }
};


  

 const getrecors = async () => {
  try {
    const response = await axios.get("http://localhost:3333/user");

    setdata(response.data);

  } catch (err) {
    console.log("error", err);
  }
};

  return (
    <div>
      {/* <button type="button" class="btn btn-primary" data-toggle="modal" data-target="#exampleModal">
  Launch demo modal
</button> */}
{/* <Flexbox></Flexbox> */}

       <form onSubmit={handlesubmit}>
        <div class="mb-3">
          <label for="username" class="form-label">
            Enter user Namesad
          </label>
          <input
            type="text"
            value={formdata.name}
            name="name"
            onChange={handleChange}
            class="form-control"
            id="username"
          />
        </div>
        <div class="mb-3">
          <label for="age" class="form-label">
            Enter Age
          </label>
          <input
            type="text"
            value={formdata.age}
            name="age"
            onChange={handleChange}
            class="form-control"
            id="age"
          />
        </div>
        <div class="mb-3">
          <label for="address" class="form-label">
            Enter Address
          </label>
          <input
            type="text"
            value={formdata.address}
            name="address"
            onChange={handleChange}
            class="form-control"
            id="address"
          />
        </div>
        <div class="mb-3">
          <label for="address" class="form-label">
            Enter Phone
          </label>
          <input
            type="text"
            value={formdata.phone}
            name="phone"
            onChange={handleChange}
            class="form-control"
            id="phone"
          />
        </div>

        <button type="submit" class="btn btn-primary">
          Submit
        </button>
      </form>
      <Table
        Header={tablecoulum}
        data={data}
        tableHeading={tableHeading}
      ></Table> 
    </div>
  );
};

export default Dashboard;
