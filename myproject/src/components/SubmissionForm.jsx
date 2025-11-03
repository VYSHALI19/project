import React, { useState } from 'react';

const SubmissionForm = () => {
  const [submission, setSubmission] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit the form data
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea value={submission} onChange={(e) => setSubmission(e.target.value)} />
      <button type="submit">Submit</button>
    </form>
  );
};
export default SubmissionForm;
