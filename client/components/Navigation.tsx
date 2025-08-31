import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigate = useNavigate();

  const navItems = [
    { name: 'Home', href: '/', isRoute: true },
    { name: 'About Us', href: '/about', isRoute: true },
    { name: 'Contact', href: '/contact', isRoute: true },
    { name: 'Service', href: '#service', isRoute: false },
  ];

  const serviceLinks = [
    { label: 'AI Styling API', href: '#service-api' },
    { label: 'Virtual Try-On', href: '#service-tryon' },
    { label: 'Style Recommendations', href: '#service-recos' },
    { label: 'Enterprise Support', href: '/contact?topic=enterprise' },
  ];

  return (
    <nav className="bg-white shadow-sm relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/">
              <h1 className="text-3xl lg:text-4xl font-manrope font-bold text-black tracking-wider hover:text-coral-400 transition-colors duration-200">
                GYF
              </h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              item.name === 'Service' ? (
                <DropdownMenu key={item.name}>
                  <DropdownMenuTrigger asChild>
                    <button type="button" className="text-lg font-manrope font-semibold text-black hover:text-coral-400 transition-colors duration-200 tracking-wide inline-flex items-center gap-1">
                      Services <ChevronDown className="h-4 w-4" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="min-w-[14rem]">
                    <DropdownMenuLabel>Our Services</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {serviceLinks.map((s) => (
                      <DropdownMenuItem
                        key={s.label}
                        onSelect={(e) => {
                          e.preventDefault();
                          if (s.href.startsWith('/')) {
                            navigate(s.href);
                          } else {
                            window.location.assign(s.href);
                          }
                        }}
                      >
                        {s.label}
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onSelect={(e) => {
                        e.preventDefault();
                        window.location.assign('#service');
                      }}
                    >
                      All services overview
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : item.isRoute ? (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-lg font-manrope font-semibold text-black hover:text-coral-400 transition-colors duration-200 tracking-wide"
                >
                  {item.name}
                </Link>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-lg font-manrope font-semibold text-black hover:text-coral-400 transition-colors duration-200 tracking-wide"
                >
                  {item.name}
                </a>
              )
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-black hover:text-coral-400 focus:outline-none focus:text-coral-400"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-16 left-0 right-0 bg-white shadow-lg border-t">
            <div className="px-4 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                item.name === 'Service' ? (
                  <div key={item.name} className="px-3 py-2">
                    <a
                      href={item.href}
                      className="block text-base font-manrope font-semibold text-black hover:text-coral-400 transition-colors duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Services
                    </a>
                    <div className="mt-2 space-y-1 pl-4">
                      {serviceLinks.map((s) => (
                        s.href.startsWith('/') ? (
                          <Link
                            key={s.label}
                            to={s.href}
                            className="block text-sm text-black/80 hover:text-coral-400"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {s.label}
                          </Link>
                        ) : (
                          <a
                            key={s.label}
                            href={s.href}
                            className="block text-sm text-black/80 hover:text-coral-400"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {s.label}
                          </a>
                        )
                      ))}
                    </div>
                  </div>
                ) : item.isRoute ? (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="block px-3 py-2 text-base font-manrope font-semibold text-black hover:text-coral-400 hover:bg-gray-50 transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className="block px-3 py-2 text-base font-manrope font-semibold text-black hover:text-coral-400 hover:bg-gray-50 transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                )
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
