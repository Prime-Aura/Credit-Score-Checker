import type { Metadata } from "next";
import "./globals.css";

// Use system fonts instead of Google Fonts to avoid loading issues
const systemFonts = [
  '-apple-system',
  'BlinkMacSystemFont',
  '"Segoe UI"',
  'Roboto',
  '"Helvetica Neue"',
  'Arial',
  'sans-serif'
].join(', ');

export const metadata: Metadata = {
  title: "Credit Score Checker - Secure Credit Analysis",
  description: "Check your credit score securely and get personalized recommendations to improve your financial health.",
  keywords: "credit score, credit report, financial health, credit analysis, TransUnion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen" style={{ fontFamily: systemFonts }}>
        <div className="min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
