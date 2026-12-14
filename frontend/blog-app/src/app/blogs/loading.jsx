import Spiner from "@/ui/Spiner";

function loading() {
  return (
    <div className="grid items-center justify-center gap-x-4">
      <span className="text-lg text-secondary-500">در حال بارگذاری ...</span>
      <Spiner />
    </div>
  );
}

export default loading;
