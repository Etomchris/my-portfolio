import React from 'react'
import './Contact.css'

const Contact = () => {

  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "92bdbe2e-e446-44d4-933f-b261cd6a8182");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className='contact'>
      <form onSubmit={onSubmit}>
        <input type="text" name='name' placeholder='Name' required/>
        <input type="email" name='email' placeholder='Email' required/>
        <textarea name="message" rows="10" placeholder='Message' required></textarea>
        <button className='btn'>Let's Connect</button>
      </form>
      <span>{result}</span>
    </div>
  )
}

export default Contact
