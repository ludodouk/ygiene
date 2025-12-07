import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, X, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  onFileUpload?: (file: File) => Promise<string>;
}

const ImageUploader = ({ value, onChange, onFileUpload }: ImageUploaderProps) => {
  const [isUploading, setIsUploading] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (onFileUpload) {
      setIsUploading(true);
      try {
        const url = await onFileUpload(file);
        onChange(url);
      } catch (error) {
        console.error('Upload error:', error);
      } finally {
        setIsUploading(false);
      }
    } else {
      // Fallback: create local preview URL
      const url = URL.createObjectURL(file);
      onChange(url);
    }
  };

  const handleUrlSubmit = () => {
    if (urlInput.trim()) {
      onChange(urlInput.trim());
      setShowUrlInput(false);
      setUrlInput('');
    }
  };

  const handleRemove = () => {
    onChange('');
  };

  return (
    <div className="space-y-3">
      <Label>Image à la une</Label>
      
      {value ? (
        <div className="relative rounded-lg overflow-hidden border border-input">
          <img
            src={value}
            alt="Image à la une"
            className="w-full h-48 object-cover"
          />
          <Button
            type="button"
            variant="destructive"
            size="sm"
            className="absolute top-2 right-2"
            onClick={handleRemove}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      ) : (
        <div className="border-2 border-dashed border-input rounded-lg p-6 text-center space-y-4">
          {showUrlInput ? (
            <div className="space-y-3">
              <Input
                type="url"
                placeholder="https://exemple.com/image.jpg"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
              />
              <div className="flex gap-2 justify-center">
                <Button type="button" size="sm" onClick={handleUrlSubmit}>
                  Ajouter
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setShowUrlInput(false)}
                >
                  Annuler
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex justify-center">
                <ImageIcon className="w-12 h-12 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">
                Ajoutez une image à la une pour votre article
              </p>
              <div className="flex gap-2 justify-center">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  {isUploading ? 'Upload...' : 'Téléverser'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowUrlInput(true)}
                >
                  <LinkIcon className="w-4 h-4 mr-2" />
                  URL
                </Button>
              </div>
            </>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      )}
    </div>
  );
};

export default ImageUploader;