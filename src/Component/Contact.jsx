import React from "react";

const Contact = () => {
  return (
    <div className="min-h-screen w-11/12 mx-auto rounded mt-10 bg-gray-100 dark:bg-gray-900 px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <title>AI Model | Contact Us</title>
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white">
            Contact Us
          </h1>
          <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
            Have questions or need help? Feel free to reach out to us. We’re
            always happy to help.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
              Get in Touch
            </h2>

            <p className="text-gray-600 dark:text-gray-300 mb-6">
              You can contact us through the form or using the information
              below.
            </p>

            <div className="space-y-4 text-gray-700 dark:text-gray-300">
              <p>
                📍 <span className="font-medium">Address:</span> Dhaka,
                Bangladesh
              </p>
              <p>
                📧 <span className="font-medium">Email:</span>{" "}
                supportaimodel@gmail.com
              </p>
              <p>
                📞 <span className="font-medium">Phone:</span> +880 1745 762857
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow">
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">
              Send a Message
            </h2>

            <form className="space-y-4">
              <div>
                <label className="block mb-1 text-gray-700 dark:text-gray-300">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>

              <div>
                <label className="block mb-1 text-gray-700 dark:text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-400"
                />
              </div>

              <div>
                <label className="block mb-1 text-gray-700 dark:text-gray-300">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Your Message"
                  className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-purple-400"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
