import { useState } from "react";
import toast from "react-hot-toast";
import emailjs from "@emailjs/browser";
const initialForm = { name: "", email: "", subject: "", message: "" };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 3) {
    errors.name = "Please enter your name (at least 3 characters)";
  }
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address";
  }
  if (values.subject.trim().length < 3) {
    errors.subject = "Please enter a subject (at least 3 characters)";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Your message should be at least 10 characters";
  }
  return errors;
}

function Form() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear the error of the field as soon as the user starts fixing it
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    try {
      setLoading(true);

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      );

      toast.success("Message sent successfully!");
      setForm(initialForm);
      setErrors({});
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="container py-5">
        <div className="row py-5">
          <h2 className="zay-text text-center mb-5">We'd Love to Hear From You</h2>
          <form className="col-md-9 m-auto" onSubmit={handleSubmit} noValidate>
            <div className="row">
              <div className="form-group col-md-6 mb-3">
                <label htmlFor="name">Name:</label>
                <input
                  type="text"
                  className={`form-control mt-1 ${errors.name ? "is-invalid" : ""}`}
                  id="name"
                  name="name"
                  placeholder="Name"
                  value={form.name}
                  onChange={handleChange}
                />
                {errors.name && (
                  <div className="invalid-feedback">{errors.name}</div>
                )}
              </div>
              <div className="form-group col-md-6 mb-3">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  className={`form-control mt-1 ${errors.email ? "is-invalid" : ""}`}
                  id="email"
                  name="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <div className="invalid-feedback">{errors.email}</div>
                )}
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                className={`form-control mt-1 ${errors.subject ? "is-invalid" : ""}`}
                id="subject"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
              />
              {errors.subject && (
                <div className="invalid-feedback">{errors.subject}</div>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="message">Message</label>
              <textarea
                className={`form-control mt-1 ${errors.message ? "is-invalid" : ""}`}
                id="message"
                name="message"
                placeholder="Message"
                rows={8}
                value={form.message}
                onChange={handleChange}
              />
              {errors.message && (
                <div className="invalid-feedback">{errors.message}</div>
              )}
            </div>

            <div className="row">
              <div className="col text-end mt-2">
                <button
                  type="submit"
                  className="btn btn-success btn-lg px-3"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Let's Talk"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Form;
