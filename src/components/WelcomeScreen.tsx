import React from 'react';
import { MessageSquare, Zap, Shield, ArrowRight, Star, Cpu, Brain, Code, Rocket, Globe, Heart, Crown, Building2, Sparkles } from 'lucide-react';
import Logo from './Logo';

interface WelcomeScreenProps {
  onExampleClick: (text: string) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onExampleClick }) => {
  const features = [
    {
      icon: Crown,
      title: 'Vishwakarma AI Engine',
      description: 'Our flagship AI model with divine-level reasoning and multi-domain mastery',
      color: 'from-yellow-400 via-orange-500 to-red-500',
      delay: '0ms'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Get instant responses with optimized AI models and real-time streaming',
      color: 'from-cyan-400 via-teal-500 to-emerald-600',
      delay: '100ms'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Your conversations are secure with enterprise-grade encryption and privacy',
      color: 'from-green-400 via-emerald-500 to-teal-600',
      delay: '200ms'
    },
  ];

  const models = [
    {
      name: "Vishwakarma AI v1",
      description: "Our flagship AI with divine-level reasoning and creativity",
      icon: "🏛️",
      isDefault: true,
      isPremium: true,
      color: "from-yellow-500 to-orange-600"
    },
    {
      name: "Llama 3.3 Nemotron",
      description: "Advanced reasoning and instruction following",
      icon: "🦙",
      color: "from-cyan-500 to-teal-600"
    },
    {
      name: "Mistral Small 3.2",
      description: "Efficient and fast responses",
      icon: "🌪️",
      color: "from-teal-500 to-emerald-600"
    },
    {
      name: "DeepSeek R1",
      description: "Advanced reasoning capabilities",
      icon: "🔍",
      color: "from-emerald-500 to-cyan-600"
    }
  ];

  const examples = [
    {
      text: "Explain quantum computing like Vishwakarma would explain divine architecture",
      category: "Science",
      icon: "🔬",
      color: "from-cyan-500 to-teal-500"
    },
    {
      text: "Write a Python function with the precision of a divine craftsman",
      category: "Programming",
      icon: "💻",
      color: "from-teal-500 to-emerald-500"
    },
    {
      text: "Help me architect an innovative mobile app like a digital palace",
      category: "Creative",
      icon: "💡",
      color: "from-emerald-500 to-cyan-500"
    },
    {
      text: "Compare AI models with the wisdom of the divine architect",
      category: "AI Research",
      icon: "🤖",
      color: "from-blue-500 to-cyan-500"
    },
    {
      text: "Solve complex mathematics with divine precision",
      category: "Mathematics",
      icon: "📊",
      color: "from-teal-500 to-blue-500"
    },
    {
      text: "Craft a professional email with masterful eloquence",
      category: "Writing",
      icon: "✍️",
      color: "from-emerald-500 to-teal-500"
    },
  ];

  return (
    <div className="flex-1 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Enhanced animated background with Vishwakarma theme */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-24 h-24 bg-gradient-to-br from-yellow-400/10 via-orange-500/10 to-red-600/10 rounded-full blur-xl floating"></div>
        <div className="absolute top-40 right-32 w-20 h-20 bg-gradient-to-br from-cyan-400/10 to-teal-600/10 rounded-full blur-xl floating animation-delay-200"></div>
        <div className="absolute bottom-32 left-40 w-28 h-28 bg-gradient-to-br from-emerald-400/10 to-cyan-600/10 rounded-full blur-xl floating animation-delay-300"></div>
        <div className="absolute top-1/2 right-20 w-16 h-16 bg-gradient-to-br from-yellow-400/10 to-orange-600/10 rounded-full blur-xl floating animation-delay-400"></div>
      </div>

      <div className="max-w-6xl w-full relative z-10">
        {/* Enhanced Hero Section with Vishwakarma Branding */}
        <div className="text-center mb-16 fade-in">
          <div className="relative mb-10">
            <div className="w-32 h-32 mx-auto mb-8 floating pulse-glow shadow-2xl relative">
              <img 
                src="/icon.png" 
                alt="Vishwakarma AI" 
                className="w-full h-full object-contain drop-shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-orange-500/20 to-red-600/20 rounded-3xl blur-xl animate-pulse"></div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-xl floating animation-delay-100">
                <Crown className="w-4 h-4 text-white" />
              </div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-gradient-to-r from-cyan-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg floating animation-delay-200">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
            </div>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-yellow-500 via-orange-600 to-red-600 bg-clip-text text-transparent">
              Vishwakarma AI
            </span>
          </h1>
          <p className="text-2xl md:text-3xl text-gray-600 dark:text-gray-300 mb-4 font-light leading-relaxed">
            Divine Intelligence. Masterful Craftsmanship. Infinite Possibilities.
          </p>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed mb-6">
            Named after the divine architect and craftsman, Vishwakarma AI embodies mastery across all domains of knowledge. 
            Experience AI that doesn't just respond—it creates, innovates, and crafts solutions with divine precision.
          </p>
          
          {/* Enhanced Vishwakarma Industries Attribution */}
          <div className="flex items-center justify-center space-x-2 mb-8">
            <Building2 className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            <span className="text-lg text-gray-500 dark:text-gray-400 font-medium">
              Powered by Vishwakarma Industries
            </span>
          </div>
          
          {/* Enhanced Stats with Vishwakarma theme */}
          <div className="flex items-center justify-center space-x-8 mt-8">
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-yellow-500 to-orange-600 bg-clip-text text-transparent">∞</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Divine Capabilities</div>
            </div>
            <div className="w-px h-10 bg-gray-300 dark:bg-gray-600"></div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-cyan-500 to-teal-600 bg-clip-text text-transparent">8+</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">AI Models</div>
            </div>
            <div className="w-px h-10 bg-gray-300 dark:bg-gray-600"></div>
            <div className="text-center">
              <div className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-cyan-600 bg-clip-text text-transparent">24/7</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">Always Crafting</div>
            </div>
          </div>
        </div>

        {/* Enhanced Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card-enhanced p-8 rounded-2xl hover-lift group scale-in relative overflow-hidden"
              style={{ animationDelay: feature.delay }}
            >
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-xl"></div>
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-500 shadow-xl relative`}>
                <feature.icon className="w-8 h-8 text-white" />
                {feature.icon === Crown && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-300 rounded-full animate-pulse"></div>
                )}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Enhanced Models Section */}
        <div className="mb-16 fade-in">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Divine AI Architecture
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Choose from our collection of advanced AI models, each crafted for specific domains of mastery
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {models.map((model, index) => (
              <div
                key={index}
                className="card-enhanced p-6 rounded-xl text-center hover-lift group scale-in relative overflow-hidden"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {model.isPremium && (
                  <div className="absolute top-2 right-2">
                    <Crown className="w-4 h-4 text-yellow-500" />
                  </div>
                )}
                <div className={`w-14 h-14 bg-gradient-to-br ${model.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                  <span className="text-2xl">{model.icon}</span>
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white mb-2 text-sm">
                  {model.name}
                  {model.isDefault && (
                    <span className="ml-2 text-xs bg-gradient-to-r from-emerald-400 to-teal-500 text-white px-2 py-1 rounded-full font-semibold">
                      Default
                    </span>
                  )}
                  {model.isPremium && (
                    <span className="ml-1 text-xs bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 rounded-full font-semibold">
                      Premium
                    </span>
                  )}
                </h4>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  {model.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Example Prompts */}
        <div className="mb-16 fade-in">
          <div className="text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Craft Your First Masterpiece
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Experience the divine precision of Vishwakarma AI with these carefully crafted examples
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {examples.map((example, index) => (
              <button
                key={index}
                onClick={() => onExampleClick(example.text)}
                className="group p-6 card-enhanced rounded-xl text-left hover-lift transition-all duration-300 glow-on-hover scale-in relative overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-lg"></div>
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${example.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                    <span className="text-xl">{example.icon}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`text-xs font-bold bg-gradient-to-r ${example.color} text-white px-2 py-1 rounded-full`}>
                        {example.category}
                      </span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white font-semibold leading-relaxed text-sm">
                      "{example.text}"
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-cyan-500 group-hover:translate-x-1 transition-all duration-300 flex-shrink-0" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Enhanced Call to Action */}
        <div className="relative scale-in">
          <div className="card-enhanced p-10 rounded-2xl text-center overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 via-orange-500/10 to-red-500/10 morphing-bg"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-center space-x-4 mb-6">
                <Crown className="w-8 h-8 text-yellow-500" />
                <Building2 className="w-8 h-8 text-cyan-500" />
                <Sparkles className="w-8 h-8 text-emerald-500" />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Ready to Experience Divine Intelligence?
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                Join the future of AI conversation with Vishwakarma AI. Like the divine architect who crafted 
                the weapons of gods and palaces of heaven, our AI crafts responses with unmatched precision, 
                creativity, and intelligence.
              </p>
              <div className="flex items-center justify-center space-x-4 text-yellow-600 dark:text-yellow-400">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-full flex items-center justify-center shadow-xl floating">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">Begin Your Journey</span>
                <Crown className="w-6 h-6 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;