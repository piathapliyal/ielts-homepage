

const features = [
  {
    title: "Speaking Practice",
    description: "Daily speaking sessions following real exam patterns.",
  },
  {
    title: "AI Band Score",
    description: "Get instant feedback on your writing and speaking.",
  },
  {
    title: "Mock Tests",
    description: "Full-length mock tests to build your confidence.",
  },
  {
    title: "1-on-1 Mentorship",
    description: "Personalized sessions from certified IELTS trainers.",
  },
];

const Features = () => {
  return (
    <section id="courses" className="py-16 px-6 md:px-16 bg-white text-center">
      <h3 className="text-3xl font-bold mb-10 text-gray-800">
        Our Key Features
      </h3>

      <div className="grid gap-8 md:grid-cols-4">
        {features.map((item, index) => (
          <div
            key={index}
            className="p-6 border rounded-xl shadow hover:shadow-lg transition bg-gray-50"
          >
            <h4 className="font-semibold text-xl mb-2 text-blue-600">
              {item.title}
            </h4>
            <p className="text-gray-600">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
