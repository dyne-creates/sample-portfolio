import { useState } from "react";
import { Container, Row, Col, Card, Form, Button, Spinner } from "react-bootstrap";
import "../index.css";

const Contact: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const [contactData, setContactData] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setContactData({
      ...contactData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !contactData.fullName.trim() ||
      !contactData.email.trim() ||
      !contactData.message.trim()
    ) {
      alert("Please complete all fields.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(contactData),
      });

      const data = await res.json();

      alert(data.message);

      setContactData({
        fullName: "",
        email: "",
        message: "",
      });
    } catch (error) {
      alert("Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-black text-white min-vh-100 d-flex align-items-center">
      <Container>
        <Row className="justify-content-center">
          <Col lg={6}>
            <Card
              className="border-0 shadow-lg rounded-4"
              style={{ backgroundColor: "#111" }}
            >
              <Card.Body className="p-5">
                <h1 className="fw-bold text-center mb-3">Contact Me</h1>

                <p className="text-secondary text-center mb-4">
                  Have a project, question, or opportunity? Send me a message.
                </p>

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-4">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="fullName"
                      placeholder="Enter full name"
                      value={contactData.fullName}
                      onChange={handleChange}
                      className="bg-dark text-white border-secondary"
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Enter email"
                      value={contactData.email}
                      onChange={handleChange}
                      className="bg-dark text-white border-secondary"
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      name="message"
                      placeholder="Write your message..."
                      value={contactData.message}
                      onChange={handleChange}
                      className="bg-dark text-white border-secondary"
                    />
                  </Form.Group>

                  <Button
                    type="submit"
                    className="w-100 py-2 fw-bold"
                    variant="light"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <Spinner size="sm" className="me-2" />
                        Sending...
                      </>
                    ) : (
                      "Send Message"
                    )}
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;
