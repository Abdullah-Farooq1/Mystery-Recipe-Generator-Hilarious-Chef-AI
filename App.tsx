import React, { useState, useCallback, useEffect } from 'react';
import { generateRecipe } from './services/geminiService';
import { Recipe } from './types';
import { RecipeDisplay } from './components/RecipeDisplay';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ChefHatIcon } from './components/icons/ChefHatIcon';
import { translations } from './translations';

type Language = 'en' | 'ur';

const App: React.FC = () => {
  const [ingredients, setIngredients] = useState(['', '', '']);
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
  }, [language]);

  const t = translations[language];

  const handleIngredientChange = (index: number, value: string) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = value;
    setIngredients(newIngredients);
  };

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (ingredients.some(ing => ing.trim() === '')) {
      setError(t.errorAllThree);
      return;
    }

    setIsLoading(true);
    setError(null);
    setRecipe(null);

    try {
      const result = await generateRecipe(ingredients[0], ingredients[1], ingredients[2], language);
      if (result) {
        setRecipe(result);
      } else {
        setError(t.errorStumped);
      }
    } catch (err: any) {
      if (err.message === 'tantrum') {
        setError(t.errorTantrum);
      } else {
        setError(t.errorUnknown);
      }
    } finally {
      setIsLoading(false);
    }
  }, [ingredients, language, t]);
  
  const InitialStateDisplay: React.FC = () => (
    <div className="text-center p-8 bg-slate-800/30 rounded-lg border border-slate-700">
      <h2 className="text-2xl font-bold text-slate-100 mb-2">{t.initialWelcome}</h2>
      <p className="text-slate-400 max-w-prose mx-auto">{t.initialMessage}</p>
    </div>
  );
  
  const LanguageSwitcher: React.FC = () => (
    <div className="absolute top-4 right-4 flex items-center gap-2">
       <button onClick={() => setLanguage('en')} className={`px-3 py-1 text-sm rounded-md transition-colors ${language === 'en' ? 'bg-amber-500 text-white font-bold' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>{t.english}</button>
      <button onClick={() => setLanguage('ur')} className={`px-3 py-1 text-sm rounded-md transition-colors ${language === 'ur' ? 'bg-amber-500 text-white font-bold' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>{t.urdu}</button>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans p-4 sm:p-6 lg:p-8 relative">
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
      `}</style>
      <LanguageSwitcher />
      <main className="max-w-4xl mx-auto">
        <header className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center gap-4">
            <ChefHatIcon className="w-10 h-10 text-amber-400" />
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tighter text-white">
              {t.title.split(' ').slice(0, 2).join(' ')} <span className="text-amber-400">{t.title.split(' ').slice(2).join(' ')}</span>
            </h1>
          </div>
          <p className="mt-4 text-lg text-slate-400">{t.subtitle}</p>
        </header>
        
        <div className="bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-700 mb-8">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {[0, 1, 2].map((index) => (
                <input
                  key={index}
                  type="text"
                  value={ingredients[index]}
                  onChange={(e) => handleIngredientChange(index, e.target.value)}
                  placeholder={`${t.ingredientPlaceholder} #${index + 1}`}
                  className="w-full bg-slate-900 border-2 border-slate-600 rounded-lg p-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
                  disabled={isLoading}
                />
              ))}
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold py-3 px-6 rounded-lg hover:from-amber-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
              disabled={isLoading}
            >
              {isLoading ? t.loadingButton : t.submitButton}
            </button>
          </form>
        </div>
        
        <div className="mt-8">
            {isLoading && <LoadingSpinner text={t.loadingSpinner} />}
            {error && <div className="text-center p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg animate-fade-in">{error}</div>}
            {recipe && <RecipeDisplay recipe={recipe} lang={language} labels={{
              ingredients: t.ingredients,
              recipe: t.recipe,
              backstory: t.backstory,
              confidence: t.confidence,
              comment: t.comment,
            }} />}
            {!isLoading && !error && !recipe && <InitialStateDisplay />}
        </div>
      </main>
      <footer className="text-center mt-12 text-slate-500 text-sm">
        <p>{t.footerText}</p>
      </footer>
    </div>
  );
};

export default App;
