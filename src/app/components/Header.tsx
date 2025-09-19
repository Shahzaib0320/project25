const Header = () => {
  return (
    <nav className="bg-white shadow p-4 flex justify-center gap-8 text-lg font-medium">
      <a href="/" className="hover:text-blue-500">Home</a>
      <a href="/about" className="hover:text-blue-500">About</a>
      <a href="/contact" className="hover:text-blue-500">Contact</a>
    </nav>
  );
};

export default Header;
