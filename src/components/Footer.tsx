import { Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import logo1 from "../assets/logo1.png";

const Footer = () => {
  return (
    <footer className="bg-charcoal text-cream py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo1} alt="Bhanu Tex Logo" className="h-20 w-50" />
<img src={logo} alt="Bhanu Tex Logo" className="h-10 w-35" />
            </div>


            <p className="font-body text-cream/60 max-w-md leading-relaxed mb-4">
              Premium wholesale textile bags manufactured with care for your
              brand and our planet. Three generations of craftsmanship serving
              businesses worldwide.
            </p>
            <div className="flex items-center gap-2 text-cream/60 text-sm">
              <Leaf className="w-4 h-4" />
              <span className="font-body">100% Sustainable Materials</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#story"
                  className="font-body text-cream/60 hover:text-cream transition-colors"
                >
                  Our Story
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="font-body text-cream/60 hover:text-cream transition-colors"
                >
                  Products
                </a>
              </li>
              <li>
                <a
                  href="#manufacturing"
                  className="font-body text-cream/60 hover:text-cream transition-colors"
                >
                  Manufacturing
                </a>
              </li>
                                       </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg mb-4">Contact Us</h4>
            <ul className="space-y-2 font-body text-cream/60">
              <li>+91 9942740957</li>
              <li>bhanutex@outlook.com</li>
              <li className="pt-2">
                1/10, Jayanthi Area, Pallipalayam 
                <br />
                Erode - 638006
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-body text-cream/40 text-sm">
            © 1992 TextileBags. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="font-body text-cream/40 hover:text-cream text-sm transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="font-body text-cream/40 hover:text-cream text-sm transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
