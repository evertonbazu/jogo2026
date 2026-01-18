import React from 'react';

interface VideoScreenProps {
    onVideoEnd: () => void;
}

const VideoScreen: React.FC<VideoScreenProps> = ({ onVideoEnd }) => {
    // ID do vídeo do YouTube a ser incorporado.
    const videoId = 'fwn5RO1vA6k'; 
    const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;

    return (
        <div className="bg-white/70 p-6 sm:p-8 rounded-2xl shadow-xl max-w-4xl w-full text-center my-8 flex flex-col items-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-sky-800 mb-4">Instruções em Vídeo</h1>
            <p className="text-lg text-sky-700 mb-6">Assista ao vídeo abaixo para entender as regras do jogo.</p>
            
            <div className="w-full aspect-video rounded-lg overflow-hidden shadow-lg mb-6 bg-black">
                <iframe
                    className="w-full h-full"
                    src={embedUrl}
                    title="Instruções do Jogo"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>

            <button
                onClick={onVideoEnd}
                className="w-full max-w-md bg-blue-500 text-white text-2xl font-bold py-3 rounded-xl shadow-lg hover:bg-blue-600 transition"
            >
                Continuar para o Jogo
            </button>
        </div>
    );
};

export default VideoScreen;