import { useState } from "react"



export default function Exercicio01() {
        const [Tema,setTema] = useState(false)

    return (
        <>
            <div className={`w-full h-screen flex items-center justify-center ${Tema? 'bg-white': 'bg-[#202020]'}`}>
                <button className={`w-25 ${Tema? 'bg-amber-100' : 'bg-[#959595]'} flex items-center justify-center`} onClick={() => (!Tema)}>
                    Push
                </button>
            </div>
        </>
    )
}