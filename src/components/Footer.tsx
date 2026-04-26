import GithubIcon from "../assets/icons/github.png";
import FacebookIcon from "../assets/icons/facebook.png";
import GmailIcon from "../assets/icons/email.png";
import LinkedInIcon from "../assets/icons/linkedin.png";

export default function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3">
      <p className="mb-1">
        &copy; 2026 Dwayne Hinnong. All Rights Reserved.
      </p>

      <div className="d-flex justify-content-center gap-3">
        <a
          href="https://github.com/dyne-creates"
          target="_blank"
          rel="noreferrer"
        >
          <img src={GithubIcon} alt="GitHub" width="20" />
        </a>

        <a
          href="https://facebook.com"
          target="_blank"
          rel="noreferrer"
        >
          <img src={FacebookIcon} alt="Facebook" width="20" />
        </a>

        <a href="mailto:dhbdec22@gmail.com">
          <img src={GmailIcon} alt="Email" width="20" />
        </a>

        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noreferrer"
        >
          <img src={LinkedInIcon} alt="LinkedIn" width="20" />
        </a>
      </div>
    </footer>
  );
}