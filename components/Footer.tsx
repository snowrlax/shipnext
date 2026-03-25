import Link from "next/link";
import config from "@/config";

export default function Footer() {
  return (
    <footer className="footer footer-horizontal bg-base-200 text-base-content p-10">
      <nav>
        <h6 className="footer-title">Product</h6>
        <Link href="#features" className="link link-hover">Features</Link>
        <Link href="#pricing" className="link link-hover">Pricing</Link>
        <Link href="#faq" className="link link-hover">FAQ</Link>
      </nav>
      <nav>
        <h6 className="footer-title">Legal</h6>
        <Link href="/tos" className="link link-hover">Terms of Service</Link>
        <Link href="/privacy" className="link link-hover">Privacy Policy</Link>
      </nav>
      <aside>
        <p>
          Copyright &copy; {new Date().getFullYear()} {config.appName}. All
          rights reserved.
        </p>
      </aside>
    </footer>
  );
}
