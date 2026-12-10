import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-secondary text-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <section aria-labelledby="footer-about">
            <h2 id="footer-about" className="text-xl font-bold mb-4">Fast Fusion Food Truck</h2>
            <p className="text-foreground text-sm">
              South Indian street food in Long Beach, California. Explore dosa, parotta, kothu parotta, curries and beloved street-food favorites.
            </p>
          </section>
          <section aria-labelledby="footer-hours">
            <h3 id="footer-hours" className="text-lg font-bold mb-4">Location and hours</h3>
            <div className="mb-4 space-y-2">
              <div><p className="font-semibold">Wednesday 5–9 PM</p><Link href="https://maps.google.com/?q=3210+E+Anaheim+St,+Long+Beach,+CA+90804" target="_blank" rel="noopener noreferrer" className="text-sm underline hover:text-accent">3210 E Anaheim St, Long Beach, CA 90804 (opens in a new tab)</Link></div>
              <div><p className="font-semibold">Friday 5–9 PM</p><Link href="https://maps.google.com/?q=1800-2000+Ximeno+Ave,+Long+Beach,+CA+90815" target="_blank" rel="noopener noreferrer" className="text-sm underline hover:text-accent">1800–2000 Ximeno Ave, Long Beach, CA 90815 (opens in a new tab)</Link></div>
              <div><p className="font-semibold">Saturday 5–9 PM</p><Link href="https://maps.google.com/?q=Aquarium+Way,+Long+Beach,+CA+90802" target="_blank" rel="noopener noreferrer" className="text-sm underline hover:text-accent">Aquarium Way, Long Beach, CA 90802 (opens in a new tab)</Link></div>
              <div><p className="font-semibold">Sunday 5–9 PM</p><Link href="https://maps.google.com/?q=Oceangate,+Long+Beach,+CA+90802" target="_blank" rel="noopener noreferrer" className="text-sm underline hover:text-accent">Oceangate, Long Beach, CA 90802 (opens in a new tab)</Link></div>
            </div>
          </section>
          <section aria-labelledby="footer-contact">
            <h3 id="footer-contact" className="text-lg font-bold mb-4">Catering and contact</h3>
            <p className="text-sm mb-3">Planning an event in Long Beach?</p>
            <Link href="/contact" className="font-semibold underline hover:text-accent">Send a catering inquiry</Link>
          </section>
        </div>
        <div className="border-t border-black/20 mt-8 pt-8 text-center text-foreground">
          <p>&copy; {new Date().getFullYear()} Fast Fusion Food Truck. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
