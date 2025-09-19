const About = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-6">About Us</h1>
      <img
        src="/about.jpg"
        alt="About"
        className="mx-auto rounded shadow-md width-300 hight-300"
      />
      <p className="mt-4">We are passionate about building modern web apps using Next.js and Tailwind CSS.</p>
    </div>
  );
};

export default About;
