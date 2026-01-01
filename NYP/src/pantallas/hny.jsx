import { useState, useEffect } from 'react';

// OPCIÓN 1: Imágenes locales (desde /public/images/)
// Coloca tus 20 imágenes en la carpeta public/images/
const IMAGES = Array.from({ length: 20 }, (_, i) => `/images/foto${i + 1}.jpg`);


const STAR_POSITIONS = [
  { id: 1, x: 20, y: 25, canMove: true, type: 'image' },
  { id: 2, x: 80, y: 30, canMove: true, type: 'image' },
  { id: 3, x: 15, y: 55, canMove: true, type: 'image' },
  { id: 4, x: 85, y: 60, canMove: true, type: 'image' },
  { id: 5, x: 30, y: 75, canMove: true, type: 'image' },
  { id: 6, x: 50, y: 12, canMove: false, type: 'card' }, // Carta superior
  { id: 7, x: 70, y: 78, canMove: true, type: 'image' },
  { id: 8, x: 25, y: 40, canMove: true, type: 'image' },
  { id: 9, x: 50, y: 88, canMove: false, type: 'card' }, // Carta inferior
  { id: 10, x: 75, y: 45, canMove: true, type: 'image' },
];

function App() {
  const [stars, setStars] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedStar, setSelectedStar] = useState(null);
  const [modalContent, setModalContent] = useState(null);
  const [fadingStarId, setFadingStarId] = useState(null);

  // Inicializar estrellas con las primeras 10 imágenes
  useEffect(() => {
    const initialStars = STAR_POSITIONS.map((star, index) => ({
      ...star,
      imageIndex: index < 8 ? Math.min(index, IMAGES.length - 1) : null,
      opacity: 1
    }));
    setStars(initialStars);
  }, []);

  // Cambiar imágenes una por una cada 4 segundos
  useEffect(() => {
    if (stars.length === 0 || IMAGES.length < 10) return;

    const interval = setInterval(() => {
      const movableStars = stars.filter(s => s.type === 'image');
      const currentChangingStarIndex = currentImageIndex % 8;
      const starToChange = movableStars[currentChangingStarIndex];
      
      if (!starToChange) return;

      const newImageIndex = (currentImageIndex + 8) % IMAGES.length;

      setFadingStarId(starToChange.id);
      
      setTimeout(() => {
        setStars(prevStars =>
          prevStars.map(star => {
            if (star.id === starToChange.id) {
              return { ...star, imageIndex: newImageIndex, opacity: 0 };
            }
            return star;
          })
        );

        setTimeout(() => {
          setStars(prevStars =>
            prevStars.map(star => {
              if (star.id === starToChange.id) {
                return { ...star, opacity: 1 };
              }
              return star;
            })
          );
          setFadingStarId(null);
        }, 300);
      }, 300);

      setCurrentImageIndex(prev => prev + 1);
    }, 4000);

    return () => clearInterval(interval);
  }, [stars, currentImageIndex]);

  const handleStarClick = (star) => {
    setSelectedStar(star.id);
    
    if (star.type === 'card') {
      setModalContent({
        type: 'card',
        title: star.id === 6 ? 'Carta de Año Nuevo 🎊' : 'Mis Mejores Deseos 💝',
        content: star.id === 6 
          ? 'Que este nuevo año te traiga alegría, prosperidad y muchos momentos memorables. ¡Feliz 2025!'
          : 'Gracias por ser parte de este año maravilloso. Que el próximo esté lleno de bendiciones y éxitos.'
      });
    } else {
      setModalContent({
        type: 'image',
        imageSrc: IMAGES[star.imageIndex]
      });
    }
  };

  const closeModal = () => {
    setModalContent(null);
    setSelectedStar(null);
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(to bottom, #0a0e27 0%, #1a1f3a 50%, #2d1b4e 100%)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: "'Times New Roman', Times, serif",
      touchAction: 'manipulation'
    }}>
      {/* Estrellas de fondo decorativas */}
      {[...Array(80)].map((_, i) => (
        <div
          key={`bg-star-${i}`}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: '1.5px',
            height: '1.5px',
            background: 'white',
            borderRadius: '50%',
            opacity: Math.random() * 0.7 + 0.3,
            animation: `twinkle ${Math.random() * 3 + 2}s infinite`,
            pointerEvents: 'none'
          }}
        />
      ))}

      {/* Texto "Feliz Año" */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        fontSize: 'clamp(36px, 12vw, 72px)',
        fontWeight: 'bold',
        color: '#ffd700',
        textShadow: '0 0 20px rgba(255, 215, 0, 0.8), 0 0 40px rgba(255, 215, 0, 0.6)',
        zIndex: 10,
        letterSpacing: 'clamp(4px, 2vw, 12px)',
        animation: 'glow 2s ease-in-out infinite',
        pointerEvents: 'none',
        textAlign: 'center',
        padding: '0 20px',
        whiteSpace: 'nowrap'
      }}>
        Feliz Año
      </div>

      {/* Estrellas interactivas con fotos pequeñas */}
      {stars.map(star => (
        <div
          key={star.id}
          onClick={() => handleStarClick(star)}
          style={{
            position: 'absolute',
            left: `${star.x}%`,
            top: `${star.y}%`,
            transform: 'translate(-50%, -50%)',
            zIndex: star.type === 'card' ? 3 : 2,
            cursor: 'pointer',
            WebkitTapHighlightColor: 'transparent',
            userSelect: 'none'
          }}
        >
          <div style={{
            width: 'clamp(50px, 15vw, 80px)',
            height: 'clamp(50px, 15vw, 80px)',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '3px solid gold',
            boxShadow: '0 0 15px rgba(255, 215, 0, 0.8), 0 0 25px rgba(255, 215, 0, 0.4)',
            opacity: star.opacity,
            transition: 'all 0.6s ease-in-out',
            animation: star.type === 'card' ? 'pulse 2s ease-in-out infinite' : 'none',
            transform: selectedStar === star.id ? 'scale(1.1)' : 'scale(1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: star.type === 'card' 
              ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
              : '#1a1f3a'
          }}>
            {star.type === 'card' ? (
              <span style={{ fontSize: 'clamp(24px, 8vw, 40px)' }}>
                {star.id === 6 ? '💌' : '📜'}
              </span>
            ) : (
              star.imageIndex !== null && IMAGES[star.imageIndex] && (
                <img 
                  src={IMAGES[star.imageIndex]} 
                  alt={`Foto ${star.imageIndex + 1}`}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              )
            )}
          </div>
        </div>
      ))}

      {/* Modal */}
      {modalContent && (
        <div
          onClick={closeModal}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.85)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            animation: 'fadeIn 0.3s ease-in-out',
            padding: '20px',
            boxSizing: 'border-box'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: modalContent?.type === 'card' 
                ? 'transparent' 
                : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              padding: modalContent?.type === 'card' ? '0' : 'clamp(20px, 5vw, 40px)',
              borderRadius: '20px',
              maxWidth: '500px',
              width: '90%',
              color: 'white',
              textAlign: 'center',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
              animation: 'scaleIn 0.3s ease-out',
              maxHeight: '80vh',
              overflow: 'auto'
            }}
          >
            {modalContent.type === 'card' ? (
              <div style={{
                background: 'linear-gradient(135deg, #f5e6d3 0%, #e8d4b8 100%)',
                padding: 'clamp(25px, 6vw, 45px)',
                borderRadius: '10px',
                border: '3px solid #8b7355',
                boxShadow: 'inset 0 0 50px rgba(139, 115, 85, 0.1), 0 5px 15px rgba(0,0,0,0.3)',
                position: 'relative',
                backgroundImage: `
                  repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 30px,
                    rgba(139, 115, 85, 0.08) 30px,
                    rgba(139, 115, 85, 0.08) 32px
                  ),
                  radial-gradient(circle at 20% 30%, rgba(139, 115, 85, 0.05) 0%, transparent 50%),
                  radial-gradient(circle at 80% 70%, rgba(139, 115, 85, 0.05) 0%, transparent 50%)
                `
              }}>
                <div style={{
                  position: 'absolute',
                  top: '10px',
                  right: '10px',
                  width: '40px',
                  height: '40px',
                  background: 'radial-gradient(circle, #d4af37 0%, #aa8b2e 100%)',
                  borderRadius: '50%',
                  border: '2px solid #8b7355',
                  opacity: 0.3
                }} />
                <h2 style={{ 
                  fontSize: 'clamp(22px, 5.5vw, 36px)', 
                  marginBottom: '25px',
                  fontFamily: "'Brush Script MT', 'Lucida Handwriting', cursive",
                  color: '#2c1810',
                  fontStyle: 'italic',
                  textAlign: 'center',
                  letterSpacing: '1px'
                }}>
                  {modalContent.title}
                </h2>
                <p style={{ 
                  fontSize: 'clamp(15px, 4vw, 20px)', 
                  lineHeight: '1.8',
                  fontFamily: "'Brush Script MT', 'Lucida Handwriting', cursive",
                  color: '#1a1a1a',
                  fontStyle: 'italic',
                  textAlign: 'justify',
                  letterSpacing: '0.5px',
                  textIndent: '30px'
                }}>
                  {modalContent.content}
                </p>
                <div style={{
                  marginTop: '30px',
                  textAlign: 'right',
                  fontFamily: "'Brush Script MT', 'Lucida Handwriting', cursive",
                  fontSize: 'clamp(16px, 4vw, 22px)',
                  color: '#2c1810',
                  fontStyle: 'italic'
                }}>
                  Con cariño ❤️
                </div>
              </div>
            ) : (
              <img 
                src={modalContent.imageSrc} 
                alt="Foto ampliada"
                style={{
                  width: '100%',
                  maxWidth: '400px',
                  height: 'auto',
                  borderRadius: '15px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)'
                }}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400/667eea/ffffff?text=Error+al+cargar';
                }}
              />
            )}
            <button
              onClick={closeModal}
              style={{
                marginTop: '30px',
                padding: 'clamp(10px, 2vw, 12px) clamp(20px, 5vw, 30px)',
                fontSize: 'clamp(14px, 3vw, 16px)',
                background: modalContent?.type === 'card' ? '#8b7355' : 'white',
                color: modalContent?.type === 'card' ? '#f5e6d3' : '#667eea',
                border: modalContent?.type === 'card' ? '2px solid #6b5844' : 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'transform 0.2s',
                fontFamily: modalContent?.type === 'card' 
                  ? "'Brush Script MT', 'Lucida Handwriting', cursive" 
                  : "'Times New Roman', Times, serif",
                WebkitTapHighlightColor: 'transparent',
                fontStyle: modalContent?.type === 'card' ? 'italic' : 'normal'
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
              onTouchStart={(e) => e.target.style.transform = 'scale(1.05)'}
              onTouchEnd={(e) => e.target.style.transform = 'scale(1)'}
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }
        
        @keyframes glow {
          0%, 100% { 
            text-shadow: 0 0 20px rgba(255, 215, 0, 0.8), 
                         0 0 40px rgba(255, 215, 0, 0.6),
                         0 0 5px rgba(255, 215, 0, 1); 
          }
          50% { 
            text-shadow: 0 0 30px rgba(255, 215, 0, 1), 
                         0 0 60px rgba(255, 215, 0, 0.8),
                         0 0 10px rgba(255, 215, 0, 1); 
          }
        }
        
        @keyframes pulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); }
          50% { transform: translate(-50%, -50%) scale(1.15); }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes scaleIn {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        * {
          -webkit-touch-callout: none;
          -webkit-user-select: none;
          -khtml-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
          user-select: none;
        }
      `}</style>
    </div>
  );
}

export default App;