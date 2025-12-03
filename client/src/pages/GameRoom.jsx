import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Chessboard } from 'react-chessboard';
import { Chess } from 'chess.js';
import { jwtDecode } from "jwt-decode";
import socket from '../services/socket';
import api from '../services/api';

const GameRoom = () => {
    const { roomId } = useParams();
    const navigate = useNavigate();
    
    const [game, setGame] = useState(new Chess());
    const [myColor, setMyColor] = useState(null);
    const [roomData, setRoomData] = useState(null);
    const [myId, setMyId] = useState(null);
    const [gameOverData, setGameOverData] = useState(null);

    // 1. Cargar datos
    useEffect(() => {
        const fetchRoomData = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) { navigate('/login'); return; }
                const decoded = jwtDecode(token);
                setMyId(decoded.id);

                const response = await api.get(`/rooms/${roomId}`);
                setRoomData(response.data);

                if (response.data.whitePlayerId === decoded.id) setMyColor('w');
                else if (response.data.blackPlayerId === decoded.id) setMyColor('b');
            } catch (error) {
                navigate('/lobby');
            }
        };
        fetchRoomData();
    }, [roomId, navigate]);

    // 2. Sockets
    useEffect(() => {
        if (!myColor) return;

        socket.emit('join_room', roomId);
        
        socket.on('receive_move', (data) => {
            const newGame = new Chess(data.fen);
            setGame(newGame);
            checkGameOver(newGame); 
        });

        socket.on('game_ended', (data) => {
            setGameOverData(data);
        });

        return () => {
            socket.off('receive_move');
            socket.off('game_ended');
        };
    }, [roomId, myColor]);

    // --- CORRECCIÓN AQUÍ ---
    const checkGameOver = (gameInstance) => {
        // En v0.13.4 se llama .game_over()
        if (gameInstance.game_over()) { 
            let reason = '';
            let winnerId = null;

            if (gameInstance.in_checkmate()) {
                reason = 'Jaque Mate';
                const loserColor = gameInstance.turn(); 
                winnerId = loserColor === 'w' ? roomData.blackPlayerId : roomData.whitePlayerId;
            } else if (gameInstance.in_draw()) {
                reason = 'Tablas';
                winnerId = null; // Nadie gana
            } else {
                reason = 'Juego Terminado'; // Ahogado, triple repetición, etc.
            }

            // Si el juego acabó y NO es mi turno, significa que YO hice el último movimiento ganador
            if (gameInstance.turn() !== myColor) {
                 socket.emit('game_over', { roomId, winnerId, reason });
            }
        }
    };

    function onDrop(sourceSquare, targetSquare) {
        // Validamos si ya acabó el juego antes de permitir mover
        if (game.turn() !== myColor || gameOverData) return false;

        const gameCopy = new Chess(game.fen());
        const move = gameCopy.move({ from: sourceSquare, to: targetSquare, promotion: 'q' });

        if (!move) return false;

        setGame(gameCopy);
        socket.emit('make_move', { roomId, move, fen: gameCopy.fen() });
        
        checkGameOver(gameCopy);
        
        return true;
    }

    if (!roomData || !myColor) return <div className="text-white text-center mt-20">Cargando...</div>;

    return (
        <div className="min-h-screen bg-[#1a1a1a] text-white flex flex-col items-center py-8 relative">
            
            {/* MODAL DE VICTORIA */}
            {gameOverData && (
                <div className="absolute inset-0 bg-black/80 z-50 flex items-center justify-center">
                    <div className="bg-[#2a2a2a] p-8 rounded-xl border-2 border-yellow-500 text-center shadow-2xl animate-bounce-in">
                        <h2 className="text-4xl font-bold mb-4 text-yellow-400">🏁 PARTIDA FINALIZADA</h2>
                        <p className="text-2xl text-white mb-2">Motivo: {gameOverData.reason}</p>
                        
                        <p className="text-xl mb-6 font-bold">
                            {gameOverData.winnerId 
                                ? (gameOverData.winnerId === myId ? "🏆 ¡HAS GANADO!" : "💀 Has perdido...")
                                : "🤝 Es un Empate"}
                        </p>

                        <button 
                            onClick={() => navigate('/lobby')}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                        >
                            Volver al Lobby
                        </button>
                    </div>
                </div>
            )}

            <h2 className="text-2xl font-bold mb-4">Sala: <span className="text-blue-400">{roomId}</span></h2>
            
            <div className="flex gap-8 mb-4">
                <div className={`p-2 rounded ${myColor === 'w' ? 'bg-green-600' : 'bg-gray-700'}`}>
                    Blancas: {roomData.whitePlayer?.username} {myColor === 'w' && "(TÚ)"}
                </div>
                <div className={`p-2 rounded ${myColor === 'b' ? 'bg-green-600' : 'bg-gray-700'}`}>
                    Negras: {roomData.blackPlayer?.username || "Esperando..."} {myColor === 'b' && "(TÚ)"}
                </div>
            </div>

            <div className="h-[500px] w-[500px]">
                <Chessboard 
                    position={game.fen()} 
                    onPieceDrop={onDrop}
                    boardOrientation={myColor === 'w' ? 'white' : 'black'}
                    arePiecesDraggable={game.turn() === myColor && !gameOverData} 
                />
            </div>
             <div className="mt-4 text-center">
                <p className="text-xl">
                    Turno: <span className="font-bold text-yellow-400">
                        {game.turn() === 'w' ? 'BLANCAS' : 'NEGRAS'}
                    </span>
                </p>
                {/* En v0.13.4 usamos .in_check() */}
                {game.in_check() && <p className="text-red-500 font-bold animate-pulse">¡JAQUE!</p>}
            </div>
        </div>
    );
};

export default GameRoom;