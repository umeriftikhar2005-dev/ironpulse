import { useState } from 'react';
import Icon from './Icon';

// Expandable section: click the header to show or hide the content.
function Accordion({ title, subtitle, badge, children, defaultOpen = false, className = '' }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={`accordion ${open ? 'open' : ''} ${className}`}>
      <button className="accordion-header" onClick={() => setOpen(!open)} aria-expanded={open}>
        <div className="accordion-title">
          <strong>{title}</strong>
          {subtitle && <span>{subtitle}</span>}
        </div>
        {badge}
        <Icon name="chevronDown" className="accordion-chevron" />
      </button>
      {open && <div className="accordion-body">{children}</div>}
    </div>
  );
}

export default Accordion;
