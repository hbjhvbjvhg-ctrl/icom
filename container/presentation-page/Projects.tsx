"use client";
import { useRef } from "react";
import { ProjectCard, Tags } from "@/components";
import { project1, project2, project3, project4, project5, project6 } from "@/public";

const telecomProjects = [
  {
    id: 1,
    title: "Fiber Network Modernization",
    src: project1,
    href: "/case/",
    links: [
      { id: 1, title: "FTTH", href: "/services" },
      { id: 2, title: "Backbone", href: "/services" },
      { id: 3, title: "SLA", href: "/services" },
    ],
  },
  {
    id: 2,
    title: "SD‑WAN for Multi‑site Enterprise",
    src: require("@/public/project2.webp").default,
    href: "/case/",
    links: [
      { id: 1, title: "SD‑WAN", href: "/services" },
      { id: 2, title: "QoS", href: "/services" },
      { id: 3, title: "Zero‑Touch", href: "/services" },
    ],
  },
  {
    id: 3,
    title: "5G Private Network Pilot",
    src: require("@/public/project3.webp").default,
    href: "/case/",
    links: [
      { id: 1, title: "5G", href: "/services" },
      { id: 2, title: "Edge", href: "/services" },
      { id: 3, title: "MEC", href: "/services" },
    ],
  },
  {
    id: 4,
    title: "Cloud PBX & Contact Center",
    src: require("@/public/project4.webp").default,
    href: "/case/",
    links: [
      { id: 1, title: "VoIP", href: "/services" },
      { id: 2, title: "SBC", href: "/services" },
      { id: 3, title: "CCaaS", href: "/services" },
    ],
  },
  {
    id: 5,
    title: "SOC‑as‑a‑Service for Telco",
    src: require("@/public/project5.webp").default,
    href: "/case/",
    links: [
      { id: 1, title: "SOC", href: "/services" },
      { id: 2, title: "SIEM", href: "/services" },
      { id: 3, title: "24/7", href: "/services" },
    ],
  },
  {
    id: 6,
    title: "Contact Center Rollout (250 seats)",
    src: require("@/public/project6.webp").default,
    href: "/case/",
    links: [
      { id: 1, title: "IVR", href: "/services" },
      { id: 2, title: "Omnichannel", href: "/services" },
      { id: 3, title: "Analytics", href: "/services" },
    ],
  },
];

export default function Projects() {
  const container = useRef(null);
  return (
    <div className="w-full" ref={container}>
      <section className="w-full relative z-30 padding-y rounded-t-[20px] bg-background">
        <div className="padding-x">
          <h2 className="sub-heading font-normal font-NeueMontreal text-secondry">
            Selected engagements in networking, voice and security.
          </h2>
        </div>
        <div className="w-full flex justify-between gap-y-[50px] padding-x padding-y flex-wrap">
          {telecomProjects.map((item) => (
            <div className="w-[49%] sm:w-full xm:w-full" key={item.id}>
              <div className="flex gap-x-[10px] items-center pb-[10px]">
                <span className="w-[10px] h-[10px] rounded-full bg-primary" />
                <h1 className="small-text uppercase font-medium font-NeueMontreal text-secondry">
                  {item.title}
                </h1>
              </div>
              <ProjectCard item={item} />
              <div className="flex flex-wrap items-center gap-[10px] mt-[20px]">
                {item.links.map((link) => (
                  <Tags bgcolor="#E30613" item={link} key={link.id} className="text-white" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
