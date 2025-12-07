import { useMemo } from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface SeoData {
  title: string;
  seoTitle: string;
  metaDescription: string;
  focusKeyphrase: string;
  content: string;
  slug: string;
}

interface SeoAnalyzerProps {
  data: SeoData;
}

interface SeoCheck {
  id: string;
  label: string;
  status: 'good' | 'warning' | 'error';
  message: string;
}

const SeoAnalyzer = ({ data }: SeoAnalyzerProps) => {
  const checks = useMemo<SeoCheck[]>(() => {
    const results: SeoCheck[] = [];
    const keyphrase = data.focusKeyphrase.toLowerCase();
    const content = data.content.toLowerCase();
    const title = (data.seoTitle || data.title).toLowerCase();
    const description = data.metaDescription.toLowerCase();

    // Focus Keyphrase presence
    if (!data.focusKeyphrase) {
      results.push({
        id: 'keyphrase',
        label: 'Expression clé',
        status: 'error',
        message: 'Définissez une expression clé principale',
      });
    } else {
      results.push({
        id: 'keyphrase',
        label: 'Expression clé',
        status: 'good',
        message: 'Expression clé définie',
      });
    }

    // Keyphrase in title
    if (data.focusKeyphrase && title.includes(keyphrase)) {
      results.push({
        id: 'keyphrase-title',
        label: 'Expression clé dans le titre',
        status: 'good',
        message: "L'expression clé apparaît dans le titre SEO",
      });
    } else if (data.focusKeyphrase) {
      results.push({
        id: 'keyphrase-title',
        label: 'Expression clé dans le titre',
        status: 'warning',
        message: "Ajoutez l'expression clé au titre SEO",
      });
    }

    // Keyphrase in meta description
    if (data.focusKeyphrase && description.includes(keyphrase)) {
      results.push({
        id: 'keyphrase-meta',
        label: 'Expression clé dans la méta',
        status: 'good',
        message: "L'expression clé apparaît dans la méta description",
      });
    } else if (data.focusKeyphrase) {
      results.push({
        id: 'keyphrase-meta',
        label: 'Expression clé dans la méta',
        status: 'warning',
        message: "Ajoutez l'expression clé à la méta description",
      });
    }

    // Keyphrase in content
    if (data.focusKeyphrase && content.includes(keyphrase)) {
      const count = (content.match(new RegExp(keyphrase, 'g')) || []).length;
      const density = (count / (content.split(' ').length)) * 100;
      if (density >= 0.5 && density <= 2.5) {
        results.push({
          id: 'keyphrase-content',
          label: 'Expression clé dans le contenu',
          status: 'good',
          message: `Densité de ${density.toFixed(1)}% (${count} occurrences)`,
        });
      } else if (density < 0.5) {
        results.push({
          id: 'keyphrase-content',
          label: 'Expression clé dans le contenu',
          status: 'warning',
          message: `Densité faible: ${density.toFixed(1)}% (${count} occurrences)`,
        });
      } else {
        results.push({
          id: 'keyphrase-content',
          label: 'Expression clé dans le contenu',
          status: 'warning',
          message: `Densité élevée: ${density.toFixed(1)}% - risque de sur-optimisation`,
        });
      }
    } else if (data.focusKeyphrase) {
      results.push({
        id: 'keyphrase-content',
        label: 'Expression clé dans le contenu',
        status: 'error',
        message: "L'expression clé n'apparaît pas dans le contenu",
      });
    }

    // SEO Title length
    const seoTitleLength = (data.seoTitle || data.title).length;
    if (seoTitleLength >= 30 && seoTitleLength <= 60) {
      results.push({
        id: 'title-length',
        label: 'Longueur du titre SEO',
        status: 'good',
        message: `${seoTitleLength} caractères (optimal: 30-60)`,
      });
    } else if (seoTitleLength < 30) {
      results.push({
        id: 'title-length',
        label: 'Longueur du titre SEO',
        status: 'warning',
        message: `${seoTitleLength} caractères - trop court (minimum 30)`,
      });
    } else {
      results.push({
        id: 'title-length',
        label: 'Longueur du titre SEO',
        status: 'warning',
        message: `${seoTitleLength} caractères - trop long (maximum 60)`,
      });
    }

    // Meta description length
    const metaLength = data.metaDescription.length;
    if (!data.metaDescription) {
      results.push({
        id: 'meta-length',
        label: 'Méta description',
        status: 'error',
        message: 'Ajoutez une méta description',
      });
    } else if (metaLength >= 120 && metaLength <= 160) {
      results.push({
        id: 'meta-length',
        label: 'Longueur méta description',
        status: 'good',
        message: `${metaLength} caractères (optimal: 120-160)`,
      });
    } else if (metaLength < 120) {
      results.push({
        id: 'meta-length',
        label: 'Longueur méta description',
        status: 'warning',
        message: `${metaLength} caractères - trop court (minimum 120)`,
      });
    } else {
      results.push({
        id: 'meta-length',
        label: 'Longueur méta description',
        status: 'warning',
        message: `${metaLength} caractères - trop long (maximum 160)`,
      });
    }

    // Slug check
    if (data.slug && data.focusKeyphrase) {
      const slugWords = data.slug.split('-');
      const keyphraseWords = keyphrase.split(' ');
      const hasKeyword = keyphraseWords.some(word => slugWords.includes(word));
      if (hasKeyword) {
        results.push({
          id: 'keyphrase-slug',
          label: 'Expression clé dans le slug',
          status: 'good',
          message: "Le slug contient l'expression clé",
        });
      } else {
        results.push({
          id: 'keyphrase-slug',
          label: 'Expression clé dans le slug',
          status: 'warning',
          message: "Ajoutez l'expression clé au slug",
        });
      }
    }

    // Content length
    const wordCount = data.content.split(/\s+/).filter(Boolean).length;
    if (wordCount >= 300) {
      results.push({
        id: 'content-length',
        label: 'Longueur du contenu',
        status: 'good',
        message: `${wordCount} mots (minimum recommandé: 300)`,
      });
    } else {
      results.push({
        id: 'content-length',
        label: 'Longueur du contenu',
        status: 'warning',
        message: `${wordCount} mots - ajoutez plus de contenu (min. 300)`,
      });
    }

    return results;
  }, [data]);

  const score = useMemo(() => {
    const total = checks.length;
    const good = checks.filter(c => c.status === 'good').length;
    return Math.round((good / total) * 100);
  }, [checks]);

  const getScoreColor = () => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getIcon = (status: string) => {
    switch (status) {
      case 'good':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-yellow-600" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-card rounded-lg border p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Analyse SEO</h3>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Score:</span>
          <div className={`px-3 py-1 rounded-full text-sm font-bold text-white ${getScoreColor()}`}>
            {score}%
          </div>
        </div>
      </div>

      <div className="w-full bg-muted rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${getScoreColor()}`}
          style={{ width: `${score}%` }}
        />
      </div>

      <div className="space-y-2">
        {checks.map((check) => (
          <div key={check.id} className="flex items-start gap-2 text-sm">
            {getIcon(check.status)}
            <div>
              <span className="font-medium">{check.label}:</span>{' '}
              <span className="text-muted-foreground">{check.message}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SeoAnalyzer;