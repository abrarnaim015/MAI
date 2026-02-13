import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-[url('/Vector.svg')] bg-contain bg-no-repeat bg-right-bottom border-t border-gray-200 relative overflow-hidden">
      {/* Decorative wave pattern */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-50 to-transparent opacity-50"></div>

      <div className="relative mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Left Section */}
          <div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Vestibulum nec justo a diam efficitur eleifend. Sed nisi purus,
              bibendum sit amet vulputate quis, molestie in nisl. Donec id
              pellentesque libero.
            </p>
          </div>

          {/* Middle Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-900">Address</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Praesent Consectetur Nulla Vitae Nunc Aliquam,
              <br />
              Eu Suscipit Lorem Tempor
            </p>
            <div className="space-y-1 text-sm text-gray-600">
              <p>
                <span className="font-medium">Phone:</span>{" "}
                <a href="tel:02123099131" className="hover:text-blue-600">
                  021-23099131
                </a>
              </p>
              <p>
                <span className="font-medium">Fax:</span>{" "}
                <a href="tel:0215856948" className="hover:text-blue-600">
                  021-5856948
                </a>
              </p>
              <p>
                <span className="font-medium">Offers / Marketing:</span>{" "}
                <a href="tel:08118586030" className="hover:text-blue-600">
                  0811-8586-030
                </a>
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-900">Email</h3>
            <p className="text-sm text-gray-600">
              <a href="mailto:ask@loremtempor.com" className="text-black">
                ask@loremtempor.com
              </a>
            </p>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-1">
                Operation
              </h3>
              <p className="text-sm text-gray-600">Mon - Fri: 9AM - 5PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          {/* Social Media Icons */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-blue-100 transition-colors"
              aria-label="Facebook"
            >
              <Image
                src="/fb.svg"
                alt="Facebook"
                width={18}
                height={18}
                priority
                className="w-auto"
              />
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-blue-100 transition-colors"
              aria-label="YouTube"
            >
              <Image
                src="/yt.svg"
                alt="YouTube"
                width={18}
                height={18}
                priority
                className="w-auto"
              />
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-blue-100 transition-colors"
              aria-label="Instagram"
            >
              <Image
                src="/ig.svg"
                alt="Instagram"
                width={18}
                height={18}
                priority
                className="w-auto"
              />
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-blue-100 transition-colors"
              aria-label="Twitter"
            >
              <Image
                src="/x.svg"
                alt="Twitter"
                width={18}
                height={18}
                priority
                className="w-auto"
              />
            </a>
            <a
              href="#"
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-blue-100 transition-colors"
              aria-label="TikTok"
            >
              <Image
                src="/tiktok.svg"
                alt="TikTok"
                width={18}
                height={18}
                priority
                className="w-auto"
              />
            </a>
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-4 text-xs text-gray-600">
            <a href="#" className="hover:text-blue-600 transition-colors">
              Privacy policy
            </a>
            <span>|</span>
            <a href="#" className="hover:text-blue-600 transition-colors">
              Terms & Conditions
            </a>
            <span>|</span>
            <span>&copy; {new Date().getFullYear()}. All Rights Reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
