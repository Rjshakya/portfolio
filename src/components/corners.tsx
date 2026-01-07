/**
 * 
 * @description parent must be positioned:relative
 */
export const Corners = () => {
  return (
    <>
      <div className="absolute top-0 right-0 size-1.5 bg-muted-foreground  ring-6 ring-[#E7E6E2] dark:ring-[#1A1A1A] -translate-y-1 translate-x-1 z-50" />
      <div className="absolute top-0 left-0 size-1.5 bg-muted-foreground  ring-6 ring-[#E7E6E2] dark:ring-[#1A1A1A] -translate-y-1 -translate-x-1 z-50" />
      <div className="absolute bottom-0 right-0 size-1.5 bg-muted-foreground  ring-6 ring-[#E7E6E2] dark:ring-[#1A1A1A] translate-y-1 translate-x-1 z-50" />
      <div className="absolute bottom-0 left-0 size-1.5 bg-muted-foreground  ring-6 ring-[#E7E6E2] dark:ring-[#1A1A1A] translate-y-1 -translate-x-1 z-50" />
    </>
  );
};
