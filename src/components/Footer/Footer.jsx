import { useState, memo } from 'react'
import { MdLanguage, MdArrowDropDown } from 'react-icons/md'
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa'
import  './Footer.css'

const footerLinks = [
  'FAQ',
  'Investor Relations',
  'Privacy',
  'Speed Test',
  'Help Centre',
  'Jobs',
  'Cookie Preferences',
  'Legal Notices',
  'Account',
  'Ways to Watch',
  'Corporate Information',
  'Only on Netflix',
  'Media Centre',
  'Terms of Use',
  'Contact Us',
]

// Social media icons + their links
const socialLinks = [
  { name: 'Facebook', icon: FaFacebookF, url: 'https://www.facebook.com/netflix/' },
  { name: 'Instagram', icon: FaInstagram, url: 'https://www.instagram.com/netflix/?hl=en' },
  { name: 'Twitter', icon: FaTwitter, url: 'https://twitter.com/netflix' },
  { name: 'YouTube', icon: FaYoutube, url: 'https://www.youtube.com/netflix' },
]

// Available languages for the dropdown
const languages = ['English', 'हिन्दी']

const Footer = memo(function Footer() {
  // Currently selected language
  const [selectedLang, setSelectedLang] = useState('English')
  // Whether the language dropdown is open or closed
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false)

  function toggleLangMenu() {
    setIsLangMenuOpen((prev) => !prev)
  }

  function chooseLang(lang) {
    setSelectedLang(lang)
    setIsLangMenuOpen(false)
  }

  return (
    <footer className='footer'>
      <div className='inner'>

        {/* Contact number */}
        <p className='callout'>
          Questions? Call{' '}
          <a href="tel:0008009191743" className='phone'>
            000-800-919-1743
          </a>
        </p>

        {/* Social media icons */}
        <ul className='socialList'>
          {socialLinks.map(({ name, icon: Icon, url }) => (
            <li key={name}>
              <a href={url} className='socialLink' aria-label={name}>
                <Icon />
              </a>
            </li>
          ))}
        </ul>

        {/* Grid of footer links */}
        <ul className='linkGrid'>
          {footerLinks.map((link) => (
            <li key={link}>
              <a href="#" className='link'>
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Language selector */}
        <div className='langDropdown'>
          <button
            className='langBtn'
            onClick={toggleLangMenu}
            aria-expanded={isLangMenuOpen}
          >
            <MdLanguage className='langIcon'/>
            <span>{selectedLang}</span>
            <MdArrowDropDown
              className={`$'arrowIcon' ${isLangMenuOpen ? 'arrowOpen' : ''}`}
            />
          </button>

          {isLangMenuOpen && (
            <ul className='langMenu'>
              {languages.map((lang) => (
                <li key={lang}>
                  <button
                    className={`$'langOption' ${
                      selectedLang === lang ? 'activeLang ': ''
                    }`}
                    onClick={() => chooseLang(lang)}
                  >
                    {lang}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Region + legal note */}
        <p className='region'>Netflix India</p>
        <p className='recaptcha'>
          This page is protected by Google reCAPTCHA to ensure you&apos;re not a bot.{' '}
          <a href="#" className='learnMore'>
            Learn more.
          </a>
        </p>
      </div>
    </footer>
  )
})

export default Footer