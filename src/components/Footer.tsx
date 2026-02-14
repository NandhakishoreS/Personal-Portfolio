export default function Footer() {
  return (
    <footer className="py-8 px-6 bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-gray-400">
          © {new Date().getFullYear()} Nandhakishore S. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
