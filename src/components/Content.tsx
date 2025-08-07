import React from 'react';
import { ExternalLink, Gift, Play, Clock, Users } from 'lucide-react';

const Content: React.FC = () => {
  const bonusModules = [
    {
      title: "Receita Fit Turbo",
      description: `Em breve você terá acesso ao produto exclusivo **30 receitas fit poderosas**, para emagrecer até **5 kg em 7 dias**, com pratos que simulam o efeito do famoso Monjaro.

Essas receitas utilizam ingredientes naturais que controlam o apetite, reduzem a compulsão e promovem saciedade intensa — um "choque" natural de emagrecimento. Ideal para iniciar sua jornada com mais energia e menos fome.

Aproveite, esse bônus pode sair do ar a qualquer momento!`,
      link: "https://pay.kiwify.com.br/CcjxFu7",
      buttonText: "Clique aqui para garantir agora seu acesso às receitas fit",
      isBonus: true
    },
    {
      title: "Plano Alimentar Completo + Calculadora de Calorias",
      description: `O melhor plano alimentar que você vai encontrar — tão completo que substitui a consulta com nutricionista!

Com cálculos precisos de calorias, TMB personalizada e planos para todos os objetivos, este eBook entrega tudo o que você precisa para transformar seu corpo e saúde, sem confusão e sem perder tempo.

Tenha um guia profissional na palma da mão e assuma o controle da sua alimentação hoje mesmo!`,
      link: "https://pay.kiwify.com.br/NLh6gMU",
      buttonText: "Garantir meu plano alimentar completo",
      isBonus: true
    }
  ];

  const modules = [
    {
      id: 1,
      title: "Módulo 1 – A fórmula da Dança Metabólica",
      description: "Descubra como a dança pode ser seu maior atalho para emagrecer de 3 a 16 kg sem academia.",
      youtubeUrl: "https://www.youtube.com/watch?v=pY1EgCeJArY",
      duration: "25 min",
      thumbnail: "https://img.youtube.com/vi/pY1EgCeJArY/maxresdefault.jpg"
    },
    {
      id: 2,
      title: "Módulo 2 – Queima de gordura localizada",
      description: "Foco total na barriga e cintura. Metabolismo ativado em 10 minutos.",
      youtubeUrl: "https://www.youtube.com/watch?v=2UEnsnqSXBM",
      duration: "15 min",
      thumbnail: "https://img.youtube.com/vi/2UEnsnqSXBM/maxresdefault.jpg"
    },
    {
      id: 3,
      title: "Módulo 3 – Levanta Bumbum e Modela Coxas",
      description: "Treino dançante para empinar e definir, sem impacto.",
      youtubeUrl: "https://www.youtube.com/watch?v=-SmJBqKFfk4",
      duration: "20 min",
      thumbnail: "https://img.youtube.com/vi/-SmJBqKFfk4/maxresdefault.jpg"
    },
    {
      id: 4,
      title: "Módulo 4 – Aula Detox para TPM e Inchaço",
      description: "Movimentos hormonais que aliviam sintomas e desincham o corpo.",
      youtubeUrl: "https://www.youtube.com/watch?v=4Movp9Y-T6Y",
      duration: "18 min",
      thumbnail: "https://img.youtube.com/vi/4Movp9Y-T6Y/maxresdefault.jpg"
    },
    {
      id: 5,
      title: "Módulo 5 – Barriga Chapada em 7 Dias",
      description: "Sequência intensiva para eliminar retenção e ativar o abdômen.",
      youtubeUrl: "https://www.youtube.com/watch?v=MpyJvqb9P7k",
      duration: "22 min",
      thumbnail: "https://img.youtube.com/vi/MpyJvqb9P7k/maxresdefault.jpg"
    },
    {
      id: 6,
      title: "Módulo 6 – Dança da Juventude",
      description: "Melhora da postura, firmeza da pele e mais energia.",
      youtubeUrl: "https://www.youtube.com/watch?v=i0SiAqAO0YA",
      duration: "30 min",
      thumbnail: "https://img.youtube.com/vi/i0SiAqAO0YA/maxresdefault.jpg"
    },
    {
      id: 7,
      title: "Módulo 7 – Mentalidade Magra: Mente em Movimento",
      description: "Trabalho mental com autoestima, foco e motivação.",
      youtubeUrl: "https://www.youtube.com/watch?v=ObDAK5W0Cs8",
      duration: "35 min",
      thumbnail: "https://img.youtube.com/vi/ObDAK5W0Cs8/maxresdefault.jpg"
    },
    {
      id: 8,
      title: "Módulo Extra – ATUALIZAÇÃO: Conteúdos Novos em Breve",
      description: "Este curso será atualizado com novos treinos e conteúdos exclusivos. Fique ligada!",
      youtubeUrl: null,
      duration: "Em breve",
      thumbnail: null,
      isComingSoon: true
    }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Dança Metabólica
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          Transforme seu corpo dançando. Emagreça de 3 a 16 kg sem academia, com movimentos divertidos e eficazes.
        </p>
        <div className="flex items-center justify-center space-x-6 mt-6 text-gray-400">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5" />
            <span>Mais de 10.000 alunas</span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5" />
            <span>8 módulos completos</span>
          </div>
        </div>
      </div>

      {/* Bonus Modules */}
      <div className="space-y-6">
        {bonusModules.map((bonusModule, index) => (
          <div key={index} className="relative overflow-hidden bg-gradient-to-r from-red-900/30 to-red-600/30 rounded-2xl p-6 border border-red-500/30">
            <div className="absolute top-0 right-0 p-3">
              <Gift className="w-6 h-6 text-red-400" />
            </div>
            <div className="mb-4">
              <div className="inline-flex items-center space-x-2 bg-red-600/20 text-red-400 px-3 py-1 rounded-full text-sm font-semibold mb-3">
                <Gift className="w-4 h-4" />
                <span>MÓDULO BÔNUS</span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">{bonusModule.title}</h2>
              <div className="prose prose-red max-w-none">
                {bonusModule.description.split('\n\n').map((paragraph, pIndex) => (
                  <p key={pIndex} className="text-gray-300 leading-relaxed mb-4">
                    {paragraph.includes('**') ? (
                      paragraph.split('**').map((part, partIndex) => 
                        partIndex % 2 === 1 ? <strong key={partIndex}>{part}</strong> : part
                      )
                    ) : paragraph}
                  </p>
                ))}
              </div>
            </div>
            <a
              href={bonusModule.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
            >
              <ExternalLink className="w-5 h-5" />
              <span>{bonusModule.buttonText}</span>
            </a>
          </div>
        ))}
      </div>

      {/* Combined Bonus Button */}
      <div className="text-center">
        <a
          href="https://pay.kiwify.com.br/NLh6gMU"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-3 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-4 px-8 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          <Gift className="w-6 h-6" />
          <span className="text-lg">Garantir Todos os Bônus Agora</span>
          <ExternalLink className="w-5 h-5" />
        </a>
      </div>

      {/* Modules Grid */}
      <div className="space-y-6">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Módulos do Curso</h2>
        
        <div className="grid gap-6">
          {modules.map((module) => (
            <div
              key={module.id}
              className="group bg-gray-900/50 hover:bg-gray-800/50 border border-gray-800 hover:border-gray-700 rounded-2xl overflow-hidden transition-all duration-300 transform hover:scale-[1.02]"
            >
              <div className="flex flex-col lg:flex-row">
                {/* Thumbnail */}
                <div className="lg:w-96 h-48 lg:h-auto bg-gray-800 flex items-center justify-center relative overflow-hidden">
                  {module.thumbnail ? (
                    <img
                      src={module.thumbnail}
                      alt={module.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        target.nextElementSibling?.classList.remove('hidden');
                      }}
                    />
                  ) : null}
                  <div className={`absolute inset-0 flex items-center justify-center bg-gray-800 ${module.thumbnail ? 'hidden' : ''}`}>
                    {module.isComingSoon ? (
                      <div className="text-center">
                        <Clock className="w-12 h-12 text-gray-600 mx-auto mb-2" />
                        <p className="text-gray-400 text-sm">Em breve</p>
                      </div>
                    ) : (
                      <Play className="w-16 h-16 text-red-500" />
                    )}
                  </div>
                  {!module.isComingSoon && (
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Play className="w-16 h-16 text-white" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors duration-200">
                        {module.title}
                      </h3>
                      {module.duration && (
                        <span className="text-sm text-gray-400 bg-gray-800 px-2 py-1 rounded">
                          {module.duration}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      {module.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    {module.youtubeUrl ? (
                      <a
                        href={module.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                      >
                        <Play className="w-4 h-4" />
                        <span>Assistir no YouTube</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ) : (
                      <div className="inline-flex items-center space-x-2 bg-gray-700 text-gray-300 font-semibold py-2 px-4 rounded-lg cursor-not-allowed">
                        <Clock className="w-4 h-4" />
                        <span>Em breve</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Message */}
      <div className="text-center py-12 border-t border-gray-800">
        <p className="text-gray-400 text-lg">
          Continue sua jornada de transformação! 💃
        </p>
        <p className="text-gray-500 mt-2">
          Novos conteúdos sendo adicionados regularmente.
        </p>
      </div>
    </div>
  );
};

export default Content;