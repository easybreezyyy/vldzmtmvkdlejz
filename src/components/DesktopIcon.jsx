export default function DesktopIcon({ label, emoji, img, icon: Icon, top, left, right, size = 36, onClick }) {
  const style = {
    position: 'absolute',
    top,
    ...(left !== undefined ? { left } : {}),
    ...(right !== undefined ? { right } : {}),
  }

  return (
    <div className="desktop-icon" style={style} onClick={onClick} onDoubleClick={onClick}>
      {img
        ? <img src={img} alt={label} style={{ width: size, height: size, objectFit: 'contain' }} />
        : Icon
        ? <Icon size={size} />
        : <div className="desktop-icon-emoji" style={{ fontSize: size }}>{emoji}</div>
      }
      <div className="desktop-icon-label">{label}</div>
    </div>
  )
}
