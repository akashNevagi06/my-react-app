import React from "react";

const UserForm = () => {
  return (
    <div>
      <form>
        <div class="mb-3">
          <label for="username" class="form-label">
            Enter user Name
          </label>
          <input
            type="text"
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
            class="form-control"
            id="phone"
          />
        </div>
        
        <button type="submit" class="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
};

export default UserForm;
