
import Image from "next/image"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-8">
      <div className="bg-white bg-opacity-90 rounded-3xl shadow-xl p-6 max-w-xl w-full flex flex-col items-center">
        <h1 className="text-3xl font-bold text-pink-600 mb-4 font-[Comic Sans MS,cursive,sans-serif] text-center">
          Bem-vindo à Luz do Castelo!
        </h1>
        <Image
          src="/prin.jpg"
          width={180}
          height={180}
          alt="Princesa"
       
        />
        <p className="text-lg text-blue-800 font-semibold font-[Comic Sans MS,cursive,sans-serif] text-center mb-2">
          Um lugar mágico onde a imaginação ganha vida e cada história é uma nova aventura encantada! Aqui, você vai encontrar contos curtos criados especialmente para crianças que adoram o universo das princesas — personagens corajosas, gentis, curiosas e cheias de personalidade, que vivem momentos incríveis em reinos distantes, castelos misteriosos e florestas encantadas.
          <br /><br />
          Nossas histórias são perfeitas para a hora de dormir, para um momento especial entre pais e filhos ou simplesmente para deixar o dia mais leve e cheio de fantasia.
          <br /><br />
          Neste espaço encantado, cada princesa tem sua própria jornada — algumas enfrentam desafios, outras resolvem situações com criatividade, e todas nos ensinam sobre amizade, empatia, coragem, respeito e amor.
          <br /><br />
          As histórias são curtas, com linguagem acessível, seguras para todas as idades e pensadas com carinho para estimular a leitura, a imaginação e valores positivos nas crianças.
        </p>
            </div>
    </div>
  );
}