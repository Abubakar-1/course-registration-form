# **Course Registration Form — React + React Hook Form + Yup**

A simple and structured course registration system built with React.
The app allows users to register for a course by entering their personal details, validating inputs with Yup, and receiving clear error or success feedback.

---

## **Features**

- First Name, Last Name, Email, Age, and Course Selection fields
- Validation using **Yup schema** (required fields, email format, age ≥ 18, course selected)
- Error messages displayed beside each field
- Success message on valid submission
- Clean and responsive layout
- Built with **React Hook Form** for seamless form handling

---

## **What I Learned**

I learned how to build and manage forms in React more effectively using React Hook Form. I also learned how to integrate Yup for schema-based validation, which reduces boilerplate and makes error handling much cleaner. Combining both tools helped me understand how to structure inputs, validate user data cleanly, and streamline the overall form submission process.

Additionally, I learned how to structure form components, manage errors with `formState.errors`, and handle submission logic in a more scalable and predictable way.

---

## **Tech Stack**

- **React**
- **React Hook Form**
- **Yup**
- **@hookform/resolvers**
- **Vite**

---

## **Installation & Setup**

1. Clone the repository:

   ```
   git clone <your-repo-url>
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Start the development server:

   ```
   npm run dev
   ```

---

## **Folder Structure**

```
course-registration-form/
├── src/
│   ├── RegistrationForm.jsx
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
├── package.json
└── vite.config.js
```

---

## **How It Works**

- Validation schema is created using Yup
- `useForm()` from React Hook Form is used to register fields
- `yupResolver()` connects the schema to the form
- Errors are accessed via `formState.errors`
- `handleSubmit()` runs schema validation before form submission
- On success, a success message is shown and the form resets
