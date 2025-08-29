import React from 'react';

function Dados({ dados }) {
  if (!dados.current || !dados.location) {
    return (
      <h1 className="text-center">
        Não foi possível encontrar, favor pesquise outro local.
      </h1>
    );
  }
  return (
    <div className="text-left flex flex-col bg-neutral-200 p-5 w-2xs rounded-2xl">
      <h1>
        <span className="font-bold text-neutral-700">Estado: </span>
        {dados.location.region}
      </h1>
      <h1>
        <span className="font-bold text-neutral-700">Cidade: </span>
        {dados.location.name}
      </h1>
      <h1>
        <span className="font-bold text-neutral-700">Horário local: </span>
        {dados.location.localtime}
      </h1>
      <h1>
        <span className="font-bold text-neutral-700">Temperatura: </span>
        {dados.current.temp_c}°C
      </h1>
      <div className="flex justify-center items-center">
        <img
          src={dados.current.condition.icon}
          alt=""
          className="size-15 items-center flex justify-center text-center"
        />
      </div>
    </div>
  );
}

export default Dados;
