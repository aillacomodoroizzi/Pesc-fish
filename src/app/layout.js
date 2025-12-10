import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/footer";

export const metadata = {
  title: "Pesc Fish",
  description: "Loja de pesca online",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header></Header>
        <main>{children}</main>
        <Footer></Footer>
      </body>
    </html>
  );
}
