import myImage from "../assets/myImage.png";

import GithubIcon from "../assets/icons/github.png";
import ReactIcon from "../assets/icons/atom.png";
import HtmlIcon from "../assets/icons/html.png";
import CssIcon from "../assets/icons/css-3.png";
import VscodeIcon from "../assets/icons/vscode.png";
import BootstrapIcon from "../assets/icons/bootstrap.png";
import MongoDBIcon from "../assets/icons/MongoDB_SpringGreen.png";
import JavaScriptIcon from "../assets/icons/java-script.png";
import TypescriptIcon from "../assets/icons/typescript.png";

import { Container, Row, Col, Card, Image } from "react-bootstrap";

export default function About() {
    const tools = [
        { icon: HtmlIcon, title: "HTML", desc: "Website Structure" },
        { icon: CssIcon, title: "CSS", desc: "Style & Layout" },
        { icon: JavaScriptIcon, title: "JavaScript", desc: "Functionality" },
        { icon: TypescriptIcon, title: "TypeScript", desc: "Typed JavaScript" },
        { icon: ReactIcon, title: "React", desc: "Frontend Library" },
        { icon: BootstrapIcon, title: "Bootstrap", desc: "Responsive UI" },
        { icon: VscodeIcon, title: "VS Code", desc: "Code Editor" },
        { icon: GithubIcon, title: "GitHub", desc: "Collaboration Tool" },
        { icon: MongoDBIcon, title: "MongoDB", desc: "Database" },
    ];

    return (
        <section className="bg-black text-white py-5">
            <Container>
                <Row className="align-items-center mb-5">

                    <Col md={5} className="text-center">
                        <Image
                            src={myImage}
                            alt="Profile"
                            fluid
                            roundedCircle
                            className="shadow"
                            style={{
                                width: "280px",
                                border: "4px solid white",
                            }}
                        />
                    </Col>

                    <Col md={7} className="mt-4 mt-md-0">
                        <h1 className="fw-bold mb-3">Digital Identity</h1>

                        <p className="text-secondary fs-5 mb-3">
                            I am a first-year BSIT student passionate about technology,
                            programming, and creating useful digital solutions.
                        </p>

                        <p className="text-secondary mb-3">
                            I am proudly Ifugao, from Baguio City, currently based in
                            La Union. My goal is to continuously improve my skills in
                            web development and software engineering.
                        </p>

                        <p className="text-secondary">
                            Outside coding, I enjoy music and playing instruments like
                            guitar, bass, keyboard, and drums. Creativity in music helps
                            me think better when building projects.
                        </p>
                    </Col>

                </Row>

                <div>
                    <h2 className="fw-bold text-center mb-5">Tools</h2>

                    <Row className="g-4">

                        {tools.map((tool, index) => (
                            <Col md={6} key={index}>
                                <Card
                                    className="border rounded h-100"
                                    style={{
                                        backgroundColor: "#111",
                                        borderColor: "#333",
                                    }}
                                >
                                    <Card.Body className="d-flex align-items-center p-3">

                                        <Image
                                            src={tool.icon}
                                            alt={tool.title}
                                            fluid
                                            style={{
                                                width: "55px",
                                                height: "55px",
                                                objectFit: "contain",
                                                background: "white",
                                                padding: "8px",
                                                borderRadius: "12px",
                                            }}
                                        />

                                        <div className="ms-3">
                                            <h5 className="mb-1 text-white">
                                                {tool.title}
                                            </h5>

                                            <p className="text-secondary mb-0">
                                                {tool.desc}
                                            </p>
                                        </div>

                                    </Card.Body>
                                </Card>
                            </Col>
                        ))}

                    </Row>
                </div>

            </Container>
        </section>
    );
}