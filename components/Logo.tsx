
import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "h-12 w-auto" }) => {
  return (
    <div className={`flex items-center ${className}`}>
      <svg 
        viewBox="0 0 450 120" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
      >
        {/* SÍMBOLO DA ESQUERDA: CRUZ + CÁPSULA */}
        <g transform="translate(5, 25) scale(0.95)">
          {/* Cruz Verde de Fundo */}
          <path 
            d="M25 5V65M5 35H45" 
            stroke="#22c55e" 
            strokeWidth="12" 
            strokeLinecap="round"
          />
          {/* Cápsula/Folha sobreposta */}
          <g transform="translate(15, 20) rotate(-15)">
            <path 
              d="M5 10C5 4 10 0 15 0C20 0 25 4 25 10V25H5V10Z" 
              fill="#c0ff00" 
            />
            <path 
              d="M5 25V35C5 41 10 45 15 45C20 45 25 41 25 35V25H5Z" 
              fill="#166534" 
            />
            <rect x="5" y="23" width="20" height="4" fill="#000" fillOpacity="0.2" />
          </g>
        </g>

        {/* TEXTO PRINCIPAL: MAXTEAM JUNTO */}
        <g transform="translate(75, 65)">
          <text 
            x="0" 
            y="0" 
            fill="#22c55e" 
            style={{ font: 'bold 62px Montserrat, sans-serif', letterSpacing: '-3px' }}
          >
            MAXTEAM
          </text>

          {/* ÍCONE DO TORSO INTEGRADO (Acima do 'XT' ou entre as letras de forma compacta) */}
          <g transform="translate(122, -48) scale(0.8)">
            <path 
              d="M20 5C12 5 8 8 8 15C8 22 12 25 12 25L15 35H25L28 25C28 25 32 22 32 15C32 8 28 5 20 5Z" 
              fill="#15803d" 
            />
            <path 
              d="M8 15Q0 15 0 22Q0 28 8 28M32 15Q40 15 40 22Q40 28 32 28" 
              stroke="#15803d" 
              strokeWidth="5" 
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* SUBTÍTULO: SUPLEMENTOS E NUTRIÇÃO */}
        <text 
          x="77" 
          y="95" 
          fill="#c0ff00" 
          style={{ font: '800 18px "Plus Jakarta Sans", sans-serif' }}
          letterSpacing="2.8"
        >
          SUPLEMENTOS E NUTRIÇÃO
        </text>
      </svg>
    </div>
  );
};

export default Logo;
