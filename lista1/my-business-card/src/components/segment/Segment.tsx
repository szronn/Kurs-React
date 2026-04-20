import './Segment.css'

import { type ReactNode } from 'react'

type SegmentProps = {
  title: string;
  component: ReactNode;
}

function Segment({title, component}: SegmentProps) {
  return (
    <section className='segment'>
    <h3 className='title'> {title} </h3>
    {component}
    </section>
  );
}

export default Segment