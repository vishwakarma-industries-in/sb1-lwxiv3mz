import React, { useState } from 'react';
import { X, Settings as SettingsIcon, Key, Sliders, Save, RotateCcw, Cpu, Zap, Building2, Crown } from 'lucide-react';
import { ChatSettings } from '../types';
import Logo from './Logo';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
  settings: ChatSettings;
  onUpdateSettings: (settings: ChatSettings) => void;
}

const Settings: React.FC<SettingsProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
}) => {
  const [localSettings, setLocalSettings] = useState(settings);
  const [isSaving, setIsSaving] = useState(false);

  const models = [
    {
      id: 'vishwakarma/vishwakarma-ai-v1:free',
      name: 'Vishwakarma AI v1',
      provider: 'Vishwakarma Industries',
      description: 'Our flagship AI model with advanced reasoning and multi-domain expertise',
      isDefault: true,
      isPremium: true,
      icon: '🏛️'
    },
    {
      id: 'nvidia/llama-3.3-nemotron-super-49b-v1:free',
      name: 'Llama 3.3 Nemotron 49B',
      provider: 'NVIDIA',
      description: 'Advanced reasoning and instruction following',
      icon: '🦙'
    },
    {
      id: 'mistralai/mistral-small-3.2-24b-instruct:free',
      name: 'Mistral Small 3.2 24B',
      provider: 'Mistral AI',
      description: 'Efficient and fast responses',
      icon: '🌪️'
    },
    {
      id: 'deepseek/deepseek-r1-0528:free',
      name: 'DeepSeek R1',
      provider: 'DeepSeek',
      description: 'Advanced reasoning capabilities',
      icon: '🔍'
    },
    {
      id: 'microsoft/mai-ds-r1:free',
      name: 'MAI DS R1',
      provider: 'Microsoft',
      description: 'Microsoft AI research model',
      icon: '🏢'
    },
    {
      id: 'google/gemma-3-12b-it:free',
      name: 'Gemma 3 12B IT',
      provider: 'Google',
      description: 'Google\'s instruction-tuned model',
      icon: '💎'
    },
    {
      id: 'qwen/qwq-32b:free',
      name: 'QwQ 32B',
      provider: 'Qwen',
      description: 'Question-answering specialist',
      icon: '❓'
    },
    {
      id: 'openrouter/cypher-alpha:free',
      name: 'Cypher Alpha',
      provider: 'OpenRouter',
      description: 'General purpose model',
      icon: '🔐'
    }
  ];

  const handleSave = async () => {
    setIsSaving(true);
    try {
      onUpdateSettings(localSettings);
      setTimeout(() => {
        setIsSaving(false);
        onClose();
      }, 500);
    } catch (error) {
      setIsSaving(false);
      console.error('Failed to save settings:', error);
    }
  };

  const handleReset = () => {
    const defaultSettings: ChatSettings = {
      model: 'vishwakarma/vishwakarma-ai-v1:free',
      temperature: 0.7,
      maxTokens: 2048,
      apiKey: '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',
      baseUrl: 'https://openrouter.ai/api/v1',
    };
    setLocalSettings(defaultSettings);
  };

  const handleInputChange = (field: keyof ChatSettings, value: string | number) => {
    setLocalSettings(prev => ({ ...prev, [field]: value }));
  };

  const selectedModel = models.find(m => m.id === localSettings.model);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto border border-gray-200 dark:border-gray-700">
        {/* Enhanced Header with Vishwakarma Branding */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-cyan-50 via-teal-50 to-emerald-50 dark:from-cyan-900/20 dark:via-teal-900/20 dark:to-emerald-900/20">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Logo size="sm" showText={false} />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <Crown className="w-2.5 h-2.5 text-white" />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
                Vishwakarma AI Settings
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center space-x-2">
                <Building2 className="w-3 h-3" />
                <span>Powered by Vishwakarma Industries</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
          >
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Model Selection */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-lg flex items-center justify-center">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  AI Model Selection
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Choose from our advanced AI models and industry-leading alternatives
                </p>
              </div>
            </div>

            {/* Current Model Display */}
            {selectedModel && (
              <div className={`p-4 rounded-xl border-2 ${
                selectedModel.isPremium 
                  ? 'bg-gradient-to-r from-yellow-50 via-orange-50 to-red-50 dark:from-yellow-900/20 dark:via-orange-900/20 dark:to-red-900/20 border-yellow-300 dark:border-yellow-700'
                  : 'bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20 border-cyan-200 dark:border-cyan-800'
              }`}>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{selectedModel.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className={`font-semibold ${
                        selectedModel.isPremium 
                          ? 'text-yellow-900 dark:text-yellow-100' 
                          : 'text-cyan-900 dark:text-cyan-100'
                      }`}>
                        {selectedModel.name}
                      </h4>
                      {selectedModel.isDefault && (
                        <span className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 px-2 py-1 rounded-full font-semibold">
                          Default
                        </span>
                      )}
                      {selectedModel.isPremium && (
                        <span className="text-xs bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-2 py-1 rounded-full font-semibold flex items-center space-x-1">
                          <Crown className="w-3 h-3" />
                          <span>Premium</span>
                        </span>
                      )}
                    </div>
                    <p className={`text-sm ${
                      selectedModel.isPremium 
                        ? 'text-yellow-700 dark:text-yellow-300' 
                        : 'text-cyan-700 dark:text-cyan-300'
                    }`}>
                      {selectedModel.provider} • {selectedModel.description}
                    </p>
                  </div>
                </div>
              </div>
            )}
            
            {/* Model Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {models.map((model) => (
                <button
                  key={model.id}
                  onClick={() => handleInputChange('model', model.id)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 text-left relative overflow-hidden ${
                    localSettings.model === model.id
                      ? model.isPremium
                        ? 'border-yellow-500 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20'
                        : 'border-cyan-500 bg-cyan-50 dark:bg-cyan-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                  }`}
                >
                  {model.isPremium && (
                    <div className="absolute top-2 right-2">
                      <Crown className="w-4 h-4 text-yellow-500" />
                    </div>
                  )}
                  <div className="flex items-start space-x-3">
                    <span className="text-xl">{model.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                          {model.name}
                        </h4>
                        {model.isDefault && (
                          <span className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 px-2 py-1 rounded-full">
                            Default
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                        {model.provider}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-300">
                        {model.description}
                      </p>
                    </div>
                    {localSettings.model === model.id && (
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        model.isPremium ? 'bg-yellow-500' : 'bg-cyan-500'
                      }`}>
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* API Configuration */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-lg flex items-center justify-center">
                <Key className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  API Configuration
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Configure your API endpoint and authentication
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Base URL
                </label>
                <input
                  type="url"
                  value={localSettings.baseUrl}
                  onChange={(e) => handleInputChange('baseUrl', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl 
                           bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                           focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent
                           transition-all duration-200"
                  placeholder="https://openrouter.ai/api/v1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  API Key
                </label>
                <input
                  type="password"
                  value={localSettings.apiKey}
                  onChange={(e) => handleInputChange('apiKey', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl 
                           bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                           focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent
                           transition-all duration-200"
                  placeholder="sk-or-v1-..."
                />
              </div>
            </div>
          </div>

          {/* Model Parameters */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-cyan-600 rounded-lg flex items-center justify-center">
                <Sliders className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Model Parameters
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Fine-tune the AI's behavior and response style
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Temperature
                  </label>
                  <span className="text-sm font-mono bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-lg">
                    {localSettings.temperature}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="2"
                  step="0.1"
                  value={localSettings.temperature}
                  onChange={(e) => handleInputChange('temperature', parseFloat(e.target.value))}
                  className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
                  <span>More Focused</span>
                  <span>More Creative</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Max Tokens
                </label>
                <input
                  type="number"
                  min="1"
                  max="8192"
                  value={localSettings.maxTokens}
                  onChange={(e) => handleInputChange('maxTokens', parseInt(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl 
                           bg-white dark:bg-gray-800 text-gray-900 dark:text-white
                           focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent
                           transition-all duration-200"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Maximum number of tokens in the response (1-8192)
                </p>
              </div>
            </div>
          </div>

          {/* Enhanced Information with Vishwakarma Branding */}
          <div className="bg-gradient-to-r from-cyan-50 via-teal-50 to-emerald-50 dark:from-cyan-900/20 dark:via-teal-900/20 dark:to-emerald-900/20 p-6 rounded-xl border border-cyan-200 dark:border-cyan-800">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-cyan-900 dark:text-cyan-100 mb-3 flex items-center space-x-2">
                  <span>About Vishwakarma Industries</span>
                  <Zap className="w-5 h-5" />
                </h4>
                <div className="space-y-3 text-sm text-cyan-700 dark:text-cyan-300 leading-relaxed">
                  <p>
                    <strong>Vishwakarma AI</strong> is our flagship artificial intelligence platform, named after the divine architect and craftsman in Hindu mythology. Just as Vishwakarma was the master of all crafts and creator of divine weapons and palaces, our AI embodies mastery across multiple domains of knowledge and capability.
                  </p>
                  <p>
                    Our platform integrates multiple advanced language models through strategic partnerships, offering you access to cutting-edge AI technology including Llama 3.3 Nemotron, Mistral, DeepSeek, and other industry-leading models.
                  </p>
                  <p>
                    <strong>Vishwakarma Industries</strong> is committed to democratizing access to advanced AI while maintaining the highest standards of quality, security, and innovation. We believe in the power of AI to augment human creativity and productivity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
          <div className="flex items-center space-x-4">
            <button
              onClick={handleReset}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset to Default</span>
            </button>
            <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center space-x-2">
              <Building2 className="w-3 h-3" />
              <span>© 2024 Vishwakarma Industries</span>
            </div>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="px-6 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;