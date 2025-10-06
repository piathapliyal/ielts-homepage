import heroImg from "../assets/hero.jpg";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="home"
      className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-16 py-12 bg-gradient-to-r from-gray-50 to-blue-50"
    >
      
      <motion.div
        className="md:w-1/2 text-center md:text-left space-y-5"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
          Achieve Your Dream IELTS Band with Confidence
        </h2>

        <p className="text-gray-600 text-lg">
          Join thousands of students learning with expert mentors and
          AI-powered feedback tools.
        </p>

        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:scale-105 hover:bg-blue-700 transition duration-300">
          Get Started
        </button>
      </motion.div>

      
      <motion.div
        className="md:w-1/2 w-3/4 mx-auto"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <img
          src={heroImg}
          alt="IELTS preparation"
          className="rounded-lg shadow-md"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
