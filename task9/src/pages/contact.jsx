export default function Contact() {
  return (
    <div className="bg-white shadow-xl rounded-3xl p-8 border border-[#DCD6F7]">
      <h2 className="text-4xl font-bold text-gray-500 mb-6">
        Contact Page
      </h2>

      <div className="space-y-4 text-lg">
        <div className="bg-[#F4EEFF] p-4 rounded-2xl">
          Email: bookstore@gmail.com
        </div>

        <div className="bg-[#F4EEFF] p-4 rounded-2xl">
          Instagram: @bookstore_app
        </div>

        <div className="bg-[#DCD6F7] p-4 rounded-2xl">
          Location: Indonesia
        </div>
      </div>
    </div>
  );
}