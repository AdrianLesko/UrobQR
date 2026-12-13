import { useRef, useState } from 'react'
import {normalizeUrl, validateFile } from '../utils/validators'
import { downloadQrAsPng, downloadQrAsSvg } from '../utils/qrExport'
import { uploadFileAndGetUrl } from '../services/storageService'

export function useQrGenerator() {
  const [mode, setMode] = useState('link') //link || file
  const [urlInput, setUrlInput] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [uploadedFileUrl, setUploadedFileUrl] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState(null)

  const [fgColor, setFgColor] = useState('#000000')
  const [bgColor, setBgColor] = useState('#FFFFFF')

  const qrRef = useRef(null)

  const urlCheck = normalizeUrl(urlInput)
  const qrValue = mode === 'link' ? (urlCheck.valid ? urlCheck.value : '') : uploadedFileUrl
  const activeError = mode === 'link' ? urlCheck.error : error

  function changeMode (nextMode) {
    setMode(nextMode)
    setError(null)
  }

  function selectFile(file) {
    setUploadedFileUrl('')
    if(!file){
      setSelectedFile(null)
      setError(null)
      return
    }

    const check = validateFile(file)
    if (!check.valid){
      setSelectedFile(null)
      setError(check.error)
      return
    }

    setSelectedFile(file)
    setError(null)
  }

  async function uploadSelectedFile() {
    if (!selectedFile) return
    setIsUploading(true)
    setError(null)

    try {
      const publicUrl = await uploadFileAndGetUrl(selectedFile)
      setUploadedFileUrl(publicUrl)
    } catch (err) {
      setError(err.message || 'Nahrávanie zlyhalo.')
    } finally {
      setIsUploading(false)
    }
  }

  function downloadSvg() {
    if (!qrValue) return
    downloadQrAsSvg(qrRef.current, 'urobqr.svg')
  }


  function downloadPng(size = 1024) {
    if (!qrValue) return
    downloadQrAsPng(qrRef.current, 'urobqr.png', size)
  }


   return {
    // stav
    mode,
    urlInput,
    selectedFile,
    qrValue,
    isUploading,
    error: activeError,
    fgColor,
    bgColor,
    qrRef,
    // akcie pre UI
    changeMode,
    setUrlInput,
    selectFile,
    uploadSelectedFile,
    setFgColor,
    setBgColor,
    downloadSvg,
    downloadPng,
  }

}