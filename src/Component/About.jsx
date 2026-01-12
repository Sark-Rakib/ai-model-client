import React from "react";

const About = () => {
  return (
    <div className="bg-gray-100 w-11/12 mx-auto mt-10 p-5 rounded dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen">
      <title>AI Model | About Us</title>
      {/* Hero / Intro */}
      <section className="py-16 text-center px-4 bg-purple-500 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About AI Models</h1>
        <p className="max-w-2xl mx-auto text-lg">
          AI models are systems built to mimic human intelligence using
          algorithms and neural networks. They learn from vast datasets to make
          predictions, recognize images, generate text, and more.
        </p>
      </section>

      {/* What is AI */}
      <section className="py-12 px-4 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4">
          What is Artificial Intelligence?
        </h2>
        <p className="text-gray-700 dark:text-gray-300">
          Artificial Intelligence enables machines to perform tasks that usually
          require human intelligence, such as problem-solving, learning, and
          decision-making. AI models power innovations in healthcare, autonomous
          vehicles, finance, and creative industries.
        </p>
      </section>

      {/* How AI Models Work */}
      <section className="py-12 px-4 max-w-4xl mx-auto text-center bg-gray-200 dark:bg-gray-800 rounded-lg shadow-lg">
        <h2 className="text-3xl font-semibold mb-4">How AI Models Work</h2>
        <p className="text-gray-700 dark:text-gray-200">
          AI models are trained on large datasets using mathematical algorithms
          and neural networks. They identify patterns, make predictions, and
          improve over time through continuous learning.
        </p>
      </section>

      {/* Applications of AI */}
      <section className="py-12 px-4 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-4">Applications</h2>
        <p className="text-gray-700 dark:text-gray-300">
          AI models are used in various fields such as healthcare for disease
          prediction, finance for fraud detection, autonomous vehicles for
          navigation, and creative industries for content generation.
        </p>
      </section>

      {/* Closing Statement */}
      <section className="py-12 px-4 max-w-4xl mx-auto text-center bg-purple-500 text-white rounded-lg shadow-lg">
        <h2 className="text-3xl font-semibold mb-4">The Future of AI</h2>
        <p>
          AI models are transforming the world. By learning and adapting, they
          enable smarter solutions, automation, and innovations that impact our
          daily lives and industries globally.
        </p>
      </section>
    </div>
  );
};

export default About;
