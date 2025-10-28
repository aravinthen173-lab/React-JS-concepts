import React, { useState } from "react";
import * as Yup from "yup";
import "bootstrap/dist/css/bootstrap.min.css";

const FormValidateYUP = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        dob: "",
        password: "",
        confirmPassword: "",
        phoneNumber: "",
    });

    const [errors, setErrors] = useState({});

    const validationSchema = Yup.object({
        name: Yup.string().required("Name is required"),
        email: Yup.string().email("Invalid email").required("Email is required"),
        dob: Yup.date().required("Date of birth is required"),
        password: Yup.string()
            .required("Password is required")
            .min(8, "Password must be at least 8 characters"),
        confirmPassword: Yup.string()
            .oneOf([Yup.ref("password")], "Passwords must match")
            .required("Confirm password is required"),
        phoneNumber: Yup.string()
            .matches(/^\d{10}$/, "Phone number must be 10 digits")
            .required("Phone number is required"),
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await validationSchema.validate(formData, { abortEarly: false });
              alert("Form Sumitted Successfully!!")
            console.log("Form Submitted", formData);
            
            setFormData({
                name: "",
                email: "",
                dob: "",
                password: "",
                confirmPassword: "",
                phoneNumber: "",
            })
        } catch (error) {
            const newErrors = {};
            error.inner.forEach((err) => {
                newErrors[err.path] = err.message;
            });
            setErrors(newErrors);
        }

    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    return (
        <form className="container mt-5" onSubmit={handleSubmit}>
            <div className="mb-3">
                <label className="form-label">Name:</label>
                <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                />
                {errors.name && <div className="text-danger">{errors.name}</div>}
            </div>
            <div className="mb-3">
                <label className="form-label">Email:</label>
                <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                />
                {errors.email && <div className="text-danger">{errors.email}</div>}
            </div>
            <div className="mb-3">
                <label className="form-label">Date of Birth:</label>
                <input
                    type="date"
                    name="dob"
                    className="form-control"
                    value={formData.dob}
                    onChange={handleChange}
                />
                {errors.dob && <div className="text-danger">{errors.dob}</div>}
            </div>
            <div className="mb-3">
                <label className="form-label">Password:</label>
                <input
                    type="password"
                    name="password"
                    className="form-control"
                    value={formData.password}
                    onChange={handleChange}
                />
                {errors.password && <div className="text-danger">{errors.password}</div>}
            </div>
            <div className="mb-3">
                <label className="form-label">Confirm Password:</label>
                <input
                    type="password"
                    name="confirmPassword"
                    className="form-control"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                />
                {errors.confirmPassword && (
                    <div className="text-danger">{errors.confirmPassword}</div>
                )}
            </div>
            <div className="mb-3">
                <label className="form-label">Phone Number:</label>
                <input
                    type="text"
                    name="phoneNumber"
                    className="form-control"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                />
                {errors.phoneNumber && (
                    <div className="text-danger">{errors.phoneNumber}</div>
                )}
            </div>
            <button type="submit" className="btn btn-primary">Submit</button>
        </form>
    );
};

export default FormValidateYUP;