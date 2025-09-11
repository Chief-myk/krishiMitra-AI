import React from 'react'
import {Link} from "react-router-dom"
const Footbar = () => {
  return (
    <footer className="bg-[#5F7048] text-white text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
        {/* <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-50 mb-8"> */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🌱</span>
              <span className="text-xl font-bold">krishiMitra Ai</span>
            </div>
            <p className="text-primary-foreground/80 mb-6 leading-relaxed">
              Empowering farmers with AI and IoT technology to create a more sustainable and productive agricultural future.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-accent">
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
                <span className="text-sm">mayankmittal1106@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-accent">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span className="text-sm">+91 99905 38802</span>
              </div>
              <div className="flex items-center space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-accent">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span className="text-sm">New Delhi, India</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2">
              <li><a href="/model" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Features</a></li>
              <li><a href="/model" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Dashboard</a></li>
              <li><a href="/model" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Pricing</a></li>
              <li><a href="/model" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">API</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><a href="/about" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">About Us</a></li>
              <li><a href="/about" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Team</a></li>
              <li><a href="/about" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Careers</a></li>
              <li><a href="/about" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Blog</a></li>
            </ul>
          </div>

          {/* <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to={'/'} className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Home</Link></li>
              <li><Link to={'/model'} className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Try Us</Link></li>
              <li><Link to={"/market"} className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Market</Link></li>
              <li><Link to={"/weather"} className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Weather</Link></li>
              <li><Link to={"/about"} className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">About</Link></li>
            </ul>
          </div> */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href='/' className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Home</a></li>
              {/* <li><a href='/model' className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Try Us</a></li> */}
              <li><a href="/market" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Market</a></li>
              <li><a href="/weather" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">Weather</a></li>
              <li><a href="/about" className="text-primary-foreground/80 hover:text-accent transition-colors text-sm">About</a></li>
            </ul>
          </div>


        </div>

        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#privacy" className="text-primary-foreground/80 hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#terms" className="text-primary-foreground/80 hover:text-accent transition-colors">Terms of Service</a>
              <a href="#contact" className="text-primary-foreground/80 hover:text-accent transition-colors">Contact Us</a>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-primary-foreground/80">Follow us:</span>
              <a href="#" aria-label="Facebook" className="text-primary-foreground/80 hover:text-accent transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" aria-label="Twitter" className="text-primary-foreground/80 hover:text-accent transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="text-primary-foreground/80 hover:text-accent transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" aria-label="LinkedIn" className="text-primary-foreground/80 hover:text-accent transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect width="4" height="12" x="2" y="9"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

          <div className="text-center mt-8 pt-4 border-t border-primary-foreground/20">
            <p className="text-sm text-primary-foreground/60">
              © 2024 krishiMitra Ai. All rights reserved. | Built for Smart India Hackathon
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footbar