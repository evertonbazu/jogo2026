
export const SUPABASE_URL = 'https://ryfzhonqkrroglgehroh.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ5Znpob25xa3Jyb2dsZ2Vocm9oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk1ODc5MDksImV4cCI6MjA3NTE2MzkwOX0.juGlvZF_HH2P9-UanL8O7jTtfyOGLVsrn7RyNLZeIDE';
// Fix: Add APPS_SCRIPT_URL to resolve an import error in `services/apiService.ts`.
export const APPS_SCRIPT_URL = '';
export const NOME_DESTE_JOGO = "Revisão - 4ºBI - MATS";

const VISUAL_AID_TEMPLATE = (title: string, content: string) => `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Comic+Neue:wght@400;700&display=swap');
        body {
            font-family: 'Comic Neue', cursive, sans-serif;
            background-color: #f0f9ff;
        }
        .card {
            background: white;
            border-radius: 1rem;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            padding: 1.5rem;
            margin-bottom: 2rem;
            border: 2px solid #e2e8f0;
        }
        .card-title {
            font-size: 1.25rem;
            font-weight: bold;
            color: #1e40af;
            margin-bottom: 1rem;
            border-bottom: 2px solid #bfdbfe;
            padding-bottom: 0.5rem;
        }
        .svg-container {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
        }
        .menu-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }
        .menu-table th {
            background-color: #dbeafe;
            color: #1e3a8a;
            border: 2px solid #bfdbfe;
            padding: 10px;
            text-transform: uppercase;
        }
        .menu-table td {
            border: 1px solid #bfdbfe;
            padding: 8px;
            text-align: center;
            color: #4a5568;
        }
        .menu-table tr:nth-child(even) {
            background-color: #eff6ff;
        }
    </style>
</head>
<body class="p-4 max-w-4xl mx-auto">
    ${content}
    <script>
        // Populate Clothes SVGs if they exist
        if (document.getElementById('b1')) {
            const tshirt = (color, stroke='none') => \`<svg width="60" height="60" viewBox="0 0 100 100"><path d="M20 20 L35 5 L65 5 L80 20 L95 20 L90 40 L80 35 L80 95 L20 95 L20 35 L10 40 L5 20 Z" fill="\${color}" stroke="\${stroke}" stroke-width="2"/></svg>\`;
            document.getElementById('b1').innerHTML = tshirt('#22c55e');
            document.getElementById('b2').innerHTML = tshirt('#f97316');
            document.getElementById('b3').innerHTML = tshirt('#ffffff', '#000');
            document.getElementById('b4').innerHTML = tshirt('#7e22ce');
        }
        if (document.getElementById('c1')) {
            const pants = (color) => \`<svg width="40" height="80" viewBox="0 0 50 100"><path d="M5 5 L45 5 L45 100 L27 100 L27 30 L23 30 L23 100 L5 100 Z" fill="\${color}" stroke="#333" stroke-width="1"/><line x1="5" y1="5" x2="45" y2="5" stroke="black" stroke-width="3"/></svg>\`;
            document.getElementById('c1').innerHTML = pants('#000000');
            document.getElementById('c2').innerHTML = pants('#d6d3d1');
            document.getElementById('c3').innerHTML = pants('#1e3a8a');
            document.getElementById('c4').innerHTML = pants('#78350f');
        }
        if (document.getElementById('o1')) {
            const glasses = (frameColor, lensColor) => \`<svg width="80" height="30" viewBox="0 0 100 40"><circle cx="25" cy="20" r="18" fill="\${lensColor}" stroke="\${frameColor}" stroke-width="4"/><circle cx="75" cy="20" r="18" fill="\${lensColor}" stroke="\${frameColor}" stroke-width="4"/><line x1="43" y1="20" x2="57" y2="20" stroke="\${frameColor}" stroke-width="4"/></svg>\`;
            document.getElementById('o1').innerHTML = glasses('#ec4899', '#be185d');
            document.getElementById('o2').innerHTML = glasses('#000000', '#333333');
        }
    </script>
</body>
</html>
`;

