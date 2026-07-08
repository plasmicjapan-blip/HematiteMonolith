import Address from "../component/Address";
import TransportNode from "../component/TransportNode";

type StartProps = {
  setSelectedStartAddress: (item: any) => void;
};

export default function StartHome({ setSelectedStartAddress }: StartProps) {
  const handleSelect = (item: any) => {
    setSelectedStartAddress(item);
  };

  return (
    <div>
      <p>出発する住所または場所を選んでください。</p>
      <Address onSelect={handleSelect} />
      <TransportNode onSelect={handleSelect} />
    </div>
  );
}
