import { forwardRef } from "react";

const Container = forwardRef(({ children, style }, ref) => (
  <div ref={ref} style={style}>
    {children}
  </div>
));

export default Container;