export const SUPORTE_1_ROUPAS_HTML = VISUAL_AID_TEMPLATE('Suporte 1: Roupas de Sandra', `
    <div class="card">
        <div class="card-title">Suporte 1: As Roupas de Sandra</div>
        <div class="flex flex-col gap-6">
            <div>
                <h3 class="font-bold text-gray-600 mb-2">4 Blusas:</h3>
                <div class="flex flex-wrap gap-4 justify-center">
                    <div class="flex flex-col items-center"><span>Verde</span><div id="b1"></div></div>
                    <div class="flex flex-col items-center"><span>Laranja</span><div id="b2"></div></div>
                    <div class="flex flex-col items-center"><span>Branca</span><div id="b3"></div></div>
                    <div class="flex flex-col items-center"><span>Roxa</span><div id="b4"></div></div>
                </div>
            </div>
            <div>
                <h3 class="font-bold text-gray-600 mb-2">4 Calças:</h3>
                <div class="flex flex-wrap gap-4 justify-center">
                    <div class="flex flex-col items-center"><span>Preta</span><div id="c1"></div></div>
                    <div class="flex flex-col items-center"><span>Bege</span><div id="c2"></div></div>
                    <div class="flex flex-col items-center"><span>Azul Escuro</span><div id="c3"></div></div>
                    <div class="flex flex-col items-center"><span>Marrom</span><div id="c4"></div></div>
                </div>
            </div>
            <div>
                <h3 class="font-bold text-gray-600 mb-2">2 Óculos de Sol:</h3>
                <div class="flex flex-wrap gap-4 justify-center">
                    <div class="flex flex-col items-center"><span>Rosa</span><div id="o1"></div></div>
                    <div class="flex flex-col items-center"><span>Preto</span><div id="o2"></div></div>
                </div>
            </div>
        </div>
    </div>
`);

export const SUPORTE_2_CARDAPIO_HTML = VISUAL_AID_TEMPLATE('Suporte 2: Cardápio', `
    <div class="card">
        <div class="card-title">Suporte 2: Cardápio da Lanchonete</div>
        <table class="menu-table">
            <thead>
                <tr>
                    <th>Salgados 🌭</th>
                    <th>Bebidas 🥤</th>
                    <th>Guloseimas 🍭</th>
                </tr>
            </thead>
            <tbody>
                <tr><td>Coxinha</td><td>Suco de Uva</td><td>Paçoca</td></tr>
                <tr><td>Empada</td><td>Água de Coco</td><td>Chiclete</td></tr>
                <tr><td>Pão de Queijo</td><td>Refrigerante</td><td>Bombom</td></tr>
                <tr><td></td><td>Vitaminas</td><td></td></tr>
            </tbody>
        </table>
    </div>
`);

export const SUPORTE_3_TRIANGULO_HTML = VISUAL_AID_TEMPLATE('Suporte 3: Triângulo', `
    <div class="card">
        <div class="card-title">Suporte 3: Análise de Triângulo</div>
        <div class="svg-container">
            <svg width="300" height="250" viewBox="-20 -20 340 280">
                <polygon points="150,83 100,220 200,220" fill="none" stroke="black" stroke-width="2"/>
                <text x="150" y="70" text-anchor="middle" font-weight="bold" font-size="16">A</text>
                <text x="90" y="230" font-weight="bold" font-size="16">B</text>
                <text x="210" y="230" font-weight="bold" font-size="16">C</text>
                <path d="M 115 220 A 15 15 0 0 1 108 208" fill="none" stroke="black"/>
                <text x="118" y="215" font-size="12">70°</text>
                <path d="M 185 220 A 15 15 0 0 0 192 208" fill="none" stroke="black"/>
                <text x="165" y="215" font-size="12">70°</text>
                <text x="150" y="120" text-anchor="middle" font-weight="bold" font-size="20" fill="red">?</text>
            </svg>
        </div>
    </div>
`);

