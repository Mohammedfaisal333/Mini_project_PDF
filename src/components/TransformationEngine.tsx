import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, ArrowRight, CheckCircle2, Loader2, FileType, Languages, Sparkles, Download } from 'lucide-react';
import { Button } from './ui/Button';
import { cn } from '../lib/utils';

type ProcessingState = 'idle' | 'uploading' | 'processing' | 'completed';

export const TransformationEngine = () => {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<ProcessingState>('idle');
  const [selectedAction, setSelectedAction] = useState<string>('summary');

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setStatus('uploading');
      // Simulate upload delay
      setTimeout(() => setStatus('idle'), 800);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc', '.docx'],
      'text/plain': ['.txt'],
      'image/*': ['.png', '.jpg', '.jpeg']
    },
    maxFiles: 1
  });

  const handleTransform = () => {
    if (!file) return;
    setStatus('processing');
    // Simulate AI processing
    setTimeout(() => {
      setStatus('completed');
    }, 2500);
  };

  const reset = () => {
    setFile(null);
    setStatus('idle');
  };

  const actions = [
    { id: 'summary', label: 'Summarize', icon: FileText, desc: 'Get a concise summary' },
    { id: 'convert', label: 'Convert Format', icon: FileType, desc: 'PDF to Word / Word to PDF' },
    { id: 'translate', label: 'Translate', icon: Languages, desc: 'Translate to another language' },
    { id: 'enhance', label: 'AI Enhance', icon: Sparkles, desc: 'Improve clarity & grammar' },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
      <div className="p-6 md:p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Document Transformation Engine</h2>
          <p className="text-gray-500 mt-2">Upload a document to let our AI analyze, convert, or enhance it.</p>
        </div>

        <AnimatePresence mode="wait">
          {!file ? (
            <motion.div
              key="upload"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              {...getRootProps()}
              className={cn(
                "border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-200",
                isDragActive ? "border-indigo-500 bg-indigo-50" : "border-gray-200 hover:border-indigo-400 hover:bg-gray-50"
              )}
            >
              <input {...getInputProps()} />
              <div className="flex flex-col items-center gap-4">
                <div className="p-4 bg-indigo-100 rounded-full text-indigo-600">
                  <Upload className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-gray-900">Click to upload or drag and drop</p>
                  <p className="text-sm text-gray-500 mt-1">PDF, DOCX, TXT, or Images (max. 10MB)</p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* File Info Card */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white rounded-md shadow-sm text-indigo-600">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{file.name}</p>
                    <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
                {status !== 'processing' && status !== 'completed' && (
                  <button onClick={reset} className="text-sm text-red-500 hover:text-red-600 font-medium">
                    Remove
                  </button>
                )}
              </div>

              {status === 'idle' && (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Select Transformation Action</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {actions.map((action) => (
                        <button
                          key={action.id}
                          onClick={() => setSelectedAction(action.id)}
                          className={cn(
                            "flex items-start gap-3 p-4 rounded-lg border text-left transition-all",
                            selectedAction === action.id
                              ? "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600"
                              : "border-gray-200 hover:border-indigo-300 hover:bg-gray-50"
                          )}
                        >
                          <action.icon className={cn("w-5 h-5 mt-0.5", selectedAction === action.id ? "text-indigo-600" : "text-gray-500")} />
                          <div>
                            <p className={cn("font-medium text-sm", selectedAction === action.id ? "text-indigo-900" : "text-gray-900")}>{action.label}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{action.desc}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <Button onClick={handleTransform} className="w-full h-12 text-lg gap-2">
                    Start Transformation <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              )}

              {status === 'processing' && (
                <div className="py-12 text-center space-y-4">
                  <div className="relative mx-auto w-16 h-16">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 border-4 border-indigo-100 border-t-indigo-600 rounded-full"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-indigo-600" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Morphing your document...</h3>
                    <p className="text-gray-500">Our AI is analyzing and transforming your content.</p>
                  </div>
                </div>
              )}

              {status === 'completed' && (
                <div className="py-8 text-center space-y-6">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto"
                  >
                    <CheckCircle2 className="w-8 h-8" />
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Transformation Complete!</h3>
                    <p className="text-gray-500 mt-2">Your document has been successfully processed.</p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                    <Button variant="outline" onClick={reset}>Process Another</Button>
                    <Button className="gap-2 bg-green-600 hover:bg-green-700">
                      <Download className="w-4 h-4" /> Download Result
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
