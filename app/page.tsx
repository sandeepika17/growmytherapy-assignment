"use client";

import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "Do you offer virtual therapy sessions?",
      answer:
        "Yes. I provide secure telehealth sessions for clients located in California.",
    },
    {
      question: "What issues do you specialize in?",
      answer:
        "I specialize in anxiety, trauma, burnout, perfectionism, and high internal pressure.",
    },
    {
      question: "What therapy approaches do you use?",
      answer:
        "I integrate CBT, EMDR, mindfulness-based practices, and body-oriented techniques.",
    },
  ];

  return (
    <main>

      {/* NAVIGATION */}
      <header className="navbar">
        <div className="nav-container">
          <div className="logo">Dr. Maya Reynolds, PsyD</div>
          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#focus">Specialties</a>
            <a href="#office">Office</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-text">
          <h1>Therapy in Santa Monica, CA</h1>
          <p>
            Licensed Clinical Psychologist offering in-person and secure
            telehealth therapy for adults navigating anxiety, trauma, and burnout.
          </p>
          <button className="primary-btn">Schedule a Consultation</button>
        </div>

        <div className="hero-image">
          <Image
            src="/doctor.png"
            alt="Dr Maya Reynolds"
            width={500}
            height={650}
            className="hero-img"
          />
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="container narrow">
          <h2>About Dr. Maya Reynolds</h2>
          <p>
            I’m a licensed clinical psychologist based in Santa Monica,
            California, offering therapy for adults who feel overwhelmed by
            anxiety, stress, or lingering effects of past experiences.
          </p>
          <p>
            My work focuses on anxiety, panic, trauma, burnout, and perfectionism.
            I integrate CBT, EMDR, mindfulness-based approaches, and
            body-oriented techniques to support both emotional and physiological healing.
          </p>
        </div>
      </section>

      {/* SPECIALTIES */}
      <section className="section soft-bg" id="focus">
        <h2 className="center">Areas of Focus</h2>

        <div className="focus-grid">

          <div className="focus-card">
            <h3>Anxiety & Panic</h3>
            <p>A safe space to share how you feel.</p>
            <Image
              src="/office1.jpg"
              alt="Office 1"
              width={220}
              height={220}
              className="circle-img"
            />
          </div>

          <div className="focus-card">
            <h3>Trauma & EMDR</h3>
            <p>Working gently toward healing and stability.</p>
            <Image
              src="/office2.webp"
              alt="Office 2"
              width={220}
              height={220}
              className="circle-img"
            />
          </div>

          <div className="focus-card">
            <h3>Burnout</h3>
            <p>It’s okay to slow down and reconnect with yourself.</p>
            <Image
              src="/office3.webp"
              alt="Office 3"
              width={220}
              height={220}
              className="circle-img"
            />
          </div>

        </div>
      </section>

      {/*Our OFFICE */}
      <section className="section" id="office">
        <div className="office-wrapper">

          <h2 className="center">Our Office</h2>

          {/* Two Images Side by Side */}
          <div className="office-images">
            <Image
              src="/off.jpeg"
              alt="Office Interior 1"
              width={450}
              height={350}
            />
            <Image
              src="/off2.jpeg"
              alt="Office Interior 2"
              width={450}
              height={350}
            />
          </div>

          {/* Text Below */}
          <div className="office-text">
            <p><strong>Address:</strong> 123th Street 45 W, Santa Monica, CA 90401</p>

            <p>
              Our Santa Monica office is a quiet, private space designed to feel
              calm and grounding, with natural light and a comfortable,
              uncluttered environment.
            </p>

            <p>
              Clients often share that the space itself helps them feel more at
              ease from the moment they arrive, supporting a sense of safety
              and reflection.
            </p>
          </div>

        </div>
      </section>

      {/* FAQ */}
      <section className="section soft-bg" id="faq">
        <h2 className="center">Frequently Asked Questions</h2>

        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button
                className="faq-question"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              >
                {faq.question}
              </button>
              {openIndex === index && (
                <div className="faq-answer">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h4>Dr. Maya Reynolds, PsyD</h4>
            <p>Licensed Clinical Psychologist</p>
          </div>
          <div>
            <p>Santa Monica, CA</p>
            <p>In-person & Telehealth</p>
          </div>
        </div>
      </footer>

    </main>
  );
}
