/*
 * Sirve como capa orquestadora que decide qué se renderiza y cómo responde a la interacción del usuario.
 * Se apoya en los contextos y utilidades definidos en src para evitar duplicar lógica.
 */
import heroPhone from "@/assets/hero-phone.png";
import googlePlayCard from "@/assets/google-play-card.png";
import appStoreCard from "@/assets/app-store-card.png";
import downloadSteps from "@/assets/download-steps.png";
import Header from "@/components/Header";

// Punto de entrada de Download App: coordina hooks, datos y JSX propios de esta vista.
const DownloadApp = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section - Yellow Background */}
      <section className="bg-ml-yellow relative overflow-hidden">
        <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8 md:py-12">
          <img 
            src={heroPhone} 
            alt="Baja la app y compra más fácil y rápido" 
            className="w-full h-auto max-w-6xl mx-auto object-contain"
          />
        </div>
      </section>

      {/* QR Codes Section */}
      <section className="py-6 sm:py-8 md:py-12 bg-background">
        <div className="container mx-auto px-2 sm:px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto">
            {/* Google Play Card */}
            <div className="flex justify-center">
              <img 
                src={googlePlayCard} 
                alt="Google Play - Para celulares Samsung, Motorola, Huawei, LG, Xiaomi y otros" 
                className="w-full h-auto max-w-md object-contain"
              />
            </div>

            {/* App Store Card */}
            <div className="flex justify-center">
              <img 
                src={appStoreCard} 
                alt="App Store - Para iPhone" 
                className="w-full h-auto max-w-md object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Instructions Section - Yellow Background */}
      <section className="bg-ml-yellow">
        <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8 md:py-12">
          <img 
            src={downloadSteps} 
            alt="¿Cómo descargar la app Mercado Libre?" 
            className="w-full h-auto max-w-6xl mx-auto object-contain"
          />
        </div>
      </section>
    </div>
  );
};

export default DownloadApp;
