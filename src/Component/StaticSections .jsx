import React from "react";

const StaticSections = () => {
  return (
    <div className="w-11/12 mx-auto my-16 space-y-10 overflow-x-hidden overflow-y-hidden">
      <section
        data-aos="fade-up"
        className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-10 shadow-md"
      >
        <h2 className="text-4xl font-bold text-purple-700 mb-5 text-center">
          About AI Models
        </h2>
        <p className="text-gray-700 text-lg text-center">
          AI models are systems built to mimic human intelligence using
          mathematical algorithms and neural networks. They learn from vast
          datasets to make predictions, generate text, recognize images, and
          even have conversations — like chatbots or virtual assistants. In
          today's world, AI models are the backbone of innovations in areas such
          as healthcare, self-driving cars, financial forecasting, and creative
          content generation.
        </p>
      </section>

      {/*  What is AI Models */}
      <section data-aos="fade-up" className="py-12 px-4 mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-6">
          What are <span className="text-purple-500">AI Models?</span>
        </h2>
        <p className="text-center">
          AI models learn from vast datasets to make predictions, generate text,
          recognize images, and even have conversations — like chatbots or
          virtual assistants. They power innovations in healthcare, self-driving
          cars, finance, and creative content.
        </p>
      </section>

      {/* Features of AI Models */}
      <section
        data-aos="fade-left"
        className="py-12 px-4 bg-gray-100 rounded-xl"
      >
        <h2 className="text-3xl font-semibold text-center text-black mb-8">
          Key <span className="text-purple-500">Features</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mx-auto">
          <div className="p-6 bg-white rounded-lg shadow">
            <h3 className="font-medium text-purple-500 text-xl mb-2">
              Predictive Analytics
            </h3>
            <p className="text-black">
              AI models can analyze data and predict future outcomes with high
              accuracy.
            </p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow">
            <h3 className="font-medium text-purple-500 text-xl mb-2">
              Natural Language Understanding
            </h3>
            <p className="text-black">
              Generate text, translate languages, or answer questions like
              chatbots.
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-700 rounded-lg shadow">
            <h3 className="font-medium text-purple-500 text-xl mb-2">
              Image & Video Recognition
            </h3>
            <p className="text-black">
              Identify objects, faces, and patterns in images and videos
              automatically.
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-700 rounded-lg shadow">
            <h3 className="font-medium text-purple-500 text-xl mb-2">
              Automation
            </h3>
            <p className="text-black">
              AI models automate repetitive tasks to improve productivity.
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-700 rounded-lg shadow">
            <h3 className="font-medium text-purple-500 text-xl mb-2">
              Adaptive Learning
            </h3>
            <p className="text-black">
              Models improve their accuracy over time by learning from new data.
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-700 rounded-lg shadow">
            <h3 className="font-medium text-purple-500 text-xl mb-2">
              Decision Support
            </h3>
            <p className="text-black">
              Assist humans in making faster and better decisions.
            </p>
          </div>
        </div>
      </section>

      {/*  Applications */}
      <section data-aos="fade-up" className="py-12 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-6">
          Application<span className="text-purple-500">s</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6 text-center">
          <div className="p-6 bg-gray-100 dark:bg-gray-700 rounded-lg shadow">
            <h3 className="font-medium text-purple-500 text-xl mb-2">
              Healthcare
            </h3>
            <p className="text-black">
              Diagnose diseases, predict outbreaks, and optimize treatment
              plans.
            </p>
          </div>
          <div className="p-6 bg-gray-100 dark:bg-gray-700 rounded-lg shadow">
            <h3 className="font-medium text-purple-500 text-xl mb-2">
              Autonomous Vehicles
            </h3>
            <p className="text-black">
              Self-driving cars use AI to navigate and detect obstacles.
            </p>
          </div>
          <div className="p-6 bg-gray-100 dark:bg-gray-700 rounded-lg shadow">
            <h3 className="font-medium text-purple-500 text-xl mb-2">
              Finance
            </h3>
            <p className="text-black">
              Predict market trends, detect fraud, and optimize trading
              strategies.
            </p>
          </div>
        </div>
      </section>

      {/*  Highlights */}
      <section
        data-aos="fade-up"
        className="py-12 px-4 bg-purple-500 text-white text-center rounded-xl"
      >
        <h2 className="text-3xl font-semibold mb-6">Highlights</h2>
        <ul className="max-w-xl mx-auto space-y-3">
          <li>✔ AI improves decision-making speed and accuracy</li>
          <li>✔ Reduces repetitive tasks and human error</li>
          <li>✔ Powers innovation across industries</li>
        </ul>
      </section>

      {/* Statistics */}
      <section
        data-aos="fade-up"
        className="py-12 px-4 text-center max-w-6xl mx-auto"
      >
        <h2 className="text-3xl font-semibold text-purple-500 mb-8">
          Statistics
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <h3 className="text-2xl font-bold">100+</h3>
            <p className="text-purple-600">AI Models</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">50+</h3>
            <p className="text-purple-600">Industries Served</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">10M+</h3>
            <p className="text-purple-600">Data Points Processed</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">500K+</h3>
            <p className="text-purple-600">Predictions Made Daily</p>
          </div>
        </div>
      </section>

      {/*  Testimonials */}
      <section
        data-aos="fade-up"
        className="py-12 px-4 bg-gray-200 dark:bg-gray-800 rounded-xl"
      >
        <h2 className="text-3xl text-purple-500 font-semibold text-center mb-8">
          Testimonials
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          <div className="p-6 bg-white text-black rounded-lg shadow">
            “AI models helped us increase our revenue by 25%.” —{" "}
            <span className="text-purple-600">Tech Corp</span>
          </div>
          <div className="p-6 bg-white text-black rounded-lg shadow">
            “Accurate predictions saved time and reduced errors.” —{" "}
            <span className="text-purple-600">HealthPlus</span>
          </div>
        </div>
      </section>

      {/*  Blog / Articles */}
      <section data-aos="fade-up" className="py-12 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-6">
          Latest <span className="text-purple-500">Blogs</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 border border-purple-500 rounded">
            AI Trends in 2026
          </div>
          <div className="p-6 border border-purple-500 rounded">
            Understanding Neural Networks
          </div>
          <div className="p-6 border border-purple-500 rounded">
            Ethics in AI Models
          </div>
        </div>
      </section>

      {/*  FAQ */}
      <section
        data-aos="fade-up"
        className="py-12 px-4 bg-gray-200 max-w-4xl mx-auto rounded-xl"
      >
        <h2 className="text-3xl font-semibold text-center text-black mb-6">
          FA<span className="text-purple-500">Q</span>
        </h2>
        <details className="mb-3 p-4 bg-white rounded-lg shadow">
          <summary className="font-semibold cursor-pointer text-black">
            What is an AI model?
          </summary>
          <p className="mt-2 text-purple-600">
            It's a system designed to mimic human intelligence using algorithms.
          </p>
        </details>
        <details className="mb-3 p-4 bg-white rounded-lg shadow">
          <summary className="font-semibold cursor-pointer text-black">
            Where are AI models used?
          </summary>
          <p className="mt-2 text-purple-600">
            In healthcare, finance, autonomous vehicles, content generation, and
            more.
          </p>
        </details>
      </section>

      {/*  Newsletter */}
      <section data-aos="fade-up" className="py-12 px-4 text-center">
        <h2 className="text-3xl font-semibold mb-4">
          Subscribe to AI <span className="text-purple-500">Updates</span>
        </h2>
        <div className="flex justify-center gap-2 flex-wrap">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded border"
          />
          <button className="px-4 py-2 bg-purple-500 text-white rounded">
            Subscribe
          </button>
        </div>
      </section>

      <section
        data-aos="fade-up"
        className="bg-purple-600 text-white rounded-2xl py-10 px-10 flex flex-col items-center justify-center shadow-lg"
      >
        <h2 className="text-4xl font-bold mb-4">Get Started with AI Models</h2>
        <p className="text-lg text-center mb-4 md:w-2/3">
          Ready to explore and manage your own AI models? Create an account to
          start building, updating, and exploring advanced models today!
        </p>

        <button className="bg-white text-purple-600 font-semibold px-6 py-3 rounded-lg hover:bg-purple-200 transition-all">
          Register or Log In
        </button>
      </section>
    </div>
  );
};

export default StaticSections;
