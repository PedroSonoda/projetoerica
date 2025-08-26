import Image from "next/image";

export default function Cinderela() {
  return (
    <div className="min-h-screen flex flex-col items-center py-8">
      <div className="bg-white bg-opacity-80 rounded-3xl shadow-2xl p-8 max-w-2xl w-full flex flex-col items-center">
        <h1 className="text-3xl md:text-4xl font-bold text-pink-600 mb-4 font-[Comic Sans MS,cursive,sans-serif] text-center drop-shadow-lg">
          Cinderela – O Baile dos Sonhos
        </h1>
        <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg mb-6 border-4 border-blue-200">
          <Image
            src="/cinderela.jpg"
            alt="Cinderela"
            fill
            className="object-cover"
          />
        </div>
        <p className="text-lg md:text-xl text-blue-800 font-semibold font-[Comic Sans MS,cursive,sans-serif] text-center leading-relaxed drop-shadow-sm">
          Cinderela era uma jovem gentil e sonhadora, que vivia com sua madrasta e suas meias-irmãs, sempre ajudando em todas as tarefas da casa. Mesmo diante das dificuldades, ela nunca deixou de acreditar na bondade e de sonhar com dias melhores.
          <br /><br />
          Um dia, Cinderela recebeu um convite para o grande baile do reino, mas sua madrasta não queria deixá-la ir. Com a ajuda de sua fada madrinha e um pouco de magia, Cinderela ganhou um lindo vestido e uma carruagem encantada para viver uma noite inesquecível.
          <br /><br />
          No baile, ela dançou com o príncipe e sentiu que seus sonhos estavam se tornando realidade. Mas, à meia-noite, precisou correr, deixando para trás um sapatinho de cristal.
          <br /><br />
          
            A história de Cinderela nos mostra que, com esperança, bondade e coragem, podemos transformar nossos sonhos em realidade!
        
        </p>
      </div>
    </div>
  );
}