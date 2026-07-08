"use client";

import React from "react"
import { cn } from "@/lib/utils";
import Link from "next/link";
import { siteConfig } from "@/config/site";

const Footer = ({ className }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <footer className={cn("w-full border-t bg-background", className)}>
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link href="/" className="text-foreground text-2xl font-bold block">
              {siteConfig.name.slice(-8)}
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Monitor your income and expenses with little effort. Visualize your transactions with beautiful charts.
            </p>
          </div>

          {/* Navigation Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Navigation</h3>
            <ul className="space-y-2">
              {siteConfig.navLinks?.map(({ href, text }) => (
                <li key={href}>
                  <Link
                    href={href + (href === '/' ? '#top' : "")}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Product</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/overview" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 border-t pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            © {new Date().getFullYear()} {siteConfig.name.slice(-8)}. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground text-center sm:text-right">
            Built by{" "}
            <a
              href={siteConfig.url.author}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium hover:text-foreground transition-colors"
            >
              {siteConfig.author}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer;