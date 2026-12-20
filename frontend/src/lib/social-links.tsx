import { SiGithub, SiLeetcode, SiGeeksforgeeks } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { profile } from "@/data/profile";

const socialLinks = [
  { label: "LinkedIn", href: profile.socials.linkedin, icon: FaLinkedinIn, handle: "in/daksh-khinvasara" },
  { label: "GitHub", href: profile.socials.github, icon: SiGithub, handle: "Daksh-K-11" },
  { label: "LeetCode", href: profile.socials.leetcode, icon: SiLeetcode, handle: "daksh1105" },
  { label: "GeeksforGeeks", href: profile.socials.gfg, icon: SiGeeksforgeeks, handle: "khinvasaywyg" },
];

export default socialLinks;
