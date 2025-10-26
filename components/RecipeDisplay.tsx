import React from 'react';
import { Recipe } from '../types';
import { StarIconFilled } from './icons/StarIconFilled';
import { StarIconOutline } from './icons/StarIconOutline';

interface RecipeDisplayProps {
  recipe: Recipe;
  labels: {
    ingredients: string;
    recipe: string;
    backstory: string;
    confidence: string;
    comment: string;
  };
  lang: 'en' | 'ur';
}

const renderRecipeSteps = (steps: string) => {
  return steps.split('\n')
    .filter(line => line.trim().startsWith('-'))
    .map((step, index) => (
      <li key={index} className="mb-2 text-slate-300">
        {step.substring(1).trim()}
      </li>
    ));
};

const renderRating = (rating: string) => {
  const match = rating.match(/(\d+)\s*\/\s*10/);
  if (!match) return <span className="text-slate-400">{rating}</span>;

  const score = parseInt(match[1], 10);
  const stars = [];
  for (let i = 0; i < 10; i++) {
    if (i < score) {
      stars.push(<StarIconFilled key={`filled-${i}`} className="w-6 h-6 text-amber-400" />);
    } else {
      stars.push(<StarIconOutline key={`outline-${i}`} className="w-6 h-6 text-amber-500" />);
    }
  }
  return <div className="flex items-center space-x-1">{stars}</div>;
};

export const RecipeDisplay: React.FC<RecipeDisplayProps> = ({ recipe, labels, lang }) => {
  return (
    <div dir={lang === 'ur' ? 'rtl' : 'ltr'} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 md:p-8 shadow-2xl space-y-8 animate-fade-in">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-amber-400 tracking-tight leading-tight">{recipe.dishName}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
            <h3 className="text-xl font-semibold text-slate-100 border-b-2 border-amber-500 pb-2 mb-4">{labels.ingredients}</h3>
            <p className="text-slate-300 whitespace-pre-line">{recipe.ingredients}</p>
        </div>
        <div>
            <h3 className="text-xl font-semibold text-slate-100 border-b-2 border-amber-500 pb-2 mb-4">{labels.recipe}</h3>
            <ul className="list-disc list-inside space-y-2">{renderRecipeSteps(recipe.recipe)}</ul>
        </div>
      </div>
      
      <div>
        <h3 className="text-xl font-semibold text-slate-100 border-b-2 border-amber-500 pb-2 mb-4">{labels.backstory}</h3>
        <p className="text-slate-300 italic">"{recipe.backstory}"</p>
      </div>
      
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pt-4 border-t border-slate-700">
        <div className="flex flex-col items-center md:items-start">
            <h4 className="text-lg font-semibold text-slate-100 mb-2">{labels.confidence}</h4>
            {renderRating(recipe.confidenceRating)}
        </div>
        <div className="text-center md:text-right">
            <h4 className="text-lg font-semibold text-slate-100 mb-2">{labels.comment}</h4>
            <p className="text-amber-300 font-mono text-sm p-3 bg-slate-900 rounded-lg">"{recipe.chefsComment}"</p>
        </div>
      </div>
    </div>
  );
};
