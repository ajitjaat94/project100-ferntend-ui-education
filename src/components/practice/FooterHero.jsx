import ActionButtons from "./ActionButtons";

const FooterHero = ({ onExit, onSubmit }) => {
  return (
    <div className="bg-white/2 border-t border-white/[0.08] px-6 py-3 flex items-center justify-end gap-2">
      <ActionButtons text="Exit" onClick={onExit} />
      <ActionButtons text="Submit" onClick={onSubmit} />
    </div>
  );
};

export default FooterHero;
