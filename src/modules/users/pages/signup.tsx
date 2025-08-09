import React, { useState } from 'react';

const SignUpPage = () => {
  const [formData, setFormData] = useState({
    name_of_contact_person: '',
    phone_number: '',
    city: '',
    team_name: '',
    number_of_people_in_group: '',
    email: '',
    age_range: '',
    brief_description_of_group: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await fetch(
        'https://script.google.com/macros/s/AKfycbxN4rnHs2FuUkeVkOanLIW3p-dbOXXpcvGR9p9B-iCwWiQHXjwikuUQFnL6Kmt1VMMt/exec',
        {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        },
      );

      alert('Form submitted successfully!');
      setFormData({
        name_of_contact_person: '',
        phone_number: '',
        city: '',
        team_name: '',
        number_of_people_in_group: '',
        email: '',
        age_range: '',
        brief_description_of_group: '',
      });
    } catch (error) {
      alert('Error submitting form.');
      console.error(error);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-4 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Sign Up Form</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name_of_contact_person"
          placeholder="Name of Contact Person"
          value={formData.name_of_contact_person}
          onChange={handleChange}
          required
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="tel"
          name="phone_number"
          placeholder="Phone Number"
          value={formData.phone_number}
          onChange={handleChange}
          required
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
          required
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="text"
          name="team_name"
          placeholder="Team Name"
          value={formData.team_name}
          onChange={handleChange}
          required
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="number"
          name="number_of_people_in_group"
          placeholder="Number of People in Group"
          value={formData.number_of_people_in_group}
          onChange={handleChange}
          required
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full border px-3 py-2 rounded"
        />
        <input
          type="text"
          name="age_range"
          placeholder="Age Range"
          value={formData.age_range}
          onChange={handleChange}
          required
          className="w-full border px-3 py-2 rounded"
        />
        <textarea
          name="brief_description_of_group"
          placeholder="Brief Description of Group"
          value={formData.brief_description_of_group}
          onChange={handleChange}
          rows={4}
          required
          className="w-full border px-3 py-2 rounded"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default SignUpPage;
