import { Cupcake } from "./svg";

export function LoadingScreen({ hidden }: { hidden: boolean }) {
  return (
    <div className={`loading-screen ${hidden ? "is-hidden" : ""}`} aria-hidden={hidden}>
      <div className="bob">
        <Cupcake size={110} />
      </div>
      <p className="font-script mt-4 text-3xl text-deep">
        Frosting the cake
        <span className="dots">
          <span>.</span>
          <span>.</span>
          <span>.</span>
        </span>
      </p>
    </div>
  );
}
