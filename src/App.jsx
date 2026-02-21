import React, { useState } from "react";
import emailjs from "@emailjs/browser";

export default function App() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.send(
      "service_0lmhb6s",       // Service ID
      "template_dcejvtd",     // Template ID
      {
        from_name: form.name,
        from_email: form.email,
        message: form.message
      },
      "i18IYuLI7qkxSY_vA"     // Public Key
    )
    .then(() => {
      alert("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    })
    .catch(() => {
      alert("Failed to send message");
    });
  };

  return (
    <div style={{
      background:"#0f172a",
      color:"white",
      minHeight:"100vh",
      padding:"40px",
      textAlign:"center"
    }}>

      <img
        src="/profile.jpg"
        width="150"
        style={{borderRadius:"50%"}}
      />

      <h1>Priyanshu Dongre</h1>

      <h3>Full Stack Developer | Email Marketing Specialist</h3>

      <a href="/resume.pdf" download>
        <button style={{margin:"10px", padding:"10px"}}>
          Download Resume
        </button>
      </a>

      <h2>Contact Me</h2>

      <form onSubmit={sendEmail}>

        <input
          placeholder="Your Name"
          value={form.name}
          onChange={(e)=>setForm({...form,name:e.target.value})}
          required
        />

        <br/><br/>

        <input
          placeholder="Your Email"
          value={form.email}
          onChange={(e)=>setForm({...form,email:e.target.value})}
          required
        />

        <br/><br/>

        <textarea
          placeholder="Message"
          value={form.message}
          onChange={(e)=>setForm({...form,message:e.target.value})}
          required
        />

        <br/><br/>

        <button type="submit">
          Send Message
        </button>

      </form>

    </div>
  );
}