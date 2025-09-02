

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addEmployee } from "../../slice/Employee";

const EmployeeForm = () => {
  const [employeeId, setEmployeeId] = useState("YN-1625");
  const [preview, setPreview] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    dob: "",
    gender: "",
    address: "",
    jobRole: "",
    experience: "",
    rate: "",
    skills: "",
    bio: "",
    profilePhoto: null,
    idProof: null,
    certificate: null,
  });
  const [errors, setErrors] = useState({});
const dispatch = useDispatch();
  // 🔹 Generate random Employee ID
  const generateEmployeeId = () => {
    const randomNum = Math.floor(1000 + Math.random() * 90000);
    setEmployeeId(`YN-${randomNum}`);
  };

//  🔹 Handle input changes
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData({
      ...formData,
      [name]: type === "file" ? files[0] : value,
    });
  };



  // 🔹 Validation
  const validate = () => {
    let tempErrors = {};
    if (!formData.fullName) tempErrors.fullName = "Full name is required";
    if (!formData.email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Invalid email format";
    }
    if (!formData.mobile) tempErrors.mobile = "Mobile number is required";
    if (!formData.jobRole) tempErrors.jobRole = "Job role is required";
    if (!formData.skills) tempErrors.skills = "At least one skill is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };
  const resetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      mobile: "",
      dob: "",
      gender: "",
      address: "",
      jobRole: "",
      experience: "",
      rate: "",
      skills: "",
      bio: "",
      profilePhoto: null,
      idProof: null,
      certificate: null,
    });
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
let photoUrl = "";


    resetForm();

    const employeeData = {
      employeeId,
      ...formData,
    };
    dispatch(addEmployee(employeeData));

    console.log("✅ Employee Added:", employeeData);
generateEmployeeId();
    alert("Employee Added Successfully!");
  };



  return (
    <>

      <div className="p-8 relative top-12 max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-6 rounded-t-lg">
          <h2 className="text-2xl font-bold text-white">Employee Profile Hiring</h2>
          <p className="text-blue-100">Update your professional information</p>
        </div>

        {/* Form */}
        <form className="space-y-8 p-6" onSubmit={handleSubmit}>
          {/* Employee ID (Read Only) */}
          <div>
            <label className="block text-sm font-medium text-gray-600">Employee ID</label>
            <input
              type="text"
              value={employeeId}
              readOnly
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100"
            />
          </div>

          {/* ---- Personal Info ---- */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-600">Full Name</label>
                <input
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Enter full name"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-sm">{errors.fullName}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Email</label>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Enter email"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Mobile Number</label>
                <input
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Enter mobile number"
                />
                {errors.mobile && (
                  <p className="text-red-500 text-sm">{errors.mobile}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                >
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Current Address</label>
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Enter address"
                />
              </div>
            </div>
          </div>

          {/* ---- Professional Info ---- */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">
              Professional Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-600">Job Role</label>
                <input
                  name="jobRole"
                  value={formData.jobRole}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="Enter job role"
                />
                {errors.jobRole && (
                  <p className="text-red-500 text-sm">{errors.jobRole}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">
                  Work Experience (years)
                </label>
                <input
                  type="number"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Hourly Rate</label>
                <input
                  type="number"
                  name="rate"
                  value={formData.rate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Skills</label>
                <input
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg"
                  placeholder="e.g. React, Node.js"
                />
                {errors.skills && (
                  <p className="text-red-500 text-sm">{errors.skills}</p>
                )}
              </div>
            </div>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-medium text-gray-600">Short Bio</label>
            <textarea
              rows={4}
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="Write a short bio..."
            />
          </div>

          {/* File Uploads */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700 border-b pb-2">Documents</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-600">Profile Photo</label>
                <input type="file" name="profilePhoto" onChange={handleChange} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">ID Proof</label>
                <input type="file" name="idProof" onChange={handleChange} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600">Certificate</label>
                <input type="file" name="certificate" onChange={handleChange} />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg hover:bg-blue-800 transition"
            >
              Add Employee
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default EmployeeForm;




