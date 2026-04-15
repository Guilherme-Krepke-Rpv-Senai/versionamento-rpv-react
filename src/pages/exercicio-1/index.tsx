import { useState } from "react"



export default function Exercicio01() {
        const [Tema,setTema] = useState(false)

    return (
        <>
            <div className={`w-full h-screen flex items-center justify-center ${Tema? 'bg-white': 'bg-[#202020]'}`}>
                <button className={`w-25 ${Tema? 'bg-amber-100 text-black' : 'bg-[#959595]'} flex items-center justify-center`} onClick={() => setTema(!Tema)}>
                    Push
                </button>
            </div>
        </>
    )
}