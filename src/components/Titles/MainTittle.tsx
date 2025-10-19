export default function MainTittle({text, number}:{text:string, number?:string}) {
    return(
        <>
            <div>
                <div className="flex items-center gap-4 text-base text-primary_text font-Iceland">
                    <p>{number}</p>
                    <p className=" text-primary_text"># {text.toLowerCase().replace(/\s+/g, '-')}</p>
                </div>
                <h2 className="font-Iceland text-2xl lg:text-4xl font-bold text-primary_text">{text}</h2>   
            </div>
            <div className="w-32 h-1 -mt-2 bg-primary_text rounded-full mb-6"></div>
        </>
    )
}