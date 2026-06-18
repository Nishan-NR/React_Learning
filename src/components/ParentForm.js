import { useState } from "react";
import Form from "./Form";

function ParentForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({ email: "", password: "" });
  };

  return (
    <Form
      formData={formData}
      handleSubmit={handleSubmit}
      handleChange={handleChange}
    />
  );
}

export default ParentForm;