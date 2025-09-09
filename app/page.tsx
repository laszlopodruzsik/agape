import Home from "./components/sections/home";
import About from "./components/sections/about";
import Services from "./components/sections/services";
import Colleagues from "./components/sections/colleagues";
import Contact from "./components/sections/contact";

export default function Main() {
  return (
    <main className="">
     <Home/>
     <About/>
     <Services/>
     <Colleagues/>
     <Contact/>
    </main>
  );
}
