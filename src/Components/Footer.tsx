
const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-blue-600 text-white text-center py-8 mt-10"
    >
      <p>&copy; {new Date().getFullYear()} IELTS Mastery. All rights reserved.</p>

      <div className="mt-3 space-x-4">
        <a href="#home" className="hover:underline">Home</a>
        <a href="#courses" className="hover:underline">Courses</a>
        <a href="#contact" className="hover:underline">Contact</a>
      </div>
    </footer>
  );
};

export default Footer;
