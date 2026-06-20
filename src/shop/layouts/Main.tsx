// src/shop/layouts/main.tsx
import type { ReactNode } from "react"; 

interface MainProps {
  children: ReactNode;
}

export default function Main({ children }: MainProps) {
  return (
    <main className="mx-auto max-w-[1700px] px-4 py-10 sm:px-10">
      {children}
    </main>
  );
}