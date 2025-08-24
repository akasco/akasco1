export default function ContactPage() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "1rem" }}>
        Contact Us
      </h1>
      <p>If you have any questions, feel free to reach out!</p>

      <form style={{ marginTop: "1.5rem", maxWidth: "400px", display: "flex", flexDirection: "column", gap: "1rem" }}>
        <input type="text" placeholder="Your Name" style={{ padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }} />
        <input type="email" placeholder="Your Email" style={{ padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }} />
        <textarea placeholder="Your Message" rows={5} style={{ padding: "0.5rem", borderRadius: "4px", border: "1px solid #ccc" }} />
        <button type="submit" style={{ padding: "0.5rem", borderRadius: "4px", backgroundColor: "#000", color: "#fff" }}>
          Send Message
        </button>
      </form>
    </div>
  );
}
