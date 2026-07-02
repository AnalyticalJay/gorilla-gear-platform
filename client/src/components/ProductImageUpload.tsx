import { useState } from 'react';
import { Upload, Trash2 } from 'lucide-react';
import { trpc } from '@/lib/trpc';

interface ProductImageUploadProps {
  productId: number;
  onUploadSuccess?: () => void;
}

export function ProductImageUpload({ productId, onUploadSuccess }: ProductImageUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const { data: images = [], refetch: refetchImages } = trpc.product.getProductImages.useQuery({
    productId
  });

  const uploadImageMutation = trpc.product.uploadImage.useMutation({
    onSuccess: () => {
      setSelectedFile(null);
      refetchImages();
      onUploadSuccess?.();
      alert('Image uploaded successfully!');
    },
    onError: (error: any) => {
      alert('Error uploading image: ' + (error.message || 'Unknown error'));
    }
  });

  const deleteImageMutation = trpc.product.deleteImage.useMutation({
    onSuccess: () => {
      refetchImages();
      alert('Image deleted successfully!');
    },
    onError: (error: any) => {
      alert('Error deleting image: ' + (error.message || 'Unknown error'));
    }
  });

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert('Please select a file');
      return;
    }

    setIsUploading(true);
    try {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const base64 = event.target?.result as string;
        uploadImageMutation.mutate({
          productId,
          imageUrl: base64,
          altText: selectedFile.name
        });
        setIsUploading(false);
      };
      reader.readAsDataURL(selectedFile);
    } catch (error) {
      alert('Error reading file');
      setIsUploading(false);
    }
  };

  return (
    <div style={{
      background: '#F5F5F5',
      border: '1px solid #E0E0E0',
      borderRadius: '8px',
      padding: '24px',
      marginTop: '24px'
    }}>
      <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '16px', color: '#000000' }}>
        Product Images
      </h3>

      {/* Upload Section */}
      <div style={{
        display: 'flex',
        gap: '12px',
        marginBottom: '24px',
        flexWrap: 'wrap'
      }}>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          style={{
            padding: '10px 12px',
            border: '1px solid #DDD',
            borderRadius: '4px',
            fontSize: '13px',
            flex: 1,
            minWidth: '200px'
          }}
        />
        <button
          onClick={handleUpload}
          disabled={!selectedFile || isUploading || uploadImageMutation.isPending}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 20px',
            backgroundColor: '#000000',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '4px',
            cursor: selectedFile && !isUploading && !uploadImageMutation.isPending ? 'pointer' : 'not-allowed',
            fontSize: '12px',
            fontWeight: '700',
            opacity: selectedFile && !isUploading && !uploadImageMutation.isPending ? 1 : 0.5
          }}
        >
          <Upload size={14} />
          {isUploading || uploadImageMutation.isPending ? 'Uploading...' : 'Upload Image'}
        </button>
      </div>

      {/* Images Gallery */}
      {images.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
          gap: '12px'
        }}>
          {images.map((image: any) => (
            <div
              key={image.id}
              style={{
                position: 'relative',
                aspectRatio: '1',
                background: '#E0E0E0',
                borderRadius: '4px',
                overflow: 'hidden',
                border: '1px solid #DDD'
              }}
            >
              {image.imageUrl.startsWith('data:') ? (
                <img
                  src={image.imageUrl}
                  alt={image.altText || 'Product image'}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              ) : (
                <div style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#F0F0F0',
                  color: '#999',
                  fontSize: '12px'
                }}>
                  {image.imageUrl}
                </div>
              )}
              <button
                onClick={() => {
                  if (confirm('Delete this image?')) {
                    deleteImageMutation.mutate({ imageId: image.id });
                  }
                }}
                style={{
                  position: 'absolute',
                  top: '4px',
                  right: '4px',
                  background: '#FF6B6B',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '4px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          padding: '24px',
          textAlign: 'center',
          color: '#999',
          fontSize: '13px'
        }}>
          No images uploaded yet. Upload an image to get started.
        </div>
      )}
    </div>
  );
}
