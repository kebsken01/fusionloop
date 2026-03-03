import { Link } from "react-router-dom";
import { Sun, Droplets, Recycle, ClipboardCheck } from "lucide-react";
import logo from "@/assets/fusionloop-logo.jpg";

const navLinks = [
  { to: "/renewable-energy", label: "Renewable Energy" },
  { to: "/water-systems", label: "Water Systems" },
  { to: "/drinking-water", label: "Drinking Water" },
  { to: "/project-delivery", label: "Project Delivery" },
];

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-teal-dark/95 backdrop-blur-sm border-b border-teal-light/20">
      <div className="container mx-auto flex items-center justify-between py-3 px-6">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="FusionLoop Logo" className="h-10 w-10 rounded-lg object-cover" />
          <span className="font-heading font-bold text-lg text-cream">FusionLoop</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-cream/80 hover:text-secondary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          to="/#contact"
          className="hidden md:inline-flex px-4 py-2 rounded-lg bg-secondary text-secondary-foreground font-heading font-semibold text-sm hover:bg-gold-light transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
