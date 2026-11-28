"use client";

import { Navbar, type NavbarProps } from "@/components/Navbar";

export function Header({ user }: NavbarProps) {
  return <Navbar user={user} />;
}
