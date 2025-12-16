function CardNoteLong({ data }) {
  return (
    <div className="flex gap-2 w-full py-2 border-b  px-6 border-neutral-500">
      <p className="text-3xl">{data.icon}</p>
      <div>
        <p className="font-medium">{data.title}</p>
        <p className="text-xs text-darkcd">{data.folder}</p>
      </div>
    </div>
  );
}
export default CardNoteLong;
