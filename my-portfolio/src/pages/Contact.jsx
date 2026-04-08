function Contact() {
  return (
    <section className="contact">

      <h1 className="contact-title">Contact Me</h1>

      <p className="contact-sub">
        Let’s build something amazing together 🚀
      </p>

      <div className="contact-grid">

        <a href="mailto:armaangoa6@email.com" className="contact-box">
          <div className="icon">📧</div>
          <h3>Email</h3>
          <p>armaagoa6@email.com</p>
        </a>

        <a href="www.linkedin.com/in/armaan-jain-5b9993291" target="_blank" className="contact-box">
          <div className="icon">💼</div>
          <h3>LinkedIn</h3>
          <p>Connect with me</p>
        </a>

        <a href="https://github.com/yourprofile" target="_blank" className="contact-box">
          <div className="icon">💻</div>
          <h3>GitHub</h3>
          <p>View my work</p>
        </a>

      </div>

    </section>
  );
}

export default Contact;