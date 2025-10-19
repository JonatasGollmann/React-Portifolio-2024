export default function ContactCard({ title, content, icon, url }: { title: string; content: string; icon: React.ReactNode; url: string }) {
    return ( 
        <a className="flex flex-col justify-center items-center gap-2 border bg-primary border-primary_text/30 hover:border-primary_text rounded-lg shadow-md p-6 w-60 h-32 hover:scale-105 transition-transform"
           href={url} target="_blank" rel="noopener noreferrer">
            <div className="text-primary_text bg-primary_text/20 p-3 rounded-2xl">
                {icon}
            </div>
            <h2 className="text-sm font-bold text-primary_text">
                {title}
            </h2>
            <span className="text-sm font-Iceland font-light text-primary_text hover:font-bold transition-all hover:underline" >
                {content}
            </span>
        </a>
    )
}