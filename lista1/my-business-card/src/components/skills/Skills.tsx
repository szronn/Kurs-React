import './Skills.css'

type SkillProps = {
  skillName: string;
}

function Skill({skillName}: SkillProps) {
  return (
    <div className='skill'>
      {skillName}
    </div>
  )
}

type SkillListProps = {
  skillList: string[];
}

function SkillList({skillList}: SkillListProps) {
  const listItems = skillList.map(skill =>
    <Skill skillName={skill} />
  );
  return (
    <div className='skill-list'>
    {listItems}
    </div>
  );
}

export default function Skills() {
  return (
    <SkillList skillList={['raz', 'dwa', 'czterdzieści dwa', 'cztery']} />
  );
}