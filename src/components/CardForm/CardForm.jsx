import React from 'react';
import { useFormik } from 'formik';
import InputField from "../UI/InputField";

const CardForm = ({ onFormSubmit, onValuesChange }) => {
  const formik = useFormik({
    initialValues: {
      name: '',
      number: '',
      mm: '',
      yy: '',
      cvc: '',
    },
    validate: (values) => {
      const errors = {};

   
      if (!values.name.trim()) {
        errors.name = "Can't be blank";
      }

    
      const rawNumber = values.number.replace(/\s/g, ''); 
      if (!values.number) {
        errors.number = "Can't be blank";
      } else if (!/^\d+$/.test(rawNumber)) {
        errors.number = "Wrong format, numbers only";
      } else if (rawNumber.length < 16) {
        errors.number = "Must be 16 digits";
      }


      if (!values.mm) {
        errors.mm = "Can't be blank";
      } else if (!/^\d+$/.test(values.mm) || Number(values.mm) < 1 || Number(values.mm) > 12) {
        errors.mm = "Invalid month";
      }


      if (!values.yy) {
        errors.yy = "Can't be blank";
      } else if (!/^\d+$/.test(values.yy)) {
        errors.yy = "Invalid year";
      }

      
      if (!values.cvc) {
        errors.cvc = "Can't be blank";
      } else if (!/^\d+$/.test(values.cvc) || values.cvc.length < 3) {
        errors.cvc = "Must be 3 digits";
      }

      return errors;
    },
    onSubmit: (values) => {
      onFormSubmit();
    },
  });

  React.useEffect(() => {
    onValuesChange(formik.values);
  }, [formik.values, onValuesChange]);


  const handleNumberChange = (e) => {
    const value = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
    formik.setFieldValue('number', value);
  };

  return (
    <form onSubmit={formik.handleSubmit} className="card-form" noValidate>
      <InputField
        label="CARDHOLDER NAME"
        type="text"
        name="name"
        placeholder="e.g. Jane Appleseed"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        touched={formik.touched.name}
        error={formik.errors.name}
      />

      <InputField
        label="CARD NUMBER"
        type="text"
        name="number"
        maxLength="19" 
        placeholder="e.g. 1234 5678 9123 0000"
        value={formik.values.number}
        onChange={handleNumberChange}
        onBlur={formik.handleBlur}
        touched={formik.touched.number}
        error={formik.errors.number}
      />

      <div className="form-row">
        <div className="date-block">
          <label className="input-label">EXP. DATE (MM/YY)</label>
          <div className="date-inputs">
            <input
              type="text"
              name="mm"
              maxLength="2"
              placeholder="MM"
              className={`input-field ${(formik.touched.mm && formik.errors.mm) ? 'input-error' : ''}`}
              value={formik.values.mm}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <input
              type="text"
              name="yy"
              maxLength="2"
              placeholder="YY"
              className={`input-field ${(formik.touched.yy && formik.errors.yy) ? 'input-error' : ''}`}
              value={formik.values.yy}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
          </div>
          {((formik.touched.mm && formik.errors.mm) || (formik.touched.yy && formik.errors.yy)) && (
            <p className="error-text">
              {formik.errors.mm || formik.errors.yy}
            </p>
          )}
        </div>

   
        <div className="cvc-block">
          <InputField
            label="CVC"
            type="text"
            name="cvc"
            maxLength="3"
            placeholder="e.g. 123"
            value={formik.values.cvc}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            touched={formik.touched.cvc}
            error={formik.errors.cvc}
          />
        </div>
      </div>

      <button type="submit" className="btn-submit">Confirm</button>
    </form>
  );
};

export default CardForm;