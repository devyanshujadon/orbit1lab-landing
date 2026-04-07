"use client";

interface BigWordmarkProps {
    text?: string;
}

export default function BigWordmark({ text = "O1Lab" }: BigWordmarkProps) {
    return (
        <div className="w-full overflow-hidden pointer-events-none select-none py-16">
            <div className="relative w-full overflow-hidden">
                <div className="flex justify-center items-center">
                    <h1 
                        className="text-[20vw] font-display font-bold leading-none tracking-[0.15em] whitespace-nowrap text-[#E35336]"
                        style={{ opacity: 0.3 }}
                    >
                        {text}
                    </h1>
                </div>
            </div>
        </div>
    );
}