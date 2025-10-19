import { Github, Linkedin, MailIcon } from "lucide-react";
import ContactCard from "../components/Contact/contactCard";
import MainTittle from "../components/Titles/MainTittle"

export default function Contact(){
    const contactInfo = [
        { index: 1, title: "Email", content: "jonatasgollmann@gmail.com", icon: <MailIcon />, url: "mailto:jonatasgollmann@gmail.com" },
        { index: 2, title: "LinkedIn", content: "/jonatas-gollmann", icon: <Linkedin />, url: "https://www.linkedin.com/in/jonatas-gollmann/" },
        { index: 3, title: "GitHub", content: "@jonatasgollmann", icon: <Github />, url: "https://github.com/jonatasgollmann" },
    ];


    return(
        <div className="flex flex-col justify-center container px-8 lg:px-32 gap-4 mb-28 mx-auto" id="contact">
            <MainTittle text="Contato" number="06."/>
            <div className="flex flex-col justify-center items-center gap-8">
                <h2 className="text-secondary_text font-Iceland text-center max-w-2xl">
                    Estou sempre aberto a novas oportunidades e desafios. Se você deseja entrar em contato comigo para discutir projetos, colaborações ou qualquer outra coisa, sinta-se à vontade para me enviar uma mensagem. Ficarei feliz em ouvir de você!
                </h2>
                <div className="flex max-md:flex-col gap-4">
                    {contactInfo.map(({index, title, content, icon, url }) => (
                        <ContactCard key={index} title={title} content={content} icon={icon} url={url} />
                    ))}
                </div>
            </div>
        </div>
                
    )
}