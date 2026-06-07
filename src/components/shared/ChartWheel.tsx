'use client';

import React, { useState } from 'react';
import { ZODIAC_SIGNS, PlanetPlacement } from '../../lib/astrology/engine';
import { useTranslation } from '../../lib/i18n';

interface ChartWheelProps {
  placements: PlanetPlacement[];
  risingSignName: string;
  risingDegree: number;
  onSelectPlanet?: (planet: PlanetPlacement) => void;
  selectedPlanetName?: string | null;
}

export default function ChartWheel({
  placements,
  risingSignName,
  risingDegree,
  onSelectPlanet,
  selectedPlanetName
}: ChartWheelProps) {
  const [hoveredPlanet, setHoveredPlanet] = useState<string | null>(null);
  const { t } = useTranslation();

  // SVG dimensions
  const size = 320;
  const center = size / 2;
  const radius = size * 0.42; // ~134
  const innerRadius = radius * 0.75; // ~100
  const centerCircleRadius = radius * 0.15; // ~20

  // Find index of the rising sign to align the Ascendant (1st house cusp) to the left horizontal axis (180 degrees)
  const risingSignIndex = ZODIAC_SIGNS.findIndex(s => s.name === risingSignName);
  const risingLong = (risingSignIndex !== -1 ? risingSignIndex : 0) * 30 + risingDegree;

  // Helper to convert planetary longitude to SVG degrees
  // Astrological charts have Ascendant on the left (180 deg) and proceed counter-clockwise.
  const getAngle = (signName: string, degree: number) => {
    const signIdx = ZODIAC_SIGNS.findIndex(s => s.name === signName);
    const planetLong = (signIdx !== -1 ? signIdx : 0) * 30 + degree;
    
    // Relative to rising longitude, counter-clockwise
    let relAngle = planetLong - risingLong;
    // Align Ascendant to the left (180 degrees)
    let finalAngle = 180 + relAngle;
    
    // Normalize to 0-360
    finalAngle = (finalAngle + 360) % 360;
    return finalAngle;
  };

  const getCoordinates = (angleDegrees: number, r: number) => {
    const angleRad = (angleDegrees * Math.PI) / 180;
    return {
      x: center + r * Math.cos(angleRad),
      y: center + r * Math.sin(angleRad)
    };
  };

  // Draw 12 houses (each is 30 degrees starting from Ascendant at 180)
  const houses = Array.from({ length: 12 }, (_, i) => {
    const angle = 180 + i * 30;
    const start = getCoordinates(angle, centerCircleRadius);
    const end = getCoordinates(angle, innerRadius);
    return { start, end, label: i + 1, angle: angle + 15 };
  });

  // Aspect Lines Simulator: Connect a few planets to represent astrological aspects (trine, square, opposition, etc.)
  // We filter to 3-4 relationships to keep the SVG beautiful and not cluttered
  const aspectConnections = [];
  if (placements.length > 3) {
    const sunAngle = getAngle(placements[0].sign, placements[0].degree);
    const moonAngle = getAngle(placements[1].sign, placements[1].degree);
    const mercuryAngle = placements[2] ? getAngle(placements[2].sign, placements[2].degree) : null;
    const marsAngle = placements[4] ? getAngle(placements[4].sign, placements[4].degree) : null;

    if (sunAngle && moonAngle) {
      aspectConnections.push({
        start: getCoordinates(sunAngle, centerCircleRadius + 15),
        end: getCoordinates(moonAngle, centerCircleRadius + 15),
        type: 'trine', // blue
        color: 'rgba(56, 189, 248, 0.4)'
      });
    }

    if (sunAngle && marsAngle) {
      aspectConnections.push({
        start: getCoordinates(sunAngle, centerCircleRadius + 15),
        end: getCoordinates(marsAngle, centerCircleRadius + 15),
        type: 'square', // red
        color: 'rgba(239, 68, 68, 0.4)'
      });
    }

    if (moonAngle && mercuryAngle) {
      aspectConnections.push({
        start: getCoordinates(moonAngle, centerCircleRadius + 15),
        end: getCoordinates(mercuryAngle, centerCircleRadius + 15),
        type: 'sextile', // green
        color: 'rgba(34, 197, 94, 0.4)'
      });
    }
  }

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative w-[320px] h-[320px] rounded-full bg-zinc-950/40 border border-cosmic-border shadow-2xl flex items-center justify-center overflow-hidden">
        {/* Decorative background stars */}
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.15),transparent_70%)]"></div>

        <svg width={size} height={size} className="overflow-visible select-none">
          {/* Outer circle boundary (Zodiac ring) */}
          <circle cx={center} cy={center} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <circle cx={center} cy={center} r={innerRadius} fill="rgba(12,12,16,0.3)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          
          {/* Cusp Center */}
          <circle cx={center} cy={center} r={centerCircleRadius} fill="rgba(12,12,16,0.8)" stroke="rgba(217,119,6,0.3)" strokeWidth="1" />
          <circle cx={center} cy={center} r="3" fill="#d97706" />

          {/* Aspect Lines */}
          {aspectConnections.map((aspect, idx) => (
            <line
              key={idx}
              x1={aspect.start.x}
              y1={aspect.start.y}
              x2={aspect.end.x}
              y2={aspect.end.y}
              stroke={aspect.color}
              strokeWidth="1.5"
              strokeDasharray={aspect.type === 'square' ? '2 2' : '0'}
            />
          ))}

          {/* House lines */}
          {houses.map((house, idx) => (
            <g key={idx}>
              <line
                x1={house.start.x}
                y1={house.start.y}
                x2={house.end.x}
                y2={house.end.y}
                stroke={idx === 0 ? '#b91c1c' : 'rgba(255,255,255,0.08)'} // Ascendant (1st house cusp) is in bold red
                strokeWidth={idx === 0 ? '2' : '1'}
              />
              {/* House numbers */}
              {(() => {
                const labelPos = getCoordinates(house.angle, centerCircleRadius + 18);
                return (
                  <text
                    x={labelPos.x}
                    y={labelPos.y + 3}
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.2)"
                    fontSize="9"
                    fontFamily="Outfit, sans-serif"
                  >
                    {house.label}
                  </text>
                );
              })()}
            </g>
          ))}

          {/* Zodiac Ring Segments */}
          {ZODIAC_SIGNS.map((sign, idx) => {
            const startAngle = getAngle(sign.name, 0);
            const endAngle = getAngle(sign.name, 30);
            const labelAngle = getAngle(sign.name, 15);
            const labelPos = getCoordinates(labelAngle, radius - 15);
            
            // Draw radial lines separating signs
            const borderPos = getCoordinates(startAngle, innerRadius);
            const borderPosOuter = getCoordinates(startAngle, radius);

            return (
              <g key={sign.name}>
                <line
                  x1={borderPos.x}
                  y1={borderPos.y}
                  x2={borderPosOuter.x}
                  y2={borderPosOuter.y}
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />
                
                {/* Zodiac glyph label */}
                <text
                  x={labelPos.x}
                  y={labelPos.y + 4}
                  textAnchor="middle"
                  fill={sign.name === 'Scorpio' ? 'hsl(346, 84%, 55%)' : 'rgba(255,255,255,0.4)'}
                  fontSize="12"
                  fontWeight="bold"
                  className="cursor-default"
                >
                  {sign.glyph}
                </text>
              </g>
            );
          })}

          {/* Ascendant Arrow (ASC) at 180 degrees */}
          <path
            d={`M ${center - innerRadius - 15} ${center} L ${center - innerRadius} ${center - 5} L ${center - innerRadius} ${center + 5} Z`}
            fill="#b91c1c"
          />
          <text
            x={center - innerRadius - 22}
            y={center + 3}
            textAnchor="middle"
            fill="#b91c1c"
            fontSize="9"
            fontWeight="bold"
            fontFamily="Outfit"
          >
            ASC
          </text>

          {/* Planet Nodes */}
          {placements.map((planet) => {
            const angle = getAngle(planet.sign, planet.degree);
            const distance = innerRadius * 0.65; // Place planets in the middle of houses
            const coords = getCoordinates(angle, distance);
            
            const isSelected = selectedPlanetName === planet.planet;
            const isHovered = hoveredPlanet === planet.planet;

            return (
              <g 
                key={planet.planet}
                className="cursor-pointer"
                onClick={() => onSelectPlanet && onSelectPlanet(planet)}
                onMouseEnter={() => setHoveredPlanet(planet.planet)}
                onMouseLeave={() => setHoveredPlanet(null)}
              >
                {/* Glow backdrop on selection */}
                {(isSelected || isHovered) && (
                  <circle
                    cx={coords.x}
                    cy={coords.y}
                    r="15"
                    fill={planet.planet === 'Sun' ? 'rgba(217,119,6,0.15)' : 'rgba(136,19,55,0.15)'}
                    stroke={planet.planet === 'Sun' ? 'rgba(217,119,6,0.3)' : 'rgba(136,19,55,0.3)'}
                    strokeWidth="1"
                    className="animate-pulse-glow"
                  />
                )}
                
                {/* Node Circle */}
                <circle
                  cx={coords.x}
                  cy={coords.y}
                  r="9"
                  fill={isSelected ? '#b91c1c' : 'rgba(20,20,25,0.9)'}
                  stroke={isSelected ? '#d97706' : planet.planet === 'Sun' ? '#d97706' : 'rgba(255,255,255,0.2)'}
                  strokeWidth="1"
                />

                {/* Planet Glyph */}
                <text
                  x={coords.x}
                  y={coords.y + 3}
                  textAnchor="middle"
                  fill={isSelected ? '#fff' : planet.planet === 'Sun' ? '#d97706' : '#fff'}
                  fontSize="9.5"
                  fontWeight="bold"
                >
                  {planet.glyph}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Helper Legend */}
      <span className="text-[10px] text-zinc-500 mt-2 font-sans">
        {t('natal.chart_helper')}
      </span>
    </div>
  );
}
