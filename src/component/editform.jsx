import React from 'react'

const Editform = ({handlesubmit,editdata,handleChange}) => {
  return (
    <div
    class="modal fade"
    id="exampleModal"
    tabindex="-1"
    role="dialog"
    aria-labelledby="exampleModalLabel"
    aria-hidden="true"
  >
    <div class="modal-dialog" role="document">
      <div class="modal-content">
        <div class="modal-header">
          <form onSubmit={handlesubmit}>
            <div class="mb-3">
              <label for="username" class="form-label">
                Edit Name
              </label>
              <input
                type="text"
                value={editdata?.name}
                name="name"
                onChange={handleChange}
                class="form-control"
                id="username"
              />
            </div>
            <div class="mb-3">
              <label for="age" class="form-label">
                Edit Age
              </label>
              <input
                type="text"
                value={editdata?.age}
                name="age"
                onChange={handleChange}
                class="form-control"
                id="age"
              />
            </div>
            <div class="mb-3">
              <label for="address" class="form-label">
                Edit Address
              </label>
              <input
                type="text"
                value={editdata?.address}
                name="address"
                onChange={handleChange}
                class="form-control"
                id="address"
              />
            </div>
            <div class="mb-3">
              <label for="address" class="form-label">
                Edit Phone
              </label>
              <input
                type="text"
                value={editdata?.phone}
                name="phone"
                onChange={handleChange}
                class="form-control"
                id="phone"
              />
            </div>
            <div class="modal-footer">
              <button
                type="button"
                class="btn btn-secondary"
                data-dismiss="modal"
              >
                Close
              </button>
              <button type="submit" class="btn btn-primary">
                Save changes
              </button>
            </div>
          </form>
          <button
            type="button"
            class="close"
            data-dismiss="modal"
            aria-label="Close"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
      </div>
    </div>
  </div>
  )
}

export default Editform