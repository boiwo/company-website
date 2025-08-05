import React from "react";
import ServiceCard from "../components/ServiceCard";
import services from "../data/services.json";

export default function Home() {
  return (
    <div>
      <section className="hero">
        <h1>Welcome to MyCompany</h1>
        <p>Your trusted partner in success.</p>
      </section>

      <section className="services">
        <h2>Our Services</h2>
        <div className="service-list">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </section>
    </div>
  );
}
