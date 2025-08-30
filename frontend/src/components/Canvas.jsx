import React from 'react';
import { Stage, Layer, Text, Rect, Image as KonvaImage } from 'react-konva';
import useImage from 'use-image';
import './Canvas.css'; // CSS file only

function URLImage({ src, x, y, id, onDragEnd, onClick }) {
  const [img] = useImage(src, 'anonymous');
  return (
    <KonvaImage
      image={img}
      x={x}
      y={y}
      draggable
      onDragEnd={e => onDragEnd(e, id)}
      onClick={() => onClick(id)}
    />
  );
}

export default function Canvas({ elements, setElements }) {
  const onDragEnd = (e, id) => {
    const node = e.target;
    setElements(prev =>
      prev.map(el =>
        el.id === id ? { ...el, x: node.x(), y: node.y() } : el
      )
    );
  };

  const onElementClick = (id) => {
    setElements(prev => prev.filter(el => el.id !== id));
  };

  return (
    <div className="canvas-container">
      <Stage width={window.innerWidth - 300} height={window.innerHeight}>
        <Layer>
          {elements.map(el => {
            switch (el.type) {
              case 'text':
                return (
                  <Text
                    key={el.id}
                    text={el.text}
                    x={el.x}
                    y={el.y}
                    draggable
                    onDragEnd={e => onDragEnd(e, el.id)}
                    onClick={() => onElementClick(el.id)}
                  />
                );
              case 'button':
                return (
                  <Rect
                    key={el.id}
                    x={el.x}
                    y={el.y}
                    width={90}
                    height={36}
                    cornerRadius={6}
                    fill="#9ca3af"
                    draggable
                    onDragEnd={e => onDragEnd(e, el.id)}
                    onClick={() => onElementClick(el.id)}
                  />
                );
              case 'image':
                return (
                  <URLImage
                    key={el.id}
                    id={el.id}
                    src={el.src}
                    x={el.x}
                    y={el.y}
                    onDragEnd={onDragEnd}
                    onClick={onElementClick}
                  />
                );
              default:
                return null;
            }
          })}
        </Layer>
      </Stage>
    </div>
  );
}


