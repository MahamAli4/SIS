import Link from "next/link";
import Image from "next/image";
import Menu from "../component/Menu";
import Navbar from "../component/Navbar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="h-screen flex">
      {/* left side  */}
      <div className="w-[14%] md:w[8%] lg:w-[16%] xl:w[14%] bg-white border-r border-gray-200 flex flex-col">
        <Link href="/" className="flex items-center gap-2 justify-center lg:justify-start p-4">
          <Image src="/logo.png" alt="logo" width={32} height={32} />
          <span className="hidden lg:block">School Mangment</span>
        </Link>
        <Menu />

      </div>

      {/* right side  */}
      <div className="w-[86%] md:w[92%] lg:w-[84%] xl:w-[86%] bg-[#f7f8fa] overflow-scroll">
        <Navbar />
        {children}
      </div>
    </div>
  );
}
