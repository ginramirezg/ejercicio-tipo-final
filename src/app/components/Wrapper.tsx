import { ReactNode } from "react";
import Navbar from "./Navbar";

const Wrapper = ({ children }: { children: ReactNode }) => {
  return (
    <div className="Wrapper">
      <header className="Header">
        <h1>Star Wars App</h1>
        <Navbar />
      </header>

      <main className="Main">
        {children}
      </main>

      <footer className="Footer">
        <p></p>
      </footer>
    </div>
  );
};

export default Wrapper;