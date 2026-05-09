"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { FaXmark } from "react-icons/fa6";

export const Sheet = Dialog.Root;
export const SheetTrigger = Dialog.Trigger;
export const SheetClose = Dialog.Close;
export const SheetTitle = Dialog.Title;
export const SheetDescription = Dialog.Description;

export function SheetContent({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-stone-950/65 backdrop-blur-md data-[state=closed]:animate-out data-[state=open]:animate-in" />
      <Dialog.Content
        className={`brand-surface fixed right-0 top-0 z-50 flex h-dvh w-[min(88vw,380px)] flex-col border-l border-stone-200 p-4 shadow-2xl outline-none data-[state=closed]:animate-out data-[state=open]:animate-in dark:border-stone-800 ${className}`}
      >
        {children}
        <Dialog.Close className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-950 transition hover:border-stone-950 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-50">
          <FaXmark aria-hidden="true" />
          <span className="sr-only">Close menu</span>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  );
}
