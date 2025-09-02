

import { useSelector, useDispatch } from "react-redux";
import { deleteEmployee } from "../slice/Employee";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from 'react-router-dom';

export default function EmployeeList() {
  const employees = useSelector((state) => state.employees.list);
  const dispatch = useDispatch();
  const [selected, setSelected] = useState(null);
  const user = useSelector((state) => state.userinfo.user);
  const feedbacks = useSelector((state) => state.feedback.feedbacks);



  const handleToggle = (id) => {
    setSelected(selected === id ? null : id);
  };



  return (
    <div className="p-8 relative top-16 bg-gradient-to-r from-blue-50 to-indigo-100 min-h-screen">
      <h2 className="text-3xl font-bold text-center text-indigo-800 mb-8">
        👨‍💼 Employee Profiles
      </h2>

      {employees.length === 0 ? (
        <p className="text-gray-500 text-center text-lg">
          No employees added yet.
        </p>
      ) : (
        <div className="space-y-6 max-w-5xl mx-auto">
          {employees.map((emp) => (
            <motion.div
              key={emp.employeeId}
              className="w-full bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-shadow duration-300"
              whileHover={{ scale: 1.01 }}
            >
              {/* Preview Row */}
              <div
                className="flex items-center cursor-pointer"
                onClick={() => handleToggle(emp.employeeId)}
              >
                <img
                  src={
                    emp.profilePhoto
                      ? URL.createObjectURL(emp.profilePhoto)
                      : "https://via.placeholder.com/80"
                  } alt="Profile"
                  className="w-24 h-24 rounded-full object-cover mr-6 border-4 border-indigo-200"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-2xl text-gray-800">
                    {emp.fullName}
                  </h3>
                  <p className="text-base text-gray-600">
                    {emp.jobRole} • {emp.experience || 0} yrs exp
                  </p>
                  <p className="text-base text-indigo-600 font-medium">
                    📍 {emp.address}
                  </p>
                </div>
                {/* Delete Button */}
                {user?.role === "admin" && (
                  <div className="flex justify-end">
                    <button
                      onClick={() => dispatch(deleteEmployee(emp.employeeId))}
                      className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow-md transition-colors duration-300"
                    >
                      🗑 Delete Employee
                    </button>
                  </div>)}
              </div>

              {/* Expanded Details */}
              <AnimatePresence>
                {selected === emp.employeeId && (
                  <motion.div
                  className="mt-6 border-t pt-6 space-y-6"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Personal Info */}
                  {user?.role === "admin" && (
                    <div className="bg-indigo-50 rounded-xl p-4 shadow-inner">
                      <h4 className="text-lg font-semibold text-indigo-700 mb-3">
                        🧑 Personal Information
                      </h4>
                      <p>
                        <span className="font-semibold">Employee ID:</span>{" "}
                        {emp.employeeId}
                      </p>
                      <p>
                        <span className="font-semibold">Email:</span> {emp.email}
                      </p>
                      <p>
                        <span className="font-semibold">Mobile:</span>{" "}
                        {emp.mobile}
                      </p>
                      <p>
                        <span className="font-semibold">DOB:</span> {emp.dob}
                      </p>
                      <p>
                        <span className="font-semibold">Gender:</span>{" "}
                        {emp.gender}
                      </p>
                      <p>
                        <span className="font-semibold">Address:</span>{" "}
                        {emp.address}
                      </p>
                    </div>)}

                  {/* Professional Info */}
                  <div className="bg-green-50 rounded-xl p-4 shadow-inner">
                    <h4 className="text-lg font-semibold text-green-700 mb-3">
                      💼 Professional Information
                    </h4>
                    <p>
                      <span className="font-semibold">Job Role:</span>{" "}
                      {emp.jobRole}
                    </p>
                    <p>
                      <span className="font-semibold">Experience:</span>{" "}
                      {emp.experience} years
                    </p>
                    <p>
                      <span className="font-semibold">Hourly Rate:</span> ₹
                      {emp.rate}
                    </p>
                    <p>
                      <span className="font-semibold">Skills:</span>{" "}
                      {emp.skills}
                    </p>
                    <p>
                      <span className="font-semibold">Bio:</span> {emp.bio}
                    </p>
                  </div>

                  <div className="p-8 bg-gradient-to-br from-blue-50 to-blue-100 ">
                    <div className="max-w-3xl mx-auto">
                      <div className="flex justify-between items-center mb-6">
                        <h2 className="text-3xl font-extrabold text-blue-700 drop-shadow-md">
                          Customer Feedbacks
                        </h2>
                        {user?.role === "admin" && (

                          <button
                            onClick={() => dispatch(clearFeedbacks())}
                            className="px-4 py-2 text-sm bg-red-500 hover:bg-red-600 text-white rounded-lg shadow"
                          >
                            Clear All
                          </button>
                        )}
                      </div>

                      {feedbacks.length === 0 ? (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-gray-600 text-center italic"
                        >
                          No feedback submitted yet 🙁
                        </motion.p>
                      ) : (
                        <div className="space-y-6">
                          {feedbacks.map((fb, index) => (
                            <motion.div
                              key={fb.id}
                              initial={{ opacity: 0, y: 30 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="p-6 bg-white rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl transition"
                            >
                              <div className="flex justify-between items-center">
                                <h3 className="font-bold text-xl text-gray-800">{fb.name}</h3>
                                <span className="text-sm text-gray-500">
                                  ID: <span className="font-medium">{fb.servicePersonId}</span>
                                </span>
                              </div>

                              <p className="text-gray-600 mt-1">
                                Service Person:{" "}
                                <span className="font-semibold text-blue-600">
                                  {fb.servicePerson}
                                </span>
                              </p>


                              <div className="flex items-center mt-2">
                                {Array.from({ length: fb.rating }, (_, i) => (
                                  <span key={i} className="text-yellow-500 text-lg">★</span>
                                ))}
                                {Array.from({ length: 5 - fb.rating }, (_, i) => (
                                  <span key={i} className="text-gray-300 text-lg">★</span>
                                ))}
                                <span className="ml-2 text-sm text-gray-500">
                                  {fb.rating} / 5
                                </span>
                              </div>


                              <p className="mt-3 text-gray-700 leading-relaxed">
                                “{fb.feedback}”
                              </p>
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="text-white mt-6 flex justify-end gap-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 font-medium rounded-lg text-sm px-5 py-2.5"
                  >
                    <Link to="/enquiry" className="flex gap-1.5">
                      Book now
                      <svg
                        className="relative top-1 rtl:rotate-180 w-3.5 h-3.5 ms-2"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 14 10"
                      >
                        <path
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M1 5h12m0 0L9 1m4 4L9 9"
                        />
                      </svg>
                    </Link>
                  </button>
                </motion.div>
                )}

              </AnimatePresence>

            </motion.div>

          ))}
        </div>
      )}

    </div >


  );
}
