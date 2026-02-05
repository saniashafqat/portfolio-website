export default function Projects() {
  const projects = [
    {
      name: "Open Account in Bank",
      url: "https://github.com/saniashafqat/muqadas.git",
      description:" Modern banking solutions tailored to your lifestyle." ,
      image: "home-unique.jpg", // yahan project ki image ka path
    },
    {
      name: "Welcome to Flower shop",
      url: "https://github.com/saniashafqat/nadia.git",
      description: " Fresh flowers for every occasion. Delivered with love, arranged with care.",
      image: "contact.jpg",
    },
    {
      name: "Ice-cream Shop",
      url: "https://github.com/saniashafqat/eman.git",
      description: "Experience the ultimate delight in every scoop!.",
      image: "ice-hero.jpg",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <h2 className="text-5xl font-bold mb-10 text-center">My Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <a
            key={index}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="border rounded-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1"
          >
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-bold mb-2">{project.name}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <span className="text-blue-500 font-medium">View on GitHub →</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
