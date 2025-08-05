import React from "react";
import ServiceCard from "../components/ServiceCard";
import services from "../data/services.json";

export default function Services() {
  return (
    <div>
      <h1>Our Services</h1>
      <div className="service-list">
        {services.map((service, index) => (
          <ServiceCard key={index} {...service} />
        ))}
      </div>
    </div>
  );
}
