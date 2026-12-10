import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-secondary text-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 text-xl font-bold">Fast Fusion Food Truck</h3>
            <p className="text-sm text-foreground">
              South Indian street food in Long Beach, California. Explore dosa, parotta, curries and beloved street-food favorites.
            </p>
            <Link href="/contact" className="mt-4 inline-block font-semibold underline hover:text-accent">
              Catering inquiries
            </Link>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-bold">Location &amp; Hours</h4>
            <div className="mb-4 space-y-3">
              <div>
                <p className="font-semibold">Wednesday 5-9 PM</p>
                <a
                  href="https://maps.google.com/?q=3210+E+Anaheim+St,+Long+Beach,+CA+90804"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm underline hover:text-accent"
                >
                  3210 E Anaheim St, Long Beach, CA 90804
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
              <div>
                <p className="font-semibold">Friday 5-9 PM</p>
                <a
                  href="https://maps.google.com/?q=1800-2000+Ximeno+Ave,+Long+Beach,+CA+90815"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm underline hover:text-accent"
                >
                  1800-2000 Ximeno Ave, Long Beach, CA 90815
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
              <div>
                <p className="font-semibold">Saturday 5-9 PM</p>
                <a
                  href="https://maps.google.com/?q=Aquarium+Way,+Long+Beach,+CA+90802"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm underline hover:text-accent"
                >
                  Aquarium Way, Long Beach, CA 90802
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
              <div>
                <p className="font-semibold">Sunday 5-9 PM</p>
                <a
                  href="https://maps.google.com/?q=Oceangate,+Long+Beach,+CA+90802"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm underline hover:text-accent"
                >
                  Oceangate, Long Beach, CA 90802
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-bold">Get in touch</h4>
            <p className="mb-3 text-sm">Have a question or planning an event?</p>
            <Link href="/contact" className="font-semibold underline hover:text-accent">
              Contact and catering form
            </Link>
            <p className="mt-3 text-xs text-foreground">
              Social profile links will be added when verified business accounts are available.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-black/10 pt-8 text-center text-foreground">
          <p>&copy; {new Date().getFullYear()} Fast Fusion Food Truck. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
