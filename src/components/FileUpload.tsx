'use client'

import { useState, useCallback } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Upload, FileText } from 'lucide-react'

interface FileUploadProps {
  onFileUpload: (content: string, filename: string) => void
}

export default function FileUpload({ onFileUpload }: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const processFile = useCallback(async (file: File) => {
    if (!file.name.endsWith('.md')) {
      alert('Please upload a markdown (.md) file')
      return
    }

    setIsProcessing(true)
    try {
      const content = await file.text()
      onFileUpload(content, file.name)
    } catch (error) {
      console.error('Error reading file:', error)
      alert('Error reading file. Please try again.')
    } finally {
      setIsProcessing(false)
    }
  }, [onFileUpload])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      processFile(files[0])
    }
  }, [processFile])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      processFile(files[0])
    }
  }, [processFile])

  return (
    <div className="flex items-center justify-center min-h-screen p-8">
      <Card className="w-full max-w-md">
        <CardContent className="p-8">
          <div
            className={`
              relative border-2 border-dashed rounded-lg p-8 text-center transition-colors
              ${isDragOver ? 'border-blue-400 bg-blue-50' : 'border-gray-300'}
              ${isProcessing ? 'opacity-50 pointer-events-none' : 'hover:border-gray-400'}
            `}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="flex flex-col items-center space-y-4">
              {isProcessing ? (
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              ) : (
                <Upload className="h-12 w-12 text-gray-400" />
              )}
              
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">
                  {isProcessing ? 'Processing...' : 'Upload Song Lyrics'}
                </h3>
                <p className="text-sm text-gray-600">
                  Drag and drop a markdown file or click to browse
                </p>
              </div>

              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <FileText className="h-4 w-4" />
                <span>Markdown files only (.md)</span>
              </div>
            </div>

            <input
              type="file"
              accept=".md"
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={isProcessing}
            />
          </div>

          <div className="mt-6">
            <Button 
              variant="outline" 
              onClick={() => (document.querySelector('input[type="file"]') as HTMLInputElement)?.click()}
              className="w-full"
              disabled={isProcessing}
            >
              <Upload className="h-4 w-4 mr-2" />
              Choose File
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}