export const SUPORTE_4_QUADRILATERO_HTML = VISUAL_AID_TEMPLATE('Suporte 4: Quadrilátero', `
    <div class="card">
        <div class="card-title">Suporte 4: Quadrilátero Irregular</div>
        <div class="svg-container">
            <svg width="300" height="200" viewBox="0 0 300 200">
                <polygon points="60,60 40,160 240,160 270,90" fill="#f3f4f6" stroke="black" stroke-width="2"/>
                <text x="75" y="80" font-size="14">100°</text>
                <text x="230" y="105" font-size="14">80°</text>
                <text x="190" y="150" font-size="14">85°</text>
                <text x="60" y="150" font-size="20" font-weight="bold" fill="red">?</text>
                <path d="M 60 60 L 70 60 A 10 10 0 0 1 65 70" fill="none" stroke="black" opacity="0.5"/>
            </svg>
        </div>
    </div>
`);

export const SUPORTE_5_CUBINHOS_HTML = VISUAL_AID_TEMPLATE('Suporte 5: Volume', `
    <div class="card">
        <div class="card-title">Suporte 5: Volume (3x3x3)</div>
        <div class="svg-container">
            <svg width="300" height="250" viewBox="0 0 300 250">
                <g transform="translate(150, 80)">
                    <defs>
                        <g id="cube2">
                            <path d="M0 0 L20 10 L20 35 L0 25 Z" fill="#a78bfa" stroke="#5b21b6"/> 
                            <path d="M20 10 L40 0 L40 25 L20 35 Z" fill="#c4b5fd" stroke="#5b21b6"/> 
                            <path d="M0 0 L20 -10 L40 0 L20 10 Z" fill="#ddd6fe" stroke="#5b21b6"/> 
                        </g>
                    </defs>
                    <g>
                        <use href="#cube2" x="0" y="0" /> <use href="#cube2" x="20" y="10" /> <use href="#cube2" x="40" y="20" />
                        <use href="#cube2" x="0" y="-25" /> <use href="#cube2" x="20" y="-15" /> <use href="#cube2" x="40" y="-5" />
                        <use href="#cube2" x="0" y="-50" /> <use href="#cube2" x="20" y="-40" /> <use href="#cube2" x="40" y="-30" />
                    </g>
                    <g>
                        <use href="#cube2" x="-20" y="10" /> <use href="#cube2" x="0" y="20" /> <use href="#cube2" x="20" y="30" />
                        <use href="#cube2" x="-20" y="-15" /> <use href="#cube2" x="0" y="-5" /> <use href="#cube2" x="20" y="5" />
                        <use href="#cube2" x="-20" y="-40" /> <use href="#cube2" x="0" y="-30" /> <use href="#cube2" x="20" y="-20" />
                    </g>
                    <g>
                        <use href="#cube2" x="-40" y="20" /> <use href="#cube2" x="-20" y="30" /> <use href="#cube2" x="0" y="40" />
                        <use href="#cube2" x="-40" y="-5" /> <use href="#cube2" x="-20" y="5" /> <use href="#cube2" x="0" y="15" />
                        <use href="#cube2" x="-40" y="-30" /> <use href="#cube2" x="-20" y="-20" /> <use href="#cube2" x="0" y="-10" />
                    </g>
                </g>
            </svg>
        </div>
        <p class="text-center text-sm text-gray-500 mt-2">Estrutura: 3 de largura, 3 de profundidade, 3 de altura.</p>
    </div>
`);

export const SUPORTE_6_CINEMA_HTML = VISUAL_AID_TEMPLATE('Suporte 6: Tela de Cinema', `
    <div class="card">
        <div class="card-title">Suporte 6: Tela de Cinema</div>
        <div class="svg-container">
            <svg width="400" height="200" viewBox="0 0 400 200">
                <rect x="10" y="10" width="380" height="180" rx="10" fill="#e5e7eb" stroke="#9ca3af" stroke-width="2"/>
                <rect x="50" y="40" width="300" height="120" fill="white" stroke="black" stroke-width="2"/>
                <line x1="50" y1="30" x2="350" y2="30" stroke="black"/>
                <text x="200" y="25" text-anchor="middle" font-weight="bold">15 m</text>
                <line x1="360" y1="40" x2="360" y2="160" stroke="black"/>
                <text x="365" y="100" alignment-baseline="middle" font-weight="bold">9 m</text>
            </svg>
        </div>
    </div>
`);
