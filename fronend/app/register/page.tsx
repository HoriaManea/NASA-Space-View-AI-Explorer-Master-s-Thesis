"use client";

import { useState } from "react";

import Link from "next/link";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  console.log(email, password);

  return <form className="flex flex-col max-w-xl justify-center gap-6"></form>;
}
