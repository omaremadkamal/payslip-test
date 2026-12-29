"use client";

import React from "react";
import photo from "@/public/HappyHRProfessional.png";
import { useLanguage } from "../context/LanguageContext";
import UsersRole from "./UsersRole";

export default function UsersHR() {
  const { dict } = useLanguage();
  return <UsersRole imageFirst tone="green" copy={dict.users.hr} image={photo} icons={["calculator", "users", "document-text", "adjustments-horizontal"]} />;
}
