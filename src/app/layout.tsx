import "./globals.css";
import Wrapper from "./components/Wrapper";

export const metadata = {
  title: "Star Wars App",
  description: "Aplicación de personajes de Star Wars",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="es">
      <body>
        <Wrapper>
          {children}
        </Wrapper>
      </body>
    </html>
  );
};

export default RootLayout;