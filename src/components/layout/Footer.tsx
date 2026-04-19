import React from 'react';
import Link from 'next/link';
import { Database, Globe, MessageSquare, Share2, Mail, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="bg-primary p-1.5 rounded-lg">
                <Database className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-jakarta tracking-tight">
                DataHub
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Empowering the next generation of AI and data science professionals with high-quality, discoverable datasets.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="p-2 rounded-full bg-card border border-border hover:text-primary transition-colors text-muted-foreground">
                <Globe className="w-4 h-4" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-card border border-border hover:text-primary transition-colors text-muted-foreground">
                <MessageSquare className="w-4 h-4" />
              </Link>
              <Link href="#" className="p-2 rounded-full bg-card border border-border hover:text-primary transition-colors text-muted-foreground">
                <Share2 className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">Discover</Link></li>
              <li><Link href="/datasets" className="hover:text-primary transition-colors">Datasets</Link></li>
              <li><Link href="/upload" className="hover:text-primary transition-colors">Upload</Link></li>
              <li><Link href="/categories" className="hover:text-primary transition-colors">Categories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-6">Resources</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">Documentation</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">API Reference</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Community</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-6">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Subscribe to get the latest trending datasets in your inbox.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter email"
                className="bg-card border border-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-full"
              />
              <button className="bg-primary hover:bg-primary/90 text-white p-2 rounded-lg transition-colors">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2026 DataHub Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Terms of Service</Link>
            <Link href="#" className="hover:text-primary">Cookie Policy</Link>
          </div>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="w-3 h-3 text-accent fill-accent" /> for researchers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
