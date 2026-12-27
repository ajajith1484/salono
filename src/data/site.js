// The words, prices, people and pictures of the site. Contact details, reviews and people are the template's samples.
import content from './content.json';
export const { services, posts, reviews, voices, team } = content;

export const site = {
  name: 'Salono',
  phone: '+123 (456) 789 00',
  formEndpoint: '', // a URL that accepts a JSON POST. While empty, the forms say that nothing was sent.
  hours: [['Monday - Friday', '8:0AM - 7:00PM'], ['Saturday', '9:0AM - 9:00PM'], ['Sunday', 'Holiday']],
  contacts: [['phone', '+3849 0029 2637', 'tel:+384900292637'], ['mail', 'booking@example.com', 'mailto:booking@example.com'], ['pin', '758 5th Avenue, New York, NY 10057', 'https://www.google.com/maps/search/?api=1&query=758+5th+Avenue+New+York']],
  map: 'https://maps.google.com/maps?q=758%205th%20Avenue%2C%20New%20York&z=15&output=embed',
};

const detail = '/service/blade-brush';
const article = `/blog/${posts[0].slug}`;
export const homes = [['Home 01', '/'], ['Home 02', '/home-2']];
export const pages = [
  [['Service', '/service'], ['Service details', detail], ['Blog', '/blog'], ['Blog details', article], ['Team', '/team'], ['Gallery', '/gallery']],
  [['About', '/about'], ['Review', '/review'], ['FAQ', '/faq'], ['Pricing', '/pricing'], ['Contact', '/contact'], ['404', '/404']],
];
export const mobileMenu = [...homes, ['FAQ', '/faq'], ['SERVICE', '/service'], ['SERVICE DETAILS', detail], ['BLOG', '/blog'], ['BLOG DETAILS', article], ['TEAM', '/team'], ['CONTACT', '/contact'], ['PRICING', '/pricing'], ['ABOUT', '/about'], ['REVIEW', '/review'], ['GALLERY', '/gallery'], ['404', '/404']];
export const footer = [
  ['Essential Pages', [['About', '/about'], ['Our services', '/service'], ['Expert barbers', '/team'], ['Gallery', '/gallery'], ['FAQ', '/faq'], ['Get in touch', '/contact']]],
  ['Social Follow', [['Facebook', 'https://www.facebook.com/'], ['YouTube', 'https://www.youtube.com/'], ['LinkedIn', 'https://www.linkedin.com/'], ['Behance', 'https://www.behance.net/'], ['X', 'https://x.com/']]],
  ['Other Branch', ['New York', 'Berlin', 'Mumbai', 'London', 'Castelhin', 'Melvin'].map((c) => [c, '/contact'])],
];

export const plans = [
  { name: 'Standard', price: 29, items: ['Haircut (Men)', 'Root Touch-Up', 'Deep Conditioning', 'Waxing'] },
  { name: 'Advance', price: 49, dark: true, items: ['Beard Trim', 'Hair Color', 'Kids Haircut', 'Facial Treatment'] },
  { name: 'VIP plan', price: 99, items: ['Hair Spa', 'Hair Perm', 'Party Makeup', 'Nail Art'] },
];

export const history = [
  ['1990', 'Our begins', 'From classic cuts to modern styles, we craft looks that suit your personality and lifestyle.'],
  ['2012', 'Got recognitions', 'Classic cuts and styles come together to express your personality and match your lifestyle perfectly.'],
  ['2025', 'Get rewards', 'Whether you prefer classic cuts or styles, we tailor each look to reflect your individuality and life.'],
];

export const gallery = ['blog-2', 'gallery-2', 'blog-4', 'blog-5', 'blog-6', 'blog-7', 'blog-8', 'blog-9', 'blog-10', 'blog-11'].map((n) => `/img/${n}.webp`);

const ritual = "At Salono, we believe grooming is not just a routine—it's a ritual. Our team of expert stylists and barbers bring years of experience, creativity, and care to every client from classic cuts to modern styles.";
export const homeFaqs = [
  ['How do you handle complaints?', ritual],
  ['What are your working hours?', 'We use only high-quality products that are safe, effective, and tailored to different hair and skin types. Your comfort and satisfaction are always our top priorities.'],
  ['Are your products skin-friendly?', 'At Salono, every appointment is more than just a service—it’s a personalized experience. We take the time to understand your preferences and craft a look that fits your lifestyle and personality.'],
];
export const faqs = [[
  ['Should we integrate with Instagram feed?', ritual],
  ['Will you sell products online too?', 'At Salono, we pride ourselves on delivering personalized care tailored to each client’s unique style. Our skilled team combines artistry and precision to create looks that make you feel confident and refreshed.'],
  ['What services does your salon offer?', 'We understand that visiting a salon is more than just an appointment—it’s a moment to unwind and express yourself. From expert haircuts to relaxing treatments, we’re here to make every visit special.'],
  ['Do you want a blog or news?', 'Our commitment to quality means using only the finest products and techniques. Whether you want a bold new look or a subtle touch-up, we ensure you leave our salon looking and feeling your best.'],
  ['Should the site include price list?', 'At Salono, community and connection matter. We strive to create a welcoming atmosphere where everyone feels at home, and where great style meets genuine care.'],
], [
  ['Will your salon have multiple locations?', ritual],
  ['How many pages do you need?', 'At Salono, we believe every haircut tells a story. Our passionate stylists work closely with you to craft a look that fits your personality and lifestyle.'],
  ['Will the website support mobile devices?', 'Your satisfaction is our priority. From the moment you walk in, our team is dedicated to providing an exceptional experience tailored just for you.'],
  ['Should visitors subscribe to email updates?', 'From precision cuts to color transformations, every service at Salono is performed with expert care and attention to detail.'],
  ['What tone should the design convey?', 'Our friendly and professional team is here to listen, advise, and create a customized style that enhances your natural beauty.'],
]];
