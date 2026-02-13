export function ContactInformationSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Contact Information
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Vivamus ac arcu eget lacus cursus condimentum sit amet sed nunc. Donec
          sit amet nulla eros. Ut at placerat justo.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-1">Emails</h3>
          <a
            href="mailto:example@loremtempor.co.id"
            className="text-[#666666] underline transition-colors"
          >
            example@loremtempor.co.id
          </a>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-1">Phone</h3>
          <a
            href="tel:0386029289"
            className="text-[#666666] underline transition-colors"
          >
            03-8602 9289
          </a>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-1">Whatsapp</h3>
          <a
            href="https://wa.me/60162078978"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#666666] underline transition-colors"
          >
            016-207 8978
          </a>
        </div>
      </div>
    </div>
  );
}
