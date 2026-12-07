import React from "react";
import { Routes, Route } from "react-router-dom";

import Headers from "./Component/Header.jsx";

import Studentdata from "./Pages/Studentdata.jsx";
import AddStudentData from "./Pages/AddStudentData.jsx";
import UserProfile from "./Pages/UserProfile.jsx";
import Signin from "./Pages/Signin.jsx";
import Register from "./Pages/Register.jsx";

const App = () => {
    return (
        <>
            <Headers />

            <Routes>

                <Route
                    path="/"
                    element={<Studentdata />}
                />

                <Route
                    path="/add-student"
                    element={<AddStudentData />}
                />

                <Route
                    path="/student-list"
                    element={<Studentdata />}
                />

                <Route
                    path="/user-profile"
                    element={<UserProfile />}
                />

                <Route
                    path="/signin"
                    element={<Signin />}
                />

                <Route path="/register" element={<Register />} />


            </Routes>
        </>
    );
};

export default App;