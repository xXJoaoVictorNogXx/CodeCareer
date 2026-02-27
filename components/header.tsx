"use client";
import Image from "next/image";
import Link from "next/link";
import { NavigationMenu } from "./ui/navigation-menu";

export default function Header() {
  return (
    <header className="flex items-center justify-between p-4">
      <Link href={"/"}>
        <Image alt="Logo" src="/logo.png" width={150} height={100} />
      </Link>

      <NavigationMenu className="space-x-4">
        <Link href={"/Overview"} className="hover:text-blue-700 font-medium">
          Inicio
        </Link>
        <Link href={"/Overview"} className="hover:text-blue-700 font-medium">
          Inicio
        </Link>
        <Link href={"/Overview"} className="hover:text-blue-700 font-medium">
          Inicio
        </Link>
      </NavigationMenu>
    </header>
  );
}
