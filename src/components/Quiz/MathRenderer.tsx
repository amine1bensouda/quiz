'use client';

import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

interface MathRendererProps {
  text: string;
  className?: string;
}

/**
 * Nettoie le HTML d'une chaîne de caractères
 */
function stripHtml(html: string): string {
  if (!html) return '';
  return html
    .replace(/<[^>]*>/g, '') // Supprimer toutes les balises HTML
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .trim();
}

/**
 * Composant pour rendre du texte avec support des formules mathématiques
 * Supporte les formules inline avec $...$ et les formules en bloc avec $$...$$
 * Note: Les formules $$...$$ sont rendues comme inline pour une meilleure intégration dans le texte
 */
export default function MathRenderer({ text, className = '' }: MathRendererProps) {
  if (!text) return null;

  // Nettoyer le HTML du texte avant de traiter les formules mathématiques
  const cleanText = stripHtml(text);

  if (!cleanText) return null;

  // Pattern pour détecter les formules mathématiques
  // $$...$$ pour les formules en bloc (mais on les rend inline)
  // $...$ pour les formules inline
  const blockMathRegex = /\$\$([^$]+)\$\$/g;
  const inlineMathRegex = /(?<!\$)\$(?!\$)([^$]+)\$(?!\$)/g;

  // Vérifier s'il y a des formules mathématiques
  const hasBlockMath = blockMathRegex.test(cleanText);
  const hasInlineMath = inlineMathRegex.test(cleanText);

  // Si pas de formules mathématiques, retourner le texte nettoyé
  if (!hasBlockMath && !hasInlineMath) {
    return <span className={className}>{cleanText}</span>;
  }

  // Réinitialiser les regex
  blockMathRegex.lastIndex = 0;
  inlineMathRegex.lastIndex = 0;

  const parts: (string | { formula: string })[] = [];
  let processedIndex = 0;
  const allMatches: Array<{ start: number; end: number; formula: string }> = [];

  // Traiter d'abord les formules en bloc ($$...$$)
  let match;
  while ((match = blockMathRegex.exec(cleanText)) !== null) {
    allMatches.push({
      start: match.index,
      end: match.index + match[0].length,
      formula: match[1].trim(),
    });
  }

  // Traiter les formules inline ($...$)
  inlineMathRegex.lastIndex = 0;
  while ((match = inlineMathRegex.exec(cleanText)) !== null) {
    // Vérifier que cette formule inline n'est pas déjà couverte par une formule en bloc
    const isInBlock = allMatches.some(
      bm => match!.index >= bm.start && match!.index < bm.end
    );
    if (!isInBlock) {
      allMatches.push({
        start: match.index,
        end: match.index + match[0].length,
        formula: match[1].trim(),
      });
    }
  }

  // Trier par position
  allMatches.sort((a, b) => a.start - b.start);

  // Construire les parties
  allMatches.forEach((mathMatch) => {
    // Ajouter le texte avant la formule
    if (mathMatch.start > processedIndex) {
      const beforeText = cleanText.substring(processedIndex, mathMatch.start);
      if (beforeText) {
        parts.push(beforeText);
      }
    }

    // Ajouter la formule
    parts.push({
      formula: mathMatch.formula,
    });

    processedIndex = mathMatch.end;
  });

  // Ajouter le texte restant
  if (processedIndex < cleanText.length) {
    const remainingText = cleanText.substring(processedIndex);
    if (remainingText) {
      parts.push(remainingText);
    }
  }

  // Si aucune formule trouvée, retourner le texte nettoyé
  if (parts.length === 0) {
    return <span className={className}>{cleanText}</span>;
  }

  // Rendre les parties
  return (
    <span className={className}>
      {parts.map((part, index) => {
        if (typeof part === 'string') {
          return <span key={index}>{part}</span>;
        }
        try {
          // Utiliser InlineMath pour toutes les formules (même celles avec $$)
          return <InlineMath key={index} math={part.formula} />;
        } catch (error) {
          // En cas d'erreur de parsing, afficher la formule brute
          console.warn('Erreur de rendu mathématique:', part.formula, error);
          return <span key={index}>${part.formula}$</span>;
        }
      })}
    </span>
  );
}

