const Contact = () => {
  return (
    <section className="min-h-screen bg-[#111] px-[6%] py-20 text-white">
      <p className="mb-6 text-sm tracking-[3px] text-gray-400">CONTACT US</p>

      <h1 className="max-w-4xl text-5xl font-medium leading-tight md:text-7xl">
        Let's create something amazing together.
      </h1>

      <div className="mt-20 grid gap-16 md:grid-cols-2">
        {/* Contact Information */}
        <div>
          <h2 className="mb-6 text-2xl font-semibold">Get in Touch</h2>

          <p className="mb-8 max-w-md leading-7 text-gray-400">
            Have an idea, project, or question? We'd love to hear from you. Send us a message and
            let's start a conversation.
          </p>

          <div className="space-y-4 text-gray-300">
            <p>Email: hello@example.com</p>
            <p>Phone: +91 12345 67890</p>
            <p>Location: Ahmedabad, India</p>
          </div>
        </div>

        {/* Contact Form */}
        <form className="space-y-6">
          <div>
            <label className="mb-2 block text-sm text-gray-400">Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full border-b border-gray-600 bg-transparent py-3 outline-none transition focus:border-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-400">Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border-b border-gray-600 bg-transparent py-3 outline-none transition focus:border-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-400">Message</label>

            <textarea
              rows="4"
              placeholder="Tell us about your project"
              className="w-full resize-none border-b border-gray-600 bg-transparent py-3 outline-none transition focus:border-white"
            ></textarea>
          </div>

          <button
            type="submit"
            className="rounded-full border border-gray-500 px-8 py-3 transition hover:bg-white hover:text-black"
          >
            Send Message ↗
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
