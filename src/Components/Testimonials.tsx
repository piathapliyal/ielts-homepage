
const testimonials = [
  {
    name: "Priyanka Thapliyal",
    comment: "Scored Band 8! The AI feedback was incredibly accurate.",
  },
  {
    name: "Isaac Newton",
    comment: "The mock tests felt just like the real exam!",
  },
  {
    name: "Narendra Singh Modi",
    comment: "Best mentors and community support. Highly recommend!",
  },
];

const Testimonials = () => {
  return (
    <section id="about" className="py-16 px-6 md:px-16 bg-gray-50 text-center">
      <h3 className="text-3xl font-bold mb-10 text-gray-800">
        What Our Students Say
      </h3>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition"
          >
            <p className="text-gray-700 italic mb-3">"{t.comment}"</p>
            <h4 className="font-semibold text-blue-600">{t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
