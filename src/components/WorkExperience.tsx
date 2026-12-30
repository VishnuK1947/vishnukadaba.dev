import { workRows } from '../data/cards';
import { RowList } from './RowList';
import { Section } from './Section';

export function WorkExperience() {
  return (
    <Section id="work" label="work">
      <RowList rows={workRows} />
    </Section>
  );
}
