import React, { use, useEffect, useState } from "react";
import axios from "axios";
// import './users.css';

const API = "http://localhost:3000/api/users";

export default function User() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ name: "",email: "",phone: "",age: "",city: "",});
  const [edit, setedit] = useState(false);
  const [id, setId] = useState();
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
     
    if (edit) {
      await axios.put(`${API}/${id}`, formData);
      fetchUsers();
      setFormData({ name: "", email: "", phone: "", age: "", city: "", });
    }
    else {
      try {
        await axios.post(API, formData);
        fetchUsers();
        setFormData({ name: "", email: "", phone: "", age: "", city: "", });
      }
      catch {
        alert("Failed to Create user.")
      }
    }
    console.log(formData);
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API);
      setUsers(res.data);
      console.log(res.data);
    } catch {
      setError("Failed to load users.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      fetchUsers();
    } catch {
      alert("Failed to delete user.");
    }
  };

  const handleEdit = async (user) => {
    setedit(true);
    setId(user.id);
    console.log(user);
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      age: user.age,
      city: user.city,
    });

  } 

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      {" "}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Phone:</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Age:</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>City:</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
          />
        </div>

        <button type="submit">Submit</button>
      </form>

      {users.map((user, i) => (
        <tr key={user.id}>
          <td>{i + 1}</td>
          <td>{user.name}</td>
          <td>{user.email}</td>
          <td>{user.phone || "—"}</td>
          <td>{user.age || "—"}</td>
          <td>{user.city || "—"}</td>
          <td className="actions">
            <button className="btn btn-edit" onClick={() => handleEdit(user)}>
              Edit
            </button>
            <button
              className="btn btn-delete"
              onClick={() => handleDelete(user.id)}
            >
              Delete
            </button>
          </td>
        </tr>
      ))}
    </>
  );
}
