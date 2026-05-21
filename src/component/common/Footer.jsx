const FooterComponent = () => {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">

        {/* Left */}
        <span className="text-lg font-semibold">
          🏨 Luxury Crown
        </span>

        {/* Center */}
        <span className="text-sm text-gray-400 text-center">
          All Rights Reserved &copy; {new Date().getFullYear()}
        </span>

        {/* Right */}
        <div className="flex gap-4 text-sm">
          <span className="hover:text-blue-400 cursor-pointer">Privacy</span>
          <span className="hover:text-blue-400 cursor-pointer">Terms</span>
          <span className="hover:text-blue-400 cursor-pointer">Contact</span>
        </div>

      </div>
    </footer>
  );
};

export default FooterComponent;