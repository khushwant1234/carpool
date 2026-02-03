"use client";

import Link from 'next/link';
import styles from './home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.logo}>Uber</div>
        <ul className={styles.navLinks}>
          <li><Link href="/" className={styles.navLink}>Home</Link></li>
          <li><Link href="/ride" className={styles.navLink}>Ride</Link></li>
          <li><Link href="/drive" className={styles.navLink}>Drive</Link></li>
          <li><Link href="/business" className={styles.navLink}>Business</Link></li>
          <li><Link href="/about" className={styles.navLink}>About</Link></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        {/* Left Subsection: Booking Form */}
        <div className={styles.heroLeft}>
          <h1 className={styles.heroHeading}>Request a ride for now or later</h1>
          
          <div className={styles.heroSubheading}>
            <span className={styles.discountIcon}>&#10004;</span> {/* Checkmark */}
            <span>Up to 50% off your first 5 Uber rides.</span>
          </div>

          <form className={styles.bookingForm} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.dropdownWrapper}>
               <button className={styles.timeDropdown}>
                  &#128337; Pickup now &#9662;
               </button>
            </div>
            
            <div className={styles.inputGroup}>
              <div className={styles.inputConnector}></div>
              <input type="text" placeholder="Pickup location" className={styles.inputField} />
              <input type="text" placeholder="Dropoff location" className={styles.inputField} />
            </div>

            <button className={styles.bookButton}>
              Book
            </button> 
          </form>
        </div>

        {/* Right Subsection: Image */}
        <div className={styles.heroRight}>
          <div className={styles.heroImageWrapper}>
            <img 
               src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop" 
               alt="Uber Ride" 
               className={styles.heroImage}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div>
            <h3 className={styles.footerHeading}>Contact Us</h3>
            <p>1234 Rideshare Blvd, Tech City, TC 90210</p>
            <p>Email: support@uber-clone.com</p>
            <p>Phone: +1 (555) 123-4567</p>
          </div>
          <p style={{ marginTop: '2rem', color: '#888' }}>&copy; {new Date().getFullYear()} Uber. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
