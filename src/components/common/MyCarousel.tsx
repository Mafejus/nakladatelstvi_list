'use client';
import React from 'react';
import { ExtendedProps } from '../../utils/types/global-types';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';

// Props interface
interface Props extends ExtendedProps {
  swipeable?: boolean;
  centerMode?: boolean;
  draggable?: boolean;
  showDots?: boolean;
  responsive: any;
  autoPlay?: boolean;
  infinite?: boolean;
  autoPlaySpeed?: number;
  keyBoardControl?: boolean;
  transitionDuration?: number;
  renderButtonGroupOutside?: boolean;
  renderDotsOutside?: boolean;
  className?: string;
}

/**
 * Component representing a motion div
 */
export default function MyCarousel({
  swipeable = true,
  centerMode = false,
  draggable = true,
  showDots = false,
  responsive,
  autoPlay = false,
  infinite = true,
  autoPlaySpeed = 2000,
  keyBoardControl = false,
  transitionDuration = 1000,
  renderButtonGroupOutside = false,
  renderDotsOutside = false,
  className,
  style,
  children,
}: Props) {
  return (
    <Carousel
      swipeable={swipeable}
      centerMode={centerMode}
      draggable={draggable}
      showDots={showDots}
      responsive={responsive}
      autoPlay={autoPlay}
      infinite={infinite}
      autoPlaySpeed={autoPlaySpeed}
      keyBoardControl={keyBoardControl}
      transitionDuration={transitionDuration}
      renderButtonGroupOutside={renderButtonGroupOutside}
      renderDotsOutside={renderDotsOutside}
      className={className + ' z-0'}>
      {children}
    </Carousel>
  );
}
