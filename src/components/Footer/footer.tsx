import { ChevronUp } from "lucide-react";

export default function Footer(){
    return (
        <footer className="bg-secondary text-primary_text border-t border-t-primary_text/30 text-center py-4 flex justify-center">
           <div className="container lg:px-32 px-8 flex items-center justify-between">
                <div className="flex flex-col gap-1 items-start">
                    <p className="font-bold">Jonatas Gollmann</p>
                    <p className="font-Iceland text-sm">© 2025 All rights reserved.</p>
                </div>
                <button onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                        className="flex gap-2 text-xs items-center hover:text-secondary_text transition-colors"
                    >Voltar ao topo? <ChevronUp size={16} />
                </button>
           </div>
        </footer>
    )
}