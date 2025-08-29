import React, { useEffect, useState } from 'react';
import Dados from './Dados';
import { LoaderCircle } from 'lucide-react';
import { Toaster, toast } from 'sonner';

function App() {
  const [dados, setDados] = useState(null);
  const [loading, setLoading] = useState(null);
  const [input, setInput] = useState(null);

  useEffect(() => {
    if (localStorage.getItem('local')) {
      fetch(
        `https://api.weatherapi.com/v1/current.json?key=${
          import.meta.env.VITE_KEY_API
        }&q=${localStorage.getItem('local')}&aqi=no`,
      )
        .then((response) => response.json())
        .then((json) => setDados(json));
    }
  }, []);

  async function handleClick() {
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${
          import.meta.env.VITE_KEY_API
        }&q=${input}&aqi=no`,
      );
      const json = await response.json();
      if (json.error) {
        toast.warning('Cidade não encontrada!');
        setLoading(false);
        return;
      }
      localStorage.setItem('local', input);
      setDados(json);
    } catch (err) {
      toast.error('Erro ao buscar os dados.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col justify-center items-center min-h-dvh gap-7">
      {/* LOGO DA PAGINA */}
      <div className="flex justify-center items-center gap-3">
        <img src="./public/logo.svg" alt="Logo" className="size-12" />
        <h1 className="text-3xl font-bold uppercase">
          Temp<span className="font-light">C</span>
        </h1>
      </div>
      {/* FORM PAGINA */}
      <div className="container shadow-md max-w-sm rounded-2xl flex justify-center items-center p-6 flex-col gap-6">
        <form action="#" className="flex flex-col items-center gap-6">
          <input
            className="w-2xs outline-0 bg-neutral-200 rounded-xl p-2"
            type="text"
            placeholder={'Digite a cidade'}
            onChange={({ target }) => setInput(target.value)}
          />
          <button
            onClick={handleClick}
            className="w-2xs outline-0 bg-blue-400 rounded-xl p-1 text-white cursor-pointer hover:bg-blue-800 transition items-center justify-center flex"
          >
            {loading ? (
              <LoaderCircle className="animate-spin items-center flex justify-center text-center" />
            ) : (
              'Pesquisar'
            )}
          </button>
        </form>
        {!loading && dados && <Dados dados={dados} />}
      </div>
      <Toaster richColors position="top-center" />
    </div>
  );
}

export default App;
