import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveEnquiry } from '../services/enquiryService';

function Cta({ data }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(
    data.fields.reduce((acc, f) => ({ ...acc, [f.name]: '' }), {})
  );
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const result = await saveEnquiry({
        type: 'cta',
        ...formData,
      });
      if (!result.ok) {
        alert(result.error || 'Could not save. Please try again.');
        return;
      }
      navigate('/demo');
    } catch (err) {
      alert(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="cta">
        <div>
          <h2>{data.title}</h2>
          <p>{data.copy}</p>
        </div>
        <form className="cta-form" onSubmit={handleSubmit}>
          {data.fields.map((field) => (
            <input
              key={field.name}
              type={field.type}
              name={field.name}
              value={formData[field.name] ?? ''}
              onChange={handleChange}
              placeholder={field.placeholder}
              required
            />
          ))}
          <button type="submit" disabled={submitting}>
            {submitting ? 'Submitting…' : data.button}
          </button>
        </form>
      </div>
    </section>
  );
}

export default Cta;
