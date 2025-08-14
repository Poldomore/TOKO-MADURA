import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const IntroPage = () => {
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate('/main');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-secondary px-4">
      <div className="text-center max-w-4xl mx-auto">
        <div className="mb-8 animate-in fade-in-0 slide-in-from-bottom-4 duration-1000">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
            Web ini adalah website pertama saya, website ala ala shopee/tokopedia
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8">
            jadi klo ada kurang kurangnya maklum namanya juga pemula 😁
          </p>
        </div>
        
        <div className="animate-in fade-in-0 slide-in-from-bottom-8 duration-1000 delay-500">
          <Button 
            onClick={handleContinue}
            size="lg"
            className="text-xl px-12 py-6 bg-white text-primary hover:bg-white/90 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Lanjut
          </Button>
        </div>

        <div className="mt-12 animate-in fade-in-0 slide-in-from-bottom-12 duration-1000 delay-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 opacity-20">
            <div className="h-20 bg-white/10 rounded-lg"></div>
            <div className="h-20 bg-white/10 rounded-lg"></div>
            <div className="h-20 bg-white/10 rounded-lg"></div>
            <div className="h-20 bg-white/10 rounded-lg"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntroPage;