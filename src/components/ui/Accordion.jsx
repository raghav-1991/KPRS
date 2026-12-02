import { useLayoutEffect, useRef, useState } from 'react';

function AccordionItem({ item, active, onToggle }) {
  const contentRef = useRef(null);
  const [maxHeight, setMaxHeight] = useState(undefined);

  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    setMaxHeight(active ? `${el.scrollHeight}px` : undefined);
  }, [active]);

  return (
    <li className={active ? 'active' : undefined}>
      <div className="accordion-title" onClick={onToggle}>
        <h4>{item.title}</h4>
        <div className="title-arrow">
          <i className="bi bi-chevron-down"></i>
        </div>
      </div>
      <div className="accordion-content" ref={contentRef} style={{ maxHeight }}>
        {typeof item.content === 'string' ? <p>{item.content}</p> : item.content}
      </div>
    </li>
  );
}

/**
 * items: [{ title, content }]
 * defaultActive: index (or array of indexes) open on first render
 * singleOpen: only one item open at a time (adds the `single-open` class)
 */
export default function Accordion({ items, defaultActive = [], singleOpen = false, className = '' }) {
  const initial = Array.isArray(defaultActive) ? defaultActive : [defaultActive];
  const [open, setOpen] = useState(() => new Set(initial));

  const toggle = (index) => {
    setOpen((prev) => {
      const next = new Set(singleOpen ? [] : prev);
      if (prev.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const classes = ['accordion', singleOpen && 'single-open', className].filter(Boolean).join(' ');

  return (
    <ul className={classes}>
      {items.map((item, i) => (
        <AccordionItem key={item.id ?? i} item={item} active={open.has(i)} onToggle={() => toggle(i)} />
      ))}
    </ul>
  );
}
