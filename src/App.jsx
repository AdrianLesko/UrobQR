import { QRCodeSVG } from 'qrcode.react'
import { useQrGenerator } from './hooks/useQrGenerator'
import { ALLOWED_MIME_TYPES } from './utils/validators'


function App() {
  const qr = useQrGenerator()
  return (
    <div className="min-h-screen bg-base-200 text-base-content flex flex-col">
      <main className="max-w-4xl w-full mx-auto px-4 py-10 flex-1">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight">UrobQR</h1>
          <p className="text-base-content/70 mt-2">
            Vytvor si QR kód z odkazu alebo súboru za pár sekúnd. Zadarmo a bez registrácie.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Ľavý panel: vstupy a farby */}
          <section className="card bg-base-100 shadow-sm border border-base-300 lg:col-span-7">
            <div className="card-body gap-5">
              {/* Prepínač tabov */}
              <div role="tablist" className="tabs tabs-box w-full grid grid-cols-2">
                <button
                  role="tab"
                  className={`tab ${qr.mode === 'link' ? 'tab-active font-semibold' : ''}`}
                  onClick={() => qr.changeMode('link')}
                >
                  Odkaz (URL)
                </button>
                <button
                  role="tab"
                  className={`tab ${qr.mode === 'file' ? 'tab-active font-semibold' : ''}`}
                  onClick={() => qr.changeMode('file')}
                >
                  Súbor
                </button>
              </div>

              {/* Vstup podľa režimu */}
              {qr.mode === 'link' ? (
                <div className="form-control w-full">
                  <label className="label">
                    <span className="label-text font-medium">Webová adresa</span>
                  </label>
                  <input
                    type="url"
                    value={qr.urlInput}
                    onChange={(e) => qr.setUrlInput(e.target.value)}
                    placeholder="https://urobqr.online"
                    className="input input-bordered w-full"
                  />
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <label className="border-2 border-dashed border-base-300 rounded-xl p-6 text-center cursor-pointer hover:border-primary transition">
                    <input
                      type="file"
                      accept={ALLOWED_MIME_TYPES.join(',')}
                      onChange={(e) => qr.selectFile(e.target.files?.[0] || null)}
                      className="hidden"
                    />
                    <p className="font-medium">
                      {qr.selectedFile ? qr.selectedFile.name : 'Klikni pre výber súboru'}
                    </p>
                    <p className="text-xs text-base-content/60 mt-1">
                      PDF, PNG, JPG, WebP (max 5 MB)
                    </p>
                  </label>

                  <button
                    className="btn btn-primary w-full"
                    disabled={!qr.selectedFile || qr.isUploading}
                    onClick={qr.uploadSelectedFile}
                  >
                    {qr.isUploading ? (
                      <>
                        <span className="loading loading-spinner loading-sm" />
                        Nahrávam súbor...
                      </>
                    ) : (
                      'Nahrať a vytvoriť QR'
                    )}
                  </button>
                </div>
              )}

              {/* Chybová hláška */}
              {qr.error && (
                <div role="alert" className="alert alert-error text-sm py-2">
                  <span>{qr.error}</span>
                </div>
              )}

              <div className="divider my-0">Prispôsobenie</div>

              {/* Farby */}
              <div className="grid grid-cols-2 gap-4">
                <label className="flex items-center justify-between border border-base-300 rounded-lg px-3 py-2 cursor-pointer">
                  <span className="text-sm font-medium">Farba QR</span>
                  <input
                    type="color"
                    value={qr.fgColor}
                    onChange={(e) => qr.setFgColor(e.target.value)}
                    className="w-8 h-8 cursor-pointer bg-transparent"
                  />
                </label>

                <label className="flex items-center justify-between border border-base-300 rounded-lg px-3 py-2 cursor-pointer">
                  <span className="text-sm font-medium">Pozadie</span>
                  <input
                    type="color"
                    value={qr.bgColor}
                    onChange={(e) => qr.setBgColor(e.target.value)}
                    className="w-8 h-8 cursor-pointer bg-transparent"
                  />
                </label>
              </div>
            </div>
          </section>

          {/* Pravý panel: náhľad a export */}
          <section className="card bg-base-100 shadow-sm border border-base-300 lg:col-span-5">
            <div className="card-body items-center justify-between gap-5">
              <div className="w-60 h-60 bg-base-200 rounded-xl flex items-center justify-center p-4">
                {qr.qrValue ? (
                  <QRCodeSVG
                    ref={qr.qrRef}
                    value={qr.qrValue}
                    size={208}
                    fgColor={qr.fgColor}
                    bgColor={qr.bgColor}
                    marginSize={2}
                  />
                ) : (
                  <span className="text-sm text-base-content/50 text-center">
                    Tu sa zobrazí tvoj QR kód
                  </span>
                )}
              </div>

              <div className="w-full flex flex-col gap-2">
                <button
                  className="btn btn-primary w-full"
                  disabled={!qr.qrValue}
                  onClick={() => qr.downloadPng(1024)}
                >
                  Stiahnuť PNG
                </button>
                <button
                  className="btn btn-outline w-full"
                  disabled={!qr.qrValue}
                  onClick={qr.downloadSvg}
                >
                  Stiahnuť SVG
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="text-center py-4 text-xs text-base-content/50">
        © 2026 | Adrián Leško | urobqr.online
      </footer>
    </div>
  )
}

export default App
