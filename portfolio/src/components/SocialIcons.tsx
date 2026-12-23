import { FaEnvelope, FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { profile, social } from "@/lib/data";

const links = [
  { label: "LinkedIn", href: social.linkedin, Icon: FaLinkedinIn },
  { label: "Instagram", href: social.instagram, Icon: FaInstagram },
  { label: "Facebook", href: social.facebook, Icon: FaFacebookF },
  { label: "GitHub", href: `https://github.com/${profile.github}`, Icon: FaGithub },
  { label: "Email", href: `mailto:${profile.email}`, Icon: FaEnvelope },
].filter((l) => l.href);

export default function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            aria-label={label}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-[15px] transition-colors hover:border-black hover:bg-black hover:text-white"
          >
            <Icon aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}