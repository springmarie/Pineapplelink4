import "./globals.css";
import Link from "next/link";
export const metadata = { title: "Pineapplelink — Get paid your way", description: "Creator payment links made simple." };
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body><div className="shell"><nav className="nav"><Link className="brand" href="/">pineapple<span>link</span> 🍍</Link><div className="navlinks"><Link href="/dashboard">Dashboard</Link><Link href="/login">Log in</Link><Link className="btn" href="/register">Get started</Link></div></nav>{children}<footer className="footer">© {new Date().getFullYear()} Pineapplelink · Creator payments, made simple. · <Link href="/terms">Terms, Privacy &amp; Policies</Link></footer></div></body></html>;
}
