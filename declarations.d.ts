declare module '*.svg' {
    const content: any;
    export default content;
  }
declare module 'react-datepicker';

// heatmap.js has no official TS types in this project
declare module 'heatmap.js' {
  const h337: any;
  export default h337;
}
  