import React, { useState } from 'react';
import CardPreview from './components/CardPreview/CardPreview';
import CardForm from './components/CardForm/CardForm';
import SuccessState from './components/SuccessState/SuccessState';

function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [cardValues, setCardValues] = useState({
    name: '',
    number: '',
    mm: '',
    yy: '',
    cvc: ''
  });

  const handleFormSubmit = () => {
    setIsSubmitted(true);
  };

  const handleContinue = () => {
    setIsSubmitted(false);
    setCardValues({ name: '', number: '', mm: '', yy: '', cvc: '' });
  };

  return (
    <main className="main-layout">
      <section className="preview-section">
        <CardPreview values={cardValues} />
      </section>

      <section className="content-section">
        {!isSubmitted ? (
          <CardForm 
            onFormSubmit={handleFormSubmit} 
            onValuesChange={setCardValues} 
          />
        ) : (
          <SuccessState onContinue={handleContinue} />
        )}
      </section>
    </main>
  );
}

export default App;