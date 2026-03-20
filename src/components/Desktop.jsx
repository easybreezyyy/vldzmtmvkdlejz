import { useState } from 'react';
import aboutmePng from '../assets/aboutme.png';
import '../assets/css/animation.css';
import folderPng from '../assets/folder.png';
import guitarPng from '../assets/guitar.png';
import hidePng from '../assets/hide.png';
import lovePng from '../assets/love.png';
import resource3 from '../assets/resource3.png';
import resource4 from '../assets/resource4.png';
import resource5 from '../assets/resource5.png';
import wigPng from '../assets/wig.png';
import DesktopIcon from './DesktopIcon';
import MenuBar from './MenuBar';

const icons = [
  { id: 'about', label: '', img: aboutmePng, top: '8%', left: '15%', size: 422 * 0.7 },
  { id: 'portfolio', label: 'Portfolio', img: folderPng, top: '23%', right: '24%', size: 85 },
  { id: 'mail', label: 'Mailto', emoji: '✉️', top: '44%', right: '65%', size: 50 },
  { id: 'something1', label: '', img: lovePng, top: '50%', right: '20%', size: 250 },
  { id: 'something3', label: '', emoji: '💗', top: '48%', right: '13%', size: 130 },
  { id: 'something2', label: '', img: guitarPng, top: '10%', right: '3%', size: 200 },
  { id: 'something6', label: '', img: resource3, top: '80%', left: '18%', size: 170 },
  { id: 'something7', label: '', img: resource4, top: '55%', left: '18%', size: 170 },
  { id: 'something8', label: '', img: resource5, top: '70%', left: '10%', size: 170 },
  { id: 'something8', label: '', img: wigPng, top: '80%', left: '2%', size: 130 },
];

export default function Desktop() {
  const [openWindow, setOpenWindow] = useState(null);
  const [expandedIcon, setExpandedIcon] = useState(null);
  const [isClosing, setIsClosing] = useState(false);

  const handlePortfolio = () => setOpenWindow('portfolio');
  const handleMail = () => {
    window.open('https://mail.google.com/mail/?view=cm&to=seio1028@icloud.com', '_blank');
  };
  const handleExpand = (icon) => setExpandedIcon(icon);
  const handleCloseExpand = () => {
    setIsClosing(true);
    setTimeout(() => {
      setExpandedIcon(null);
      setIsClosing(false);
    }, 200);
  };

  const iconHandlers = {
    portfolio: handlePortfolio,
    mail: handleMail,
  };

  return (
    <div
      className="desktop"
      style={{
        backgroundImage: `url(${hidePng})`,
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'auto 100dvh',
      }}
    >
      <MenuBar />
      {icons.map((icon) => (
        <DesktopIcon
          key={icon.id}
          {...icon}
          onClick={icon.label === '' ? () => handleExpand(icon) : (iconHandlers[icon.id] ?? null)}
        />
      ))}

      {expandedIcon && (
        <div className={`icon-expand-overlay${isClosing ? ' closing' : ''}`} onClick={handleCloseExpand}>
          <div className="icon-expand-content" onClick={(e) => e.stopPropagation()}>
            {expandedIcon.img ? (
              <img src={expandedIcon.img} alt="" />
            ) : (
              <span style={{ fontSize: '30vmin' }}>{expandedIcon.emoji}</span>
            )}
          </div>
        </div>
      )}

      {openWindow && (
        <div className="window">
          <div className="window-titlebar">
            <div className="window-controls">
              <button className="btn-close" onClick={() => setOpenWindow(null)} />
              <button className="btn-minimize" />
              <button className="btn-maximize" />
            </div>
            <span className="window-title">{icons.find((i) => i.id === openWindow)?.label}</span>
          </div>
          <div className="window-body">
            <p>하늘이의..작품들... 자랑하세요...</p>
          </div>
        </div>
      )}
    </div>
  );
}
