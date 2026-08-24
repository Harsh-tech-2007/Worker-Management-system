import React, { useEffect, useState } from "react";
import axios from "axios";
import "./users.css";

const API = "http://localhost:3000/api/users";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  age: "",
  city: "",
};

export default function User() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [edit, setEdit] = useState(false);
  const [id, setId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // GET USERS
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(API);
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // CREATE / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (edit) {
        await axios.put(`${API}/${id}`, formData);
      } else {
        await axios.post(API, formData);
      }

      await fetchUsers();
      closeModal();
    } catch (err) {
      console.error(err);
      setError(edit ? "Failed to update user." : "Failed to create user.");
    }
  };

  // OPEN ADD MODAL
  const handleAdd = () => {
    setEdit(false);
    setId(null);
    setFormData(emptyForm);
    setError("");
    setShowModal(true);
  };

  // OPEN EDIT MODAL
  const handleEdit = (user) => {
    setEdit(true);
    setId(user.id);

    setFormData({
      name: user.name || "",
      email: user.email || "",
      phone: user.phone || "",
      age: user.age || "",
      city: user.city || "",
    });

    setError("");
    setShowModal(true);
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);
      await fetchUsers();
    } catch (err) {
      console.error(err);
      alert("Failed to delete user.");
    }
  };

  // CLOSE MODAL
  const closeModal = () => {
    setShowModal(false);
    setEdit(false);
    setId(null);
    setFormData(emptyForm);
    setError("");
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="container">

      {/* HEADER */}
      <div className="header">
        <h1>User Management</h1>

        <button
          className="btn btn-primary"
          onClick={handleAdd}
        >
          + Add User
        </button>
      </div>

      {/* ERROR */}
      {error && !showModal && (
        <div className="form-error">
          {error}
        </div>
      )}

      {/* TABLE */}
      {loading ? (
        <div className="status">
          Loading users...
        </div>
      ) : users.length === 0 ? (
        <div className="status">
          No users found.
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Age</th>
                <th>City</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone || "—"}</td>
                  <td>{user.age || "—"}</td>
                  <td>{user.city || "—"}</td>

                  <td>
                    <div className="actions">

                      <button
                        className="btn btn-edit"
                        onClick={() => handleEdit(user)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-delete"
                        onClick={() => handleDelete(user.id)}
                      >
                        Delete
                      </button>

                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">

          <div className="modal">

            {/* MODAL HEADER */}
            <div className="modal-header">

              <h2>
                {edit ? "Edit User" : "Add User"}
              </h2>

              <button
                className="close-btn"
                onClick={closeModal}
              >
                ✕
              </button>

            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit}>

              {error && (
                <div className="form-error">
                  {error}
                </div>
              )}

              <div className="field">
                <label>Name</label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter name"
                  required
                />
              </div>

              <div className="field">
                <label>Email</label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter email"
                  required
                />
              </div>

              <div className="field">
                <label>Phone</label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone"
                />
              </div>

              <div className="field">
                <label>Age</label>

                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Enter age"
                />
              </div>

              <div className="field">
                <label>City</label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                />
              </div>

              {/* FOOTER */}
              <div className="modal-footer">

                <button
                  type="button"
                  className="btn btn-cancel"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  {edit ? "Update User" : "Add User"}
                </button>

              </div>

            </form>

          </div>

        </div>
      )}
    </div>
  );
}