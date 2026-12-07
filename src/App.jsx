import React from "react";
import { Routes, Route } from "react-router-dom";

import Headers from "./Component/Header.jsx";

import Studentdata from "./pages/Studentdata.jsx";
import AddStudentData from "./pages/AddStudentData.jsx";
import UserProfile from "./pages/UserProfile.jsx";
import Signin from "./pages/Signin.jsx";
import Register from "./pages/Register.jsx";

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