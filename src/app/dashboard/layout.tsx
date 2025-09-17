"use client";

import { ReactNode } from "react";
import Image from "next/image";
import {
  HomeIcon,
  ClipboardDocumentListIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import { ArrowRightOnRectangleIcon } from "@heroicons/react/20/solid";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg flex flex-col justify-between">
        <div>
          <div className="p-6">
            <Image src="/image.png" width={120} height={40} alt="Logo" />
          </div>
          <nav className="mt-6 space-y-5 px-4">
            <button className="w-full flex py-4 justify-start gap-2.5 px-3.5 bg-blue-600 rounded-xl hover:bg-blue-700">
              <HomeIcon className="h-5 w-5" />
              Transaction
            </button>
            <button className="w-full flex py-4 justify-start gap-2.5 px-3.5 bg-[#EAEAEA] text-black rounded-xl hover:bg-blue-600">
              <ArrowPathIcon className="h-5 w-5" />
              Resend Voucher
            </button>
            <button className="w-full flex py-4 justify-start gap-2.5 px-3.5 bg-[#EAEAEA] text-black rounded-xl hover:bg-blue-600">
              <ClipboardDocumentListIcon className="h-5 w-5" />
              Log Activity
            </button>
          </nav>
        </div>
        <div className="p-6">
          <button
            // variant="ghost"
            className="w-full justify-start gap-2 text-gray-700 hover:text-red-600"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
