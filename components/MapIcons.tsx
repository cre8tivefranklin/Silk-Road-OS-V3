import L from 'leaflet';

export const createBrutalistIcon = (isSelected: boolean, isHovered: boolean) => {
  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div style="
        background-color: ${isSelected ? '#ff0000' : (isHovered ? '#ffffff' : '#000000')};
        width: ${isHovered ? '20px' : '16px'};
        height: ${isHovered ? '20px' : '16px'};
        border: 2px solid ${isHovered ? '#000000' : '#ffffff'};
        box-shadow: ${isHovered ? '6px 6px 0px 0px rgba(0,0,0,1)' : '4px 4px 0px 0px rgba(0,0,0,0.5)'};
        transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        transform: ${isHovered ? 'translate(-2px, -2px)' : 'none'};
      "></div>
    `,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
  });
};