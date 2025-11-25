import { useState } from "react";
import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const schema = Yup.object().shape({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  age: Yup.number()
    .typeError("Age must be a number")
    .min(18, "You must be at least 18")
    .required("Age is required"),
  course: Yup.string().required("Please select a course"),
});

function RegistrationForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = () => {
    setSubmitted(true);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="form-container">
      <h2>Course Registration</h2>

      <label>First Name</label>
      <input type="text" {...register("firstName")} />
      {errors.firstName && <p className="error">{errors.firstName.message}</p>}

      <label>Last Name</label>
      <input type="text" {...register("lastName")} />
      {errors.lastName && <p className="error">{errors.lastName.message}</p>}

      <label>Email</label>
      <input type="email" {...register("email")} />
      {errors.email && <p className="error">{errors.email.message}</p>}

      <label>Age</label>
      <input type="number" {...register("age")} />
      {errors.age && <p className="error">{errors.age.message}</p>}

      <label>Course Selection</label>
      <select {...register("course")}>
        <option value="">-- Select a Course --</option>
        <option value="frontend">Frontend Development</option>
        <option value="backend">Backend Development</option>
        <option value="datascience">Data Science</option>
      </select>
      {errors.course && <p className="error">{errors.course.message}</p>}

      <button type="submit">Submit</button>

      {submitted && <p className="success">Registration successful!</p>}
    </form>
  );
}

export default RegistrationForm;
