import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqItems = [
    {
      id: 1,
      question: "Como funciona a Dança Metabólica?",
      answer: "A Dança Metabólica é um método revolucionário que combina movimentos de dança com exercícios específicos para acelerar o metabolismo. Cada aula é projetada para queimar gordura, tonificar músculos e melhorar sua disposição, tudo isso de forma divertida e sem precisar sair de casa."
    },
    {
      id: 2,
      question: "Preciso ter experiência com dança?",
      answer: "Não! O método foi desenvolvido para pessoas de todos os níveis. Os movimentos são simples, fáceis de seguir e adaptáveis ao seu ritmo. Começamos do básico e evoluímos gradualmente."
    },
    {
      id: 3,
      question: "Quanto tempo dura cada aula?",
      answer: "As aulas variam entre 10 a 35 minutos, dependendo do módulo. Você pode fazer no seu ritmo e repetir quantas vezes quiser. O importante é a consistência!"
    },
    {
      id: 4,
      question: "Posso fazer se tenho limitações físicas?",
      answer: "Sim! Todos os exercícios podem ser adaptados. Temos variações de baixo impacto e movimentos que respeitam limitações. Sempre consulte seu médico antes de iniciar qualquer programa de exercícios."
    },
    {
      id: 5,
      question: "Em quanto tempo vejo resultados?",
      answer: "Muitas alunas relatam sentir mais energia e disposição já na primeira semana. Resultados visíveis na composição corporal geralmente aparecem entre 2-4 semanas com a prática regular."
    },
    {
      id: 6,
      question: "Preciso de equipamentos especiais?",
      answer: "Não! Você só precisa de um espaço confortável em casa, roupas adequadas para exercício e muita disposição. Tudo pode ser feito com o peso do próprio corpo."
    },
    {
      id: 7,
      question: "Como acessar o bônus de receitas fit?",
      answer: "O bônus 'Receita Fit Turbo' estará disponível em breve através do link especial fornecido na plataforma. Este é um conteúdo exclusivo com 30 receitas poderosas para potencializar seus resultados."
    },
    {
      id: 8,
      question: "Posso fazer as aulas quantas vezes quiser?",
      answer: "Sim! Você tem acesso vitalício ao conteúdo. Pode repetir as aulas quantas vezes desejar e no horário que for mais conveniente para você."
    },
    {
      id: 9,
      question: "E se eu não conseguir acompanhar o ritmo?",
      answer: "Não se preocupe! Você pode pausar, retroceder e repetir os movimentos quantas vezes precisar. O importante é ir no seu ritmo e respeitar seus limites."
    },
    {
      id: 10,
      question: "Terei suporte durante o curso?",
      answer: "Sim! Temos uma comunidade ativa onde você pode tirar dúvidas, compartilhar resultados e se motivar com outras alunas que estão na mesma jornada."
    }
  ];

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-red-600 rounded-full mb-6">
          <HelpCircle className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">
          Perguntas Frequentes
        </h1>
        <p className="text-xl text-gray-300">
          Tire todas suas dúvidas sobre a Dança Metabólica
        </p>
      </div>

      {/* FAQ Items */}
      <div className="space-y-4">
        {faqItems.map((item) => {
          const isOpen = openItems.includes(item.id);
          
          return (
            <div
              key={item.id}
              className="bg-gray-900/50 border border-gray-800 rounded-2xl overflow-hidden transition-all duration-200 hover:border-gray-700"
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-800/30 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-white pr-4">
                  {item.question}
                </h3>
                <div className="flex-shrink-0">
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-red-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </button>
              
              {isOpen && (
                <div className="px-6 pb-5">
                  <div className="border-t border-gray-800 pt-4">
                    <p className="text-gray-300 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Contact Section */}
      <div className="bg-gradient-to-r from-red-900/30 to-red-600/30 rounded-2xl p-8 text-center border border-red-500/30 mt-12">
        <h3 className="text-2xl font-bold text-white mb-4">
          Ainda tem dúvidas?
        </h3>
        <p className="text-gray-300 mb-6">
          Nossa equipe está aqui para ajudar você em sua jornada de transformação.
        </p>
        <div className="space-y-3 text-gray-300">
          <p>
            <strong>Suporte:</strong> disponível através da nossa comunidade exclusiva
          </p>
          <p>
            <strong>Horário:</strong> Segunda a Sexta, 9h às 18h
          </p>
        </div>
      </div>
    </div>
  );
};

export default FAQ;