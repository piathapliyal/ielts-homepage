import { useState } from "react";
import { Link } from "react-scroll";


const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);


  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-md sticky top-0 z-50">
     
      <h1 className="text-2xl font-bold text-blue-600">IELTS Mastery</h1>

      
      <div className="hidden md:flex space-x-8 font-medium">
        <a href="#home" className="hover:text-blue-600">Home</a>
        <a href="#courses" className="hover:text-blue-600">Courses</a>
        <a href="#about" className="hover:text-blue-600">About</a>
        <a href="#contact" className="hover:text-blue-600">Contact</a>
      </div>

      
      <button
        className="md:hidden text-2xl"
        onClick={toggleMenu}
      >
        ☰
      </button>

    
      {isMenuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-center py-5 space-y-4 md:hidden">
          <Link
  to="home"
  smooth={true}
  duration={600}
  className="hover:text-blue-600 cursor-pointer"
>
  Home
</Link>

<Link
  to="courses"
  smooth={true}
  duration={600}
  className="hover:text-blue-600 cursor-pointer"
>
  Courses
</Link>

<Link
  to="about"
  smooth={true}
  duration={600}
  className="hover:text-blue-600 cursor-pointer"
>
  About
</Link>

<Link
  to="contact"
  smooth={true}
  duration={600}
  className="hover:text-blue-600 cursor-pointer"
>
  Contact
</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;