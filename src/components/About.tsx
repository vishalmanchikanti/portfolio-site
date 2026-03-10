import React, { useRef } from "react";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const About: React.FC = () => {
  const aboutRef = useRef<HTMLElement | null>(null);

  return (
<section
      ref={aboutRef}
      id="about"
      className={`${inter.className} w-full max-w-4xl mx-auto px-6 py-20`}
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-center font-extrabold mb-6 tracking-tight leading-tight">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
          Know About Me...
        </span>
      </h2>

      <p className="text-lg leading-relaxed text-gray-400 dark:text-gray-500">
        I&apos;m a dedicated
        <span className="text-emerald-400 font-semibold">
          {" "}
          full-stack engineer
        </span>
        {" "}with a Master&apos;s degree in Computer Science from Texas Tech
        University. I specialize in building
        <span className="text-emerald-400 font-semibold"> scalable</span> and
        <span className="text-emerald-400 font-semibold"> reliable</span> enterprise
        applications that optimize complex business operations and handle high-volume transactions.
        <br />
        <br />
        My frontend experience revolves around crafting intuitive user interfaces using
        <span className="text-emerald-400 font-semibold"> React.js</span> and
        <span className="text-emerald-400 font-semibold"> TypeScript</span>. 
        On the backend, I architect secure, HIPAA-compliant microservices with
        <span className="text-emerald-400 font-semibold"> Java</span> and
        <span className="text-emerald-400 font-semibold"> Spring Boot</span>,
        paired with relational databases like
        <span className="text-emerald-400 font-semibold"> PostgreSQL</span>. 
        I also bring hands-on experience modernizing internal tools with
        <span className="text-emerald-400 font-semibold"> SAP</span> and deploying resilient systems via
        <span className="text-emerald-400 font-semibold"> AWS</span> and
        <span className="text-emerald-400 font-semibold"> Docker</span>.
        <br />
        <br />
        Having driven technical solutions across
        <span className="text-emerald-400 font-semibold"> healthcare</span>, 
        <span className="text-emerald-400 font-semibold"> financial</span>, and academic sectors, I&apos;m passionate about solving
        <span className="text-emerald-400 font-semibold">
          {" "}
          real-world challenges
        </span>
        , streamlining data workflows, and delivering highly available software that creates measurable value for users and organizations.
      </p>
    </section>
  );
};

export default About;
