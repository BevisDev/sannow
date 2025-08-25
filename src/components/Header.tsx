import Image from "next/image";

const Header = () => {
  return (
    <header className="flex items-center justify-between px-4 py-2 border-b bg-white">
      {/* Left: Logo */}
      <div className="flex items-center space-x-2">
        {/* <Image
          src="/logo.png"
          alt="Logo"
          className="h-8 w-8"
          width={65}
          height={65}
        /> */}
        <span className="font-bold text-lg">BevisDev</span>
      </div>

      {/* Middle: Search bar */}
      <div className="flex flex-1 max-w-xl mx-6">
        <div className="relative w-full">
          <input
            type="text"
            placeholder="Search anything here"
            className="w-full border rounded-full px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 h-6 w-6 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
            />
          </svg>
        </div>
      </div>

      {/* Right: Icons */}
      <div className="flex items-center space-x-4">
        <button className="p-2 rounded hover:bg-gray-100">
          <i className="ri-settings-3-line text-xl"></i>
        </button>
        <button className="p-2 rounded hover:bg-gray-100">
          <i className="ri-mail-line text-xl"></i>
        </button>
        <button className="p-2 rounded hover:bg-gray-100 relative">
          <i className="ri-notification-3-line text-xl"></i>
          {/* Badge */}
          {/* <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span> */}
        </button>
        {/* <Image
          src="/avatar.jpg"
          alt="User"
          className="h-8 w-8 rounded-full border"
          width={60}
          height={60}
        /> */}
      </div>
    </header>
  );
};

export default Header;
