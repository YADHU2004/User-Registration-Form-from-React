/*import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    location: "",
    password: "",
    gender: "",
  });

  const [errors, setErrors] = useState({});
  const [userList, setUserList] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.includes("@")) tempErrors.email = "Valid email is required";
    if (!formData.age || formData.age <= 0) tempErrors.age = "Valid age is required";
    if (!formData.location.trim()) tempErrors.location = "Location is required";
    if (formData.password.length < 6) tempErrors.password = "Min 6 characters";
    if (!formData.gender) tempErrors.gender = "Select gender";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Push the current form data to the userList (excluding password for display)
      const { password, ...userData } = formData;
      setUserList((prev) => [...prev, userData]);

      // Reset form fields
      setFormData({
        name: "",
        email: "",
        age: "",
        location: "",
        password: "",
        gender: "",
      });

      // Clear errors
      setErrors({});
    }
  };

  return (
    <div className="form-container">
      <h2>User Registration Form</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Name:</label>
          <input name="name" value={formData.name} onChange={handleChange} />
          <span>{errors.name}</span>
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input name="email" value={formData.email} onChange={handleChange} />
          <span>{errors.email}</span>
        </div>

        <div className="form-group">
          <label>Age:</label>
          <input name="age" type="number" value={formData.age} onChange={handleChange} />
          <span>{errors.age}</span>
        </div>

        <div className="form-group">
          <label>Location:</label>
          <input name="location" value={formData.location} onChange={handleChange} />
          <span>{errors.location}</span>
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input name="password" type="password" value={formData.password} onChange={handleChange} />
          <span>{errors.password}</span>
        </div>

        <div className="form-group">
          <label>Gender:</label>
          <label><input type="radio" name="gender" value="Male" checked={formData.gender === "Male"} onChange={handleChange} /> Male</label>
          <label><input type="radio" name="gender" value="Female" checked={formData.gender === "Female"} onChange={handleChange} /> Female</label>
          <span>{errors.gender}</span>
        </div>

        <button type="submit">Submit</button>
      </form>
      {userList.length > 0 && (
        <div className="user-table">
          <h2>Submitted Users</h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Location</th>
                <th>Gender</th>
              </tr>
            </thead>
            <tbody>
              {userList.map((user, idx) => (
                <tr key={idx}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.age}</td>
                  <td>{user.location}</td>
                  <td>{user.gender}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;
*/
import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    location: "",
    password: "",
    gender: "",
  });

  const [errors, setErrors] = useState({});
  const [userList, setUserList] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.includes("@")) tempErrors.email = "Valid email is required";
    if (!formData.age || formData.age <= 0) tempErrors.age = "Valid age is required";
    if (!formData.location.trim()) tempErrors.location = "Location is required";
    if (formData.password.length < 6) tempErrors.password = "Min 6 characters";
    if (!formData.gender) tempErrors.gender = "Select gender";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const { password, ...userData } = formData;
      setUserList((prev) => [...prev, userData]);

      setFormData({
        name: "",
        email: "",
        age: "",
        location: "",
        password: "",
        gender: "",
      });

      setErrors({});
      setSuccessMessage("Submitted successfully ✅");

      // Optional: Hide message after 3 seconds
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  return (
    <div className="form-container">
      <h2>User Registration Form</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Name:</label>
          <input name="name" value={formData.name} onChange={handleChange} />
          <span>{errors.name}</span>
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input name="email" value={formData.email} onChange={handleChange} />
          <span>{errors.email}</span>
        </div>

        <div className="form-group">
          <label>Age:</label>
          <input name="age" type="number" value={formData.age} onChange={handleChange} />
          <span>{errors.age}</span>
        </div>

        <div className="form-group">
          <label>Location:</label>
          <input name="location" value={formData.location} onChange={handleChange} />
          <span>{errors.location}</span>
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input name="password" type="password" value={formData.password} onChange={handleChange} />
          <span>{errors.password}</span>
        </div>

        <div className="form-group">
          <label>Gender:</label>
          <label><input type="radio" name="gender" value="Male" checked={formData.gender === "Male"} onChange={handleChange} /> Male</label>
          <label><input type="radio" name="gender" value="Female" checked={formData.gender === "Female"} onChange={handleChange} /> Female</label>
          <span>{errors.gender}</span>
        </div>

        <button type="submit">Submit</button>
      </form>

      {/* ✅ Success Message */}
      {successMessage && <p className="success">{successMessage}</p>}

      {/* ✅ User Table */}
      {userList.length > 0 && (
        <div className="user-table">
          <h2>Submitted Users</h2>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Location</th>
                <th>Gender</th>
              </tr>
            </thead>
            <tbody>
              {userList.map((user, idx) => (
                <tr key={idx}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.age}</td>
                  <td>{user.location}</td>
                  <td>{user.gender}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;


