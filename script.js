const projects = [
  'Make a  <a href="https://kaipereira.com/journal/build-a-devboard">A custom Devboard<a>',
  'Make a  <a href="https://blueprint.hackclub.com/starter-projects/midi">Midi Keyboard<a>',
  'Make a  <a href="https://blueprint.hackclub.com/hackpad">Macropad<a>',
  'Make a  <a href="https://jams.hackclub.com/batch/oscillart">Javascript Web App that uses music to create Sine waves and Art<a>',
  'Make a  <a href="https://easel.hackclub.com/orpheus-finds-easel">Programming Language<a>',
  'Make a  <a href="https://blueprint.hackclub.com/starter-projects/split-keyboard">Wireless Split keyboard<a>',
  'Make a  <a href="https://blueprint.hackclub.com/starter-projects/squeak">A custom Mouse(I dont like this too much)<a>',
  'Make a  <a href="https://highway.hackclub.com/guides/custom-keycaps">Custom Keycap<a>',
  'Make a  <a href="https://blueprint.hackclub.com/starter-projects/flightcontroller">Flight Controller<a>',
  'Make a  <a href="https://jams.hackclub.com/jam/tier-list">Tierlist in React<a>',
  'Make a  <a href="https://blueprint.hackclub.com/starter-projects/blinky">Blinky Board<a>',
  'Make a  <a href="https://riceathon.hackclub.com/better-guide/guide.html">Arch Install and ricing<a>',
  'Make a  <a href="https://tribute.athena.hackclub.com/">Website<a>',
  'Make a  <a href="https://pathfinder.hackclub.com/">eFidget<a>',
  'Make a  <a href="https://docs.google.com/presentation/d/e/2PACX-1vRzZoNoMDwq340x6XvRoZqSOLxQ2tJk3w-t1_hH9CI4XRNzF-34hydf4bZ1lEFX9gKyxp1ANrnfSxDR/pub?start=false&loop=false&delayms=3000&slide=id.g3547bf874fd_0_25">Website with Tailwind<a>',
  'Make a  <a href="https://express.athena.hackclub.com/home">Backend<a>',
  'Make a  <a href="https://draw-dino.hackclub.com/">dino<a>',
  'Make a  <a href="https://github.com/hackclub/The-Zoo/blob/main/zoo.pdf">Website with Sveltekit <a>',
  'Make a  <a href="https://waveform.hackclub.com/tutorial">Music Visualizer<a>',
  'Learn to use  <a href="https://solder.hackclub.com/start">Kicad<a>',
  'Make a  <a href="https://waffles-guide.my.canva.site/">Website with Javascript<a>',
  'Make a  <a href="https://docs.google.com/document/d/15haQAF_CrDK76eX_rkcP0wP0LHIMHzZbkuA0DTaHdJk/edit?tab=t.0">3D website with three.js<a>',
  'Make a  <a href="https://hermes.hackclub.com/">PCB with Sensors<a>',
  'Make ur  <a href="https://highway.hackclub.com/guides/beautiful-readmes">readme look better<a>',
  'Make a  <a href="https://www.figma.com/slides/Gqg9is3DM3BFmlUB6yTArH/Reactive-Guide?node-id=1-42">site in react<a>',
  'Make a  <a href="https://jams.hackclub.com/jam/bakebuild">Cookie Cutter<a>',
  'Make a  <a href="https://daydream.jumpstart.hackclub.com/attendee/guide.html">Plattformer in Godot<a>',
];

document.getElementById("butt").addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * projects.length);
  const text = document.getElementById("text");
  text.innerHTML = projects[randomIndex];

  const projectLink = text.querySelector("a");
  if (projectLink) {
    projectLink.target = "_blank";
    projectLink.rel = "noopener noreferrer";
  }
});
document.getElementById("butt").addEventListener("click", function () {
  const butt = document.getElementById("butt");
  butt.textContent = "try again";
});
