"use client";

import React from "react";
import photo from "@/public/AdminDashboardView.png";
import { useLanguage } from "../context/LanguageContext";
import UsersRole from "./UsersRole";

export default function UsersAdmins() {
  const { dict } = useLanguage();
  return <UsersRole tone="blue" copy={dict.users.admin} image={photo} icons={["chart-bar", "lock-closed", "scale", "document-text"]} />;
}
