import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";

export const Home = lazy(() => import("./Home"));
export const StudentsApp = lazy(() => import("./StudentsApp"));
export const AddForm = lazy(() => import("./AddForm"));
export const UpdateForm = lazy(() => import("./UpdateForm"));
export const SignInSignUp = lazy(() => import("./SignInSignUp"));

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element #root was not found.");
}

createRoot(rootElement).render(
  <StrictMode>
    <Router>
      <ToastContainer position="top-right" autoClose={2000} />
      <Suspense fallback={<p>Loading...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<SignInSignUp />} />
          <Route path="/students" element={<StudentsApp />} />
          <Route path="/add" element={<AddForm />} />
          <Route path="/update/:id" element={<UpdateForm />} />
          <Route path="/logout" element={<Home />} />
        </Routes>
      </Suspense>
    </Router>
  </StrictMode>,
);