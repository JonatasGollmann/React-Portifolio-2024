import { Calendar, ChevronRight, Github, } from "lucide-react";
import { IRepositorioGitHub } from "../../utils/interfaces";

export default function GitHubCard({ repo }: { repo: IRepositorioGitHub }) {
    return (
        <a 
            key={repo.id}
            href={repo.url} target="_black" rel="noopener noreferrer"
            className="flex flex-col justify-between gap-4 h-48  p-6 rounded-xl bg-primary border-primary_text/30 hover:border-primary_text border shadow-md transition-all duration-300"
        >
            <div className="flex justify-between">
                <h2 className="font-bold text-primary_text">{repo.name}</h2>
                <Github className="text-primary_text" size={18}/>
            </div>
            <p className="text-xs text-secondary_text">{repo.description}</p>
            <div className="flex items-center justify-between gap-2">
                <div className="flex gap-2 items-center text-secondary_text">
                    <ChevronRight className="size-4"/>
                    <p className="text-xs font-bold">{repo.language ? repo.language : 'Sem linguagem definida'} </p>        
                </div>
                <div className="flex gap-2 items-center text-secondary_text">
                    <Calendar className="size-3"/>
                    <p className="text-xs">{repo.created_at}</p>
                </div>    
            </div>
            
        </a>
    );
}