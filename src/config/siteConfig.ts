/**
 * Central site configuration. Update placeholders here once official
 * business details are available. Nothing else in the app hardcodes them.
 */
export const siteConfig = {
  name: 'VEXANA',
  legalName: 'VEXANA Technologies and Consulting Services',
  tagline: 'Innovating Today. Empowering Tomorrow.',
  /** Company name as shown beside the logo in the header, split over two lines. */
  logoLines: ['VEXANA Technologies', 'and Consulting Services'] as [string, string],
  /** TODO: replace with the official production domain (no trailing slash). */
  siteUrl: 'https://www.example.com',
  defaultDescription:
    'VEXANA Technologies and Consulting Services empowers businesses through project management, artificial intelligence, software development and digital transformation.',
  contact: {
    /** Official business email, shown on the site. Form messages go to the inbox linked to the Web3Forms key below. */
    email: 'info@vexanatechnologies.com',
    /** Each number is shown as its own tap-to-call link. Leave the list empty to hide. */
    phones: ['+91-6290970530', '+91-9748836628'],
    /** Address as displayed on the site. Leave empty to hide. */
    address: '30, Nazrul Sarani, P.O. - Italgacha, Kolkata - 700079',
    /** The same address in structured form, for search engines (Schema.org PostalAddress). */
    postalAddress: {
      streetAddress: '30, Nazrul Sarani, P.O. Italgacha',
      addressLocality: 'Kolkata',
      postalCode: '700079',
      addressCountry: 'IN',
    },
    /** Form service that delivers contact messages. Its access key comes from VITE_WEB3FORMS_ACCESS_KEY (see .env.example). Without either, the form opens the visitor's email app. */
    formEndpoint: 'https://api.web3forms.com/submit',
  },
  /** TODO: add official URLs. Empty entries are not rendered. */
  social: { linkedin: '', facebook: '', instagram: '', youtube: '' },
  year: 2026,
}
