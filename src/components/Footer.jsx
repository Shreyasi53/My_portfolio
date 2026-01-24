import { Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-6 py-12 border-t border-gray-800">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400">
          <p className="text-sm">
            © {currentYear} Shreyasi Dutta. All rights reserved.
          </p>
          <p className="text-sm flex items-center gap-2">
            Built with{" "}
            <Heart className="w-4 h-4 text-emerald-400 fill-emerald-400" /> using React &
            Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
