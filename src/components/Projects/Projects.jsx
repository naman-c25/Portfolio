import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import GithubStats from "./GithubStats";
import Particle from "../Particle";
import Reveal from "../Reveal";
import facesync from "../../Assets/Projects/facesync.svg";
import meethub from "../../Assets/Projects/meethub.svg";
import venturestay from "../../Assets/Projects/venturestay.svg";
import careersphere from "../../Assets/Projects/careersphere.svg";

const projects = [
  {
    imgPath: facesync,
    title: "FaceSync",
    tagline: "Face-recognition payment terminal with 1:N identification and anti-spoofing.",
    points: [
      "Built a face-recognition payment terminal with React, Express, and FastAPI doing 1:N identification, refusing near-ties rather than charging the wrong person.",
      "Wired four pretrained models (SCRFD, ArcFace, MediaPipe, MiniFASNet) onto one shared ONNX Runtime for detection, liveness, and anti-spoofing — blocking 4/4 photo and screen attacks on a labelled benchmark.",
      "Encrypted face templates with AES-256-GCM and hashed PINs with scrypt and a server-side pepper, so a stolen database yields neither; 385 tests across Python and Node.",
    ],
    tech: ["React", "Express", "FastAPI", "ONNX Runtime", "MongoDB"],
    ghLink: "https://github.com/naman-c25/FaceSync",
    demoLink: "https://facesync-production.up.railway.app/",
  },
  {
    imgPath: careersphere,
    title: "CareerSphere",
    tagline: "LinkedIn-style social networking platform with server-side PDF resumes.",
    points: [
      "Developed a social networking platform with Next.js and Express, with 20 REST endpoints over five Mongoose models: users, profiles, posts, comments, and connections.",
      "Wired the social feed through Redux Toolkit so posts, likes, comments, and media uploads all update through three reducers, keeping feed state consistent no matter which page triggers the change.",
      "Generated resumes server-side with PDFKit, composing profile, work history, and education into a downloadable file on request.",
    ],
    tech: ["Next.js", "Redux", "MongoDB", "PDFKit"],
    ghLink: "https://github.com/naman-c25/CareerSphere",
    demoLink: "https://career-sphere-five.vercel.app/",
  },
  {
    imgPath: meethub,
    title: "MeetHub",
    tagline: "Peer-to-peer video conferencing app with native WebRTC, no media server.",
    points: [
      "Built a video conferencing app with React and native WebRTC — no SDK and no media server: peers connect directly, and Socket.io only relays the offer/answer/ICE handshake.",
      "Went with a full-mesh topology so each participant streams straight to every other one; latency stays low and server cost stays at zero, though bandwidth grows with room size.",
      "Added screen sharing that falls back to the camera when sharing stops, in-room chat with timestamped history, and auto-generated meeting IDs that are easy to read aloud.",
    ],
    tech: ["React", "WebRTC", "Socket.io", "MongoDB"],
    ghLink: "https://github.com/naman-c25/MeetHub",
    demoLink: "https://meet-hub-2jcd.vercel.app/",
  },
  {
    imgPath: venturestay,
    title: "VentureStay",
    tagline: "Full-stack Airbnb-style house rental listing platform.",
    points: [
      "Built a full-stack house rental listing platform with Express, MongoDB/Mongoose, and server-rendered EJS views using ejs-mate layouts.",
      "Implemented Passport.js local authentication with session persistence via connect-mongo, and Joi schema validation across all listing and review routes.",
      "Integrated Cloudinary and Multer for listing image uploads, with full CRUD for listings/reviews, flash-message feedback, and owner-based authorization middleware.",
    ],
    tech: ["Express", "EJS", "MongoDB", "Cloudinary"],
    ghLink: "https://github.com/naman-c25/VentureStay",
    demoLink: "https://wanderlust-project-uukt.onrender.com/",
  },
];

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <GithubStats />
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {projects.map((project, i) => (
            <Col md={4} className="project-card" key={project.title}>
              <Reveal delay={(i % 3) * 120}>
                <ProjectCard isBlog={false} {...project} />
              </Reveal>
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
