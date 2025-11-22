import "./globals.css";

export const metadata = { 
  title: "Startup NPO",
  description: "Built with AI"
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}