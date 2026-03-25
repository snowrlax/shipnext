import Link from "next/link";
import config from "@/config";

export default function Header() {
  return (
    <header className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
            <li><Link href="#features">Features</Link></li>
            <li><Link href="#pricing">Pricing</Link></li>
            <li><Link href="#faq">FAQ</Link></li>
          </ul>
        </div>
        <Link href="/" className="btn btn-ghost text-xl">{config.appName}</Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li><Link href="#features">Features</Link></li>
          <li><Link href="#pricing">Pricing</Link></li>
          <li><Link href="#faq">FAQ</Link></li>
        </ul>
      </div>
      <div className="navbar-end">
        <ButtonSignIn />
      </div>
    </header>
  );
}

function ButtonSignIn() {
  return (
    <Link href={config.auth.loginUrl} className="btn btn-primary btn-sm">
      Sign In
    </Link>
  );
}
