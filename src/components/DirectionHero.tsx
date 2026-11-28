import { useState, type FormEvent } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, CarProfile, Crosshair, MapPin, Scan } from '@phosphor-icons/react';
import { COPY, type Lang } from '../data/content';
import { VEHICLE_DATABASE, VEHICLE_YEARS, getModelsForMake } from '../data/vehicles';
import type { SelectedVehiclePayload } from './HeroSection';

const scenes = [
  { image: 'workshop-precision', es: 'El taller', en: 'The workshop' },
  { image: 'hero-eps-rack', es: 'Cremalleras electrónicas', en: 'Electronic steering racks' },
  { image: 'service-cv-axle', es: 'Flechas homocinéticas', en: 'CV axles' },
] as const;

function WorkshopGallery({ lang }: { lang: Lang }) {
  const [index, setIndex] = useState(0);
  const scene = scenes[index];
  const es = lang === 'es';
  return (
    <div className="workshop-gallery">
      <img key={scene.image} className={'scene-image scene-' + index} src={'/images/' + scene.image + '.jpg'} alt="" fetchPriority="high" />
      <div className="gallery-shade" />
      <div className="hero-width gallery-layout">
        <div className="track-copy">
          <p className="hero-kicker"><MapPin size={15} weight="fill" /> Zona Centro <span>/</span> Tijuana, B.C.</p>
          <h1>{es ? 'Precisión' : 'Precision'}<br /><em>{es ? 'al volante.' : 'in motion.'}</em></h1>
          <p className="hero-body">{es ? 'Reconstrucción de cremalleras, flechas y suspensión con diagnóstico en taller y garantía por escrito.' : 'Steering rack, CV axle and suspension rebuilds with in-shop diagnostics and a written warranty.'}</p>
          <a className="gallery-link" href="#servicios">{COPY[lang].nav.services}<ArrowDownRight size={17} /></a>
        </div>
        <div className="scene-controls">
          <div className="scene-caption" aria-live="polite" aria-atomic="true">
            <span className="scene-count">0{index + 1}<b> / 03</b></span>
            <span>{scene[lang]}</span>
          </div>
          <div className="scene-buttons">
            <button type="button" aria-label={es ? 'Foto anterior' : 'Previous photo'} onClick={() => setIndex((index + scenes.length - 1) % scenes.length)}><ArrowLeft /></button>
            <button type="button" aria-label={es ? 'Foto siguiente' : 'Next photo'} onClick={() => setIndex((index + 1) % scenes.length)}><ArrowRight /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

const details = [
  { x: 48, y: 35, es: 'Motor de asistencia', en: 'Assist motor' },
  { x: 74, y: 60, es: 'Cubrepolvo', en: 'Rack boot' },
  { x: 92, y: 77, es: 'Terminal de dirección', en: 'Tie rod end' },
] as const;

function RackViewer({ lang }: { lang: Lang }) {
  const [detail, setDetail] = useState<number | null>(null);
  const point = detail === null ? null : details[detail];
  const overview = lang === 'es' ? 'Vista completa' : 'Full view';
  return (
    <figure className="rack-viewer">
      <figcaption><Crosshair size={19} /> {lang === 'es' ? 'Cremallera electrónica' : 'Electronic steering rack'} <b>EPS</b></figcaption>
      <div className="scope-frame">
        <div className="scope-ring" aria-hidden="true" style={{ rotate: (detail === null ? 0 : (detail + 1) * 22) + 'deg' }} />
        <div className="scope-window">
          <img src="/images/hero-eps-rack.jpg" alt={lang === 'es' ? 'Detalle de una cremallera de dirección electrónica' : 'Electronic steering rack detail'} fetchPriority="high"
            style={{ transform: point
              ? `translate(-50%, -50%) scale(2.3) translate(${50 - point.x}%, ${50 - point.y}%)`
              : 'translate(-50%, -50%) scale(1) translate(0%, 0%)' }} />
        </div>
        <div className="scope-cross" aria-hidden="true" />
      </div>
      <div className="scope-controls" role="group" aria-label={lang === 'es' ? 'Inspeccionar la pieza' : 'Inspect the part'}>
        <button type="button" aria-label={overview} title={overview} aria-pressed={detail === null} onClick={() => setDetail(null)}><Scan size={18} /></button>
        {details.map((item, index) => (
          <button key={item.en} type="button" aria-label={item[lang]} title={item[lang]} aria-pressed={detail === index} onClick={() => setDetail(index)}>0{index + 1}</button>
        ))}
        <span aria-live="polite">{point ? point[lang] : overview}</span>
      </div>
    </figure>
  );
}

export function DirectionHero({ direction, lang, onSelect }: {
  direction: 'circuito' | 'despiece';
  lang: Lang;
  onSelect: (vehicle: SelectedVehiclePayload) => void;
}) {
  const t = COPY[lang].hero;
  const es = lang === 'es';
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const choose = es ? 'Selecciona' : 'Select';
  function submit(event: FormEvent) {
    event.preventDefault();
    onSelect({ make, model, year });
    const quote = document.getElementById('cotizar');
    quote?.focus({ preventScroll: true });
    quote?.scrollIntoView({ block: 'start' });
  }
  const finder = (
    <form className="hero-finder" onSubmit={submit} aria-labelledby="finder-heading">
      <h2 id="finder-heading"><CarProfile size={25} />{es ? 'Cotiza tu vehículo' : 'Get a vehicle quote'}</h2>
      <div className="finder-fields">
        <label>{t.finderMake}
          <select id="hero-make" required value={make} onChange={event => { setMake(event.target.value); setModel(''); }}>
            <option value="" disabled>{choose}</option>
            {VEHICLE_DATABASE.map(item => <option key={item.make}>{item.make}</option>)}
          </select>
        </label>
        <label>{t.finderModel}
          <select id="hero-model" required disabled={!make} value={model} onChange={event => setModel(event.target.value)}>
            <option value="" disabled>{choose}</option>
            {getModelsForMake(make).map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
        <label>{t.finderYear}
          <select id="hero-year" required value={year} onChange={event => setYear(event.target.value)}>
            <option value="" disabled>{choose}</option>
            {VEHICLE_YEARS.map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
        <button type="submit">{es ? 'Cotizar' : 'Get quote'} <ArrowRight size={18} weight="bold" /></button>
      </div>
    </form>
  );
  if (direction === 'circuito') {
    return (
      <section id="inicio" className="track-hero">
        <WorkshopGallery lang={lang} />
        <div className="finder-dock"><div className="hero-width">{finder}</div></div>
      </section>
    );
  }
  return (
    <section id="inicio" className="blueprint-hero">
      <div className="hero-width blueprint-layout">
        <div className="blueprint-copy">
          <p className="hero-kicker"><Crosshair size={16} /> {es ? 'Dirección y suspensión' : 'Steering & suspension'}</p>
          <h1>{es ? 'La pieza' : 'The right'}<br /><em>{es ? 'exacta.' : 'part.'}</em></h1>
          <p className="hero-body">{es ? 'Encuentra la refacción para tu vehículo. Reconstruimos, vendemos e instalamos en Tijuana.' : 'Find the part that fits your vehicle. We rebuild, sell and install in Tijuana.'}</p>
          {finder}
          <a className="blueprint-link" href="#catalogo">{t.secondaryCta}<ArrowUpRight size={16} /></a>
        </div>
        <RackViewer lang={lang} />
      </div>
    </section>
  );
}
