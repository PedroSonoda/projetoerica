import Image from "next/image";

export default function Bela() {
  return (
    <div className="min-h-screen flex flex-col items-center py-8">
      <div className="bg-white bg-opacity-80 rounded-3xl shadow-2xl p-8 max-w-2xl w-full flex flex-col items-center">
        <h1 className="text-3xl md:text-4xl font-bold text-pink-600 mb-4 font-[Comic Sans MS,cursive,sans-serif] text-center drop-shadow-lg">
          A Bela e a Fera – O encanto da rosa
        </h1>
        <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden shadow-lg mb-6 border-4 border-pink-200">
          <Image
            src="/Bela.jpg"
            alt="A Bela e a Fera"
            fill
            className="object-cover"
       />
        </div>
        <p className="text-lg md:text-xl text-blue-800 font-semibold font-[Comic Sans MS,cursive,sans-serif] text-center leading-relaxed drop-shadow-sm">
          Bela era uma jovem cheia de imaginação, que adorava ler livros e sonhar com aventuras mágicas. Ela vivia em uma pequena vila, onde todos a admiravam por sua bondade e coragem. Um dia, para salvar seu pai, Bela foi até um castelo misterioso e lá conheceu a Fera, que parecia assustadora, mas tinha um coração triste e solitário.
          <br /><br />
          Com o tempo, Bela percebeu que a verdadeira beleza está no interior das pessoas. Ela e a Fera se tornaram grandes amigos, compartilhando histórias, risadas e descobertas. Juntos, cuidaram de uma rosa encantada, símbolo da esperança e do amor verdadeiro.
          <br /><br />
          Enfrentando desafios e superando medos, Bela mostrou que gentileza, coragem e amizade podem transformar qualquer coração. No final, o feitiço foi quebrado, e todos aprenderam que o amor e a bondade são as maiores magias do mundo.
          <br /><br />
     
            A história de Bela nos ensina que devemos olhar além das aparências, acreditar no poder da amizade e nunca deixar de sonhar!
        
        </p>
      </div>
    </div>
  );
}