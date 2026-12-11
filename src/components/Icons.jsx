import {
  FaArrowRight,
  FaCode,
  FaFacebookF,
  FaGithub,
  FaHardDrive,
  FaInstagram,
  FaKey,
  FaLaptopCode,
  FaLinkedinIn,
  FaNetworkWired,
  FaPinterestP,
  FaReddit,
  FaShieldHalved,
  FaSnapchat,
  FaThreads,
  FaWaveSquare,
  FaXTwitter,
} from 'react-icons/fa6'
import { MdEmail } from 'react-icons/md'

const ICONS = {
  arrow: FaArrowRight,
  facebook: FaFacebookF,
  x: FaXTwitter,
  github: FaGithub,
  linkedin: FaLinkedinIn,
  threads: FaThreads,
  instagram: FaInstagram,
  reddit: FaReddit,
  pinterest: FaPinterestP,
  snapchat: FaSnapchat,
  email: MdEmail,
  network: FaNetworkWired,
  vulnerability: FaShieldHalved,
  webapp: FaLaptopCode,
  traffic: FaWaveSquare,
  credential: FaKey,
  forensics: FaHardDrive,
}

export default function Icon({ name }) {
  const Svg = ICONS[name] ?? FaCode
  return <Svg aria-hidden="true" focusable="false" />
}
