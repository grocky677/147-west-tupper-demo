type SectionNumberProps = {
  num: string;
  label: string;
};

export function SectionNumber({ num, label }: SectionNumberProps) {
  return (
    <div className="section-number">
      <span className="sn-mask sn-num-mask">
        <span className="sn-num">{num}</span>
      </span>
      <span className="sn-mask">
        <span className="sn-text">{label}</span>
      </span>
    </div>
  );
}
