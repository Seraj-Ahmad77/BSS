
const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-white py-6 px-4 text-center">
      <p className="text-sm text-gray-300">
        © {new Date().getFullYear()} Bhavishya Shikshan Sansthan. All Rights Reserved.
      </p>

      <p className="text-sm text-gray-400 mt-2">
        Designed & Developed by{" "}
        <span className="text-white font-semibold">
          Seraj Ahmad
        </span>
      </p>
    </footer>
  );
};

export default Footer;
