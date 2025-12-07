import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Search, Link as LinkIcon, FileText, Tag } from 'lucide-react';

interface SeoFieldsProps {
  seoTitle: string;
  metaDescription: string;
  slug: string;
  focusKeyphrase: string;
  onSeoTitleChange: (value: string) => void;
  onMetaDescriptionChange: (value: string) => void;
  onSlugChange: (value: string) => void;
  onFocusKeyphraseChange: (value: string) => void;
}

const SeoFields = ({
  seoTitle,
  metaDescription,
  slug,
  focusKeyphrase,
  onSeoTitleChange,
  onMetaDescriptionChange,
  onSlugChange,
  onFocusKeyphraseChange,
}: SeoFieldsProps) => {
  const seoTitleLength = seoTitle.length;
  const metaDescriptionLength = metaDescription.length;

  const getTitleColor = () => {
    if (seoTitleLength === 0) return 'bg-muted';
    if (seoTitleLength >= 30 && seoTitleLength <= 60) return 'bg-green-500';
    if (seoTitleLength > 50 && seoTitleLength <= 70) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getMetaColor = () => {
    if (metaDescriptionLength === 0) return 'bg-muted';
    if (metaDescriptionLength >= 120 && metaDescriptionLength <= 160) return 'bg-green-500';
    if (metaDescriptionLength > 140 && metaDescriptionLength <= 170) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-card rounded-lg border p-4 space-y-4">
      <div className="flex items-center gap-2 border-b pb-3">
        <Search className="w-5 h-5 text-primary" />
        <h3 className="font-semibold text-foreground">Paramètres SEO</h3>
      </div>

      {/* Focus Keyphrase */}
      <div className="space-y-2">
        <Label htmlFor="focusKeyphrase" className="flex items-center gap-2">
          <Tag className="w-4 h-4" />
          Expression clé principale
        </Label>
        <Input
          id="focusKeyphrase"
          value={focusKeyphrase}
          onChange={(e) => onFocusKeyphraseChange(e.target.value)}
          placeholder="Ex: dératisation Paris"
        />
        <p className="text-xs text-muted-foreground">
          L'expression clé sur laquelle vous souhaitez que cet article soit trouvé
        </p>
      </div>

      {/* SEO Title */}
      <div className="space-y-2">
        <Label htmlFor="seoTitle" className="flex items-center gap-2">
          <FileText className="w-4 h-4" />
          Titre SEO
        </Label>
        <Input
          id="seoTitle"
          value={seoTitle}
          onChange={(e) => onSeoTitleChange(e.target.value)}
          placeholder="Titre optimisé pour les moteurs de recherche"
        />
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${getTitleColor()}`}
              style={{ width: `${Math.min((seoTitleLength / 60) * 100, 100)}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground">{seoTitleLength}/60</span>
        </div>
      </div>

      {/* Slug */}
      <div className="space-y-2">
        <Label htmlFor="slug" className="flex items-center gap-2">
          <LinkIcon className="w-4 h-4" />
          Slug
        </Label>
        <div className="flex items-center gap-1">
          <span className="text-sm text-muted-foreground">/blog/</span>
          <Input
            id="slug"
            value={slug}
            onChange={(e) => onSlugChange(e.target.value)}
            placeholder="mon-article"
            className="flex-1"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Laissez vide pour générer automatiquement depuis le titre
        </p>
      </div>

      {/* Meta Description */}
      <div className="space-y-2">
        <Label htmlFor="metaDescription">Méta description</Label>
        <Textarea
          id="metaDescription"
          value={metaDescription}
          onChange={(e) => onMetaDescriptionChange(e.target.value)}
          placeholder="Description de l'article pour les résultats de recherche (120-160 caractères)"
          rows={3}
        />
        <div className="flex items-center gap-2">
          <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${getMetaColor()}`}
              style={{ width: `${Math.min((metaDescriptionLength / 160) * 100, 100)}%` }}
            />
          </div>
          <span className="text-xs text-muted-foreground">{metaDescriptionLength}/160</span>
        </div>
      </div>

      {/* Search Preview */}
      <div className="pt-4 border-t">
        <p className="text-sm font-medium mb-3 text-muted-foreground">
          Aperçu dans les résultats de recherche
        </p>
        <div className="bg-background rounded-lg p-4 border">
          <div className="space-y-1">
            <p className="text-lg text-blue-700 hover:underline cursor-pointer truncate">
              {seoTitle || 'Titre de votre article'}
            </p>
            <p className="text-sm text-green-700 truncate">
              votresite.com/blog/{slug || 'votre-article'}
            </p>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {metaDescription || 'La méta description de votre article apparaîtra ici. Rédigez un texte accrocheur de 120 à 160 caractères.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeoFields;