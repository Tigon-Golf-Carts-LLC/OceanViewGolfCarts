import { Link } from "wouter";

export default function Footer() {
  const towns = [
    "Ocean View", "Dennis Township", "Cape May City", "Cape May Point Borough", "West Cape May Borough",
    "North Wildwood City", "Wildwood City", "Wildwood Crest Borough", "West Wildwood Borough",
    "Stone Harbor Borough", "Avalon Borough", "Sea Isle City", "Ocean City",
    "Upper Township", "Middle Township", "Lower Township", "Woodbine Borough"
  ];

  return (
    <footer className="bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="space-y-8 mb-8">
          {/* Company Description */}
          <div className="md:hidden">
            <p className="text-gray-600 text-sm leading-relaxed">
              Ocean View's premier golf cart dealership serving customers across 
              Cape May County with quality carts and expert service.
            </p>
          </div>

          {/* Mobile: Navigation and Services side by side (50% each) */}
          <div className="grid grid-cols-2 gap-4 md:hidden">
            {/* Navigation Links */}
            <div>
              <ul className="space-y-2">
                <li><Link href="/" className="text-gray-600 hover:text-gray-900 text-sm">Home</Link></li>
                <li><Link href="/inventory" className="text-gray-600 hover:text-gray-900 text-sm">Inventory</Link></li>
                <li><Link href="/rentals" className="text-gray-600 hover:text-gray-900 text-sm">Rentals</Link></li>
                <li><Link href="/services" className="text-gray-600 hover:text-gray-900 text-sm">Services</Link></li>
                <li><a href="https://tigongolfcarts.com/apply-for-financing/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 text-sm">Financing</a></li>
                <li><Link href="/about" className="text-gray-600 hover:text-gray-900 text-sm">About</Link></li>
              </ul>
            </div>

            {/* Services - Updated with requested links */}
            <div>
              <ul className="space-y-2">
                <li><Link href="/inventory" className="text-gray-600 hover:text-gray-900 text-sm">NEW GOLF CARTS</Link></li>
                <li><Link href="/brands/denago" className="text-gray-600 hover:text-gray-900 text-sm">DENAGO</Link></li>
                <li><Link href="/brands/evolution" className="text-gray-600 hover:text-gray-900 text-sm">EVOLUTION</Link></li>
                <li><Link href="/about" className="text-gray-600 hover:text-gray-900 text-sm">ABOUT</Link></li>
                <li><Link href="/contact" className="text-gray-600 hover:text-gray-900 text-sm">CONTACT</Link></li>
                <li><Link href="/privacy" className="text-gray-600 hover:text-gray-900 text-sm">PRIVACY POLICY</Link></li>
                <li><Link href="/terms" className="text-gray-600 hover:text-gray-900 text-sm">TERMS OF SERVICE</Link></li>
              </ul>
            </div>
          </div>

          {/* Mobile: Contact Info */}
          <div className="md:hidden">
            <div className="space-y-2">
              <p className="text-gray-900 font-semibold text-sm">Phone: 1-844-844-6638</p>
              <p className="text-gray-600 text-sm">Email: info@oceanviewgolfcarts.com</p>
              <div className="text-gray-600 text-sm">
                <p>Mon-Fri: 9AM-5PM</p>
                <p>Sat: 9AM-5PM</p>
                <p>Sun: Closed</p>
              </div>
            </div>
          </div>

          {/* Desktop: 4 column layout */}
          <div className="hidden md:grid md:grid-cols-4 gap-8">
            {/* Company Description */}
            <div className="md:col-span-1">
              <p className="text-gray-600 text-sm leading-relaxed">
                Ocean View's premier golf cart dealership serving customers across 
                Cape May County with quality carts and expert service.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="md:col-span-1">
              <ul className="space-y-2">
                <li><Link href="/" className="text-gray-600 hover:text-gray-900 text-sm">Home</Link></li>
                <li><Link href="/inventory" className="text-gray-600 hover:text-gray-900 text-sm">Inventory</Link></li>
                <li><Link href="/rentals" className="text-gray-600 hover:text-gray-900 text-sm">Rentals</Link></li>
                <li><Link href="/services" className="text-gray-600 hover:text-gray-900 text-sm">Services</Link></li>
                <li><a href="https://tigongolfcarts.com/apply-for-financing/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 text-sm">Financing</a></li>
                <li><Link href="/about" className="text-gray-600 hover:text-gray-900 text-sm">About</Link></li>
              </ul>
            </div>

            {/* Services - Updated with requested links */}
            <div className="md:col-span-1">
              <ul className="space-y-2">
                <li><Link href="/inventory" className="text-gray-600 hover:text-gray-900 text-sm">NEW GOLF CARTS</Link></li>
                <li><Link href="/brands/denago" className="text-gray-600 hover:text-gray-900 text-sm">DENAGO</Link></li>
                <li><Link href="/brands/evolution" className="text-gray-600 hover:text-gray-900 text-sm">EVOLUTION</Link></li>
                <li><Link href="/about" className="text-gray-600 hover:text-gray-900 text-sm">ABOUT</Link></li>
                <li><Link href="/contact" className="text-gray-600 hover:text-gray-900 text-sm">CONTACT</Link></li>
                <li><Link href="/privacy" className="text-gray-600 hover:text-gray-900 text-sm">PRIVACY POLICY</Link></li>
                <li><Link href="/terms" className="text-gray-600 hover:text-gray-900 text-sm">TERMS OF SERVICE</Link></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="md:col-span-1">
              <div className="space-y-2">
                <p className="text-gray-900 font-semibold text-sm">Phone: 1-844-844-6638</p>
                <p className="text-gray-600 text-sm">Email: info@oceanviewgolfcarts.com</p>
                <div className="text-gray-600 text-sm">
                  <p>Mon-Fri: 9AM-5PM</p>
                  <p>Sat: 9AM-5PM</p>
                  <p>Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Towns Served - Now with Links */}
        <div className="border-t border-gray-200 pt-8 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
            Cape May County Towns We Serve
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 text-center">
            <Link href="/ocean-view-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Ocean View Golf Carts
            </Link>
            <Link href="/cape-may-city-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Cape May City Golf Carts
            </Link>
            <Link href="/wildwood-city-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Wildwood Golf Carts
            </Link>
            <Link href="/ocean-city-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Ocean City Golf Carts
            </Link>
            <Link href="/stone-harbor-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Stone Harbor Golf Carts
            </Link>
            <Link href="/avalon-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Avalon Golf Carts
            </Link>
            <Link href="/sea-isle-city-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Sea Isle City Golf Carts
            </Link>
            <Link href="/north-wildwood-city-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              North Wildwood Golf Carts
            </Link>
            <Link href="/wildwood-crest-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Wildwood Crest Golf Carts
            </Link>
            <Link href="/west-wildwood-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              West Wildwood Golf Carts
            </Link>
            <Link href="/cape-may-point-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Cape May Point Golf Carts
            </Link>
            <Link href="/west-cape-may-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              West Cape May Golf Carts
            </Link>
            <Link href="/dennis-township-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Dennis Township Golf Carts
            </Link>
            <Link href="/upper-township-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Upper Township Golf Carts
            </Link>
            <Link href="/middle-township-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Middle Township Golf Carts
            </Link>
            <Link href="/lower-township-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Lower Township Golf Carts
            </Link>
            <Link href="/woodbine-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Woodbine Golf Carts
            </Link>
            <Link href="/plumsted-township-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Plumsted Township Golf Carts
            </Link>
            <Link href="/point-pleasant-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Point Pleasant Golf Carts
            </Link>
            <Link href="/point-pleasant-beach-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Point Pleasant Beach Golf Carts
            </Link>
            <Link href="/seaside-heights-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Seaside Heights Golf Carts
            </Link>
            <Link href="/seaside-park-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Seaside Park Golf Carts
            </Link>
            <Link href="/ship-bottom-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Ship Bottom Golf Carts
            </Link>
            <Link href="/south-toms-river-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              South Toms River Golf Carts
            </Link>
            <Link href="/stafford-township-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Stafford Township Golf Carts
            </Link>
            <Link href="/surf-city-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Surf City Golf Carts
            </Link>
            <Link href="/toms-river-township-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Toms River Township Golf Carts
            </Link>
            <Link href="/tuckerton-borough-golf-carts" className="text-gray-600 text-sm hover:text-blue-600 transition-colors">
              Tuckerton Golf Carts
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-200 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-600 text-sm">
              © 2025 Ocean View Golf Carts. All rights reserved. | 
              <Link href="/privacy" className="hover:text-gray-900 ml-1">Privacy Policy</Link> | 
              <Link href="/terms" className="hover:text-gray-900 ml-1">Terms of Service</Link>
            </div>
            <div className="text-gray-600 text-sm">
              Ocean View Golf Carts - Serving all Cape May County towns with premium golf carts and exceptional service.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}