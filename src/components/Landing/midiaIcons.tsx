import { Github, Linkedin, Mail } from "lucide-react";

export default function MediaIcons() {
    return (
        <div className="font-Iceland absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bottom-5  flex items-center gap-6 *:h-10 *:w-10 *:rounded-md *:text-primary_text *:flex *:items-center *:justify-center *:transition-all ">
        <a
          className="hover:bg-primary_text hover:text-secondary hover:shadow-xl relative group transition-all duration-300"
          href="https://www.linkedin.com/in/jonatas-gollmann/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin />
          <p className="absolute opacity-0 -bottom-2 group-hover:opacity-100 group-hover:text-primary_text group-hover:-bottom-8 transition-all duration-300">
            LinkedIn
          </p>
        </a>
        <a
          className="hover:bg-primary_text hover:text-secondary hover:shadow-xl relative group transition-all duration-300"
          href="https://github.com/jonatasGollmann/"
          rel="noopener noreferrer"
        >
          <Github />
          <p className="absolute opacity-0 -bottom-2 group-hover:opacity-100 group-hover:text-primary_text group-hover:-bottom-8 transition-all duration-300">Github</p>
        </a>
        <a
          className="hover:bg-primary_text hover:text-secondary hover:shadow-xl relative group transition-all duration-300"
          href="mailto:jonatasgollmann@gmail.com?subject=Contato pelo Site"
        >
          <Mail />
          <p className="absolute opacity-0 -bottom-2 group-hover:opacity-100 group-hover:text-primary_text group-hover:-bottom-8 transition-all duration-300">Email</p>
        </a>
      </div>
    )
}