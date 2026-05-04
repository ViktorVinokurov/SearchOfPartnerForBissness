import { useEffect, useState } from 'react';

/**
 * Хук для создания параллакс эффекта при скролле
 * @param speed - Скорость параллакса (от 0 до 1, где 0 - неподвижно, 1 - быстро)
 * @returns Значение смещения для transform
 */
export const useParallax = (speed: number = 0.5) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setOffset(scrollY * speed);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return offset;
};

/**
 * Хук для параллакс эффекта конкретного элемента
 * @param ref - Ref элемента
 * @param speed - Скорость параллакса
 */
export const useElementParallax = (
  ref: React.RefObject<HTMLElement>,
  speed: number = 0.5
) => {
  const [transform, setTransform] = useState('translateY(0px)');

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const elementTop = rect.top + window.scrollY;
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // Параллакс работает только когда элемент виден
      if (
        scrollY + windowHeight > elementTop &&
        scrollY < elementTop + rect.height
      ) {
        const offset = (scrollY - elementTop + windowHeight) * speed;
        setTransform(`translateY(${offset}px)`);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Вызываем сразу для начальной позиции

    return () => window.removeEventListener('scroll', handleScroll);
  }, [ref, speed]);

  return transform;
};
