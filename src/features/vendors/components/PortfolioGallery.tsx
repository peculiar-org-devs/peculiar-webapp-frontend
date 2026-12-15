import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, X, ImagePlus, Loader2 } from 'lucide-react'
import { api } from '../../../lib/api'
import { Button } from '@/components/ui/button'

interface PortfolioImage {
  url: string
  uploading?: boolean
}

export default function PortfolioGallery() {
  const [images, setImages] = useState<PortfolioImage[]>([])
  const [errorMsg, setErrorMsg] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Fetch existing portfolio images on mount
  useEffect(() => {
    api
      .get<{ portfolioUrls: string[] }>('/vendors/profile')
      .then((vendor) => {
        if (vendor.portfolioUrls) {
          setImages(vendor.portfolioUrls.map((url) => ({ url })))
        }
      })
      .catch(console.error)
  }, [])

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    for (const file of Array.from(files)) {
      // Validation
      if (file.size > 5 * 1024 * 1024) {
        setErrorMsg(
          `${file.name} is larger than 5MB. Please choose a smaller file.`,
        )
        continue
      }

      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
      if (!allowedTypes.includes(file.type)) {
        setErrorMsg(
          `${file.name} is not a supported format. Use JPG, PNG, or WEBP.`,
        )
        continue
      }

      // Add placeholder
      const tempId = `temp-${Date.now()}-${file.name}`
      setImages((prev) => [...prev, { url: tempId, uploading: true }])

      try {
        // Step 1: Get presigned URL from backend
        const { uploadUrl, publicUrl } = await api.post<{
          uploadUrl: string
          publicUrl: string
          vendorId: string
        }>('/vendors/portfolio/upload-url', {
          fileName: file.name,
          contentType: file.type,
        })

        // Step 2: Upload directly to S3
        await fetch(uploadUrl, {
          method: 'PUT',
          headers: { 'Content-Type': file.type },
          body: file,
        })

        // Step 3: Confirm upload with backend
        await api.post('/vendors/portfolio/confirm', { url: publicUrl })

        // Replace temp with real URL
        setImages((prev) =>
          prev.map((img) =>
            img.url === tempId ? { url: publicUrl, uploading: false } : img,
          ),
        )
      } catch (error: any) {
        setErrorMsg(error.message || 'Upload failed')
        setImages((prev) => prev.filter((img) => img.url !== tempId))
      }
    }

    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleRemove = async (url: string) => {
    try {
      await api.delete('/vendors/portfolio', { url })
      setImages((prev) => prev.filter((img) => img.url !== url))
    } catch (error: any) {
      setErrorMsg(error.message || 'Failed to delete image')
    }
  }

  return (
    <div className="font-satoshi">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-violet-normal">
          Portfolio Gallery
        </h3>
        <Button
          variant="secondary"
          size="sm"
          icon={<ImagePlus />}
          iconPosition="left"
          onClick={() => fileInputRef.current?.click()}
          className="rounded-full shadow-sm hover:shadow-md"
        >
          Add Photos
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {errorMsg && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-destructive bg-destructive/10 p-2 rounded-md font-medium mb-4"
        >
          {errorMsg}
          <Button
            variant="link"
            size="sm"
            onClick={() => setErrorMsg('')}
            className="ml-2 text-current underline"
          >
            Dismiss
          </Button>
        </motion.p>
      )}

      {images.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="border-2 border-dashed border-border rounded-2xl p-12 flex flex-col items-center justify-center text-center cursor-pointer hover:border-muted-foreground transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload size={40} className="text-muted-foreground/60 mb-3" />
          <p className="text-muted-foreground text-sm">
            Drag photos here or{' '}
            <span className="underline font-medium text-violet-normal">
              browse
            </span>
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            JPG, PNG, or WEBP — max 5MB each
          </p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <AnimatePresence>
            {images.map((img) => (
              <motion.div
                key={img.url}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="relative aspect-square rounded-xl overflow-hidden bg-muted group"
              >
                {img.uploading ? (
                  <div className="absolute inset-0 flex items-center justify-center bg-muted">
                    <Loader2
                      size={28}
                      className="animate-spin text-muted-foreground"
                    />
                  </div>
                ) : (
                  <>
                    <img
                      src={img.url}
                      alt="Portfolio"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <Button
                        variant="light"
                        size="iconSm"
                        onClick={() => handleRemove(img.url)}
                        aria-label="Remove photo"
                        className="rounded-full bg-white/90 text-destructive shadow-lg hover:bg-destructive/10"
                      >
                        <X />
                      </Button>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Add More Tile */}
          <motion.div
            layout
            className="aspect-square rounded-xl border-2 border-dashed border-border flex items-center justify-center cursor-pointer hover:border-muted-foreground transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <ImagePlus size={24} className="text-muted-foreground/60" />
          </motion.div>
        </div>
      )}
    </div>
  )
}
