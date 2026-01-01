import { useState, useEffect } from 'react';

// 40 imágenes locales (desde /public/images/)
const IMAGES = Array.from({ length: 40 }, (_, i) => `/images/foto${i + 1}.jpg`);

// Configuración de las 10 estrellas (8 normales + 2 cartas)
const STAR_POSITIONS = [
  { id: 1, x: 20, y: 25, canMove: true, type: 'image' },
  { id: 2, x: 80, y: 30, canMove: true, type: 'image' },
  { id: 3, x: 15, y: 55, canMove: true, type: 'image' },
  { id: 4, x: 85, y: 60, canMove: true, type: 'image' },
  { id: 5, x: 30, y: 75, canMove: true, type: 'image' },
  { id: 6, x: 50, y: 12, canMove: false, type: 'card' },
  { id: 7, x: 70, y: 78, canMove: true, type: 'image' },
  { id: 8, x: 25, y: 40, canMove: true, type: 'image' },
  { id: 9, x: 50, y: 88, canMove: false, type: 'card' },
  { id: 10, x: 75, y: 45, canMove: true, type: 'image' },
];

function App() {
  const [stars, setStars] = useState([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedStar, setSelectedStar] = useState(null);
  const [modalContent, setModalContent] = useState(null);
  const [imageErrors, setImageErrors] = useState({});

  // Inicializar estrellas
  useEffect(() => {
    const initialStars = STAR_POSITIONS.map((star, index) => ({
      ...star,
      imageIndex: index < 8 ? index : null,
      opacity: 1
    }));
    setStars(initialStars);
  }, []);

  // Cambiar imágenes cada 4 segundos
  useEffect(() => {
    if (stars.length === 0) return;

    const interval = setInterval(() => {
      const movableStars = stars.filter(s => s.type === 'image');
      const currentChangingStarIndex = currentImageIndex % 8;
      const starToChange = movableStars[currentChangingStarIndex];
      
      if (!starToChange) return;

      const newImageIndex = (currentImageIndex + 8) % IMAGES.length;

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
        title: star.id === 6 ? 'Para usted mi niña 💝' : 'Para tus Padres',
        content: star.id === 6 
          ? 'Hola mi niña, aquí estoy una vez más, esto también es parte de las estrellitas que te di, quería poner el QR de la página dentro de ellas pero a este momento la página todavía no está terminada como quiero, que se encargue el Daniel del futuro de eso, pendejo si no la termino, otra que no sé por qué pero siento que mi princesa no podrá esperar hasta que el año termine para escanearlo y entrar a la página jaja, bueno pero me desvié, hay dos páginas, cuál te mando va a depender de la decisión que tome, en base a esta decisión te digo, el año pasado fue difícil en muchos aspectos, pero honestamente valió la pena cada momento, disfruté, reí y lloré a tu lado, me hiciste la persona más feliz y hubiera deseado que durara hasta el final de mi vida, te amo mi niña, mi princesa, mi amor, pase lo que pase siempre serás mi niña y si tomé esta decisión, te diré algo como que siempre voy a estar para ti y esa es la mayor verdad, me despido de ti de la manera más linda que puedo, no sé si ya terminaste de leer lo que te di pero si lo hiciste te diste cuenta de un montón de cosas de mí, siempre esperaré que las cosas te salgan de la mejor manera y me alegraré de verte cumplir todo lo que me contaste aunque sea de lejos, en serio anhelo que seas la mujer más feliz, te sigo amando pero si decidí alejarme aunque día a día me muera por buscarte es porque sé que esto es lo mejor para ti o eso me dijiste y te amo tanto que aunque algo me hiera si eso es lo mejor para ti y te hace feliz te apoyaré en eso, he hecho cambios en mí y los seguiré haciendo por mi bien y espero que de la misma manera tú crezcas, sé que esto no te lo dije nunca pero siempre amé tu sonrisa única y la forma en que tus colmillos resaltan, amé que pudieras contar conmigo y quizás no en todo pero sí en algunas partes, sé que seré egoísta al mandarte esto pero honestamente me chupa un huevo, decidí que lo que quiera hacer lo haré y ya, bueno siempre y cuando esto no dañe tu felicidad, bueno ya para terminar te amo mi niña y sé que no es obsesión porque ya pasé por eso y esto es diferente, si algún día nuestros caminos se reencuentran espero poder conocerte una vez más hasta pronto niña de mi corazón, se que tenes la capacidad más que necesaria para cumplir tus metas, siempre confiare en ti hasta pronto mi amor y ya por ultimo en este año que va a iniciar lo unico que deseo es que encuentres la paz y que tu vida este llena de felicidad y se que así sera porque estas rodeada de personas que te aman, en especial tus hermosos padres ahora si termino diciendote ¡Feliz 2026!'
          : 'Si querés leérselos y si no también, son cosas que quería decirles hace tiempo y nunca pude, de corazón muchas gracias por el apoyo que me dieron siempre, por recordarme lo hermoso que es tener una familia grande y que en esta misma te quieran, los voy a llevar a los dos siempre en el corazón al igual que a mi blanquita hermosa, tienen dos hijas maravillosas y sé que han hecho lo mejor con ellas, sé que me ha costado pero cumpliré con todo lo que dije en un momento u otro, los aprecio mucho y sé que seguirán siendo personas maravillosas, amé y sigo amando a su hija, hasta pronto y tengan un maravilloso 2026, sé que cumplirán todos sus sueños.'
      });
    } else if (star.imageIndex !== null) {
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

  const handleImageError = (starId) => {
    setImageErrors(prev => ({ ...prev, [starId]: true }));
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

      {/* Estrellas interactivas con fotos */}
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
            width: 'clamp(60px, 15vw, 90px)',
            height: 'clamp(60px, 15vw, 90px)',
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
              : '#1a1f3a',
            position: 'relative'
          }}>
            {star.type === 'card' ? (
              <span style={{ fontSize: 'clamp(28px, 8vw, 45px)' }}>
                {star.id === 6 ? '💌' : '📜'}
              </span>
            ) : (
              star.imageIndex !== null && !imageErrors[star.id] ? (
                <img 
                  src={IMAGES[star.imageIndex]} 
                  alt={`Foto ${star.imageIndex + 1}`}
                  onError={() => handleImageError(star.id)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              ) : (
                <div style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 'clamp(10px, 3vw, 14px)',
                  color: '#ffd700',
                  textAlign: 'center',
                  padding: '5px'
                }}>
                  {star.imageIndex !== null ? `Foto ${star.imageIndex + 1}` : ''}
                </div>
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
              // Fondo transparente para la carta para que no tenga doble fondo
              background: modalContent?.type === 'card' 
                ? 'transparent' 
                : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              padding: modalContent?.type === 'card' ? '0' : 'clamp(20px, 5vw, 40px)',
              borderRadius: '20px',
              maxWidth: '600px',
              width: '90%',
              color: 'white',
              textAlign: 'center',
              boxShadow: modalContent?.type === 'card' ? 'none' : '0 20px 60px rgba(0, 0, 0, 0.5)',
              animation: 'scaleIn 0.3s ease-out',
              maxHeight: '85vh',
              overflow: 'visible'
            }}
          >
            {modalContent.type === 'card' ? (
              <div style={{
                background: 'linear-gradient(135deg, #e3c498 55%, #cfab7a 40%)', // Color café claro/papel sólido
                padding: 'clamp(25px, 6vw, 45px)',
                borderRadius: '8px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                position: 'relative',
                maxHeight: '70vh',
                overflow: 'auto',
                color: '#000000', // Texto NEGRO obligatoriamente
                fontFamily: "'Brush Script MT', 'Lucida Handwriting', cursive" // Fuente redonda
              }}>
                 {/* Círculo decorativo arriba a la derecha */}
                <div style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  width: '30px',
                  height: '30px',
                  background: 'rgba(0,0,0,0.1)',
                  borderRadius: '50%'
                }} />

                <h2 style={{ 
                  fontSize: 'clamp(24px, 6vw, 32px)', 
                  marginBottom: '20px',
                  color: '#000000',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  marginTop: '10px'
                }}>
                  {modalContent.title}
                </h2>
                <p style={{ 
                  fontSize: 'clamp(16px, 4vw, 18px)', 
                  lineHeight: '1.6',
                  color: '#000000',
                  textAlign: 'justify', // Texto justificado como en la imagen 2
                  whiteSpace: 'pre-wrap',
                  wordWrap: 'break-word',
                  fontWeight: '500'
                }}>
                  {modalContent.content}
                </p>
                <div style={{
                  marginTop: '30px',
                  textAlign: 'right',
                  fontSize: 'clamp(16px, 4vw, 20px)',
                  color: '#000000',
                  fontWeight: 'bold'
                }}>
                  Con cariño DC ❤️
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
                  e.target.style.display = 'none';
                }}
              />
            )}
            
            {/* Botón Cerrar (Solo aparece fuera de la carta si no es carta, o con estilo diferente) */}
            <button
              onClick={closeModal}
              style={{
                marginTop: '20px',
                padding: '10px 30px',
                fontSize: '16px',
                // Si es carta, lo hacemos oscuro para que contraste con el fondo de la app, si es foto, blanco
                background: modalContent?.type === 'card' ? '#333' : 'white',
                color: modalContent?.type === 'card' ? '#fff' : '#667eea',
                border: 'none',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: 'bold',
                boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
              }}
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
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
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