export function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <svg
        className="absolute inset-0 w-full h-full opacity-100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="contact-grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#contact-grid)" />
      </svg>

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 70% at 50% 0%, transparent 0%, var(--background) 70%)",
        }}
      />
    </div>
  );
}

export function GridBackgroundBottom() {
return ( 
<div className="absolute inset-0 overflow-hidden pointer-events-none z-0"> <svg
     className="absolute inset-0 w-full h-full opacity-100"
     xmlns="http://www.w3.org/2000/svg"
   > <defs> <pattern
         id="contact-grid-bottom"
         width="60"
         height="60"
         patternUnits="userSpaceOnUse"
       > <path
           d="M 60 0 L 0 0 0 60"
           fill="none"
           stroke="currentColor"
           strokeWidth="0.5"
         /> </pattern> </defs>

    <rect width="100%" height="100%" fill="url(#contact-grid-bottom)" />
  </svg>

  <div
    className="absolute inset-0"
    style={{
      background:
        "radial-gradient(ellipse 100% 100% at 50% 100%, transparent 0%, var(--background) 70%)",
    }}
  />
</div>

);
}
