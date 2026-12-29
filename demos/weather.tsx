import { Weather } from '@/registry/dotwork/components/weather';

export default function WeatherDemo() {
  return (
    <Weather
      days={[
        { name: 'Mo', sky: 'sun', low: 8, high: 19 },
        { name: 'Tu', sky: 'part', low: 9, high: 18 },
        { name: 'We', sky: 'cloud', low: 10, high: 15 },
        { name: 'Th', sky: 'rain', low: 9, high: 13 },
        { name: 'Fr', sky: 'storm', low: 7, high: 12 },
        { name: 'Sa', sky: 'snow', low: -1, high: 4 },
        { name: 'Su', sky: 'fog', low: 2, high: 9 },
      ]}
    />
  );
}
