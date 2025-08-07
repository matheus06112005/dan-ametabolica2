import React from 'react';
import { User, Calendar, Award, TrendingUp, Clock, CheckCircle } from 'lucide-react';

const Profile: React.FC = () => {
  const userProgress = [
    { module: 'Módulo 1', completed: true, completedAt: '2024-01-15' },
    { module: 'Módulo 2', completed: true, completedAt: '2024-01-17' },
    { module: 'Módulo 3', completed: true, completedAt: '2024-01-20' },
    { module: 'Módulo 4', completed: false, completedAt: null },
    { module: 'Módulo 5', completed: false, completedAt: null },
    { module: 'Módulo 6', completed: false, completedAt: null },
    { module: 'Módulo 7', completed: false, completedAt: null },
  ];

  const completedModules = userProgress.filter(module => module.completed).length;
  const totalModules = userProgress.length;
  const progressPercentage = Math.round((completedModules / totalModules) * 100);

  const stats = [
    {
      icon: Award,
      title: 'Módulos Completados',
      value: `${completedModules}/${totalModules}`,
      color: 'text-red-400'
    },
    {
      icon: TrendingUp,
      title: 'Progresso Geral',
      value: `${progressPercentage}%`,
      color: 'text-green-400'
    },
    {
      icon: Calendar,
      title: 'Membro desde',
      value: 'Janeiro 2024',
      color: 'text-blue-400'
    },
    {
      icon: Clock,
      title: 'Tempo de Treino',
      value: '85 minutos',
      color: 'text-purple-400'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-red-600 to-red-700 rounded-full mb-6">
          <User className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-2">
          Seu Perfil
        </h1>
        <p className="text-xl text-gray-300">
          Aluna da Dança Metabólica
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div
              key={index}
              className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 text-center hover:border-gray-700 transition-colors duration-200"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-800 rounded-lg mb-4">
                <IconComponent className={`w-6 h-6 ${stat.color}`} />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {stat.title}
              </h3>
              <p className={`text-2xl font-bold ${stat.color}`}>
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-white">
            Progresso do Curso
          </h2>
          <span className="text-red-400 font-bold text-lg">
            {progressPercentage}%
          </span>
        </div>
        
        <div className="w-full bg-gray-800 rounded-full h-3 mb-6">
          <div
            className="bg-gradient-to-r from-red-600 to-red-500 h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <p className="text-gray-300 text-center">
          Você completou <span className="font-bold text-red-400">{completedModules}</span> de{' '}
          <span className="font-bold text-white">{totalModules}</span> módulos disponíveis
        </p>
      </div>

      {/* Module Progress */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-white mb-6">
          Progresso por Módulo
        </h2>
        
        <div className="space-y-4">
          {userProgress.map((module, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gray-800/50 rounded-xl hover:bg-gray-800 transition-colors duration-200"
            >
              <div className="flex items-center space-x-4">
                <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${
                  module.completed ? 'bg-green-600' : 'bg-gray-700'
                }`}>
                  {module.completed ? (
                    <CheckCircle className="w-5 h-5 text-white" />
                  ) : (
                    <Clock className="w-5 h-5 text-gray-400" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {module.module}
                  </h3>
                  <p className={`text-sm ${
                    module.completed ? 'text-green-400' : 'text-gray-400'
                  }`}>
                    {module.completed 
                      ? `Concluído em ${new Date(module.completedAt!).toLocaleDateString('pt-BR')}`
                      : 'Não iniciado'
                    }
                  </p>
                </div>
              </div>
              
              <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                module.completed 
                  ? 'bg-green-600/20 text-green-400' 
                  : 'bg-gray-700/50 text-gray-400'
              }`}>
                {module.completed ? 'Completo' : 'Pendente'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-gradient-to-r from-red-900/30 to-red-600/30 rounded-2xl p-8 border border-red-500/30">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">
          Conquistas
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-yellow-600 rounded-full mb-3">
              <Award className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-white mb-2">Primeiro Passo</h3>
            <p className="text-gray-300 text-sm">Completou o primeiro módulo</p>
          </div>
          
          <div className={`text-center p-4 ${completedModules >= 3 ? 'opacity-100' : 'opacity-50'}`}>
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-3 ${
              completedModules >= 3 ? 'bg-silver-600' : 'bg-gray-600'
            }`}>
              <Award className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-white mb-2">Em Progresso</h3>
            <p className="text-gray-300 text-sm">Complete 3 módulos</p>
          </div>
          
          <div className={`text-center p-4 ${completedModules === totalModules ? 'opacity-100' : 'opacity-50'}`}>
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-3 ${
              completedModules === totalModules ? 'bg-gold-600' : 'bg-gray-600'
            }`}>
              <Award className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-white mb-2">Mestre da Dança</h3>
            <p className="text-gray-300 text-sm">Complete todos os módulos</p>
          </div>
        </div>
      </div>

      {/* Motivational Message */}
      <div className="text-center py-8">
        <h3 className="text-2xl font-bold text-white mb-4">
          Continue sua jornada! 🌟
        </h3>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Você está fazendo um trabalho incrível! Cada módulo completado é um passo mais próximo 
          da sua transformação. Continue dançando e transformando seu corpo e sua vida.
        </p>
      </div>
    </div>
  );
};

export default Profile;