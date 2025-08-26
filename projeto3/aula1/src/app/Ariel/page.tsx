import Image from "next/image";

export default function Ariel() {
  return (
    <div className="min-h-screen flex flex-col items-center py-8">
      <div className="bg-white bg-opacity-80 rounded-3xl shadow-2xl p-8 max-w-2xl w-full flex flex-col items-center">
        <h1 className="text-3xl md:text-4xl font-bold text-pink-600 mb-4 font-[Comic Sans MS,cursive,sans-serif] text-center drop-shadow-lg">
          A Pequena Sereia – O Sonho de Ariel
        </h1>
        <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg mb-6 border-4 border-pink-200">
          <Image
            src="/the little mermaid.jpg"
            alt="A Pequena Sereia"
            fill
            className="object-cover"
          />
        </div>
        <p className="text-lg md:text-xl text-blue-800 font-semibold font-[Comic Sans MS,cursive,sans-serif] text-center leading-relaxed drop-shadow-sm">
          Ariel era uma jovem sereia fascinada pelo mundo humano. Curiosa, ousada e cheia de sonhos, ela passava horas explorando objetos e cantando com esperança de que pudesse conhecer a superfície. Mesmo cercada por alertas e perigos, Ariel sentia que precisava seguir seu coração e descobrir o que existia além do mar.
          <br /><br />
          Determinada, Ariel fez um acordo arriscado: trocou sua voz por pernas humanas, decidida a viver no mundo que tanto admirava. No caminho, enfrentou desafios e dúvidas, mas não desistiu. Aprendeu que coragem, inteligência e persistência são tão valiosas quanto qualquer magia.
          <br /><br />
          No final, Ariel conquistou seu lugar entre dois mundos, mostrando que é possível ser gentil, sonhadora e, ao mesmo tempo, forte e independente.
          <br /><br />
  
            A história de Ariel nos ensina que a verdadeira magia está em acreditar em si mesma, enfrentar desafios e seguir seus sonhos com coragem.
         
        </p>
      </div>
    </div>
  );
}