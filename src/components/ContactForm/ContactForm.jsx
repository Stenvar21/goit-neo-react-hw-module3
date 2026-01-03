import { Formik, Form, Field, ErrorMessage } from "formik";
import styles from "./ContactForm.module.css";
import * as Yup from "yup";
import { useId } from "react";

const FeedbackSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "Too short")
    .max(50, "Too long")
    .required("Required"),
  number: Yup.string()
    .min(3, "Too short")
    .max(50, "Too long")
    .required("Required"),
});

const initialValues = {
  name: "",
  number: "",
};

const ContactForm = ({ addContact }) => {
  const nameField = useId();
  const numberField = useId();
  const handleSubmit = (values, actions) => {
    addContact(values);
    actions.resetForm();
  };

  return (
    <div>
      <Formik
        initialValues={initialValues}
        onSubmit={handleSubmit}
        validationSchema={FeedbackSchema}
      >
        <Form className={styles.form}>
          <div className={styles.field}>
            <label htmlFor={nameField} className={styles.label}>
              Name
            </label>
            <Field type="text" name="name" id={nameField} />
            <ErrorMessage
              name="name"
              component="span"
              className={styles.error}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor={numberField} className={styles.label}>
              Number
            </label>
            <Field type="text" name="number" id={numberField} />
            <ErrorMessage
              name="number"
              component="span"
              className={styles.error}
            />
          </div>
          <button type="submit" className={styles.button}>
            Add contact
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default ContactForm;
