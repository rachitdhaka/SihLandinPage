export const Button = ({children}:{children:React.ReactNode}) => {
  return (
    <button className="relative bg-neutral-800 px-4 py-2 rounded-xl cursor-pointer overflow-hidden  border border-neutral-700">
      {children}
      <div className="absolute bottom-0 inset-x-0 w-full h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent"></div>
    </button>
  );
};
