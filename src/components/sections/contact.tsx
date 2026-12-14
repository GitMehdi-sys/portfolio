"use client";
import React from "react";
import { Mail } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  return (
    <SectionWrapper id="contact" className="min-h-screen max-w-7xl mx-auto ">
      <SectionHeader id='contact' className="relative mb-14" title={
        <>
          LET&apos;S WORK <br />
          TOGETHER
        </>} />
      <div className="grid grid-cols-1 md:grid-cols-2 z-[9999] mx-4">
        <Card className="w-full min-w-0 border-border bg-card/80 text-card-foreground backdrop-blur-sm rounded-xl mt-10 md:mt-20">
          <CardHeader>
            <CardTitle className="text-4xl">Contact Form</CardTitle>
            <CardDescription className="flex flex-col items-start gap-2 pt-2">
              <a
                href={`mailto:${config.email}`}
                className="inline-flex max-w-full items-center gap-2 text-primary underline-offset-4 hover:underline cursor-can-hover"
              >
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
                <span className="break-all">{config.email}</span>
              </a>
              <a
                href={`https://wa.me/${config.whatsapp.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary underline-offset-4 hover:underline cursor-can-hover"
              >
                <SiWhatsapp aria-hidden="true" className="h-4 w-4 shrink-0" />
                WhatsApp {config.whatsapp}
              </a>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
