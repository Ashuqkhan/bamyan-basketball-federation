"use server";

import { redirect } from "next/navigation";
import { supabase } from "@/lib/supabase";

const clean = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "").trim().slice(0, max);
const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const phoneOk = (p: string) => /^\+?[\d\s-]{7,20}$/.test(p);

export async function submitInquiry(formData: FormData) {
  // Honeypot: real people never fill this hidden field, bots usually do
  if (formData.get("website")) redirect("/contact?sent=1");

  const name = clean(formData.get("name"), 100);
  const email = clean(formData.get("email"), 200);
  const topic = clean(formData.get("topic"), 20);
  const message = clean(formData.get("message"), 2000);

  if (!name) redirect("/contact?error=Please enter your name.");
  if (!emailOk(email)) redirect("/contact?error=Please enter a valid email.");
  if (!["general", "sponsorship", "media"].includes(topic))
    redirect("/contact?error=Choose a topic.");
  if (message.length < 10) redirect("/contact?error=Please write a longer message.");

  const { error } = await supabase.from("inquiries").insert({
    name,
    email,
    topic,
    organization: clean(formData.get("organization"), 150) || null,
    message,
  });
  if (error) redirect("/contact?error=Could not send. Please try again.");
  redirect("/contact?sent=1");
}

export async function submitRegistration(formData: FormData) {
  if (formData.get("website")) redirect("/register?sent=1");

  const type = clean(formData.get("type"), 20);
  const name = clean(formData.get("full_name"), 100);
  const phone = clean(formData.get("phone"), 30);
  const email = clean(formData.get("email"), 200);

  if (!["player", "coach", "referee", "club"].includes(type))
    redirect("/register?error=Choose what you are registering as.");
  if (!name) redirect("/register?error=Please enter your full name.");
  if (!phone && !email) redirect("/register?error=Enter a phone number or an email.");
  if (phone && !phoneOk(phone)) redirect("/register?error=Phone number looks invalid.");
  if (email && !emailOk(email)) redirect("/register?error=Email looks invalid.");
  if (formData.get("consent") !== "on")
    redirect("/register?error=Please accept the data consent.");

  const { error } = await supabase.from("registrations").insert({
    type,
    full_name: name,
    phone: phone || null,
    email: email || null,
    message: clean(formData.get("message"), 2000) || null,
  });
  if (error) redirect("/register?error=Could not send. Please try again.");
  redirect("/register?sent=1");
}